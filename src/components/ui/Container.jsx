import { cn } from '../../utils/cn';

export function Container({ children, className = '', as: Component = 'div' }) {
  return (
    <Component
      className={cn(
        'relative z-10 mx-auto w-full min-w-0 max-w-[1240px] px-[20px] sm:px-[32px] lg:px-[48px]',
        className
      )}
    >
      {children}
    </Component>
  );
}
