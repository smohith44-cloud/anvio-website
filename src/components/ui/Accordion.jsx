import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils/cn';

export function Accordion({ items = [], accent = 'sky', className = '' }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className={cn('divide-y divide-[var(--border-subtle)]', className)}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.id || idx} className="py-4">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className={cn(
                'flex w-full items-center justify-between gap-4 text-left font-medium text-[var(--text-primary)] transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                accent === 'amber'
                  ? 'hover:text-[var(--accent-amber)]'
                  : 'hover:text-[var(--accent-sky)]'
              )}
            >
              <span className="text-base sm:text-lg">{item.question || item.title}</span>
              <ChevronDown
                className={cn(
                  'h-5 w-5 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                  isOpen && 'rotate-180'
                )}
              />
            </button>
            {isOpen && (
              <div className="mt-3 max-w-[62ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {item.answer || item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
