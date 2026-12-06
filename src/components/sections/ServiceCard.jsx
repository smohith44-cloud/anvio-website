import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AppWindow,
  ArrowRight,
  AudioWaveform,
  Bot,
  Box,
  BrainCircuit,
  CircuitBoard,
  Compass,
  Cpu,
  FlaskConical,
  Globe,
  GraduationCap,
  HardDrive,
  HeartHandshake,
  Layers,
  Lightbulb,
  Microchip,
  Network,
  Package,
  Palette,
  PenTool,
  Presentation,
  Puzzle,
  Radio,
  Smartphone,
  Sparkles,
  Target,
  Wrench,
} from 'lucide-react';
import { useMotionControl } from '../../hooks/useMotionControl';
import { cn } from '../../utils/cn';

const SERVICE_ICONS = {
  AppWindow,
  AudioWaveform,
  Bot,
  Box,
  BrainCircuit,
  CircuitBoard,
  Compass,
  Cpu,
  FlaskConical,
  Globe,
  GraduationCap,
  HardDrive,
  HeartHandshake,
  Layers,
  Lightbulb,
  Microchip,
  Network,
  Package,
  Palette,
  PenTool,
  Presentation,
  Puzzle,
  Radio,
  Smartphone,
  Sparkles,
  Target,
  Wrench,
};

export function ServiceCard({ item, description, index, accent = 'sky' }) {
  const { paused: motionPaused } = useMotionControl();
  const cardRef = useRef(null);
  const spotlightRef = useRef(null);
  const rectRef = useRef(null);
  const rafRef = useRef(0);
  const coordsRef = useRef({ x: 0, y: 0 });

  const [isTouch, setIsTouch] = useState(false);
  const [spotlightVisible, setSpotlightVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    setIsTouch(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const name = typeof item === 'string' ? item : item.name;
  const iconName = typeof item === 'string' ? 'Cpu' : item.icon;
  const Icon = SERVICE_ICONS[iconName] || Cpu;
  const isAmber = accent === 'amber';
  const enableDesktopEffects = !isTouch && !motionPaused;

  const updateSpotlight = () => {
    rafRef.current = 0;
    if (spotlightRef.current) {
      const { x, y } = coordsRef.current;
      spotlightRef.current.style.transform = `translate3d(${x - 130}px, ${y - 130}px, 0)`;
    }
  };

  const handleMouseEnter = (e) => {
    if (!enableDesktopEffects) return;
    rectRef.current = cardRef.current?.getBoundingClientRect() || null;
    if (rectRef.current) {
      coordsRef.current = {
        x: e.clientX - rectRef.current.left,
        y: e.clientY - rectRef.current.top,
      };
      updateSpotlight();
    }
    setSpotlightVisible(true);
  };

  const handleMouseMove = (e) => {
    if (!enableDesktopEffects || !rectRef.current) return;
    coordsRef.current = {
      x: e.clientX - rectRef.current.left,
      y: e.clientY - rectRef.current.top,
    };
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(updateSpotlight);
    }
  };

  const handleMouseLeave = () => {
    setSpotlightVisible(false);
    rectRef.current = null;
  };

  return (
    <article
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-[28px] text-[var(--text-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
        enableDesktopEffects &&
          (isAmber
            ? 'hover:-translate-y-[3px] hover:border-[#F5A524]/45 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_0_0_1px_rgba(245,165,36,0.2)]'
            : 'hover:-translate-y-[3px] hover:border-[#38BDF8]/45 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_0_0_1px_rgba(56,189,248,0.2)]')
      )}
    >
      {/* 260px Cursor Spotlight (desktop pointer only, disabled when paused/reduced-motion) */}
      {enableDesktopEffects && (
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute top-0 left-0 h-[260px] w-[260px] rounded-full transition-opacity duration-200',
            spotlightVisible ? 'opacity-100' : 'opacity-0'
          )}
          style={{
            background: isAmber
              ? 'radial-gradient(circle, rgba(245, 165, 36, 0.14) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(56, 189, 248, 0.14) 0%, transparent 70%)',
          }}
        />
      )}

      <div className="relative z-10 flex h-full flex-col">
        {/* Top Row: 44px Icon Box + Mono Index */}
        <div className="flex items-center justify-between">
          <span
            className={cn(
              'inline-flex h-[44px] w-[44px] items-center justify-center rounded-[10px] border transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
              enableDesktopEffects && 'group-hover:scale-[1.08] group-hover:rotate-4',
              isAmber
                ? 'border-[rgba(245,165,36,0.2)] bg-[rgba(245,165,36,0.08)] text-[var(--accent-amber)]'
                : 'border-[rgba(56,189,248,0.2)] bg-[rgba(56,189,248,0.08)] text-[var(--accent-sky)]'
            )}
          >
            <Icon className="h-5 w-5" />
          </span>

          <span className="font-mono text-xs text-[var(--text-muted)]">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* Title (22px, weight 600, balance, line-height 1.25, 2-line min-height alignment) */}
        <h3 className="mt-5 min-h-[55px] font-display text-[22px] leading-[1.25] font-semibold tracking-[-0.02em] text-[var(--text-primary)] [text-wrap:balance]">
          {name}
        </h3>

        {/* Description (15px/1.6 in text-secondary) */}
        <p className="mt-2.5 flex-1 text-[15px] leading-[1.6] text-[var(--text-secondary)]">
          {description}
        </p>

        {/* Discuss this service link */}
        <div className="pt-5">
          <Link
            to={`/contact?service=${encodeURIComponent(name)}`}
            className={cn(
              'group/link inline-flex items-center gap-1.5 text-sm font-medium transition-[opacity,transform,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
              isTouch
                ? 'text-[var(--text-muted)]'
                : cn(
                    isAmber ? 'text-[var(--accent-amber)]' : 'text-[var(--accent-sky)]',
                    'opacity-0 translate-y-[6px] group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 focus-visible:opacity-100 focus-visible:translate-y-0'
                  )
            )}
          >
            <span>Discuss this service</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
