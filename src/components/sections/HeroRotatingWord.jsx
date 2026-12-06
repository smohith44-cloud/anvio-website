import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMotionControl } from '../../hooks/useMotionControl';

const WORDS = ['Software', 'Hardware', 'Embedded Systems', 'AI & ML', 'Electronics'];

export function HeroRotatingWord() {
  const { paused: motionPaused } = useMotionControl();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (motionPaused) {
      setIndex(0);
      return undefined;
    }

    const interval = window.setInterval(() => {
      if (!document.hidden) {
        setIndex((prev) => (prev + 1) % WORDS.length);
      }
    }, 2500);

    return () => window.clearInterval(interval);
  }, [motionPaused]);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="sr-only">
        We build software, hardware, embedded systems, AI and ML, and electronics solutions.
      </span>

      <span
        aria-hidden="true"
        className="font-mono text-[12px] font-medium tracking-[0.14em] uppercase text-[var(--text-muted)]"
      >
        WE BUILD
      </span>

      <span aria-hidden="true" className="h-5 w-[2px] bg-[var(--accent-sky)]" />

      {motionPaused ? (
        <span
          aria-hidden="true"
          className="font-display text-[22px] font-medium text-white sm:text-[26px]"
        >
          {WORDS[0]}
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="relative inline-grid overflow-hidden align-baseline font-display text-[22px] leading-tight font-medium text-white sm:text-[26px]"
        >
          {/* Reserve exact width & height of the longest word ("Embedded Systems") */}
          <span className="invisible col-start-1 row-start-1 select-none" aria-hidden="true">
            Embedded Systems
          </span>

          <AnimatePresence mode="wait">
            <motion.span
              key={WORDS[index]}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="col-start-1 row-start-1 whitespace-nowrap"
            >
              {WORDS[index]}
            </motion.span>
          </AnimatePresence>
        </span>
      )}
    </div>
  );
}
