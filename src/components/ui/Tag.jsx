import { cn } from '../../utils/cn';

export function Tag({ children, accent = 'sky', className = '' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[8px] border px-2.5 py-1 font-mono text-[13px] font-medium',
        accent === 'amber'
          ? 'border-[#F5A524]/25 bg-[#F5A524]/[0.06] text-[var(--accent-amber)]'
          : 'border-[var(--border-subtle)] bg-white/[0.03] text-[var(--text-secondary)]',
        className
      )}
    >
      {children}
    </span>
  );
}
