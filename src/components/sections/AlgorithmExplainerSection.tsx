import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TRANSACTION_PRESETS } from '../../data/sampleTransactions';
import { parseTransactionsInput, runFpGrowth } from '../../lib/fpgrowth';
import { useLanguage } from '../../i18n';

export function AlgorithmExplainerSection() {
  const [activeStepIdx, setActiveStepIdx] = useState(1);
  const miniPreset = TRANSACTION_PRESETS[1];
  const [simSupport, setSimSupport] = useState(0.2);
  const [simConfidence, setSimConfidence] = useState(0.5);
  const { t } = useLanguage();

  const simResult = useMemo(() => {
    const parsed = parseTransactionsInput(miniPreset.rawText);
    return runFpGrowth(parsed.baskets, {
      minSupport: simSupport,
      minConfidence: simConfidence,
      minItemsPerBasket: 1,
    });
  }, [miniPreset.rawText, simSupport, simConfidence]);

  const activeConcept =
    t.algorithm.steps[activeStepIdx] ?? t.algorithm.steps[0];

  return (
    <section
      id="algorithm"
      className="border-b border-black/[0.06] bg-[#F5F5F7] py-20 lg:py-28"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <div className="text-xs font-medium tracking-wide text-[#0071E3]">
              {t.algorithm.eyebrow}
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-[34px] text-[#1D1D1F] tracking-[-0.02em] leading-[1.15] [text-wrap:balance]">
              {t.algorithm.title}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#6E6E73] leading-relaxed">
              {t.algorithm.subtitle}
            </p>
          </div>
          <div className="text-xs font-mono text-[#6E6E73]">
            {t.algorithm.complexityNote}
          </div>
        </div>

        {/* Formula Trio on Solid Editorial White */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.algorithm.metrics.map((m, idx) => (
            <div
              key={m.badge}
              className="bg-white border border-black/[0.06] rounded-3xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.025)] space-y-2.5"
            >
              <div
                className={`text-xs font-mono font-medium ${
                  idx === 1 ? 'text-[#5E5CE6]' : 'text-[#0071E3]'
                }`}
              >
                {m.badge}
              </div>
              <div className="font-mono text-sm text-[#1D1D1F] font-semibold">
                {m.formula}
              </div>
              <p className="text-xs sm:text-[13px] text-[#6E6E73] leading-relaxed">
                {m.description}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Walkthrough + Live Mini FP-Growth Playground */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Conceptual Steps & FP-Tree Diagram */}
          <div className="lg:col-span-6 bg-white border border-black/[0.06] rounded-3xl p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-[#1D1D1F]">
                  {t.algorithm.walkthroughTitle}
                </h3>
                <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F5F5F7] border border-black/[0.06]">
                  {t.algorithm.steps.map((st, idx) => (
                    <button
                      key={st.step}
                      type="button"
                      onClick={() => setActiveStepIdx(idx)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer transition-all ${
                        activeStepIdx === idx
                          ? 'bg-white text-[#1D1D1F] shadow-sm font-semibold'
                          : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                      }`}
                    >
                      {st.step}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 sm:p-5 bg-[#F5F5F7] border border-black/[0.05] rounded-2xl space-y-2">
                <div className="text-xs font-mono font-semibold text-[#0071E3]">
                  {t.algorithm.stepPrefix} {activeConcept.step} · {activeConcept.title}
                </div>
                <p className="text-xs sm:text-sm text-[#1D1D1F] leading-relaxed">
                  {activeConcept.desc}
                </p>
                <div className="pt-2.5 border-t border-black/[0.06] text-xs font-mono text-[#5E5CE6] leading-relaxed">
                  {activeConcept.example}
                </div>
              </div>
            </div>

            {/* Conceptual SVG FP-Tree Prefix Compression Diagram */}
            <div>
              <div className="text-xs font-mono text-[#6E6E73] mb-2">
                {t.algorithm.diagramTitle}
              </div>
              <svg
                viewBox="0 0 520 210"
                className="w-full h-auto bg-[#F5F5F7] border border-black/[0.06] rounded-2xl select-none"
                role="img"
                aria-label={t.algorithm.diagramAria}
              >
                {/* Edges */}
                <line x1="260" y1="30" x2="130" y2="82" stroke="#0071E3" strokeWidth="1.8" />
                <line x1="260" y1="30" x2="260" y2="82" stroke="#AEAEB2" strokeWidth="1.5" />
                <line x1="260" y1="30" x2="395" y2="82" stroke="#5E5CE6" strokeWidth="1.8" />

                <line x1="130" y1="82" x2="70" y2="145" stroke="#0071E3" strokeWidth="1.5" />
                <line x1="130" y1="82" x2="185" y2="145" stroke="#0071E3" strokeWidth="1.5" />
                <line x1="260" y1="82" x2="260" y2="145" stroke="#AEAEB2" strokeWidth="1.5" />
                <line x1="395" y1="82" x2="395" y2="145" stroke="#5E5CE6" strokeWidth="1.8" />

                {/* Dotted node-link */}
                <path
                  d="M 185 145 Q 220 175 260 145"
                  fill="none"
                  stroke="#5E5CE6"
                  strokeWidth="1.3"
                  strokeDasharray="4 3"
                />

                {/* Root */}
                <rect x="218" y="14" width="84" height="26" rx="8" fill="#FFFFFF" stroke="#AEAEB2" />
                <text x="260" y="31" textAnchor="middle" className="fill-[#1D1D1F] text-[11px] font-mono font-medium">
                  ROOT (null)
                </text>

                {/* Level 1 */}
                <rect x="75" y="70" width="110" height="28" rx="8" fill="#E8F2FC" stroke="#0071E3" />
                <text x="130" y="88" textAnchor="middle" className="fill-[#005BB5] text-[11px] font-mono font-semibold">
                  BANANAS : 9
                </text>

                <rect x="215" y="70" width="90" height="28" rx="8" fill="#FFFFFF" stroke="#AEAEB2" />
                <text x="260" y="88" textAnchor="middle" className="fill-[#1D1D1F] text-[11px] font-mono font-medium">
                  MILK : 5
                </text>

                <rect x="338" y="70" width="118" height="28" rx="8" fill="#EFEFFD" stroke="#5E5CE6" />
                <text x="397" y="88" textAnchor="middle" className="fill-[#4341B5] text-[11px] font-mono font-semibold">
                  BURGER BUNS : 3
                </text>

                {/* Level 2 */}
                <rect x="16" y="135" width="110" height="28" rx="8" fill="#E8F2FC" stroke="#0071E3" />
                <text x="71" y="153" textAnchor="middle" className="fill-[#005BB5] text-[10px] font-mono font-semibold">
                  STRAWBERRIES:4
                </text>

                <rect x="140" y="135" width="88" height="28" rx="8" fill="#FFFFFF" stroke="#0071E3" />
                <text x="184" y="153" textAnchor="middle" className="fill-[#1D1D1F] text-[10px] font-mono font-medium">
                  MILK : 3
                </text>

                <rect x="236" y="135" width="76" height="28" rx="8" fill="#FFFFFF" stroke="#AEAEB2" />
                <text x="274" y="153" textAnchor="middle" className="fill-[#1D1D1F] text-[10px] font-mono font-medium">
                  EGGS : 3
                </text>

                <rect x="342" y="135" width="116" height="28" rx="8" fill="#EFEFFD" stroke="#5E5CE6" />
                <text x="400" y="153" textAnchor="middle" className="fill-[#4341B5] text-[10px] font-mono font-semibold">
                  HOT DOG BUNS:3
                </text>

                <text x="260" y="196" textAnchor="middle" className="fill-[#6E6E73] text-[10px] font-mono">
                  {t.algorithm.diagramFooter}
                </text>
              </svg>
            </div>
          </div>

          {/* Right: Interactive Mini FP-Growth Parameter Demonstration */}
          <div className="lg:col-span-6 bg-white border border-black/[0.06] rounded-3xl p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-5 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-base font-semibold text-[#1D1D1F]">
                    {t.algorithm.playgroundTitle}
                  </h3>
                  <p className="text-xs text-[#6E6E73] mt-0.5">
                    {t.algorithm.playgroundSubtitle}
                  </p>
                </div>
                <span className="text-xs font-mono font-semibold text-[#0071E3] tabular-nums shrink-0">
                  {simResult.rules.length} {t.algorithm.rulesCountSuffix}
                </span>
              </div>

              {/* Liquid Glass Parameter Bar */}
              <div className="liquid-glass-subtle rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="algo-min-support"
                    className="flex items-center justify-between text-xs text-[#1D1D1F] mb-2"
                  >
                    <span className="font-medium">{t.algorithm.minSupportLabel}</span>
                    <span className="font-mono font-semibold text-[#0071E3] tabular-nums">
                      {simSupport.toFixed(2)} (≥ {simResult.minSupportCount} {t.algorithm.basketsUnit})
                    </span>
                  </label>
                  <input
                    id="algo-min-support"
                    type="range"
                    min={0.1}
                    max={0.5}
                    step={0.05}
                    value={simSupport}
                    onChange={(e) => setSimSupport(Number(e.target.value))}
                    className="w-full accent-[#0071E3] cursor-pointer"
                  />
                </div>

                <div>
                  <label
                    htmlFor="algo-min-confidence"
                    className="flex items-center justify-between text-xs text-[#1D1D1F] mb-2"
                  >
                    <span className="font-medium">{t.algorithm.minConfidenceLabel}</span>
                    <span className="font-mono font-semibold text-[#5E5CE6] tabular-nums">
                      {(simConfidence * 100).toFixed(0)}%
                    </span>
                  </label>
                  <input
                    id="algo-min-confidence"
                    type="range"
                    min={0.2}
                    max={0.95}
                    step={0.05}
                    value={simConfidence}
                    onChange={(e) => setSimConfidence(Number(e.target.value))}
                    className="w-full accent-[#5E5CE6] cursor-pointer"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#6E6E73] tabular-nums">
                <span>
                  {t.algorithm.frequentItemsetsLabel}: {simResult.itemsets.length}
                </span>
                <span>
                  {t.algorithm.rulesPassingLabel}: {simResult.rules.length}
                </span>
                <span>
                  {t.algorithm.execLabel}: {simResult.timingMs.total.toFixed(2)} ms
                </span>
              </div>
            </div>

            <div className="max-h-64 overflow-y-auto border border-black/[0.08] rounded-2xl">
              {simResult.rules.length === 0 ? (
                <div className="p-6 text-center text-xs text-[#6E6E73]">
                  {t.algorithm.emptyStatePrefix} {simSupport.toFixed(2)}{' '}
                  {t.algorithm.emptyStateMiddle} {(simConfidence * 100).toFixed(0)}%.{' '}
                  {t.algorithm.emptyStateSuffix}
                </div>
              ) : (
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="sticky top-0 bg-[#F5F5F7] text-[#6E6E73] border-b border-black/[0.08]">
                    <tr>
                      <th className="py-2.5 px-3 font-medium">
                        {t.algorithm.tableHeaders.rule}
                      </th>
                      <th className="py-2.5 px-3 text-right font-medium">
                        {t.algorithm.tableHeaders.supp}
                      </th>
                      <th className="py-2.5 px-3 text-right font-medium">
                        {t.algorithm.tableHeaders.conf}
                      </th>
                      <th className="py-2.5 px-3 text-right font-medium">
                        {t.algorithm.tableHeaders.lift}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/[0.05]">
                    {simResult.rules.slice(0, 12).map((r) => (
                      <tr key={r.id} className="hover:bg-[#F5F5F7]/70 transition-colors">
                        <td className="py-2 px-3 text-[#1D1D1F]">
                          <span className="font-medium">{r.antecedentLabel}</span>{' '}
                          <ArrowRight className="w-3 h-3 text-[#86868B] inline mx-1" />
                          <span className="text-[#0071E3] font-medium">
                            {r.consequentLabel}
                          </span>
                        </td>
                        <td className="py-2 px-3 text-right font-mono text-[#6E6E73] tabular-nums">
                          {(r.support * 100).toFixed(1)}%
                        </td>
                        <td className="py-2 px-3 text-right font-mono text-[#1D1D1F] tabular-nums">
                          {(r.confidence * 100).toFixed(0)}%
                        </td>
                        <td className="py-2 px-3 text-right font-mono text-[#5E5CE6] font-semibold tabular-nums">
                          {r.lift.toFixed(2)}x
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
