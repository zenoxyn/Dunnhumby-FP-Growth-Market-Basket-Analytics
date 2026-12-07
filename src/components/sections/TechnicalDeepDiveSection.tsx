import { useState } from 'react';
import { ChevronDown, Cpu, HardDrive, Layers, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../../i18n';
import type { RepoEnvironment } from '../../types/experiments';

interface TechnicalDeepDiveSectionProps {
  environment: RepoEnvironment;
}

const CODE_SNIPPETS = [
  {
    id: 'preprocess',
    file: 'scripts/preprocess_data.py',
    code: `# 1. Filter strictly positive purchases & verify catalog integrity
clean_transactions = transactions.filter(col("QUANTITY") > 0)
enriched = clean_transactions.join(products, on="PRODUCT_ID", how="left")
unmatched = enriched.filter(col("COMMODITY_DESC").isNull()).count()
if unmatched > 0:
    raise ValueError("Terdapat PRODUCT_ID yang tidak cocok.")

# 2. Aggregate unique SKU IDs per checkout basket into items array
basket_data = (
    enriched
    .groupBy("household_key", "BASKET_ID", "DAY")
    .agg(collect_set(col("PRODUCT_ID").cast("string")).alias("items"))
    .filter(size(col("items")) > 0)
)
basket_data.coalesce(8).write.mode("overwrite").parquet(
    "hdfs://namenode:9000/user/falah/processed/baskets"
)`,
  },
  {
    id: 'fpgrowth',
    file: 'scripts/fpgrowth_analysis.py',
    code: `baskets = spark.read.parquet(args.baskets_path)
if args.min_items_per_basket > 1:
    baskets = baskets.filter(size(col("items")) >= args.min_items_per_basket)
baskets = baskets.select("items").cache()

fpgrowth = FPGrowth(
    minSupport=args.min_support,
    minConfidence=args.min_confidence,
    itemsCol="items",
)
if args.num_partitions > 0:
    fpgrowth.setNumPartitions(args.num_partitions)

# Lazy tree initialization (~3.9-4.9s); full extraction triggers on .count()
model = fpgrowth.fit(baskets)
itemsets = add_readable(model.freqItemsets, "items", mapping).cache()
itemset_count = itemsets.count()
rules = add_readable(model.associationRules, "antecedent", mapping)
rules = add_readable(rules, "consequent", mapping).cache()
rule_count = rules.count()`,
  },
  {
    id: 'docker',
    file: 'docker-compose.yml',
    code: `services:
  namenode:
    image: apache/hadoop:3.4.3
    container_name: bigdata-namenode
    ports: ["9870:9870", "9000:9000"]
  datanode:
    image: apache/hadoop:3.4.3
    container_name: bigdata-datanode
  spark:
    image: apache/spark:3.5.6
    container_name: bigdata-spark
    volumes:
      - ./data:/opt/project/data
      - ./scripts:/opt/project/scripts
      - ./results:/opt/project/results`,
  },
];

export function TechnicalDeepDiveSection({
  environment,
}: TechnicalDeepDiveSectionProps) {
  const [activeSnippetId, setActiveSnippetId] = useState<string>('fpgrowth');
  const [expandedLimits, setExpandedLimits] = useState<Record<string, boolean>>({
    oom: true,
    lazy: true,
    dilution: false,
    local: false,
  });
  const { t } = useLanguage();

  const activeSnippet =
    CODE_SNIPPETS.find((s) => s.id === activeSnippetId) ?? CODE_SNIPPETS[0];

  const toggleLimitation = (id: string) => {
    setExpandedLimits((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="deep-dive"
      className="border-b border-white/[0.08] bg-[#1D1D1F] text-[#F5F5F7] py-20 lg:py-28"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <div className="text-xs font-medium tracking-wide text-[#70B5FF]">
              {t.deepDive.eyebrow}
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-[34px] text-white tracking-[-0.02em] leading-[1.15] [text-wrap:balance]">
              {t.deepDive.title}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#A1A1A6] leading-relaxed">
              {t.deepDive.subtitle}
            </p>
          </div>
          <div className="text-xs font-mono text-[#A1A1A6] tabular-nums">
            {t.deepDive.verifiedBadge}
          </div>
        </div>

        {/* Smoked Dark Liquid Glass Runtime Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="liquid-glass-dark rounded-3xl p-6 space-y-3.5">
            <div className="flex items-center gap-2 text-xs font-mono text-[#70B5FF]">
              <Cpu className="w-4 h-4" />
              <span>{t.deepDive.runtimeCardTitle}</span>
            </div>
            <dl className="space-y-2 text-xs">
              <div className="flex justify-between gap-4 py-1.5 border-b border-white/[0.08]">
                <dt className="text-[#A1A1A6]">{t.deepDive.specs.sparkImage}</dt>
                <dd className="font-mono text-[#F5F5F7]">{environment.spark_image}</dd>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-white/[0.08]">
                <dt className="text-[#A1A1A6]">{t.deepDive.specs.sparkScala}</dt>
                <dd className="font-mono text-[#F5F5F7] tabular-nums">
                  {environment.spark_version} / {environment.scala_version}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-white/[0.08]">
                <dt className="text-[#A1A1A6]">{t.deepDive.specs.javaPython}</dt>
                <dd className="font-mono text-[#F5F5F7] tabular-nums">
                  {environment.java_version_container} /{' '}
                  {environment.python_version_container}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-1.5">
                <dt className="text-[#A1A1A6]">{t.deepDive.specs.sparkMaster}</dt>
                <dd className="font-mono text-[#70B5FF]">{environment.spark_master}</dd>
              </div>
            </dl>
          </div>

          <div className="liquid-glass-dark rounded-3xl p-6 space-y-3.5">
            <div className="flex items-center gap-2 text-xs font-mono text-[#A7A5FF]">
              <HardDrive className="w-4 h-4" />
              <span>{t.deepDive.storageCardTitle}</span>
            </div>
            <dl className="space-y-2 text-xs">
              <div className="flex justify-between gap-4 py-1.5 border-b border-white/[0.08]">
                <dt className="text-[#A1A1A6]">{t.deepDive.specs.hdfsImage}</dt>
                <dd className="font-mono text-[#F5F5F7]">{environment.hadoop_image}</dd>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-white/[0.08]">
                <dt className="text-[#A1A1A6]">{t.deepDive.specs.namenodeUri}</dt>
                <dd className="font-mono text-[#F5F5F7]">hdfs://namenode:9000</dd>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-white/[0.08]">
                <dt className="text-[#A1A1A6]">{t.deepDive.specs.processedFormat}</dt>
                <dd className="font-mono text-[#F5F5F7]">
                  {t.deepDive.specs.processedFormatValue}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-1.5">
                <dt className="text-[#A1A1A6]">{t.deepDive.specs.localCsvCap}</dt>
                <dd className="font-mono text-[#A7A5FF] tabular-nums">
                  {environment.local_csv_top_n} {t.deepDive.specs.rowsPerFile}
                </dd>
              </div>
            </dl>
          </div>

          <div className="liquid-glass-dark rounded-3xl p-6 space-y-3.5">
            <div className="flex items-center gap-2 text-xs font-mono text-[#5AC8C0]">
              <Layers className="w-4 h-4" />
              <span>{t.deepDive.gridCardTitle}</span>
            </div>
            <dl className="space-y-2 text-xs">
              <div className="flex justify-between gap-4 py-1.5 border-b border-white/[0.08]">
                <dt className="text-[#A1A1A6]">{t.deepDive.specs.minSupportSweep}</dt>
                <dd className="font-mono text-[#F5F5F7] tabular-nums">0.010 → 0.001</dd>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-white/[0.08]">
                <dt className="text-[#A1A1A6]">{t.deepDive.specs.minConfidenceSweep}</dt>
                <dd className="font-mono text-[#F5F5F7] tabular-nums">0.10 → 0.50</dd>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-white/[0.08]">
                <dt className="text-[#A1A1A6]">{t.deepDive.specs.minItemsFilter}</dt>
                <dd className="font-mono text-[#F5F5F7] tabular-nums">
                  1 (275,889) vs 2 (215,519)
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-1.5">
                <dt className="text-[#A1A1A6]">{t.deepDive.specs.suiteRuns}</dt>
                <dd className="font-mono text-[#5AC8C0] tabular-nums">
                  {environment.n_runs_success} {t.deepDive.specs.okLabel} /{' '}
                  {environment.n_runs_failed} {t.deepDive.specs.failedLabel}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Verbatim Repository Source Code Switcher (Solid Charcoal Code Surface) */}
        <div className="bg-[#2C2C2E] border border-white/[0.08] rounded-3xl overflow-hidden shadow-[0_14px_36px_rgba(0,0,0,0.28)]">
          <div className="px-5 py-3.5 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label={t.deepDive.codeTabsAria}
              className="flex flex-wrap gap-1.5"
            >
              {CODE_SNIPPETS.map((snippet) => {
                const active = snippet.id === activeSnippet.id;
                return (
                  <button
                    key={snippet.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveSnippetId(snippet.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-[#1D1D1F] font-semibold shadow-sm'
                        : 'bg-[#1D1D1F]/70 text-[#D1D1D6] border border-white/[0.1] hover:bg-[#3A3A3C]'
                    }`}
                  >
                    {snippet.file}
                  </button>
                );
              })}
            </div>
            <span className="text-xs text-[#A1A1A6]">
              {t.deepDive.snippetTitles[activeSnippet.id]}
            </span>
          </div>

          <pre className="p-5 sm:p-6 bg-[#161618] text-xs font-mono text-[#E5E5EA] overflow-x-auto leading-relaxed">
            <code>{activeSnippet.code}</code>
          </pre>
        </div>

        {/* Expandable Technical Disclosures (Selectively Applying Liquid Glass) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <ShieldAlert className="w-4 h-4 text-[#F5B041]" />
            <span>{t.deepDive.limitationsTitle}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {t.deepDive.limitations.map((item) => {
              const isOpen = !!expandedLimits[item.id];
              return (
                <div
                  key={item.id}
                  className="liquid-glass-dark rounded-3xl p-5 sm:p-6 space-y-3"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleLimitation(item.id)}
                    className="w-full flex items-start justify-between gap-3 text-left cursor-pointer group"
                  >
                    <h3 className="text-sm font-semibold text-white group-hover:text-[#70B5FF] transition-colors">
                      {item.limitation}
                    </h3>
                    <ChevronDown
                      className={`w-4 h-4 text-[#A1A1A6] shrink-0 mt-0.5 transition-transform ${
                        isOpen ? 'rotate-180 text-white' : ''
                      }`}
                    />
                  </button>

                  {isOpen ? (
                    <div className="space-y-3 pt-1">
                      <p className="text-xs text-[#D1D1D6] leading-relaxed">
                        {item.detail}
                      </p>
                      <div className="pt-2.5 border-t border-white/[0.08] text-xs leading-relaxed">
                        <span className="font-mono text-[#70B5FF]">
                          {t.deepDive.improvementPathLabel}{' '}
                        </span>
                        <span className="text-[#A1A1A6]">{item.improvement}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="text-[11px] font-mono text-[#A1A1A6]">
                      {t.deepDive.toggleDetailShow}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
