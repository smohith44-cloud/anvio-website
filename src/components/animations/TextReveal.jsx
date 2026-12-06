import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { cn } from '../../utils/cn';

export function TextReveal({
  text,
  highlightText = '',
  as: Component = 'h2',
  delay = 0,
  animateOnMount = false,
  className = '',
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [forceVisible, setForceVisible] = useState(false);
  const words = text.split(' ');
  const highlightWords = highlightText ? highlightText.split(' ') : [];

  useEffect(() => {
    const timer = window.setTimeout(() => setForceVisible(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  const isHighlighted = (word, index) => {
    if (!highlightWords.length) return false;
    const startIdx = words.length - highlightWords.length;
    return index >= startIdx && word === highlightWords[index - startIdx];
  };

  if (prefersReducedMotion) {
    return (
      <Component className={className}>
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className={isHighlighted(word, index) ? 'text-[var(--accent-sky)]' : undefined}
          >
            {word}
            {index < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </Component>
    );
  }

  return (
    <Component className={cn('flex flex-wrap gap-x-[0.28em] gap-y-1', className)}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden">
          <motion.span
            className={cn(
              'inline-block',
              isHighlighted(word, index) && 'text-[var(--accent-sky)]'
            )}
            initial={{ opacity: 0.001, y: 16 }}
            animate={animateOnMount || forceVisible ? { opacity: 1, y: 0 } : undefined}
            whileInView={animateOnMount ? undefined : { opacity: 1, y: 0 }}
            viewport={animateOnMount ? undefined : { once: true, amount: 0.05, margin: '0px 0px -8% 0px' }}
            transition={{
              duration: 0.5,
              delay: delay + index * 0.035,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Component>
  );
}
