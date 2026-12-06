import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, Cpu, BrainCircuit, GraduationCap, ArrowRight } from 'lucide-react';
import { serviceGroups } from '../../data/services';
import { Container } from '../ui/Container';
import { SectionLabel } from '../ui/SectionLabel';
import { Card } from '../ui/Card';
import { Tag } from '../ui/Tag';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import {
  AiIllustration,
  HardwareIllustration,
  MentorshipIllustration,
  SoftwareIllustration,
} from './PillarIllustrations';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { cn } from '../../utils/cn';

const PILLAR_ICONS = {
  'software-digital': Code2,
  'hardware-engineering': Cpu,
  'ai-emerging': BrainCircuit,
};

function PillarVisual({ activeId }) {
  if (activeId === 'hardware-engineering') return <HardwareIllustration />;
  if (activeId === 'ai-emerging') return <AiIllustration />;
  return <SoftwareIllustration />;
}

export function WhatWeDoSection() {
  const pillars = serviceGroups.slice(0, 3);
  const mentorship = serviceGroups[3];
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  const activePillar = pillars[activeIndex];
  const ActiveIcon = PILLAR_ICONS[activePillar.id] || Code2;

  return (
    <section className="band-alt section-pad overflow-hidden">
      {/* Soft radial sky-blue glow (6%) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 85% 25%, rgba(56, 189, 248, 0.06) 0%, transparent 70%)',
        }}
      />

      <Container className="space-y-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="space-y-3">
              <SectionLabel number="02" label="WHAT WE DO" />
              <h2 className="max-w-[20ch]">
                Three Engineering Pillars,{' '}
                <span className="text-[var(--accent-sky)]">Unified.</span>
              </h2>
            </div>
            <div
              role="tablist"
              aria-label="Engineering pillars"
              className="flex flex-wrap gap-2"
            >
              {pillars.map((pillar, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      'rounded-[10px] border px-4 py-2 text-sm font-medium transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                      isActive
                        ? 'border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[var(--accent-sky)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    )}
                  >
                    {pillar.title}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Card interactive={false} className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 78% 50%, rgba(56, 189, 248, 0.07) 0%, transparent 60%)',
            }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activePillar.id}
              initial={prefersReducedMotion ? false : { opacity: 0.001, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 grid items-center gap-8 lg:grid-cols-12"
            >
              <div className="space-y-6 lg:col-span-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--accent-sky)]">
                    <ActiveIcon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs tracking-[0.14em] uppercase text-[var(--text-muted)]">
                    Pillar {activePillar.number}
                  </span>
                </div>
                <h3>{activePillar.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {activePillar.items.map((item) => {
                    const label = typeof item === 'string' ? item : item.name;
                    return <Tag key={label}>{label}</Tag>;
                  })}
                </div>
              </div>

              <div className="flex items-center justify-center rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4 lg:col-span-6">
                <PillarVisual activeId={activePillar.id} />
              </div>
            </motion.div>
          </AnimatePresence>
        </Card>

        {/* Highlighted Fourth Block: Education & Mentorship (Amber Accent) */}
        <Reveal>
          <Card accent="amber" className="relative overflow-hidden border-t-[#F5A524]/40">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 60% 70% at 85% 50%, rgba(245, 165, 36, 0.08) 0%, transparent 70%)',
              }}
            />
            <div className="relative z-10 grid items-center gap-6 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-7">
                <div className="flex items-center gap-2.5 text-[var(--accent-amber)]">
                  <GraduationCap className="h-5 w-5" />
                  <span className="font-mono text-[12px] uppercase tracking-[0.14em]">
                    {mentorship.number} / {mentorship.title}
                  </span>
                </div>
                <h3>Mentorship at the Core of Every Project</h3>
                <div className="flex flex-wrap gap-2 pt-1">
                  {mentorship.items.map((item) => {
                    const label = typeof item === 'string' ? item : item.name;
                    return (
                      <Tag key={label} accent="amber">
                        {label}
                      </Tag>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between lg:col-span-5 lg:justify-end">
                <MentorshipIllustration />
                <Button to="/workshops" variant="primary" accent="amber" className="shrink-0">
                  Explore Workshops <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </Reveal>
      </Container>
    </section>
  );
}
