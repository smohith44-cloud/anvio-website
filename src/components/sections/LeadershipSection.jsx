import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { team } from '../../data/team';
import { Container } from '../ui/Container';
import { SectionLabel } from '../ui/SectionLabel';
import { PortraitFrame } from '../ui/PortraitFrame';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { cn } from '../../utils/cn';

export function LeadershipSection({ sectionNumber = '01', className = '' }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [forceVisible, setForceVisible] = useState(false);
  const leadership = team.filter((m) => m.group === 'leadership');

  useEffect(() => {
    const timer = window.setTimeout(() => setForceVisible(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  if (leadership.length === 0) return null;

  return (
    <section className={cn('band-alt section-pad', className)}>
      <Container className="space-y-12">
        <SectionLabel number={sectionNumber} label="LEADERSHIP" />
        <h2 className="sr-only">Leadership</h2>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch">
          {leadership.map((leader, idx) => {
            const hasLinkedIn = Boolean(leader.linkedin && leader.linkedin !== 'none');

            return (
              <motion.article
                key={leader.id}
                initial={prefersReducedMotion ? false : { opacity: 0.001, y: 16 }}
                animate={forceVisible || prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05, margin: '0px 0px -8% 0px' }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.5,
                  delay: prefersReducedMotion ? 0 : idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col items-center gap-6 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-[28px] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-[transform,border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[3px] hover:border-[#38BDF8]/40 sm:flex-row sm:items-center"
              >
                <PortraitFrame
                  src={leader.photo}
                  alt={`${leader.name}, ${leader.role} at ANVIO TECH`}
                  name={leader.name}
                  focus={leader.focus || '50% 20%'}
                  variant="leader"
                  eager
                />

                <div className="flex flex-1 flex-col items-center text-center sm:items-start sm:text-left">
                  <p className="font-mono text-[12px] font-medium tracking-[0.14em] uppercase text-[var(--accent-sky)]">
                    {leader.role}
                  </p>

                  <h3 className="mt-2">{leader.name}</h3>

                  <span
                    aria-hidden="true"
                    className="mt-4 block h-px w-10 bg-[#38BDF8]/65 transition-all duration-200 group-hover:w-16"
                  />

                  {hasLinkedIn && (
                    <a
                      href={leader.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${leader.name} on LinkedIn`}
                      className="mt-4 inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-[var(--border-subtle)] text-[var(--text-muted)] transition-colors duration-200 hover:border-[#38BDF8]/40 hover:text-[var(--accent-sky)]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
