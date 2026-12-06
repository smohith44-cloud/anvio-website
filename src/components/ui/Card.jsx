import { cn } from '../../utils/cn';

export function Card({
  children,
  accent = 'sky',
  interactive = true,
  className = '',
  as: Component = 'div',
}) {
  return (
    <Component
      className={cn(
        'rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-[28px] text-[var(--text-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-[transform,border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
        interactive &&
          (accent === 'amber'
            ? 'hover:-translate-y-[3px] hover:border-[#F5A524]/40'
            : 'hover:-translate-y-[3px] hover:border-[#38BDF8]/40'),
        className
      )}
    >
      {children}
    </Component>
  );
}
