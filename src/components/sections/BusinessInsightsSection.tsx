import { useMemo, useState } from 'react';
import { ShoppingCart, Sparkles } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { recommendFromRepoRules } from '../../lib/fpgrowth';
import type { RepoExperimentsDataset } from '../../types/experiments';

interface BusinessInsightsSectionProps {
  dataset: RepoExperimentsDataset;
}

const SIMULATOR_PRODUCTS = [
  '826249 - HAMBURGER BUNS',
  '1127831 - STRAWBERRIES',
  '901062 - APPLES GALA (BULK&BAG)',
  '866211 - GRAPES WHITE',
  '908531 - CHOCOLATE MILK',
  '961554 - CARROTS MINI PEELED',
  '854852 - TOMATOES HOTHOUSE ON THE VINE',
  '8090537 - SOFT DRINKS 12/18&15PK CAN CAR',
];

export function BusinessInsightsSection({
  dataset,
}: BusinessInsightsSectionProps) {
  const [cartItems, setCartItems] = useState<string[]>([
    '826249 - HAMBURGER BUNS',
    '1127831 - STRAWBERRIES',
  ]);
  const { t } = useLanguage();

  const rules = useMemo(
    () => dataset.runs['exp_s0p0025_c0p20_r01']?.rules ?? [],
    [dataset.runs]
  );

  const recommendations = useMemo(
    () => recommendFromRepoRules(cartItems, rules),
    [cartItems, rules]
  );

  const toggleItem = (item: string) => {
    setCartItems((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  return (
    <section
      id="insights"
      className="border-b border-black/[0.06] bg-white py-20 lg:py-28"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <div className="text-xs font-medium tracking-wide text-[#0071E3]">
              {t.insights.eyebrow}
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-[34px] text-[#1D1D1F] tracking-[-0.02em] leading-[1.15] [text-wrap:balance]">
              {t.insights.title}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#6E6E73] leading-relaxed">
              {t.insights.subtitle}
            </p>
          </div>
          <div className="text-xs font-mono text-[#6E6E73]">
            {t.insights.disclaimer}
          </div>
        </div>

        {/* 4 Clean Editorial Insight Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {t.insights.cards.map((card) => (
            <article
              key={card.id}
              className="bg-[#F5F5F7] border border-black/[0.06] rounded-3xl p-6 sm:p-8 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="text-[#0071E3] font-medium">{card.category}</span>
                <span className="text-[#5E5CE6] font-medium tabular-nums">
                  {card.metricsLabel}
                </span>
              </div>

              <h3 className="font-display font-bold text-xl text-[#1D1D1F] tracking-tight">
                {card.title}
              </h3>

              <div className="space-y-3.5 text-xs sm:text-sm">
                <div>
                  <div className="font-mono text-[11px] text-[#6E6E73] mb-1">
                    {t.insights.measuredFindingLabel} ({card.evidenceRun})
                  </div>
                  <p className="text-[#1D1D1F] leading-relaxed">
                    {card.measuredFinding}
                  </p>
                </div>

                <div className="pt-3 border-t border-black/[0.07]">
                  <div className="font-mono text-[11px] text-[#1D7A74] font-medium mb-1">
                    {t.insights.proposedApplicationLabel}
                  </div>
                  <p className="text-[#6E6E73] leading-relaxed">
                    {card.proposedApplication}
                  </p>
                </div>

                <div className="pt-3 border-t border-black/[0.07] text-xs text-[#6E6E73] leading-relaxed">
                  <span className="font-mono text-[#B26A00] font-medium">
                    {t.insights.analyticalNoteLabel}{' '}
                  </span>
                  {card.caveat}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Embedded Interactive Cross-Sell Simulator */}
        <div className="liquid-glass rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1D1D1F]">
              <ShoppingCart className="w-4 h-4 text-[#0071E3]" />
              <span>{t.insights.simulatorTitle}</span>
            </div>
            <p className="text-xs text-[#6E6E73] leading-relaxed">
              {t.insights.simulatorSubtitlePrefix}{' '}
              <span className="font-mono text-[#1D1D1F] font-medium">
                exp_s0p0025_c0p20_r01
              </span>
              {t.insights.simulatorSubtitleSuffix}
            </p>

            <div className="flex flex-wrap gap-2">
              {SIMULATOR_PRODUCTS.map((item) => {
                const active = cartItems.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleItem(item)}
                    className={`px-3.5 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer text-left ${
                      active
                        ? 'bg-[#0071E3] border-[#0071E3] text-white font-semibold shadow-sm'
                        : 'bg-white border-black/[0.08] text-[#1D1D1F] hover:border-black/25'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3 bg-white rounded-2xl border border-black/[0.06] p-5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#1D1D1F] inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#5E5CE6]" />
                {t.insights.recommendationsTitlePrefix} ({recommendations.length})
              </span>
              <span className="font-mono text-[#6E6E73]">
                {t.insights.sortedByLift}
              </span>
            </div>

            {recommendations.length === 0 ? (
              <div className="p-6 bg-[#F5F5F7] border border-dashed border-black/[0.12] rounded-xl text-center text-xs text-[#6E6E73]">
                {t.insights.emptyCartPrompt}
              </div>
            ) : (
              <div className="divide-y divide-black/[0.06] border-t border-black/[0.06]">
                {recommendations.slice(0, 5).map((rec) => (
                  <div
                    key={rec.item}
                    className="py-3 flex items-center justify-between gap-4 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-[#1D1D1F] truncate">
                        {rec.item}
                      </div>
                      <div className="text-[11px] text-[#6E6E73] truncate mt-0.5">
                        {t.insights.antecedentLabel} {rec.matchedAntecedent}
                      </div>
                    </div>
                    <div className="text-right font-mono tabular-nums shrink-0">
                      <div className="text-[#0071E3] font-semibold">
                        {rec.bestLift.toFixed(2)}x {t.insights.liftSuffix}
                      </div>
                      <div className="text-[11px] text-[#6E6E73]">
                        {(rec.bestConfidence * 100).toFixed(1)}%{' '}
                        {t.insights.confSuffix}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
