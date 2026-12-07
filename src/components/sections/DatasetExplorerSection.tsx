import { useState } from 'react';
import {
  DATASET_VERIFIED_METRICS,
  TOP_BASELINE_PRODUCTS,
} from '../../data/projectContent';
import { useLanguage } from '../../i18n';

export function DatasetExplorerSection() {
  const [selectedSampleIdx, setSelectedSampleIdx] = useState(0);
  const { t } = useLanguage();

  const maxFreq = TOP_BASELINE_PRODUCTS[0].freq;
  const activeSample =
    t.dataset.cases[selectedSampleIdx] ?? t.dataset.cases[0];

  const multiPct = (
    (DATASET_VERIFIED_METRICS.multiItemBaskets /
      DATASET_VERIFIED_METRICS.totalBaskets) *
    100
  ).toFixed(2);

  return (
    <section
      id="dataset"
      className="border-b border-black/[0.06] bg-[#F5F5F7] py-20 lg:py-28"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <div className="text-xs font-medium tracking-wide text-[#0071E3]">
              {t.dataset.eyebrow}
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-[34px] text-[#1D1D1F] tracking-[-0.02em] leading-[1.15] [text-wrap:balance]">
              {t.dataset.title}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#6E6E73] leading-relaxed">
              {t.dataset.subtitle}
            </p>
          </div>
          <div className="text-xs font-mono text-[#6E6E73] tabular-nums">
            {t.dataset.integrityBadge}
          </div>
        </div>

        {/* Basket Composition Visual Bar */}
        <div className="bg-white border border-black/[0.06] rounded-3xl p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-base font-semibold text-[#1D1D1F]">
                {t.dataset.compositionTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#6E6E73] mt-0.5">
                {t.dataset.compositionSubtitle}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-xs font-mono tabular-nums">
              <span className="text-[#0071E3] font-medium">
                {t.dataset.multiItemLabel}:{' '}
                {DATASET_VERIFIED_METRICS.multiItemBaskets.toLocaleString()} ({multiPct}%)
              </span>
              <span className="text-[#5E5CE6] font-medium">
                {t.dataset.singleItemLabel}:{' '}
                {DATASET_VERIFIED_METRICS.singleItemBaskets.toLocaleString()} (
                {DATASET_VERIFIED_METRICS.singleItemPct}%)
              </span>
            </div>
          </div>

          <div
            className="h-5 w-full rounded-full overflow-hidden bg-[#E8E8ED] flex"
            role="img"
            aria-label={t.dataset.compositionAria}
          >
            <div
              style={{ width: `${multiPct}%` }}
              className="h-full bg-[#0071E3] border-r-2 border-white"
              title={`${t.dataset.multiItemLabel}: 215,519 (${multiPct}%)`}
            />
            <div
              style={{ width: `${DATASET_VERIFIED_METRICS.singleItemPct}%` }}
              className="h-full bg-[#5E5CE6]"
              title={`${t.dataset.singleItemLabel}: 60,370 (${DATASET_VERIFIED_METRICS.singleItemPct}%)`}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-3 border-t border-black/[0.06] text-xs">
            <div>
              <div className="text-[#6E6E73]">{t.dataset.stats.households}</div>
              <div className="font-mono text-sm text-[#1D1D1F] font-semibold tabular-nums mt-1">
                {DATASET_VERIFIED_METRICS.households.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-[#6E6E73]">{t.dataset.stats.medianBasketSize}</div>
              <div className="font-mono text-sm text-[#1D1D1F] font-semibold tabular-nums mt-1">
                {t.dataset.stats.medianBasketValue}
              </div>
            </div>
            <div>
              <div className="text-[#6E6E73]">{t.dataset.stats.basketKey}</div>
              <div className="font-mono text-[13px] text-[#1D1D1F] mt-1 truncate">
                (household, BASKET_ID, DAY)
              </div>
            </div>
            <div>
              <div className="text-[#6E6E73]">{t.dataset.stats.itemGranularity}</div>
              <div className="font-mono text-[13px] text-[#1D1D1F] mt-1">
                {t.dataset.stats.itemGranularityValue}
              </div>
            </div>
          </div>
        </div>

        {/* Two-Column: Top 10 Products + Schema Transformation Example */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 min-w-0 bg-white border border-black/[0.06] rounded-3xl p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="font-display text-base font-semibold text-[#1D1D1F]">
                  {t.dataset.topProductsTitle}
                </h3>
                <p className="text-xs text-[#6E6E73] mt-0.5">
                  {t.dataset.topProductsSubtitle}
                </p>
              </div>
              <span className="text-xs font-mono text-[#6E6E73] tabular-nums shrink-0">
                N = 275,889
              </span>
            </div>

            <div className="space-y-3.5 pt-1">
              {TOP_BASELINE_PRODUCTS.map((prod) => {
                const pctOfTop = (prod.freq / maxFreq) * 100;
                const supportPct = ((prod.freq / 275889) * 100).toFixed(2);
                return (
                  <div key={prod.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs gap-2 min-w-0">
                      <span className="text-[#1D1D1F] font-medium truncate min-w-0">
                        <span className="font-mono text-[#86868B] mr-2">
                          {prod.id}
                        </span>
                        {prod.name}
                      </span>
                      <span className="font-mono text-[#0071E3] font-medium tabular-nums shrink-0">
                        {prod.freq.toLocaleString()}{' '}
                        <span className="text-[#6E6E73]">({supportPct}%)</span>
                      </span>
                    </div>
                    <div className="h-2 w-full bg-[#E8E8ED] rounded-full overflow-hidden">
                      <div
                        style={{ width: `${pctOfTop}%` }}
                        className="h-full bg-[#0071E3]/85 rounded-full"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0 bg-white border border-black/[0.06] rounded-3xl p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-base font-semibold text-[#1D1D1F]">
                  {t.dataset.schemaExampleTitle}
                </h3>
                <p className="text-xs text-[#6E6E73] mt-0.5">
                  {t.dataset.schemaExampleSubtitle}
                </p>
              </div>

              {/* Liquid Glass Case Segmented Selector */}
              <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F5F5F7] border border-black/[0.06]">
                {t.dataset.cases.map((sample, idx) => (
                  <button
                    key={sample.label}
                    type="button"
                    onClick={() => setSelectedSampleIdx(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      selectedSampleIdx === idx
                        ? 'bg-white text-[#1D1D1F] shadow-sm font-semibold'
                        : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`}
                  >
                    {sample.label}
                  </button>
                ))}
              </div>

              <div className="space-y-3 pt-1">
                <div className="text-xs font-semibold text-[#1D1D1F]">
                  {activeSample.title}
                </div>

                <div className="overflow-x-auto border border-black/[0.08] rounded-xl">
                  <table className="w-full text-left text-[11px] font-mono border-collapse">
                    <thead>
                      <tr className="bg-[#F5F5F7] text-[#6E6E73] border-b border-black/[0.08]">
                        <th className="py-2 px-3">{t.dataset.tableHeaders.productId}</th>
                        <th className="py-2 px-3">{t.dataset.tableHeaders.commodityDesc}</th>
                        <th className="py-2 px-3 text-right">{t.dataset.tableHeaders.qty}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/[0.05] text-[#1D1D1F]">
                      {activeSample.rawRows.map((row, idx) => (
                        <tr key={idx}>
                          <td className="py-2 px-3 text-[#0071E3] font-medium">
                            {row.productId}
                          </td>
                          <td className="py-2 px-3 font-sans">{row.desc}</td>
                          <td
                            className={`py-2 px-3 text-right tabular-nums font-medium ${
                              row.qty === 0 ? 'text-[#C93B3B]' : 'text-[#1D1D1F]'
                            }`}
                          >
                            {row.qty}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#F5F5F7] border border-black/[0.06] rounded-2xl space-y-1.5">
              <div className="text-[11px] font-mono text-[#6E6E73]">
                {t.dataset.parquetOutputLabel}
              </div>
              <div className="text-xs font-mono text-[#0071E3] font-semibold">
                items = [{activeSample.outputItems.map((x) => `"${x}"`).join(', ')}]
              </div>
              <p className="text-xs text-[#6E6E73] pt-1 leading-relaxed">
                {activeSample.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
