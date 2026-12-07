import { ArrowUpRight, FileCode2, GitBranch } from 'lucide-react';
import { REPO_URL } from '../../data/projectContent';
import { useLanguage } from '../../i18n';

interface ConclusionSectionProps {
  onBackToTop: () => void;
}

export function ConclusionSection({ onBackToTop }: ConclusionSectionProps) {
  const { t } = useLanguage();

  return (
    <section id="conclusion" className="bg-[#F5F5F7] py-20 lg:py-28">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Editorial Summary */}
          <div className="lg:col-span-6 space-y-5">
            <div className="text-xs font-medium tracking-wide text-[#0071E3]">
              {t.conclusion.eyebrow}
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-[34px] text-[#1D1D1F] tracking-[-0.02em] leading-[1.15] [text-wrap:balance]">
              {t.conclusion.title}
            </h2>
            <p className="text-[15px] sm:text-base text-[#1D1D1F]/80 leading-[1.7]">
              {t.conclusion.paragraph1Part1}{' '}
              <span className="font-mono font-semibold text-[#1D1D1F] tabular-nums">
                275,889
              </span>{' '}
              {t.conclusion.paragraph1Part2}{' '}
              <span className="font-mono font-semibold text-[#0071E3]">
                min_support
              </span>{' '}
              {t.conclusion.paragraph1Part3}{' '}
              <span className="font-mono font-semibold text-[#1D1D1F]">
                min_items=2
              </span>
              {t.conclusion.paragraph1Part4}
            </p>
            <p className="text-sm text-[#6E6E73] leading-[1.7]">
              {t.conclusion.paragraph2}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0071E3] text-white text-sm font-medium hover:bg-[#0064CC] transition-colors whitespace-nowrap shrink-0 shadow-[0_6px_18px_rgba(0,113,227,0.22)]"
              >
                <GitBranch className="w-4 h-4" />
                <span>{t.conclusion.openGitHub}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onBackToTop}
                className="liquid-glass-subtle px-6 py-3 rounded-full text-[#1D1D1F] text-sm font-medium hover:bg-white/80 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {t.conclusion.backToTop}
              </button>
            </div>
          </div>

          {/* Repository Artifacts & Team Credits */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-black/[0.06] rounded-3xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.025)] space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-medium text-[#0071E3]">
                <FileCode2 className="w-4 h-4" />
                <span>{t.conclusion.artifactsTitle}</span>
              </div>
              <div className="divide-y divide-black/[0.06]">
                {t.conclusion.artifacts.map((art) => (
                  <div key={art.path} className="py-2.5 flex flex-col gap-0.5">
                    <a
                      href={`${REPO_URL}/blob/main/${art.path}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono font-medium text-[#0071E3] hover:underline inline-flex items-center gap-1 self-start"
                    >
                      <span>{art.path}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                    <span className="text-xs text-[#6E6E73]">{art.role}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-black/[0.06] rounded-3xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.025)] space-y-3">
              <div className="text-xs font-mono font-medium text-[#5E5CE6]">
                {t.conclusion.teamTitle}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs">
                {t.conclusion.team.map((member) => (
                  <div
                    key={`${member.no}-${member.name}`}
                    className="py-1.5 border-b border-black/[0.06] space-y-0.5"
                  >
                    <div className="font-semibold text-[#1D1D1F]">
                      <span className="font-mono text-[#86868B] mr-1.5">
                        {member.no}
                      </span>
                      {member.name}
                    </div>
                    <div className="text-[#6E6E73] leading-snug">
                      {member.responsibility}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Grounded Footer */}
        <footer className="pt-8 border-t border-black/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#6E6E73]">
          <span>{t.conclusion.footerLeft}</span>
          <span className="font-mono">{t.conclusion.footerRight}</span>
        </footer>
      </div>
    </section>
  );
}
