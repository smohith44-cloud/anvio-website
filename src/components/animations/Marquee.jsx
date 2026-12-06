import { useState } from 'react';
import { motion, useAnimationFrame, useMotionValue, useScroll, useTransform, useVelocity } from 'framer-motion';
import { useMotionControl } from '../../hooks/useMotionControl';
import { cn } from '../../utils/cn';

export function Marquee({ items = [], speed = 26, className = '', renderItem }) {
  const { paused: motionPaused } = useMotionControl();
  const [paused, setPaused] = useState(false);
  const xPercent = useMotionValue(0);
  const x = useTransform(xPercent, (v) => `${v}%`);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  useAnimationFrame((_, delta) => {
    if (motionPaused || paused) return;

    const baseRate = 50 / (speed * 1000);
    const velocityBoost = Math.min(Math.abs(scrollVelocity.get()) * 0.000014, 0.035);
    let next = xPercent.get() - (baseRate * delta + velocityBoost * (delta / 16));
    if (next <= -50) next += 50;
    xPercent.set(next);
  });

  if (motionPaused) {
    return (
      <div className={cn('flex flex-wrap gap-3', className)}>
        {items.map((item, idx) => (
          <div key={idx}>{renderItem ? renderItem(item, idx) : item}</div>
        ))}
      </div>
    );
  }

  const duplicated = [...items, ...items];

  return (
    <div
      className={cn('overflow-hidden', className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div style={{ x }} className="flex w-max gap-4">
        {duplicated.map((item, idx) => (
          <div key={idx} className="shrink-0">
            {renderItem ? renderItem(item, idx) : item}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
