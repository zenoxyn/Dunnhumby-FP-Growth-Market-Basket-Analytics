import { useMemo, useState } from 'react';
import { AlertTriangle, ArrowRight, Download, Search, X } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { filterAndSortRepoRules } from '../../lib/fpgrowth';
import type {
  AssociationRuleRow,
  RepoExperimentsDataset,
} from '../../types/experiments';

interface ResultExplorerSectionProps {
  dataset: RepoExperimentsDataset;
}

const PRESET_IDS = [
  'exp_s0p0025_c0p20_r01',
  'sens_s0p005_c0p20_min2_r01',
  'exp_s0p005_c0p20_r01',
  'exp_s0p0025_c0p40_r01',
  'exp_repro_s0p010_c0p20_r01',
  'exp_repro_s0p010_c0p40_r01',
  'exp_s0p001_c0p20_r01',
] as const;

export function ResultExplorerSection({ dataset }: ResultExplorerSectionProps) {
  const [selectedRun, setSelectedRun] = useState('exp_s0p0025_c0p20_r01');
  const [activeTab, setActiveTab] = useState<'rules' | 'itemsets' | 'matrix'>('rules');
  const [searchQuery, setSearchQuery] = useState('');
  const [minLift, setMinLift] = useState(1);
  const [sortBy, setSortBy] = useState<'lift' | 'confidence' | 'support'>('lift');
  const [inspectedRule, setInspectedRule] = useState<AssociationRuleRow | null>(null);
  const { t } = useLanguage();

  const runNames = useMemo(() => Object.keys(dataset.runs).sort(), [dataset.runs]);
  const runDetail = dataset.runs[selectedRun];
  const utamaRow = dataset.tabelUtama.find((r) => r.run_name === selectedRun);
  const isFailed = runDetail?.meta?.status === 'failed' || utamaRow?.status === 'failed';
  const basketsUsed = runDetail?.summary?.data.baskets_used ?? utamaRow?.baskets_used ?? null;

  const filteredRules = useMemo(() => {
    if (!runDetail) return [];
    return filterAndSortRepoRules(runDetail.rules, {
      search: searchQuery,
      minLift,
      minConfidence: 0,
      sortBy,
    });
  }, [runDetail, searchQuery, minLift, sortBy]);

  const handleDownloadCsv = () => {
    if (!runDetail || runDetail.rules.length === 0) return;
    const headers = [
      'antecedent_ids',
      'antecedent_readable',
      'consequent_ids',
      'consequent_readable',
      'support',
      'confidence',
      'lift',
    ];
    const rows = [
      headers.join(','),
      ...runDetail.rules.map((r) =>
        [
          `"${String(r.antecedent_ids)}"`,
          `"${r.antecedent_readable.replace(/"/g, '""')}"`,
          `"${String(r.consequent_ids)}"`,
          `"${r.consequent_readable.replace(/"/g, '""')}"`,
          r.support,
          r.confidence,
          r.lift,
        ].join(',')
      ),
    ];
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${selectedRun}_association_rules.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="results"
      className="border-b border-black/[0.06] bg-[#F5F5F7] py-20 lg:py-28"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <div className="text-xs font-medium tracking-wide text-[#0071E3]">
              {t.results.eyebrow}
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-[34px] text-[#1D1D1F] tracking-[-0.02em] leading-[1.15] [text-wrap:balance]">
              {t.results.title}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#6E6E73] leading-relaxed">
              {t.results.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadCsv}
            disabled={!runDetail || runDetail.rules.length === 0}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0071E3] text-white text-xs font-medium hover:bg-[#0064CC] disabled:bg-[#E8E8ED] disabled:text-[#86868B] disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.results.exportCsv}</span>
          </button>
        </div>

        {/* Liquid Glass Analytical Filter Panel */}
        <div className="liquid-glass rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <label
                htmlFor="result-run-select"
                className="text-xs font-mono text-[#6E6E73] shrink-0"
              >
                {t.results.activeRunLabel}
              </label>
              <select
                id="result-run-select"
                value={selectedRun}
                onChange={(e) => {
                  setSelectedRun(e.target.value);
                  setInspectedRule(null);
                }}
                className="w-full max-w-md h-9 px-3 bg-white border border-black/[0.1] rounded-xl text-xs font-mono text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/40"
              >
                {runNames.map((name) => {
                  const detail = dataset.runs[name];
                  const failed = detail?.meta?.status === 'failed';
                  return (
                    <option key={name} value={name}>
                      {name} —{' '}
                      {failed
                        ? t.results.runFailedLabel
                        : `${detail?.rules.length ?? 0} ${t.results.rulesUnit}`}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-[#6E6E73] tabular-nums">
              <span>
                {t.results.metaStats.baskets}: {basketsUsed?.toLocaleString() ?? '—'}
              </span>
              <span>
                {t.results.metaStats.itemsets}:{' '}
                {runDetail?.summary?.data.frequent_itemsets ??
                  (isFailed ? '0 (OOM)' : '—')}
              </span>
              <span>
                {t.results.metaStats.rules}:{' '}
                {runDetail?.summary?.data.association_rules ??
                  (isFailed ? '0 (OOM)' : '—')}
              </span>
              <span>
                {t.results.metaStats.wall}:{' '}
                {runDetail?.meta?.wall_clock_seconds?.toFixed(2) ?? '—'}s
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-black/[0.06]">
            {PRESET_IDS.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setSelectedRun(id);
                  setInspectedRule(null);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedRun === id
                    ? 'bg-[#1D1D1F] text-white shadow-sm'
                    : 'bg-white/75 text-[#1D1D1F] border border-black/[0.08] hover:bg-white'
                }`}
              >
                {t.results.presetLabels[id] ?? id}
              </button>
            ))}
          </div>
        </div>

        {/* Failed Run Notice (Calm Neutral Crimson — Zero Neon) */}
        {isFailed && (
          <div
            role="alert"
            className="bg-[#FEF2F2] border border-[#F5B7B1] rounded-2xl p-4 sm:p-5 flex items-start gap-3 text-xs text-[#991B1B]"
          >
            <AlertTriangle className="w-4 h-4 text-[#C93B3B] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-semibold text-[#7F1D1D]">
                {t.results.oomAlertTitlePrefix} {runDetail?.meta?.exit_code ?? 52})
              </div>
              <p className="text-[#991B1B]/90 leading-relaxed">
                {t.results.oomAlertBodyPrefix}{' '}
                <span className="font-mono font-semibold">
                  {runDetail?.meta?.wall_clock_seconds?.toFixed(2) ?? '70.15'}s
                </span>{' '}
                {t.results.oomAlertBodyMiddle} {t.results.oomAlertBodySuffix}
              </p>
            </div>
          </div>
        )}

        {/* Solid White Main Explorer Table Surface */}
        <div className="bg-white border border-black/[0.06] rounded-3xl overflow-hidden shadow-[0_6px_28px_rgba(0,0,0,0.03)]">
          <div className="px-5 py-4 border-b border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label={t.results.tablistAria}
              className="flex flex-wrap items-center gap-1 p-1 bg-[#F5F5F7] border border-black/[0.06] rounded-xl max-w-full"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'rules'}
                onClick={() => setActiveTab('rules')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer whitespace-nowrap shrink-0 transition-all ${
                  activeTab === 'rules'
                    ? 'bg-white text-[#1D1D1F] shadow-sm font-semibold'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {t.results.tabs.rules} ({runDetail?.rules.length ?? 0})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'itemsets'}
                onClick={() => setActiveTab('itemsets')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer whitespace-nowrap shrink-0 transition-all ${
                  activeTab === 'itemsets'
                    ? 'bg-white text-[#1D1D1F] shadow-sm font-semibold'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {t.results.tabs.itemsets} ({runDetail?.itemsets.length ?? 0})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'matrix'}
                onClick={() => setActiveTab('matrix')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer whitespace-nowrap shrink-0 transition-all ${
                  activeTab === 'matrix'
                    ? 'bg-white text-[#1D1D1F] shadow-sm font-semibold'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {t.results.tabs.matrix}
              </button>
            </div>

            {activeTab === 'rules' && (
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative w-full sm:w-auto">
                  <Search className="w-3.5 h-3.5 text-[#86868B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    aria-label={t.results.searchAria}
                    placeholder={t.results.searchPlaceholder}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-8 pl-8 pr-3 w-full sm:w-52 text-xs bg-[#F5F5F7] border border-black/[0.08] rounded-xl text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/40"
                  />
                </div>
                <select
                  aria-label={t.results.liftFilterAria}
                  value={minLift}
                  onChange={(e) => setMinLift(Number(e.target.value))}
                  className="h-8 px-2.5 text-xs bg-[#F5F5F7] border border-black/[0.08] rounded-xl text-[#1D1D1F]"
                >
                  <option value={1}>Lift ≥ 1.0x</option>
                  <option value={2}>Lift ≥ 2.0x</option>
                  <option value={4}>Lift ≥ 4.0x</option>
                  <option value={10}>Lift ≥ 10.0x</option>
                </select>
                <select
                  aria-label={t.results.sortAria}
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(e.target.value as 'lift' | 'confidence' | 'support')
                  }
                  className="h-8 px-2.5 text-xs bg-[#F5F5F7] border border-black/[0.08] rounded-xl text-[#1D1D1F]"
                >
                  <option value="lift">{t.results.sortOptions.lift}</option>
                  <option value="confidence">{t.results.sortOptions.confidence}</option>
                  <option value="support">{t.results.sortOptions.support}</option>
                </select>
              </div>
            )}
          </div>

          {activeTab === 'rules' && (
            <div>
              {filteredRules.length === 0 ? (
                <div className="p-10 text-center space-y-2 text-xs text-[#6E6E73]">
                  <div className="text-sm font-semibold text-[#1D1D1F]">
                    {isFailed
                      ? t.results.emptyStates.failed
                      : runDetail?.rules.length === 0
                      ? t.results.emptyStates.zeroRules
                      : t.results.emptyStates.noFilterMatch}
                  </div>
                  <p>{t.results.emptyStates.hint}</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 xl:grid-cols-3 divide-y xl:divide-y-0 xl:divide-x divide-black/[0.06]">
                  <div
                    className={`${
                      inspectedRule ? 'xl:col-span-2' : 'xl:col-span-3'
                    } max-h-[420px] overflow-auto`}
                  >
                    <table className="w-full text-left border-collapse text-xs">
                      <thead className="sticky top-0 bg-[#F5F5F7] border-b border-black/[0.06] text-[#6E6E73]">
                        <tr>
                          <th className="py-2.5 px-4 w-10 font-medium">#</th>
                          <th className="py-2.5 px-4 font-medium">
                            {t.results.rulesHeaders.antecedent}
                          </th>
                          <th className="py-2.5 px-4 font-medium">
                            {t.results.rulesHeaders.consequent}
                          </th>
                          <th className="py-2.5 px-4 text-right font-medium">
                            {t.results.rulesHeaders.support}
                          </th>
                          <th className="py-2.5 px-4 text-right font-medium">
                            {t.results.rulesHeaders.confidence}
                          </th>
                          <th className="py-2.5 px-4 text-right font-medium">
                            {t.results.rulesHeaders.lift}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-black/[0.05]">
                        {filteredRules.map((rule, idx) => {
                          const active =
                            inspectedRule?.antecedent_ids === rule.antecedent_ids &&
                            inspectedRule?.consequent_ids === rule.consequent_ids;
                          return (
                            <tr
                              key={`${rule.antecedent_ids}-${rule.consequent_ids}-${idx}`}
                              onClick={() => setInspectedRule(rule)}
                              className={`h-10 cursor-pointer transition-colors ${
                                active
                                  ? 'bg-[#0071E3]/[0.08]'
                                  : 'hover:bg-[#F5F5F7]/70'
                              }`}
                            >
                              <td className="py-2 px-4 font-mono text-[#86868B] tabular-nums">
                                {idx + 1}
                              </td>
                              <td className="py-2 px-4 font-medium text-[#1D1D1F]">
                                {rule.antecedent_readable}
                              </td>
                              <td className="py-2 px-4 text-[#1D1D1F]/80">
                                <span className="inline-flex items-center gap-1.5">
                                  <ArrowRight className="w-3 h-3 text-[#86868B] shrink-0" />
                                  <span>{rule.consequent_readable}</span>
                                </span>
                              </td>
                              <td className="py-2 px-4 text-right font-mono text-[#6E6E73] tabular-nums">
                                {(rule.support * 100).toFixed(3)}%
                              </td>
                              <td className="py-2 px-4 text-right font-mono text-[#1D1D1F] tabular-nums">
                                {(rule.confidence * 100).toFixed(2)}%
                              </td>
                              <td
                                className={`py-2 px-4 text-right font-mono font-semibold tabular-nums ${
                                  rule.lift >= 10
                                    ? 'text-[#C93B3B]'
                                    : rule.lift >= 4
                                    ? 'text-[#5E5CE6]'
                                    : 'text-[#0071E3]'
                                }`}
                              >
                                {rule.lift.toFixed(2)}x
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {inspectedRule && (
                    <aside className="p-5 sm:p-6 bg-[#F5F5F7]/70 space-y-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-[11px] font-mono font-medium text-[#0071E3]">
                            {t.results.breakdown.kicker}
                          </div>
                          <h4 className="font-display text-sm font-semibold text-[#1D1D1F] mt-0.5">
                            {t.results.breakdown.title}
                          </h4>
                        </div>
                        <button
                          type="button"
                          aria-label={t.results.breakdown.closeAria}
                          onClick={() => setInspectedRule(null)}
                          className="p-1.5 rounded-full text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-black/[0.05] cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="p-3.5 bg-white border border-black/[0.06] rounded-2xl space-y-2 text-xs">
                        <div>
                          <div className="text-[#6E6E73]">{t.results.breakdown.ifBuys}</div>
                          <div className="font-semibold text-[#1D1D1F] mt-0.5">
                            {inspectedRule.antecedent_readable}
                          </div>
                        </div>
                        <div className="pt-2 border-t border-black/[0.06]">
                          <div className="text-[#6E6E73]">
                            {t.results.breakdown.thenAlsoBuys}
                          </div>
                          <div className="font-semibold text-[#0071E3] mt-0.5">
                            {inspectedRule.consequent_readable}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center font-mono tabular-nums">
                        <div className="p-2.5 bg-white border border-black/[0.06] rounded-xl">
                          <div className="text-[10px] text-[#6E6E73]">
                            {t.results.breakdown.support}
                          </div>
                          <div className="text-xs font-semibold text-[#1D1D1F] mt-0.5">
                            {(inspectedRule.support * 100).toFixed(3)}%
                          </div>
                        </div>
                        <div className="p-2.5 bg-white border border-black/[0.06] rounded-xl">
                          <div className="text-[10px] text-[#6E6E73]">
                            {t.results.breakdown.confidence}
                          </div>
                          <div className="text-xs font-semibold text-[#1D1D1F] mt-0.5">
                            {(inspectedRule.confidence * 100).toFixed(1)}%
                          </div>
                        </div>
                        <div className="p-2.5 bg-white border border-black/[0.06] rounded-xl">
                          <div className="text-[10px] text-[#6E6E73]">
                            {t.results.breakdown.lift}
                          </div>
                          <div className="text-xs font-semibold text-[#5E5CE6] mt-0.5">
                            {inspectedRule.lift.toFixed(2)}x
                          </div>
                        </div>
                      </div>

                      <p className="text-xs text-[#6E6E73] leading-relaxed">
                        {t.results.breakdown.sentencePart1}{' '}
                        <span className="font-mono font-semibold text-[#1D1D1F]">
                          {(inspectedRule.confidence * 100).toFixed(1)}%
                        </span>{' '}
                        {t.results.breakdown.sentencePart2}{' '}
                        {inspectedRule.antecedent_readable}
                        {t.results.breakdown.sentencePart3}{' '}
                        {inspectedRule.consequent_readable}
                        {t.results.breakdown.sentencePart4}{' '}
                        <span className="font-mono font-semibold text-[#0071E3]">
                          {inspectedRule.lift.toFixed(2)}x
                        </span>{' '}
                        {basketsUsed
                          ? `${t.results.breakdown.basketsApproxPrefix}${Math.round(
                              inspectedRule.support * basketsUsed
                            ).toLocaleString()} ${t.results.breakdown.basketsApproxSuffix}`
                          : '.'}
                      </p>
                    </aside>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'itemsets' && (
            <div className="max-h-[420px] overflow-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="sticky top-0 bg-[#F5F5F7] border-b border-black/[0.06] text-[#6E6E73]">
                  <tr>
                    <th className="py-2.5 px-4 w-12 font-medium">#</th>
                    <th className="py-2.5 px-4 font-medium">
                      {t.results.itemsetsHeaders.productIds}
                    </th>
                    <th className="py-2.5 px-4 font-medium">
                      {t.results.itemsetsHeaders.description}
                    </th>
                    <th className="py-2.5 px-4 text-right font-medium">
                      {t.results.itemsetsHeaders.size}
                    </th>
                    <th className="py-2.5 px-4 text-right font-medium">
                      {t.results.itemsetsHeaders.basketCount}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.05]">
                  {(runDetail?.itemsets ?? []).slice(0, 100).map((item, idx) => (
                    <tr
                      key={`${item.items_ids}-${idx}`}
                      className="h-9 hover:bg-[#F5F5F7]/70"
                    >
                      <td className="py-1.5 px-4 font-mono text-[#86868B] tabular-nums">
                        {idx + 1}
                      </td>
                      <td className="py-1.5 px-4 font-mono text-[#6E6E73]">
                        {item.items_ids}
                      </td>
                      <td className="py-1.5 px-4 text-[#1D1D1F] font-medium">
                        {item.items_readable}
                      </td>
                      <td className="py-1.5 px-4 text-right font-mono text-[#6E6E73] tabular-nums">
                        {String(item.items_ids).split(',').filter(Boolean).length}
                      </td>
                      <td className="py-1.5 px-4 text-right font-mono text-[#0071E3] font-medium tabular-nums">
                        {item.freq.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'matrix' && (
            <div className="max-h-[420px] overflow-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="sticky top-0 bg-[#F5F5F7] border-b border-black/[0.06] text-[#6E6E73]">
                  <tr>
                    <th className="py-2.5 px-4 font-medium">
                      {t.results.matrixHeaders.runName}
                    </th>
                    <th className="py-2.5 px-4 font-medium">
                      {t.results.matrixHeaders.status}
                    </th>
                    <th className="py-2.5 px-4 text-right font-medium">
                      {t.results.matrixHeaders.minSupp}
                    </th>
                    <th className="py-2.5 px-4 text-right font-medium">
                      {t.results.matrixHeaders.minConf}
                    </th>
                    <th className="py-2.5 px-4 text-right font-medium">
                      {t.results.matrixHeaders.minItems}
                    </th>
                    <th className="py-2.5 px-4 text-right font-medium">
                      {t.results.matrixHeaders.itemsets}
                    </th>
                    <th className="py-2.5 px-4 text-right font-medium">
                      {t.results.matrixHeaders.rules}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.05]">
                  {dataset.tabelUtama.map((row) => (
                    <tr
                      key={row.run_name}
                      onClick={() => {
                        setSelectedRun(row.run_name);
                        setActiveTab('rules');
                      }}
                      className="h-9 hover:bg-[#F5F5F7]/70 cursor-pointer"
                    >
                      <td className="py-1.5 px-4 font-mono text-[#1D1D1F]">
                        {row.run_name}
                      </td>
                      <td className="py-1.5 px-4">
                        <span
                          className={
                            row.status === 'success'
                              ? 'text-[#1D7A74] font-medium'
                              : 'text-[#C93B3B] font-medium'
                          }
                        >
                          {row.status === 'success'
                            ? t.results.statusSuccess
                            : t.results.statusFailed}
                        </span>
                      </td>
                      <td className="py-1.5 px-4 text-right font-mono text-[#6E6E73] tabular-nums">
                        {row.min_support}
                      </td>
                      <td className="py-1.5 px-4 text-right font-mono text-[#6E6E73] tabular-nums">
                        {row.min_confidence}
                      </td>
                      <td className="py-1.5 px-4 text-right font-mono text-[#6E6E73] tabular-nums">
                        {row.min_items_per_basket}
                      </td>
                      <td className="py-1.5 px-4 text-right font-mono text-[#1D1D1F] tabular-nums">
                        {row.frequent_itemsets ?? '—'}
                      </td>
                      <td className="py-1.5 px-4 text-right font-mono text-[#0071E3] font-semibold tabular-nums">
                        {row.association_rules ?? '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
