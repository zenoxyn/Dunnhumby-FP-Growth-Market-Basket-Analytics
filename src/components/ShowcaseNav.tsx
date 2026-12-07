import { Menu, Presentation, X } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../i18n';

interface ShowcaseNavProps {
  presentationMode: boolean;
  onTogglePresentation: () => void;
  activeSectionIndex: number;
  onJumpToSection: (sectionId: string, index: number) => void;
}

export function ShowcaseNav({
  presentationMode,
  onTogglePresentation,
  activeSectionIndex,
  onJumpToSection,
}: ShowcaseNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const topNavLinks = [
    { id: 'overview', label: t.nav.links.overview, index: 1 },
    { id: 'dataset', label: t.nav.links.dataset, index: 2 },
    { id: 'pipeline', label: t.nav.links.pipeline, index: 3 },
    { id: 'analytics', label: t.nav.links.analytics, index: 5 },
    { id: 'insights', label: t.nav.links.insights, index: 7 },
  ];

  const activeSection = t.sections[activeSectionIndex] ?? t.sections[0];

  return (
    <header className="sticky top-2.5 z-40 px-3 sm:px-6 pointer-events-none">
      <div className="max-w-[1240px] mx-auto pointer-events-auto">
        <div className="liquid-glass rounded-2xl h-14 px-3.5 sm:px-5 flex items-center justify-between gap-2 sm:gap-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onJumpToSection('hero', 0);
            }}
            className="font-display font-semibold text-sm sm:text-[15px] tracking-tight text-[#1D1D1F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0071E3] rounded-md"
          >
            <span className="sm:hidden">{t.nav.brandCompact}</span>
            <span className="hidden sm:inline">{t.nav.brandFull}</span>
          </a>

          {/* Zone 2: Clean Typography Nav Links (or slide indicator in Presentation Mode) */}
          {!presentationMode ? (
            <nav
              aria-label={t.nav.primaryNavAria}
              className="hidden lg:flex items-center gap-7 text-[13px] font-medium"
            >
              {topNavLinks.map((link) => {
                const isCurrent =
                  activeSectionIndex === link.index ||
                  (link.id === 'analytics' && activeSectionIndex === 6);
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onJumpToSection(link.id, link.index);
                    }}
                    className={`whitespace-nowrap shrink-0 transition-colors py-1 relative ${
                      isCurrent
                        ? 'text-[#0071E3] font-semibold'
                        : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
          ) : (
            <div className="hidden md:flex items-center gap-2.5 text-xs font-mono text-[#6E6E73] tabular-nums">
              <span className="text-[#0071E3] font-semibold">
                {activeSection.number} / 10
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-sans text-[13px] font-medium text-[#1D1D1F]">
                {activeSection.title}
              </span>
            </div>
          )}

          {/* Zone 3: Language Switcher + Presentation CTA + Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <div
              role="group"
              aria-label={t.nav.languageSwitcherAria}
              className="inline-flex items-center p-0.5 rounded-full bg-[#E8E8ED]/80 border border-black/[0.06]"
            >
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                className={`px-2 sm:px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  language === 'en'
                    ? 'bg-white text-[#1D1D1F] shadow-sm'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('id')}
                aria-pressed={language === 'id'}
                className={`px-2 sm:px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  language === 'id'
                    ? 'bg-white text-[#1D1D1F] shadow-sm'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                ID
              </button>
            </div>

            <button
              type="button"
              aria-label={presentationMode ? t.nav.exitPresenter : t.nav.presentationMode}
              onClick={onTogglePresentation}
              className={`inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                presentationMode
                  ? 'bg-[#1D1D1F] text-white hover:bg-[#2C2C2E]'
                  : 'bg-[#0071E3] text-white hover:bg-[#0064CC]'
              }`}
            >
              <Presentation className="w-3.5 h-3.5" />
              <span className="sm:hidden">
                {presentationMode ? t.nav.exitCompact : t.nav.presentCompact}
              </span>
              <span className="hidden sm:inline">
                {presentationMode ? t.nav.exitPresenter : t.nav.presentationMode}
              </span>
            </button>

            {!presentationMode && (
              <button
                type="button"
                aria-label={mobileMenuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="p-2 rounded-full text-[#1D1D1F] hover:bg-black/[0.05] lg:hidden cursor-pointer transition-colors"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            )}
          </div>
        </div>

        {/* Frosted Mobile / Tablet Section Navigation Dropdown */}
        {mobileMenuOpen && !presentationMode && (
          <nav
            aria-label={t.nav.mobileNavAria}
            className="lg:hidden mt-2 liquid-glass rounded-2xl p-2.5 grid grid-cols-1 sm:grid-cols-2 gap-1"
          >
            {t.sections.map((sec, idx) => {
              const active = activeSectionIndex === idx;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    onJumpToSection(sec.id, idx);
                  }}
                  className={`flex items-center justify-between py-2 px-3 rounded-xl text-xs transition-colors ${
                    active
                      ? 'bg-[#0071E3]/10 text-[#0071E3] font-semibold'
                      : 'text-[#1D1D1F] hover:bg-black/[0.04]'
                  }`}
                >
                  <span>{sec.title}</span>
                  <span className="font-mono text-[11px] text-[#6E6E73]">{sec.number}</span>
                </a>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
