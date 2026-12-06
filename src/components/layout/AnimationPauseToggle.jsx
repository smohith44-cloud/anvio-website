import { Pause, Play } from 'lucide-react';
import { useMotionControl } from '../../hooks/useMotionControl';

export function AnimationPauseToggle() {
  const { paused, toggleMotion } = useMotionControl();
  const label = paused ? 'Play animations' : 'Pause animations';

  return (
    <button
      type="button"
      onClick={toggleMotion}
      aria-label={label}
      aria-pressed={paused}
      title={label}
      className="fixed bottom-4 left-4 z-30 inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] backdrop-blur-md transition-colors duration-200 hover:border-[#38BDF8]/40 hover:text-[var(--accent-sky)] sm:bottom-6 sm:left-6"
    >
      {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
    </button>
  );
}
