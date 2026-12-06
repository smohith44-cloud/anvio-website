import { cn } from '../../utils/cn';

export function SectionLabel({ number, label, accent = 'sky', className = '' }) {
  return (
    <p
      className={cn(
        'font-mono text-[12px] font-medium tracking-[0.14em] uppercase',
        accent === 'amber' ? 'text-[var(--accent-amber)]' : 'text-[var(--accent-sky)]',
        className
      )}
    >
      {number ? `${number} / ${label}` : label}
    </p>
  );
}
