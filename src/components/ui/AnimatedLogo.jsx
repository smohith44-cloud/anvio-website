import { useCallback, useEffect, useRef, useState } from 'react';
import { company } from '../../data/company';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { cn } from '../../utils/cn';

const SWEEP_DURATION_MS = 900;
const NAVBAR_INITIAL_DELAY_MS = 1000;
const NAVBAR_INTERVAL_MS = 10000;

function useIsMotionDisabled() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [dataMotionPaused, setDataMotionPaused] = useState(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.getAttribute('data-motion') === 'paused';
  });

  useEffect(() => {
    if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return undefined;
    const root = document.documentElement;
    const sync = () => {
      setDataMotionPaused(root.getAttribute('data-motion') === 'paused');
    };
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['data-motion'] });
    return () => observer.disconnect();
  }, []);

  return prefersReducedMotion || dataMotionPaused;
}

/**
 * Reusable logo wrapper that keeps the real transparent PNG untouched
 * and renders optional masked light-sweep and emblem pulse-ring overlays.
 */
export function AnimatedLogo({
  src = company.logo.src,
  alt = company.logo.alt || 'ANVIO TECH logo',
  className = 'h-10 w-auto object-contain',
  sweepMode = 'none', // 'navbar' | 'hover' | 'preloader' | 'none'
  pulseRing = false,
  sweepDelayMs = 600,
  sweepDurationMs = SWEEP_DURATION_MS,
}) {
  const motionDisabled = useIsMotionDisabled();
  const wrapperRef = useRef(null);
  const sweepingRef = useRef(false);
  const sweepEndTimerRef = useRef(null);
  const [isSweeping, setIsSweeping] = useState(false);
  const [sweepKey, setSweepKey] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const triggerSweep = useCallback(() => {
    if (motionDisabled || sweepMode === 'none') return;
    if (sweepingRef.current) return;

    sweepingRef.current = true;
    setIsSweeping(true);
    setSweepKey((k) => k + 1);

    if (sweepEndTimerRef.current) {
      window.clearTimeout(sweepEndTimerRef.current);
    }
    sweepEndTimerRef.current = window.setTimeout(() => {
      sweepingRef.current = false;
      setIsSweeping(false);
    }, sweepDurationMs + 50);
  }, [motionDisabled, sweepMode, sweepDurationMs]);

  useEffect(() => {
    return () => {
      if (sweepEndTimerRef.current) {
        window.clearTimeout(sweepEndTimerRef.current);
      }
    };
  }, []);

  // Track visibility (tab hidden or element scrolled off-screen)
  useEffect(() => {
    if (motionDisabled || sweepMode !== 'navbar') return undefined;

    const updateVisibility = () => {
      setIsVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', updateVisibility);

    let observer;
    const el = wrapperRef.current;
    if (el && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          setIsVisible(!document.hidden && entry.isIntersecting);
        },
        { threshold: 0.1 }
      );
      observer.observe(el);
    }

    return () => {
      document.removeEventListener('visibilitychange', updateVisibility);
      observer?.disconnect();
    };
  }, [motionDisabled, sweepMode]);

  // Navbar timed sweeps: once ~1s after load, then every 10s while visible
  useEffect(() => {
    if (motionDisabled || sweepMode !== 'navbar' || !isVisible) return undefined;

    const initialTimer = window.setTimeout(() => {
      triggerSweep();
    }, NAVBAR_INITIAL_DELAY_MS);

    const intervalId = window.setInterval(() => {
      triggerSweep();
    }, NAVBAR_INTERVAL_MS);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(intervalId);
    };
  }, [motionDisabled, sweepMode, isVisible, triggerSweep]);

  // Preloader single sweep after clip-path wipe
  useEffect(() => {
    if (motionDisabled || sweepMode !== 'preloader') return undefined;
    const timer = window.setTimeout(() => {
      triggerSweep();
    }, sweepDelayMs);
    return () => window.clearTimeout(timer);
  }, [motionDisabled, sweepMode, sweepDelayMs, triggerSweep]);

  // Hover & keyboard focus on parent link/button (or wrapper)
  useEffect(() => {
    if (motionDisabled || (sweepMode !== 'navbar' && sweepMode !== 'hover')) return undefined;
    const wrapperEl = wrapperRef.current;
    if (!wrapperEl) return undefined;

    const interactiveEl = wrapperEl.closest('a, button') || wrapperEl;
    const handleTrigger = () => {
      triggerSweep();
    };

    interactiveEl.addEventListener('mouseenter', handleTrigger);
    interactiveEl.addEventListener('focus', handleTrigger);

    return () => {
      interactiveEl.removeEventListener('mouseenter', handleTrigger);
      interactiveEl.removeEventListener('focus', handleTrigger);
    };
  }, [motionDisabled, sweepMode, triggerSweep]);

  const showEffects = !motionDisabled;

  return (
    <span
      ref={wrapperRef}
      className="relative inline-flex shrink-0 items-center overflow-visible"
    >
      <img
        src={src}
        alt={alt}
        className={cn('block select-none', className)}
      />

      {showEffects && pulseRing && (
        <span
          aria-hidden="true"
          className="anvio-logo-pulse pointer-events-none absolute rounded-full border border-[#38BDF8]/35"
          style={{
            left: '84.84%',
            top: '38.52%',
            height: '68%',
            aspectRatio: '1 / 1',
          }}
        />
      )}

      {showEffects && sweepMode !== 'none' && isSweeping && (
        <span
          key={sweepKey}
          aria-hidden="true"
          className="anvio-logo-sweep-mask pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            maskImage: `url(${src})`,
            WebkitMaskImage: `url(${src})`,
            maskSize: 'contain',
            WebkitMaskSize: 'contain',
            maskRepeat: 'no-repeat',
            WebkitMaskRepeat: 'no-repeat',
            maskPosition: 'center',
            WebkitMaskPosition: 'center',
          }}
        >
          <span
            className="anvio-logo-sweep-band absolute -top-[20%] left-0 h-[140%] w-[40%]"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.45) 50%, transparent 100%)',
              animationDuration: `${sweepDurationMs}ms`,
              willChange: 'transform',
            }}
          />
        </span>
      )}
    </span>
  );
}
