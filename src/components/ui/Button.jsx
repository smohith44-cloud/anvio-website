import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

export function Button({
  children,
  variant = 'primary',
  accent = 'sky',
  to,
  href,
  className = '',
  type = 'button',
  ...props
}) {
  const isAmber = accent === 'amber';
  const resolvedVariant = variant === 'ghost' ? 'tertiary' : variant;

  const variantClasses = {
    primary: isAmber
      ? 'h-12 rounded-[10px] bg-[var(--accent-amber)] px-6 text-sm font-medium text-[#0A1020] hover:bg-[#FBBF24]'
      : 'h-12 rounded-[10px] bg-white px-6 text-sm font-medium text-[#0A1020] hover:bg-[#E2E8F0]',
    secondary:
      'h-12 rounded-[10px] border border-white/18 bg-transparent px-6 text-sm font-medium text-white hover:border-white/40 hover:bg-white/[0.04]',
    tertiary: isAmber
      ? 'inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-amber)] hover:text-[#FBBF24] [&_svg]:transition-transform [&_svg]:duration-200 [&_svg]:ease-[cubic-bezier(0.22,1,0.36,1)] hover:[&_svg]:translate-x-1'
      : 'inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-sky)] [&_svg]:transition-transform [&_svg]:duration-200 [&_svg]:ease-[cubic-bezier(0.22,1,0.36,1)] hover:[&_svg]:translate-x-1',
  };

  const classes = cn(
    'inline-flex items-center justify-center gap-2 transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-sky)] disabled:pointer-events-none disabled:opacity-50',
    variantClasses[resolvedVariant] || variantClasses.primary,
    className
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
