import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { company } from '../../data/company';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { AnimatedLogo } from '../ui/AnimatedLogo';

const STORAGE_KEY = 'anvio_preloader_seen';

function isMotionPaused() {
  if (typeof document === 'undefined') return false;
  return document.documentElement.getAttribute('data-motion') === 'paused';
}

export function Preloader() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    if (isMotionPaused()) return false;
    return !window.sessionStorage.getItem(STORAGE_KEY);
  });

  useEffect(() => {
    if (prefersReducedMotion || isMotionPaused()) {
      setVisible(false);
      return undefined;
    }
    if (!visible) return undefined;

    window.sessionStorage.setItem(STORAGE_KEY, '1');
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1320);

    return () => window.clearTimeout(timer);
  }, [visible, prefersReducedMotion]);

  if (prefersReducedMotion || isMotionPaused()) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#000000]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ clipPath: 'inset(0 100% 0 0)' }}
            animate={{ clipPath: 'inset(0 0% 0 0)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center overflow-visible"
          >
            <AnimatedLogo
              src={company.logo.src}
              alt={company.logo.alt}
              className="h-16 w-auto object-contain sm:h-20"
              sweepMode="preloader"
              pulseRing={false}
              sweepDelayMs={580}
              sweepDurationMs={700}
            />
          </motion.div>
          <div className="mt-6 h-[2px] w-44 overflow-hidden rounded-full bg-white/15">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="h-full w-full bg-[var(--accent-dark)]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
