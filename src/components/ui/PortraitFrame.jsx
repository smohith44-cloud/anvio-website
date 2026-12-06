import { cn } from '../../utils/cn';

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

const SIZE_CLASSES = {
  leader: 'h-[250px] w-[200px] sm:h-[325px] sm:w-[260px]',
  team: 'h-[175px] w-[140px] sm:h-[225px] sm:w-[180px]',
  mini: 'h-[150px] w-[120px]',
};

const SIZES_ATTR = {
  leader: '(min-width: 640px) 260px, 200px',
  team: '(min-width: 640px) 180px, 140px',
  mini: '120px',
};

export function PortraitFrame({
  src,
  alt,
  name,
  focus = '50% 20%',
  variant = 'team',
  eager = false,
  className = '',
}) {
  return (
    <div
      className={cn(
        'relative shrink-0 overflow-hidden rounded-t-full rounded-b-[12px] border border-white/14 bg-[#0d131c] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#38BDF8]',
        SIZE_CLASSES[variant] || SIZE_CLASSES.team,
        className
      )}
    >
      {/* Faint accent-blue radial glow at bottom so different backgrounds feel unified */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(56, 189, 248, 0.10) 0%, transparent 70%)',
        }}
      />

      {src ? (
        <img
          src={src}
          alt={alt}
          sizes={SIZES_ATTR[variant] || SIZES_ATTR.team}
          loading={eager ? 'eager' : 'lazy'}
          style={{ objectPosition: focus || '50% 20%' }}
          className="relative z-[1] block h-full w-full object-cover"
        />
      ) : (
        <div className="relative z-[1] flex h-full w-full items-center justify-center font-display text-2xl font-semibold text-[var(--text-dark-muted)]">
          {getInitials(name)}
        </div>
      )}

      {/* Subtle bottom fade (25% dark) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-1/4 bg-gradient-to-t from-[#090A0D]/25 to-transparent"
      />
    </div>
  );
}
