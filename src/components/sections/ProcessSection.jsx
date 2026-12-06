import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { homeData } from '../../data/home';
import { Container } from '../ui/Container';
import { SectionLabel } from '../ui/SectionLabel';
import { Card } from '../ui/Card';
import { Reveal } from '../animations/Reveal';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function ProcessSection() {
  const containerRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.75', 'end 0.65'],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="band-base section-pad overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 45% at 80% 70%, rgba(56, 189, 248, 0.06) 0%, transparent 70%)',
        }}
      />

      <Container className="space-y-12">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <SectionLabel number="05" label="OUR PROCESS" />
            <h2 className="max-w-[20ch]">
              How We Take Ideas From{' '}
              <span className="text-[var(--accent-sky)]">Concept to Reality</span>
            </h2>
          </div>
        </Reveal>

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-[2px] bg-[var(--border-subtle)] sm:left-4"
          />
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReducedMotion ? 1 : scaleY,
              transformOrigin: 'top center',
            }}
            className="absolute top-2 bottom-2 left-2.5 w-[2px] bg-[var(--accent-sky)] sm:left-4"
          />

          <div className="space-y-8">
            {homeData.process.map((item) => (
              <Reveal key={item.step} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-[27px] h-3 w-3 rounded-full border-2 border-[var(--accent-sky)] bg-[var(--bg-band)] sm:-left-[37px]"
                />
                <Card>
                  <span className="font-mono text-xs font-medium tracking-[0.14em] text-[var(--accent-sky)]">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-2">{item.title}</h3>
                  <p className="mt-2 max-w-[62ch] text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
