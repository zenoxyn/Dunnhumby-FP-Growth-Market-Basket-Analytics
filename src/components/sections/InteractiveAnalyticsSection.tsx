import { useState } from 'react';
import { useLanguage } from '../../i18n';
import type {
  AssociationRuleRow,
  RepoExperimentsDataset,
} from '../../types/experiments';

interface InteractiveAnalyticsSectionProps {
  dataset: RepoExperimentsDataset;
}

export function InteractiveAnalyticsSection({
  dataset,
}: InteractiveAnalyticsSectionProps) {
  const [scatterRun, setScatterRun] = useState<string>('exp_s0p0025_c0p20_r01');
  const [hoveredTradeIdx, setHoveredTradeIdx] = useState<number | null>(null);
  const [selectedRule, setSelectedRule] = useState<AssociationRuleRow | null>(
    () => dataset.runs['exp_s0p0025_c0p20_r01']?.rules[5] ?? null
  );
  const { t } = useLanguage();

  const tradeoffSorted = [...dataset.tradeoff].sort(
    (a, b) => b.min_support - a.min_support
  );
  const scatterRules = dataset.runs[scatterRun]?.rules ?? [];

  // Sensitivity rows
  const min1Run = dataset.tabelUtama.find((r) => r.run_name === 'exp_s0p005_c0p20_r01');
  const min1Qual = dataset.tabelKualitas.find(
    (r) => r.run_name === 'exp_s0p005_c0p20_r01'
  );
  const min2Run = dataset.tabelUtama.find(
    (r) => r.run_name === 'sens_s0p005_c0p20_min2_r01'
  );
  const min2Qual = dataset.tabelKualitas.find(
    (r) => r.run_name === 'sens_s0p005_c0p20_min2_r01'
  );

  // Tradeoff chart geometry
  const tW = 580;
  const tH = 240;
  const tPadL = 48;
  const tPadR = 48;
  const tPadT = 20;
  const tPadB = 42;
  const tPlotW = tW - tPadL - tPadR;
  const tPlotH = tH - tPadT - tPadB;
  const maxItemsets = Math.max(...tradeoffSorted.map((d) => d.itemsets_max), 10);
  const maxRules = Math.max(...tradeoffSorted.map((d) => d.rules_max), 10);
  const txPos = (i: number) =>
    tradeoffSorted.length <= 1
      ? tPadL + tPlotW / 2
      : tPadL + (i / (tradeoffSorted.length - 1)) * tPlotW;
  const tyItems = (v: number) => tPadT + tPlotH - (v / (maxItemsets * 1.1)) * tPlotH;
  const tyRules = (v: number) => tPadT + tPlotH - (v / (maxRules * 1.15)) * tPlotH;

  // Scatter chart geometry
  const sW = 580;
  const sH = 240;
  const sPadL = 48;
  const sPadR = 20;
  const sPadT = 20;
  const sPadB = 38;
  const sPlotW = sW - sPadL - sPadR;
  const sPlotH = sH - sPadT - sPadB;
  const confVals = scatterRules.map((r) => r.confidence * 100);
  const liftVals = scatterRules.map((r) => r.lift);
  const minConf = confVals.length
    ? Math.max(0, Math.floor(Math.min(...confVals) / 5) * 5 - 5)
    : 0;
  const maxConf = confVals.length
    ? Math.min(100, Math.ceil(Math.max(...confVals) / 5) * 5 + 5)
    : 60;
  const maxLift = liftVals.length ? Math.max(5, Math.ceil(Math.max(...liftVals) * 1.1)) : 38;
  const maxSupp = scatterRules.length
    ? Math.max(...scatterRules.map((r) => r.support), 0.001)
    : 0.01;
  const sxOf = (cPct: number) =>
    sPadL + ((cPct - minConf) / Math.max(1, maxConf - minConf)) * sPlotW;
  const syOf = (l: number) => sPadT + sPlotH - (l / maxLift) * sPlotH;

  const validTimingRows = dataset.tabelWaktu.filter(
    (r) => r.status === 'success' && r.wall_clock_median_seconds !== null
  );
  const maxWall = Math.max(
    ...validTimingRows.map((r) => r.wall_clock_median_seconds ?? 0),
    1
  );

  return (
    <section
      id="analytics"
      className="border-b border-black/[0.06] bg-white py-20 lg:py-28"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <div className="text-xs font-medium tracking-wide text-[#0071E3]">
              {t.analytics.eyebrow}
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-[34px] text-[#1D1D1F] tracking-[-0.02em] leading-[1.15] [text-wrap:balance]">
              {t.analytics.title}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#6E6E73] leading-relaxed">
              {t.analytics.subtitle}
            </p>
          </div>
          <div className="text-xs font-mono text-[#6E6E73] tabular-nums">
            {t.analytics.summaryBadge}
          </div>
        </div>

        {/* Row 1: Support Trade-off Curve + Confidence vs Lift Scatter */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Trade-off Line Chart */}
          <div className="bg-[#F5F5F7] border border-black/[0.06] rounded-3xl p-6 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-semibold text-[#1D1D1F]">
                  {t.analytics.tradeoffTitle}
                </h3>
                <p className="text-xs text-[#6E6E73] mt-0.5">
                  {t.analytics.tradeoffSubtitle}
                </p>
              </div>
              <div className="flex items-center gap-3 text-[11px] font-mono">
                <span className="text-[#0071E3] font-medium">
                  ● {t.analytics.legendItemsets}
                </span>
                <span className="text-[#5E5CE6] font-medium">
                  ● {t.analytics.legendRules}
                </span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-3 border border-black/[0.05]">
              <svg
                viewBox={`0 0 ${tW} ${tH}`}
                className="w-full h-auto overflow-visible select-none"
                role="img"
                aria-label={t.analytics.tradeoffAria}
              >
                {[0, 0.25, 0.5, 0.75, 1].map((step) => {
                  const y = tPadT + tPlotH * (1 - step);
                  return (
                    <g key={step}>
                      <line
                        x1={tPadL}
                        y1={y}
                        x2={tW - tPadR}
                        y2={y}
                        stroke="#E8E8ED"
                        strokeDasharray="3 3"
                      />
                      <text
                        x={tPadL - 8}
                        y={y + 4}
                        textAnchor="end"
                        className="fill-[#6E6E73] text-[10px] font-mono tabular-nums"
                      >
                        {Math.round(maxItemsets * 1.1 * step)}
                      </text>
                      <text
                        x={tW - tPadR + 8}
                        y={y + 4}
                        textAnchor="start"
                        className="fill-[#5E5CE6] text-[10px] font-mono tabular-nums"
                      >
                        {Math.round(maxRules * 1.15 * step)}
                      </text>
                    </g>
                  );
                })}

                <path
                  d={tradeoffSorted
                    .map(
                      (d, i) =>
                        `${i === 0 ? 'M' : 'L'} ${txPos(i)} ${tyItems(d.itemsets_max)}`
                    )
                    .join(' ')}
                  fill="none"
                  stroke="#0071E3"
                  strokeWidth={2.5}
                />
                <path
                  d={tradeoffSorted
                    .map(
                      (d, i) =>
                        `${i === 0 ? 'M' : 'L'} ${txPos(i)} ${tyRules(d.rules_max)}`
                    )
                    .join(' ')}
                  fill="none"
                  stroke="#5E5CE6"
                  strokeWidth={2.5}
                />

                {tradeoffSorted.map((d, i) => {
                  const cx = txPos(i);
                  const isHovered = hoveredTradeIdx === i;
                  return (
                    <g
                      key={d.min_support}
                      onMouseEnter={() => setHoveredTradeIdx(i)}
                      onMouseLeave={() => setHoveredTradeIdx(null)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={cx}
                        cy={tyItems(d.itemsets_max)}
                        r={isHovered ? 6 : 4.5}
                        fill="#0071E3"
                        stroke="#FFFFFF"
                        strokeWidth={2}
                      />
                      <circle
                        cx={cx}
                        cy={tyRules(d.rules_max)}
                        r={isHovered ? 6 : 4.5}
                        fill="#5E5CE6"
                        stroke="#FFFFFF"
                        strokeWidth={2}
                      />
                      <text
                        x={cx}
                        y={tH - 16}
                        textAnchor="middle"
                        className="fill-[#1D1D1F] text-[11px] font-mono"
                      >
                        s={d.min_support.toFixed(4)}
                      </text>
                      <text
                        x={cx}
                        y={tH - 3}
                        textAnchor="middle"
                        className="fill-[#6E6E73] text-[10px] font-mono"
                      >
                        {d.wall_med.toFixed(1)}
                        {t.analytics.medUnit}
                      </text>
                      <rect
                        x={cx - 40}
                        y={tPadT}
                        width={80}
                        height={tPlotH}
                        fill="transparent"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="pt-1 text-xs font-mono text-[#6E6E73] flex flex-wrap justify-between gap-2 tabular-nums">
              {hoveredTradeIdx !== null && tradeoffSorted[hoveredTradeIdx] ? (
                <>
                  <span className="text-[#0071E3] font-medium">
                    s={tradeoffSorted[hoveredTradeIdx].min_support} ·{' '}
                    {t.analytics.legendItemsets}:{' '}
                    {tradeoffSorted[hoveredTradeIdx].itemsets_max} ·{' '}
                    {t.analytics.legendRules}:{' '}
                    {tradeoffSorted[hoveredTradeIdx].rules_max}
                  </span>
                  <span className="text-[#5E5CE6] font-medium">
                    Max Lift {tradeoffSorted[hoveredTradeIdx].lift_max.toFixed(2)}x ·{' '}
                    {t.analytics.wallUnit}{' '}
                    {tradeoffSorted[hoveredTradeIdx].wall_med.toFixed(2)}s
                  </span>
                </>
              ) : (
                <>
                  <span>{t.analytics.tradeoffHoverPrompt}</span>
                  <span className="text-[#C93B3B] font-medium">
                    {t.analytics.tradeoffOomNote}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Rule Scatter Plot */}
          <div className="bg-[#F5F5F7] border border-black/[0.06] rounded-3xl p-6 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-semibold text-[#1D1D1F]">
                  {t.analytics.scatterTitle}
                </h3>
                <p className="text-xs text-[#6E6E73] mt-0.5">
                  {t.analytics.scatterSubtitlePrefix} {scatterRules.length}{' '}
                  {t.analytics.scatterSubtitleSuffix}
                </p>
              </div>

              <select
                aria-label={t.analytics.scatterSelectAria}
                value={scatterRun}
                onChange={(e) => {
                  setScatterRun(e.target.value);
                  setSelectedRule(dataset.runs[e.target.value]?.rules[0] ?? null);
                }}
                className="h-8 px-3 text-xs font-mono bg-white border border-black/[0.1] rounded-xl text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/40"
              >
                {t.analytics.scatterOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-white rounded-2xl p-3 border border-black/[0.05]">
              <svg
                viewBox={`0 0 ${sW} ${sH}`}
                className="w-full h-auto overflow-visible select-none"
                role="img"
                aria-label={t.analytics.scatterAria}
              >
                {[0, 0.25, 0.5, 0.75, 1].map((step) => {
                  const y = sPadT + sPlotH * (1 - step);
                  return (
                    <g key={step}>
                      <line
                        x1={sPadL}
                        y1={y}
                        x2={sW - sPadR}
                        y2={y}
                        stroke="#E8E8ED"
                        strokeDasharray="3 3"
                      />
                      <text
                        x={sPadL - 8}
                        y={y + 4}
                        textAnchor="end"
                        className="fill-[#6E6E73] text-[10px] font-mono tabular-nums"
                      >
                        {(maxLift * step).toFixed(0)}x
                      </text>
                    </g>
                  );
                })}

                {[0, 0.25, 0.5, 0.75, 1].map((step) => {
                  const tick = minConf + (maxConf - minConf) * step;
                  return (
                    <text
                      key={step}
                      x={sPadL + sPlotW * step}
                      y={sH - 14}
                      textAnchor="middle"
                      className="fill-[#6E6E73] text-[10px] font-mono tabular-nums"
                    >
                      {tick.toFixed(0)}%
                    </text>
                  );
                })}

                <text
                  x={sPadL + sPlotW / 2}
                  y={sH - 1}
                  textAnchor="middle"
                  className="fill-[#6E6E73] text-[10px] font-mono"
                >
                  {t.analytics.scatterXAxis}
                </text>

                {scatterRules.map((r, idx) => {
                  const cx = sxOf(r.confidence * 100);
                  const cy = syOf(r.lift);
                  const radius = 4 + (r.support / maxSupp) * 6.5;
                  const isSelected =
                    selectedRule?.antecedent_ids === r.antecedent_ids &&
                    selectedRule?.consequent_ids === r.consequent_ids;
                  const fill =
                    r.lift >= 10 ? '#C93B3B' : r.lift >= 4 ? '#5E5CE6' : '#0071E3';
                  return (
                    <circle
                      key={`${r.antecedent_ids}-${r.consequent_ids}-${idx}`}
                      cx={cx}
                      cy={cy}
                      r={isSelected ? radius + 2.5 : radius}
                      fill={fill}
                      fillOpacity={isSelected ? 1 : 0.72}
                      stroke={isSelected ? '#1D1D1F' : '#FFFFFF'}
                      strokeWidth={isSelected ? 2 : 1.2}
                      className="cursor-pointer"
                      onClick={() => setSelectedRule(r)}
                    />
                  );
                })}
              </svg>
            </div>

            {selectedRule ? (
              <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#1D1D1F] font-medium truncate max-w-sm">
                  {selectedRule.antecedent_readable} →{' '}
                  {selectedRule.consequent_readable}
                </span>
                <span className="font-mono text-[#0071E3] font-medium tabular-nums whitespace-nowrap">
                  Supp {(selectedRule.support * 100).toFixed(2)}% · Conf{' '}
                  {(selectedRule.confidence * 100).toFixed(1)}% · Lift{' '}
                  {selectedRule.lift.toFixed(2)}x
                </span>
              </div>
            ) : (
              <div className="pt-1 text-xs text-[#6E6E73]">
                {t.analytics.scatterEmptyPrompt}
              </div>
            )}
          </div>
        </div>

        {/* Row 2: Sensitivity Table + Stage Timing Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Sensitivity min_items=1 vs 2 */}
          <div className="lg:col-span-6 bg-[#F5F5F7] border border-black/[0.06] rounded-3xl p-6 sm:p-7 space-y-5">
            <div>
              <h3 className="font-display text-base font-semibold text-[#1D1D1F]">
                {t.analytics.sensitivityTitle}
              </h3>
              <p className="text-xs text-[#6E6E73] mt-0.5">
                {t.analytics.sensitivitySubtitle}
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-black/[0.06] overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-black/[0.06] text-[#6E6E73] font-medium bg-[#F5F5F7]/60">
                    <th className="py-2.5 px-3">{t.analytics.sensitivityHeaders.setting}</th>
                    <th className="py-2.5 px-2 text-right">{t.analytics.sensitivityHeaders.baskets}</th>
                    <th className="py-2.5 px-2 text-right">{t.analytics.sensitivityHeaders.itemsets}</th>
                    <th className="py-2.5 px-2 text-right">{t.analytics.sensitivityHeaders.rules}</th>
                    <th className="py-2.5 px-3 text-right">{t.analytics.sensitivityHeaders.maxLift}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.05] font-mono tabular-nums">
                  <tr className="h-11">
                    <td className="py-2 px-3 font-sans text-[#1D1D1F]">
                      {t.analytics.minItems1Label}
                    </td>
                    <td className="py-2 px-2 text-right text-[#6E6E73]">
                      {min1Run?.baskets_used?.toLocaleString() ?? '275,889'}
                    </td>
                    <td className="py-2 px-2 text-right text-[#1D1D1F] font-semibold">
                      {min1Run?.frequent_itemsets ?? 145}
                    </td>
                    <td className="py-2 px-2 text-right text-[#1D1D1F] font-semibold">
                      {min1Run?.association_rules ?? 22}
                    </td>
                    <td className="py-2 px-3 text-right text-[#0071E3] font-semibold">
                      {min1Qual?.lift_max?.toFixed(2) ?? '15.39'}x
                    </td>
                  </tr>
                  <tr className="h-11 bg-[#5E5CE6]/[0.05]">
                    <td className="py-2 px-3 font-sans text-[#4341B5] font-medium">
                      {t.analytics.minItems2Label}
                    </td>
                    <td className="py-2 px-2 text-right text-[#6E6E73]">
                      {min2Run?.baskets_used?.toLocaleString() ?? '215,519'}
                    </td>
                    <td className="py-2 px-2 text-right text-[#5E5CE6] font-semibold">
                      {min2Run?.frequent_itemsets ?? 202} (+39.3%)
                    </td>
                    <td className="py-2 px-2 text-right text-[#5E5CE6] font-semibold">
                      {min2Run?.association_rules ?? 30} (+36.4%)
                    </td>
                    <td className="py-2 px-3 text-right text-[#5E5CE6] font-semibold">
                      {min2Qual?.lift_max?.toFixed(2) ?? '12.20'}x
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Fruit-to-Bananas Mini Highlight */}
            <div className="pt-2 space-y-2.5">
              <div className="text-xs font-semibold text-[#1D1D1F]">
                {t.analytics.fruitHighlightTitle}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                {dataset.fruitBananas.slice(0, 4).map((fb, idx) => (
                  <div
                    key={`${fb.antecedent_readable}-${idx}`}
                    className="p-3 bg-white border border-black/[0.06] rounded-2xl flex items-center justify-between gap-2"
                  >
                    <span className="text-[#1D1D1F] leading-snug">
                      {fb.antecedent_readable}
                    </span>
                    <span className="font-mono text-[#0071E3] font-medium tabular-nums shrink-0">
                      {(fb.confidence * 100).toFixed(1)}% · {fb.lift.toFixed(2)}x
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Spark Stage Timing Breakdown */}
          <div className="lg:col-span-6 bg-[#F5F5F7] border border-black/[0.06] rounded-3xl p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-semibold text-[#1D1D1F]">
                  {t.analytics.timingTitle}
                </h3>
                <p className="text-xs text-[#6E6E73] mt-0.5">
                  {t.analytics.timingSubtitle}
                </p>
              </div>
              <div className="flex items-center gap-3 text-[11px] font-mono text-[#6E6E73]">
                <span>■ {t.analytics.legendPrep}</span>
                <span className="text-[#0071E3]">■ {t.analytics.legendFit}</span>
                <span className="text-[#1D7A74]">■ {t.analytics.legendLabelRules}</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-black/[0.06] p-4 space-y-3">
              {validTimingRows.map((row) => {
                const prep = Math.max(0, row.prepare_median_seconds ?? 0);
                const fit = Math.max(0, row.fit_median_seconds ?? 0);
                const lazy = Math.max(
                  0,
                  (row.labeling_median_seconds ?? 0) +
                    (row.collect_rules_median_seconds ?? 0)
                );
                const wall = row.wall_clock_median_seconds ?? 0;
                const sum = Math.max(prep + fit + lazy, 0.01);
                const scale = (wall / maxWall) * 100;

                return (
                  <div
                    key={`${row.min_support}-${row.min_confidence}-${row.min_items_per_basket}`}
                    className="grid grid-cols-12 items-center gap-2 text-xs"
                  >
                    <div className="col-span-4 font-mono text-[#1D1D1F] truncate tabular-nums">
                      s={row.min_support} c={row.min_confidence}{' '}
                      {row.min_items_per_basket === 2 ? 'min2' : ''}
                    </div>
                    <div className="col-span-6 h-3.5 bg-[#E8E8ED] rounded-full overflow-hidden flex">
                      <div
                        style={{ width: `${(prep / sum) * scale}%` }}
                        className="h-full bg-[#8E8E93]"
                        title={`${t.analytics.tooltipPrep}: ${prep.toFixed(2)}s`}
                      />
                      <div
                        style={{ width: `${(fit / sum) * scale}%` }}
                        className="h-full bg-[#0071E3]"
                        title={`${t.analytics.tooltipFit}: ${fit.toFixed(2)}s`}
                      />
                      <div
                        style={{ width: `${(lazy / sum) * scale}%` }}
                        className="h-full bg-[#1D7A74]"
                        title={`${t.analytics.tooltipLazy}: ${lazy.toFixed(2)}s`}
                      />
                    </div>
                    <div className="col-span-2 text-right font-mono text-[#1D1D1F] font-medium tabular-nums">
                      {wall.toFixed(1)}s
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
