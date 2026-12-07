import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import rawDataset from './data/repoExperiments.json';
import { LanguageProvider, useLanguage } from './i18n';
import type { RepoExperimentsDataset } from './types/experiments';
import { ShowcaseNav } from './components/ShowcaseNav';
import { HeroSection } from './components/sections/HeroSection';
import { OverviewSection } from './components/sections/OverviewSection';
import { DatasetExplorerSection } from './components/sections/DatasetExplorerSection';
import { PipelineWalkthroughSection } from './components/sections/PipelineWalkthroughSection';
import { AlgorithmExplainerSection } from './components/sections/AlgorithmExplainerSection';
import { InteractiveAnalyticsSection } from './components/sections/InteractiveAnalyticsSection';
import { ResultExplorerSection } from './components/sections/ResultExplorerSection';
import { BusinessInsightsSection } from './components/sections/BusinessInsightsSection';
import { TechnicalDeepDiveSection } from './components/sections/TechnicalDeepDiveSection';
import { ConclusionSection } from './components/sections/ConclusionSection';

function ShowcaseShell() {
  const dataset = useMemo(() => rawDataset as RepoExperimentsDataset, []);
  const [presentationMode, setPresentationMode] = useState(false);
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const { t } = useLanguage();

  const jumpToSection = useCallback(
    (sectionId: string, index: number) => {
      setActiveSectionIndex(index);
      if (presentationMode) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [presentationMode]
  );

  const togglePresentationMode = useCallback(() => {
    setPresentationMode((prev) => {
      const next = !prev;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return next;
    });
  }, []);

  const stepSection = useCallback(
    (delta: number) => {
      setActiveSectionIndex((prev) =>
        Math.max(0, Math.min(t.sections.length - 1, prev + delta))
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [t.sections.length]
  );

  // Track active section in normal scrolling mode
  useEffect(() => {
    if (presentationMode) return;

    const elements = t.sections
      .map((sec, idx) => ({
        el: document.getElementById(sec.id),
        idx,
      }))
      .filter((entry): entry is { el: HTMLElement; idx: number } => entry.el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const matched = elements.find((item) => item.el === entry.target);
            if (matched) {
              setActiveSectionIndex(matched.idx);
            }
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    elements.forEach(({ el }) => observer.observe(el));
    return () => observer.disconnect();
  }, [presentationMode, t.sections]);

  // Keyboard navigation in Presentation Mode
  useEffect(() => {
    if (!presentationMode) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        stepSection(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        stepSection(-1);
      } else if (e.key === 'Escape') {
        setPresentationMode(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [presentationMode, stepSection]);

  const activeMeta = t.sections[activeSectionIndex] ?? t.sections[0];

  const renderSectionByIndex = (idx: number) => {
    switch (idx) {
      case 0:
        return (
          <HeroSection
            onExploreAnalysis={() => jumpToSection('overview', 1)}
          />
        );
      case 1:
        return <OverviewSection />;
      case 2:
        return <DatasetExplorerSection />;
      case 3:
        return <PipelineWalkthroughSection />;
      case 4:
        return <AlgorithmExplainerSection />;
      case 5:
        return <InteractiveAnalyticsSection dataset={dataset} />;
      case 6:
        return <ResultExplorerSection dataset={dataset} />;
      case 7:
        return <BusinessInsightsSection dataset={dataset} />;
      case 8:
        return <TechnicalDeepDiveSection environment={dataset.environment} />;
      case 9:
        return (
          <ConclusionSection
            onBackToTop={() => jumpToSection('hero', 0)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] flex flex-col">
      <ShowcaseNav
        presentationMode={presentationMode}
        onTogglePresentation={togglePresentationMode}
        activeSectionIndex={activeSectionIndex}
        onJumpToSection={jumpToSection}
      />

      <main className={presentationMode ? 'flex-1 pb-28' : 'flex-1'}>
        {presentationMode ? (
          renderSectionByIndex(activeSectionIndex)
        ) : (
          <>
            <HeroSection
              onExploreAnalysis={() => jumpToSection('overview', 1)}
            />
            <OverviewSection />
            <DatasetExplorerSection />
            <PipelineWalkthroughSection />
            <AlgorithmExplainerSection />
            <InteractiveAnalyticsSection dataset={dataset} />
            <ResultExplorerSection dataset={dataset} />
            <BusinessInsightsSection dataset={dataset} />
            <TechnicalDeepDiveSection environment={dataset.environment} />
            <ConclusionSection
              onBackToTop={() => jumpToSection('hero', 0)}
            />
          </>
        )}
      </main>

      {/* Floating Liquid Glass Presenter Dock */}
      {presentationMode && (
        <aside
          aria-label={t.nav.presenterBarAria}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[min(94vw,680px)] liquid-glass rounded-2xl px-3.5 sm:px-4 py-2.5 flex items-center justify-between gap-3"
        >
          <button
            type="button"
            onClick={() => stepSection(-1)}
            disabled={activeSectionIndex === 0}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/85 border border-black/[0.08] text-xs font-medium text-[#1D1D1F] hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>{t.nav.prevSlide}</span>
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <label htmlFor="presenter-slide-select" className="sr-only">
              {t.nav.jumpSlideAria}
            </label>
            <select
              id="presenter-slide-select"
              value={activeSectionIndex}
              onChange={(e) => {
                setActiveSectionIndex(Number(e.target.value));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="h-8 px-3 bg-white border border-black/[0.08] rounded-full text-xs font-mono text-[#0071E3] font-medium focus:outline-none focus:ring-2 focus:ring-[#0071E3]/40 max-w-[230px] sm:max-w-xs truncate"
            >
              {t.sections.map((sec, idx) => (
                <option key={sec.id} value={idx}>
                  {sec.number} / 10 — {sec.title}
                </option>
              ))}
            </select>
            <span className="hidden sm:inline text-[11px] font-mono text-[#6E6E73] tabular-nums whitespace-nowrap">
              {activeMeta.shortLabel}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => stepSection(1)}
              disabled={activeSectionIndex === t.sections.length - 1}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0071E3] text-white text-xs font-medium hover:bg-[#0064CC] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{t.nav.nextSlide}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              aria-label={t.nav.exitPresenterAria}
              onClick={() => setPresentationMode(false)}
              className="p-1.5 rounded-full text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-black/[0.05] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </aside>
      )}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ShowcaseShell />
    </LanguageProvider>
  );
}
