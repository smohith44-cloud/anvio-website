import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useMotionControl } from '../../hooks/useMotionControl';
import { cn } from '../../utils/cn';

function BrowserWindowFrame({ title, screenshot, children }) {
  const screenshotSrc =
    typeof screenshot === 'string' ? screenshot : screenshot?.src || '';

  return (
    <div className="space-y-2">
      <div className="overflow-hidden rounded-[12px] border border-[var(--border-subtle)] bg-[#0A1020]">
        {/* Window Top Chrome */}
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] bg-[#0D1628] px-3.5 py-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </div>
          <div className="mx-auto flex h-5 min-w-[120px] items-center justify-center rounded-[6px] border border-[var(--border-subtle)] bg-[#0A1020] px-3 font-mono text-[11px] text-[var(--text-muted)]">
            {title}
          </div>
          <div className="w-8 shrink-0" aria-hidden="true" />
        </div>

        {/* Viewport */}
        {screenshotSrc ? (
          <img
            src={screenshotSrc}
            alt={`${title} interface`}
            loading="lazy"
            className="h-auto w-full object-cover"
          />
        ) : (
          <div className="p-3.5">{children}</div>
        )}
      </div>

      {!screenshotSrc && (
        <p className="text-right font-mono text-[11px] text-[var(--text-muted)]">
          Illustrative interface
        </p>
      )}
    </div>
  );
}

const APTI_SIDEBAR = [
  { label: 'Aptitude Practice', feature: 'Aptitude Practice' },
  { label: 'Resume Analysis', feature: 'Resume Analysis' },
  { label: 'Mock Interviews', feature: 'Mock Interviews' },
  { label: 'Personalized Learning', feature: 'Personalized Learning' },
  { label: 'Performance Tracking', feature: 'Performance Tracking' },
  { label: 'Career Guidance', feature: 'AI-Powered Career Guidance' },
];

const APTI_CYCLE = [
  'Resume Analysis',
  'Mock Interviews',
  'Aptitude Practice',
  'Performance Tracking',
];

export function AptiNexusCardVisual({ screenshot, activeFeature, autoCycle = false }) {
  const { paused: motionPaused } = useMotionControl();
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { amount: 0.05 });
  const shouldAnimate = !motionPaused && inView;
  const [cycleIndex, setCycleIndex] = useState(0);

  useEffect(() => {
    if (!autoCycle || activeFeature || !shouldAnimate) return undefined;
    const id = window.setInterval(() => {
      setCycleIndex((prev) => (prev + 1) % APTI_CYCLE.length);
    }, 3500);
    return () => window.clearInterval(id);
  }, [autoCycle, activeFeature, shouldAnimate]);

  const currentFeature =
    activeFeature || (autoCycle ? APTI_CYCLE[cycleIndex] : '');
  const hasFocus = Boolean(currentFeature);

  const isResumeActive =
    currentFeature === 'Resume Analysis' || currentFeature === 'Performance Tracking';
  const isInterviewActive = currentFeature === 'Mock Interviews';
  const isSidebarMatched = (item) =>
    item.feature === currentFeature ||
    (currentFeature === 'Placement Preparation' && item.label === 'Career Guidance');

  const highlightCls =
    'border-[#38BDF8] shadow-[0_0_16px_rgba(56,189,248,0.22)] opacity-100';
  const dimCls = hasFocus ? 'opacity-55' : 'opacity-100';

  return (
    <div ref={containerRef}>
      <BrowserWindowFrame title="AptiNexus" screenshot={screenshot}>
        <div className="grid grid-cols-12 gap-3" aria-hidden="true">
          {/* Sidebar */}
          <div className="col-span-5 space-y-1.5 rounded-[8px] border border-[var(--border-subtle)] bg-[#0D1628]/80 p-2">
            {APTI_SIDEBAR.map((item) => {
              const active = isSidebarMatched(item);
              return (
                <div
                  key={item.label}
                  className={cn(
                    'rounded-[6px] border px-2 py-1 font-mono text-[9.5px] leading-tight transition-[opacity,border-color,box-shadow,background-color] duration-200',
                    active
                      ? 'border-[#38BDF8] bg-[#38BDF8]/12 text-[var(--accent-sky)] shadow-[0_0_12px_rgba(56,189,248,0.2)] opacity-100'
                      : cn('border-transparent text-[var(--text-muted)]', dimCls)
                  )}
                >
                  {item.label}
                </div>
              );
            })}
          </div>

          {/* Main Area */}
          <div className="col-span-7 space-y-2.5">
            {/* Resume Analysis Card */}
            <div
              className={cn(
                'rounded-[8px] border border-[var(--border-subtle)] bg-[#0D1628]/80 p-2.5 transition-[opacity,border-color,box-shadow] duration-200',
                isResumeActive ? highlightCls : dimCls
              )}
            >
              <p className="font-mono text-[9.5px] uppercase tracking-wider text-[var(--text-secondary)]">
                Resume Analysis
              </p>
              <div className="mt-2 flex items-center gap-3">
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" fill="none">
                  <circle cx="20" cy="20" r="15" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
                  <circle
                    cx="20"
                    cy="20"
                    r="15"
                    stroke="#38BDF8"
                    strokeOpacity="0.7"
                    strokeWidth="4"
                    strokeDasharray="64 30"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="flex-1 space-y-1.5">
                  <motion.div
                    className="h-2 w-4/5 rounded bg-white/15"
                    animate={shouldAnimate ? { opacity: [0.45, 0.9, 0.45] } : { opacity: 0.65 }}
                    transition={shouldAnimate ? { duration: 3, repeat: Infinity } : undefined}
                  />
                  <motion.div
                    className="h-2 w-3/5 rounded bg-white/10"
                    animate={shouldAnimate ? { opacity: [0.35, 0.75, 0.35] } : { opacity: 0.5 }}
                    transition={shouldAnimate ? { duration: 3, delay: 0.4, repeat: Infinity } : undefined}
                  />
                  <div className="h-2 w-2/3 rounded bg-white/10" />
                </div>
              </div>
            </div>

            {/* Mock Interview Card */}
            <div
              className={cn(
                'rounded-[8px] border border-[var(--border-subtle)] bg-[#0D1628]/80 p-2.5 transition-[opacity,border-color,box-shadow] duration-200',
                isInterviewActive ? highlightCls : dimCls
              )}
            >
              <p className="font-mono text-[9.5px] uppercase tracking-wider text-[var(--text-secondary)]">
                Mock Interview
              </p>
              <div className="mt-2 space-y-2">
                <motion.div
                  className="h-2 w-full rounded bg-white/12"
                  animate={shouldAnimate ? { opacity: [0.4, 0.85, 0.4] } : { opacity: 0.6 }}
                  transition={shouldAnimate ? { duration: 3.4, delay: 0.2, repeat: Infinity } : undefined}
                />
                <svg viewBox="0 0 180 24" className="h-6 w-full" fill="none">
                  <motion.path
                    d="M 2 12 Q 16 4, 28 12 T 56 12 T 84 12 T 112 12 T 140 12 T 178 12"
                    stroke="#38BDF8"
                    strokeOpacity="0.7"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeDasharray="10 6"
                    animate={shouldAnimate ? { strokeDashoffset: [0, -32] } : undefined}
                    transition={shouldAnimate ? { duration: 4, repeat: Infinity, ease: 'linear' } : undefined}
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </BrowserWindowFrame>
    </div>
  );
}

const GRID_SIDEBAR = ['Overview', 'Poles', 'Alerts', 'Maintenance'];

const GRID_TILES = [
  {
    label: 'Tilt',
    feature: 'Tilt Monitoring',
    path: 'M 2 14 L 18 11 L 34 15 L 50 8 L 66 12 L 82 9',
  },
  {
    label: 'Vibration',
    feature: 'Vibration Monitoring',
    path: 'M 2 12 L 14 6 L 26 16 L 38 7 L 50 15 L 66 10 L 82 12',
  },
  {
    label: 'Voltage & Current',
    feature: 'Voltage and Current Monitoring',
    path: 'M 2 13 L 20 13 L 32 8 L 48 11 L 64 7 L 82 10',
  },
];

const GRID_CYCLE = [
  'Real-Time Monitoring',
  'Tilt Monitoring',
  'Vibration Monitoring',
  'Voltage and Current Monitoring',
];

export function GridSentrixCardVisual({ screenshot, activeFeature, autoCycle = false }) {
  const { paused: motionPaused } = useMotionControl();
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { amount: 0.05 });
  const shouldAnimate = !motionPaused && inView;
  const [cycleIndex, setCycleIndex] = useState(0);

  useEffect(() => {
    if (!autoCycle || activeFeature || !shouldAnimate) return undefined;
    const id = window.setInterval(() => {
      setCycleIndex((prev) => (prev + 1) % GRID_CYCLE.length);
    }, 3500);
    return () => window.clearInterval(id);
  }, [autoCycle, activeFeature, shouldAnimate]);

  const currentFeature =
    activeFeature || (autoCycle ? GRID_CYCLE[cycleIndex] : '');
  const hasFocus = Boolean(currentFeature);

  const activeSidebarLabel = (() => {
    if (currentFeature === 'Real-Time Monitoring' || currentFeature === 'Centralized Monitoring Dashboard') {
      return 'Overview';
    }
    if (currentFeature === 'Smart Pole Health Index') return 'Poles';
    if (currentFeature === 'Instant Alerts' || currentFeature === 'AI-Powered Fault Detection') return 'Alerts';
    if (currentFeature === 'Predictive Maintenance') return 'Maintenance';
    return '';
  })();

  const isMapActive =
    currentFeature === 'Real-Time Monitoring' ||
    currentFeature === 'AI-Powered Fault Detection' ||
    currentFeature === 'Smart Pole Health Index' ||
    currentFeature === 'Centralized Monitoring Dashboard';

  const dimCls = hasFocus ? 'opacity-55' : 'opacity-100';

  return (
    <div ref={containerRef}>
      <BrowserWindowFrame title="GridSentrix" screenshot={screenshot}>
        <div className="grid grid-cols-12 gap-3" aria-hidden="true">
          {/* Sidebar */}
          <div className="col-span-4 space-y-1.5 rounded-[8px] border border-[var(--border-subtle)] bg-[#0D1628]/80 p-2">
            {GRID_SIDEBAR.map((item) => {
              const active = activeSidebarLabel === item;
              return (
                <div
                  key={item}
                  className={cn(
                    'rounded-[6px] border px-2 py-1 font-mono text-[9.5px] leading-tight transition-[opacity,border-color,box-shadow,background-color] duration-200',
                    active
                      ? 'border-[#38BDF8] bg-[#38BDF8]/12 text-[var(--accent-sky)] shadow-[0_0_12px_rgba(56,189,248,0.2)] opacity-100'
                      : cn('border-transparent text-[var(--text-muted)]', dimCls)
                  )}
                >
                  {item}
                </div>
              );
            })}
          </div>

          {/* Main Area */}
          <div className="col-span-8 space-y-2.5">
            {/* Schematic Pole Map */}
            <div
              className={cn(
                'rounded-[8px] border border-[var(--border-subtle)] bg-[#0D1628]/80 p-2 transition-[opacity,border-color,box-shadow] duration-200',
                isMapActive ? 'border-[#38BDF8] shadow-[0_0_16px_rgba(56,189,248,0.22)] opacity-100' : dimCls
              )}
            >
              <svg viewBox="0 0 220 56" className="h-12 w-full" fill="none">
                <path
                  d="M 24 38 L 76 18 L 136 32 L 194 14"
                  stroke="rgba(56, 189, 248, 0.35)"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
                <path
                  d="M 76 18 L 106 46 L 168 42 L 194 14"
                  stroke="rgba(255, 255, 255, 0.14)"
                  strokeWidth="1"
                />
                {[
                  { cx: 24, cy: 38 },
                  { cx: 76, cy: 18 },
                  { cx: 106, cy: 46 },
                  { cx: 136, cy: 32 },
                  { cx: 168, cy: 42 },
                  { cx: 194, cy: 14 },
                ].map((pt, idx) => (
                  <g key={`${pt.cx}-${pt.cy}`}>
                    <circle cx={pt.cx} cy={pt.cy} r="3.5" fill="#0A1020" stroke="#38BDF8" strokeWidth="1.3" />
                    {shouldAnimate && idx % 2 === 1 && (
                      <motion.circle
                        cx={pt.cx}
                        cy={pt.cy}
                        r="6"
                        stroke="#38BDF8"
                        strokeWidth="1"
                        animate={{ opacity: [0.6, 0, 0.6], scale: [0.8, 1.35, 0.8] }}
                        transition={{ duration: 3.5, delay: idx * 0.4, repeat: Infinity }}
                      />
                    )}
                  </g>
                ))}
              </svg>
            </div>

            {/* Three Status Tiles */}
            <div className="grid grid-cols-3 gap-2">
              {GRID_TILES.map((tile) => {
                const isTileActive = currentFeature === tile.feature;
                return (
                  <div
                    key={tile.label}
                    className={cn(
                      'rounded-[8px] border border-[var(--border-subtle)] bg-[#0D1628]/80 p-2 transition-[opacity,border-color,box-shadow] duration-200',
                      isTileActive
                        ? 'border-[#38BDF8] shadow-[0_0_16px_rgba(56,189,248,0.22)] opacity-100'
                        : dimCls
                    )}
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]/75" />
                      <span className="truncate font-mono text-[8.5px] text-[var(--text-secondary)]">
                        {tile.label}
                      </span>
                    </div>
                    <svg viewBox="0 0 84 20" className="mt-1.5 h-4 w-full" fill="none">
                      <motion.path
                        d={tile.path}
                        stroke="#38BDF8"
                        strokeOpacity="0.65"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeDasharray="6 3"
                        animate={shouldAnimate ? { strokeDashoffset: [0, -18] } : undefined}
                        transition={shouldAnimate ? { duration: 4.5, repeat: Infinity, ease: 'linear' } : undefined}
                      />
                    </svg>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </BrowserWindowFrame>
    </div>
  );
}
