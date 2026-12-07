import { useState } from 'react';
import { ArrowRight, Code2, Info } from 'lucide-react';
import { useLanguage } from '../../i18n';

export function PipelineWalkthroughSection() {
  const { t } = useLanguage();
  const stages = t.pipeline.stages;
  const [activeStageId, setActiveStageId] = useState<string>(stages[3].id);
  const activeStage = stages.find((s) => s.id === activeStageId) ?? stages[0];

  return (
    <section
      id="pipeline"
      className="border-b border-white/[0.08] bg-[#1D1D1F] text-[#F5F5F7] py-20 lg:py-28"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <div className="text-xs font-medium tracking-wide text-[#70B5FF]">
              {t.pipeline.eyebrow}
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-[34px] text-white tracking-[-0.02em] leading-[1.15] [text-wrap:balance]">
              {t.pipeline.title}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#A1A1A6] leading-relaxed">
              {t.pipeline.subtitle}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#A1A1A6]">
            <Info className="w-3.5 h-3.5 text-[#70B5FF] shrink-0" />
            <span>{t.pipeline.workflowNote}</span>
          </div>
        </div>

        {/* Smoked Dark Liquid Glass Stage Selector Rail */}
        <div
          role="tablist"
          aria-label={t.pipeline.tablistAria}
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5"
        >
          {stages.map((stage) => {
            const isSelected = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveStageId(stage.id)}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2.5 ${
                  isSelected
                    ? 'bg-white text-[#1D1D1F] border-white shadow-[0_8px_24px_rgba(0,0,0,0.3)]'
                    : 'liquid-glass-dark text-[#D1D1D6] hover:bg-[#3A3A3C]/70 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span
                    className={
                      isSelected
                        ? 'text-[#0071E3] font-semibold'
                        : 'text-[#A1A1A6]'
                    }
                  >
                    {stage.step}
                  </span>
                  <ArrowRight
                    className={`w-3 h-3 ${
                      isSelected ? 'text-[#0071E3]' : 'text-[#8E8E93]'
                    }`}
                  />
                </div>
                <div className="text-[11.5px] font-semibold leading-snug">
                  {stage.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Inspector Panel (Solid Charcoal Surface for Long-Form Readability) */}
        <div className="bg-[#2C2C2E] border border-white/[0.08] rounded-3xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 shadow-[0_16px_40px_rgba(0,0,0,0.28)]">
          <div className="lg:col-span-7 min-w-0 space-y-6">
            <div className="space-y-1.5">
              <div className="text-xs font-mono text-[#70B5FF]">
                {t.pipeline.stagePrefix} {activeStage.step} · {activeStage.technology}
              </div>
              <h3 className="font-display font-bold text-2xl text-white tracking-tight">
                {activeStage.title}
              </h3>
            </div>

            <div className="space-y-5 text-sm">
              <div>
                <h4 className="text-xs font-mono text-[#A1A1A6] mb-1.5">
                  {t.pipeline.whatHappens}
                </h4>
                <p className="text-[#F5F5F7] leading-[1.7]">
                  {activeStage.summary}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono text-[#A1A1A6] mb-1.5">
                  {t.pipeline.whyNecessary}
                </h4>
                <p className="text-[#D1D1D6] leading-[1.7]">
                  {activeStage.whyNecessary}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono text-[#A1A1A6] mb-2">
                  {t.pipeline.technicalDecisions}
                </h4>
                <ul className="space-y-2 text-[#D1D1D6] list-disc pl-4">
                  {activeStage.technicalDecisions.map((dec) => (
                    <li key={dec} className="leading-[1.65]">
                      {dec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0 space-y-4">
            <div className="bg-[#1D1D1F] border border-white/[0.08] rounded-2xl p-4 space-y-3 text-xs">
              <div>
                <div className="font-mono text-[#A1A1A6]">
                  {t.pipeline.inputArtifact}
                </div>
                <div className="font-mono text-[#F5F5F7] mt-1 break-words leading-relaxed">
                  {activeStage.inputExample}
                </div>
              </div>
              <div className="pt-3 border-t border-white/[0.08]">
                <div className="font-mono text-[#A1A1A6]">
                  {t.pipeline.outputArtifact}
                </div>
                <div className="font-mono text-[#70B5FF] mt-1 break-words leading-relaxed">
                  {activeStage.outputExample}
                </div>
              </div>
            </div>

            <div className="bg-[#161618] border border-white/[0.08] rounded-2xl overflow-hidden">
              <div className="px-4 py-2.5 border-b border-white/[0.08] flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-mono text-[#F5F5F7]">
                  <Code2 className="w-3.5 h-3.5 text-[#A7A5FF]" />
                  {activeStage.codeFile}
                </span>
                <span className="font-mono text-[11px] text-[#A1A1A6]">
                  {t.pipeline.repoSourceLabel}
                </span>
              </div>
              <pre className="p-4 text-xs font-mono text-[#E5E5EA] overflow-x-auto leading-relaxed">
                <code>{activeStage.codeSnippet}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
