import { useLanguage } from '../../i18n';

export function OverviewSection() {
  const { t } = useLanguage();

  return (
    <section
      id="overview"
      className="border-b border-black/[0.06] bg-white py-20 lg:py-28"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Left Editorial Thesis */}
          <div className="lg:col-span-5 space-y-5">
            <div className="text-xs font-medium tracking-wide text-[#0071E3]">
              {t.overview.eyebrow}
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-[34px] text-[#1D1D1F] tracking-[-0.02em] leading-[1.15] [text-wrap:balance]">
              {t.overview.title}
            </h2>
            <p className="text-[15px] sm:text-base text-[#1D1D1F]/80 leading-[1.7]">
              {t.overview.leadParagraph}
            </p>
            <p className="text-sm text-[#6E6E73] leading-[1.7]">
              {t.overview.secondaryParagraphPrefix}{' '}
              <span className="text-[#1D1D1F] font-medium">
                Dunnhumby — The Complete Journey
              </span>
              {t.overview.secondaryParagraphSuffix}
            </p>
          </div>

          {/* Right Spacious Editorial Breakdown (Whitespace + Hairlines instead of heavy nested boxes) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
            {t.overview.pillars.map((pillar, idx) => (
              <div
                key={pillar.index}
                className="border-t border-black/[0.08] pt-5 space-y-2.5"
              >
                <div
                  className={`text-xs font-mono font-medium ${
                    idx % 2 === 0 ? 'text-[#0071E3]' : 'text-[#5E5CE6]'
                  }`}
                >
                  {pillar.index}
                </div>
                <h3 className="font-display text-lg font-semibold text-[#1D1D1F] tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#6E6E73] leading-[1.65]">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
