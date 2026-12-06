import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMotionControl } from '../../hooks/useMotionControl';

export function HeroGlowBackground({ containerRef }) {
  const { paused: motionPaused } = useMotionControl();
  const [isPaused, setIsPaused] = useState(false);
  const [allowMouse, setAllowMouse] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const shiftX = useSpring(rawX, { stiffness: 70, damping: 24 });
  const shiftY = useSpring(rawY, { stiffness: 70, damping: 24 });

  useEffect(() => {
    const updateDevice = () => {
      const desktop = window.innerWidth >= 768;
      const fine = window.matchMedia?.('(pointer: fine)').matches;
      setAllowMouse(!motionPaused && desktop && fine);
    };
    updateDevice();
    window.addEventListener('resize', updateDevice);
    return () => window.removeEventListener('resize', updateDevice);
  }, [motionPaused]);

  useEffect(() => {
    const el = containerRef?.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsPaused(!entry.isIntersecting || document.hidden),
      { threshold: 0.02 }
    );
    observer.observe(el);

    const onVisibility = () => {
      if (document.hidden) setIsPaused(true);
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [containerRef]);

  useEffect(() => {
    if (!allowMouse) {
      rawX.set(0);
      rawY.set(0);
      return undefined;
    }

    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      rawX.set(nx * 12);
      rawY.set(ny * 12);
    };

    const onMouseLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [allowMouse, rawX, rawY]);

  const playState = motionPaused || isPaused ? 'paused' : 'running';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Fine 56px 1px grid at ~5% opacity, masked to fade toward left and bottom */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(203, 213, 225, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(203, 213, 225, 0.05) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage:
            'radial-gradient(ellipse 80% 80% at 72% 38%, rgba(0,0,0,1) 20%, rgba(0,0,0,0.35) 60%, rgba(0,0,0,0) 95%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 80% at 72% 38%, rgba(0,0,0,1) 20%, rgba(0,0,0,0.35) 60%, rgba(0,0,0,0) 95%)',
        }}
      />

      {/* Soft Radial-Gradient Glow Patches (no CSS blur filters) */}
      <motion.div
        style={allowMouse ? { x: shiftX, y: shiftY } : undefined}
        className="absolute inset-0"
      >
        {/* Patch 1: Accent blue (~16% opacity, ~700px wide) on right-centre */}
        <div
          className="absolute top-[14%] right-[2%] h-[700px] w-[700px] opacity-60 md:opacity-100"
          style={{
            background:
              'radial-gradient(circle, rgba(56, 189, 248, 0.16) 0%, rgba(56, 189, 248, 0.05) 42%, transparent 70%)',
            animation: motionPaused
              ? 'none'
              : 'anvioGlowDriftA 32s ease-in-out infinite alternate',
            animationPlayState: playState,
          }}
        />

        {/* Patch 2: Deeper teal-blue (~10% opacity, ~560px wide) on upper right (desktop/tablet) */}
        <div
          className="absolute -top-[8%] right-[14%] hidden h-[560px] w-[560px] md:block"
          style={{
            background:
              'radial-gradient(circle, rgba(14, 116, 144, 0.12) 0%, rgba(14, 116, 144, 0.03) 45%, transparent 70%)',
            animation: motionPaused
              ? 'none'
              : 'anvioGlowDriftB 28s ease-in-out infinite alternate',
            animationPlayState: playState,
          }}
        />
      </motion.div>

      {/* Faint vignette keeping edges dark */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 65% 42%, transparent 22%, rgba(10, 16, 32, 0.78) 90%)',
        }}
      />
    </div>
  );
}
