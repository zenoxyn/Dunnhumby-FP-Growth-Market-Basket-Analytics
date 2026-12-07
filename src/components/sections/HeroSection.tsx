import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ExternalLink } from 'lucide-react';
import { REPO_URL } from '../../data/projectContent';
import { useLanguage } from '../../i18n';

interface HeroSectionProps {
  onExploreAnalysis: () => void;
}

interface NetworkNode {
  id: string;
  label: string;
  short: string;
  x: number;
  y: number;
  r: number;
  group: 'anchor' | 'produce' | 'dairy' | 'meal' | 'beverage';
  basketCount: string;
  countKind: 'basket' | 'coocc';
}

interface NetworkEdge {
  source: string;
  target: string;
  lift: string;
}

const HERO_NODES: NetworkNode[] = [
  {
    id: 'bananas',
    label: '1082185 · BANANAS',
    short: 'Bananas',
    x: 245,
    y: 175,
    r: 28,
    group: 'anchor',
    basketCount: '29,757 (10.79%)',
    countKind: 'basket',
  },
  {
    id: 'strawberries',
    label: '1127831 · STRAWBERRIES',
    short: 'Strawberries',
    x: 115,
    y: 80,
    r: 18,
    group: 'produce',
    basketCount: '5,265',
    countKind: 'basket',
  },
  {
    id: 'apples',
    label: '901062 · APPLES GALA',
    short: 'Apples Gala',
    x: 245,
    y: 52,
    r: 16,
    group: 'produce',
    basketCount: '2,135+',
    countKind: 'basket',
  },
  {
    id: 'grapes',
    label: '866211 · GRAPES WHITE',
    short: 'White Grapes',
    x: 82,
    y: 195,
    r: 16,
    group: 'produce',
    basketCount: '1,644',
    countKind: 'coocc',
  },
  {
    id: 'carrots',
    label: '961554 · CARROTS MINI',
    short: 'Mini Carrots',
    x: 135,
    y: 288,
    r: 15,
    group: 'produce',
    basketCount: '1,895',
    countKind: 'coocc',
  },
  {
    id: 'milk',
    label: '995242 · FLUID MILK WHITE',
    short: 'White Milk',
    x: 382,
    y: 132,
    r: 20,
    group: 'dairy',
    basketCount: '12,528',
    countKind: 'basket',
  },
  {
    id: 'chocmilk',
    label: '908531 · CHOCOLATE MILK',
    short: 'Choc. Milk',
    x: 478,
    y: 72,
    r: 15,
    group: 'dairy',
    basketCount: '5,023',
    countKind: 'basket',
  },
  {
    id: 'hambuns',
    label: '826249 · HAMBURGER BUNS',
    short: 'Burger Buns',
    x: 355,
    y: 274,
    r: 17,
    group: 'meal',
    basketCount: '5,502',
    countKind: 'basket',
  },
  {
    id: 'hotdogbuns',
    label: '1098066 · HOT DOG BUNS',
    short: 'Hot Dog Buns',
    x: 478,
    y: 292,
    r: 17,
    group: 'meal',
    basketCount: '5,035',
    countKind: 'basket',
  },
  {
    id: 'soda',
    label: '5569230 · SOFT DRINKS 12/15PK',
    short: 'Soft Drinks',
    x: 482,
    y: 198,
    r: 15,
    group: 'beverage',
    basketCount: '976',
    countKind: 'coocc',
  },
];

const HERO_EDGES: NetworkEdge[] = [
  { source: 'apples', target: 'bananas', lift: '4.75x' },
  { source: 'strawberries', target: 'bananas', lift: '4.13x' },
  { source: 'grapes', target: 'bananas', lift: '4.19x' },
  { source: 'carrots', target: 'bananas', lift: '3.66x' },
  { source: 'milk', target: 'bananas', lift: '2.21x' },
  { source: 'chocmilk', target: 'milk', lift: '6.83x' },
  { source: 'hambuns', target: 'hotdogbuns', lift: '15.39x' },
  { source: 'hambuns', target: 'bananas', lift: '2.17x' },
  { source: 'soda', target: 'bananas', lift: '1.87x' },
];

const TECH_LIST = [
  'Apache Spark 3.5.6',
  'Hadoop HDFS 3.4.3',
  'PySpark MLlib (FP-Growth)',
  'Docker Compose',
  'Python 3.8',
  'Jupyter Evaluation',
];

export function HeroSection({ onExploreAnalysis }: HeroSectionProps) {
  const [hoveredNodeId, setHoveredNodeId] = useState<string>('bananas');
  const { t } = useLanguage();

  const activeNode =
    HERO_NODES.find((n) => n.id === hoveredNodeId) ?? HERO_NODES[0];
  const connectedEdges = HERO_EDGES.filter(
    (e) => e.source === activeNode.id || e.target === activeNode.id
  );

  const countSuffix =
    activeNode.countKind === 'basket'
      ? t.hero.nodeBasketSuffix
      : t.hero.nodeCoOccSuffix;

  const activeAssocLabel =
    connectedEdges.length === 1
      ? t.hero.activeAssociationsSingular
      : t.hero.activeAssociationsPlural.replace(
          '{count}',
          String(connectedEdges.length)
        );

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-black/[0.06] bg-[#F5F5F7] bg-apple-ambient"
    >
      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="text-xs font-medium tracking-wide text-[#0071E3]">
              {t.hero.eyebrow}
            </div>

            <h1 className="font-display font-bold text-[#1D1D1F] tracking-[-0.03em] leading-[1.06] text-[clamp(2.35rem,4.6vw,3.85rem)] [text-wrap:balance]">
              {t.hero.title}
            </h1>

            <p className="text-base sm:text-[17px] text-[#6E6E73] leading-[1.65] max-w-xl">
              {t.hero.descriptionPrefix}{' '}
              <span className="font-mono text-[#1D1D1F] font-semibold tabular-nums">
                275,889
              </span>{' '}
              {t.hero.descriptionMiddle}{' '}
              <span className="font-mono text-[#1D1D1F] font-semibold tabular-nums">
                92,015
              </span>{' '}
              {t.hero.descriptionSuffix}
            </p>

            {/* Unboxed Technology Metadata Strip */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-mono text-[#6E6E73] pt-1">
              {TECH_LIST.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2.5">
                  <span className="text-[#1D1D1F]/80">{tech}</span>
                  {idx < TECH_LIST.length - 1 && (
                    <span className="text-[#86868B]/60" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={onExploreAnalysis}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0071E3] text-white text-sm font-medium hover:bg-[#0064CC] transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-[0_6px_18px_rgba(0,113,227,0.24)]"
              >
                <span>{t.hero.ctaExplore}</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-subtle inline-flex items-center gap-2 px-6 py-3 rounded-full text-[#1D1D1F] text-sm font-medium hover:bg-white/80 transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.hero.ctaGitHub}</span>
                <ExternalLink className="w-4 h-4 text-[#6E6E73]" />
              </a>
            </div>
          </motion.div>

          {/* Right Liquid Glass Association Network Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 liquid-glass rounded-3xl p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-black/[0.06]">
              <div>
                <div className="text-[13px] font-semibold text-[#1D1D1F]">
                  {t.hero.networkTitle}
                </div>
                <div className="text-[11px] font-mono text-[#6E6E73] mt-0.5">
                  {t.hero.networkSubtitle}
                </div>
              </div>
              <span className="text-xs font-mono font-medium text-[#0071E3] tabular-nums whitespace-nowrap shrink-0">
                54 {t.hero.rulesCountSuffix}
              </span>
            </div>

            <svg
              viewBox="0 0 560 345"
              className="w-full h-auto mt-2 select-none"
              role="img"
              aria-label={t.hero.networkAriaLabel}
            >
              {HERO_EDGES.map((edge, idx) => {
                const s = HERO_NODES.find((n) => n.id === edge.source)!;
                const tNode = HERO_NODES.find((n) => n.id === edge.target)!;
                const highlighted =
                  edge.source === activeNode.id || edge.target === activeNode.id;
                const isHighLift = edge.lift.includes('15.39');
                return (
                  <g key={`${edge.source}-${edge.target}-${idx}`}>
                    <line
                      x1={s.x}
                      y1={s.y}
                      x2={tNode.x}
                      y2={tNode.y}
                      stroke={
                        highlighted
                          ? isHighLift
                            ? '#5E5CE6'
                            : '#0071E3'
                          : '#D2D2D7'
                      }
                      strokeWidth={highlighted ? 2.2 : 1.2}
                      strokeOpacity={highlighted ? 0.9 : 0.75}
                    />
                    {highlighted && (
                      <g>
                        <rect
                          x={(s.x + tNode.x) / 2 - 20}
                          y={(s.y + tNode.y) / 2 - 17}
                          width="40"
                          height="16"
                          rx="5"
                          fill="#FFFFFF"
                          fillOpacity="0.92"
                        />
                        <text
                          x={(s.x + tNode.x) / 2}
                          y={(s.y + tNode.y) / 2 - 5}
                          textAnchor="middle"
                          className={`text-[10px] font-mono font-semibold ${
                            isHighLift ? 'fill-[#5E5CE6]' : 'fill-[#0071E3]'
                          }`}
                        >
                          {edge.lift}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {HERO_NODES.map((node) => {
                const isActive = node.id === activeNode.id;
                const isConnected = connectedEdges.some(
                  (e) => e.source === node.id || e.target === node.id
                );
                const nodeFill =
                  node.group === 'anchor'
                    ? '#E8F2FC'
                    : node.group === 'meal' || node.group === 'beverage'
                    ? '#EFEFFD'
                    : '#F5F5F7';
                const strokeColor = isActive
                  ? '#1D1D1F'
                  : isConnected
                  ? node.group === 'meal'
                    ? '#5E5CE6'
                    : '#0071E3'
                  : '#AEAEB2';

                return (
                  <g
                    key={node.id}
                    onMouseEnter={() => setHoveredNodeId(node.id)}
                    onClick={() => setHoveredNodeId(node.id)}
                    className="cursor-pointer"
                  >
                    <circle cx={node.x} cy={node.y} r={node.r} fill="#FFFFFF" />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={node.r}
                      fill={nodeFill}
                      stroke={strokeColor}
                      strokeWidth={isActive ? 2.4 : 1.4}
                    />
                    <text
                      x={node.x}
                      y={node.id === 'apples' ? node.y - node.r - 8 : node.y + node.r + 15}
                      textAnchor="middle"
                      className={`text-[11px] font-medium ${
                        isActive ? 'fill-[#1D1D1F] font-semibold' : 'fill-[#6E6E73]'
                      }`}
                    >
                      {node.short}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="mt-2 pt-3 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <span className="font-mono text-[#0071E3] font-semibold">
                  {activeNode.label}
                </span>
                <span className="text-[#6E6E73] ml-2 font-mono tabular-nums">
                  ({activeNode.basketCount} {countSuffix})
                </span>
              </div>
              <span className="font-mono text-[#6E6E73] tabular-nums">
                {activeAssocLabel}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Verified Benchmark Strip Below Hero Split */}
        <div className="mt-16 pt-10 border-t border-black/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="text-xs font-medium text-[#6E6E73]">
              {t.hero.metrics.basketsLabel}
            </div>
            <div className="mt-1.5 text-2xl sm:text-3xl font-display font-bold text-[#1D1D1F] tabular-nums tracking-tight">
              275,889
            </div>
            <div className="mt-1 text-xs text-[#6E6E73] font-mono">
              {t.hero.metrics.basketsSub}
            </div>
          </div>

          <div>
            <div className="text-xs font-medium text-[#6E6E73]">
              {t.hero.metrics.skusLabel}
            </div>
            <div className="mt-1.5 text-2xl sm:text-3xl font-display font-bold text-[#1D1D1F] tabular-nums tracking-tight">
              92,015
            </div>
            <div className="mt-1 text-xs text-[#6E6E73] font-mono">
              {t.hero.metrics.skusSub}
            </div>
          </div>

          <div>
            <div className="text-xs font-medium text-[#6E6E73]">
              {t.hero.metrics.runsLabel}
            </div>
            <div className="mt-1.5 text-2xl sm:text-3xl font-display font-bold text-[#0071E3] tabular-nums tracking-tight">
              24{' '}
              <span className="text-sm font-sans font-normal text-[#6E6E73]">
                {t.hero.metrics.runsStatusNote}
              </span>
            </div>
            <div className="mt-1 text-xs text-[#6E6E73] font-mono">
              {t.hero.metrics.runsSub}
            </div>
          </div>

          <div>
            <div className="text-xs font-medium text-[#6E6E73]">
              {t.hero.metrics.rulesLabel}
            </div>
            <div className="mt-1.5 text-2xl sm:text-3xl font-display font-bold text-[#5E5CE6] tabular-nums tracking-tight">
              54{' '}
              <span className="text-sm font-sans font-normal text-[#6E6E73]">
                {t.hero.metrics.rulesItemsetsNote}
              </span>
            </div>
            <div className="mt-1 text-xs text-[#6E6E73] font-mono">
              {t.hero.metrics.rulesSub}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
