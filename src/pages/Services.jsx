import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
} from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { serviceDescriptions, serviceGroups } from '../data/services';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { StaggerGroup, StaggerItem } from '../components/animations/StaggerGroup';
import { TextReveal } from '../components/animations/TextReveal';
import { ServiceCard } from '../components/sections/ServiceCard';
import { ProcessSection } from '../components/sections/ProcessSection';
import { useMotionControl } from '../hooks/useMotionControl';
import { cn } from '../utils/cn';

const GROUP_ICONS = {
  'software-digital': Code2,
  'hardware-engineering': Cpu,
  'ai-emerging': BrainCircuit,
  'education-mentorship': GraduationCap,
};

export default function Services() {
  const { paused: motionPaused } = useMotionControl();
  const [activeGroupId, setActiveGroupId] = useState(serviceGroups[0].id);
  const [forceVisible, setForceVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setForceVisible(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const sections = serviceGroups
      .map((g) => document.getElementById(g.id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveGroupId(visible.target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollToGroup = (id) => {
    setActiveGroupId(id);
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__anvioLenis) {
      window.__anvioLenis.scrollTo(el, { offset: -112 });
    } else {
      el.scrollIntoView({ behavior: motionPaused ? 'auto' : 'smooth' });
    }
  };

  return (
    <div>
      <PageMeta
        title="Services"
        description="Software & Digital Solutions, Hardware & Engineering, AI & Emerging Technologies, and Education & Mentorship by ANVIO TECH."
      />

      {/* Page Intro */}
      <section className="band-base hero-inner-pad overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 80% 25%, rgba(56, 189, 248, 0.07) 0%, transparent 70%)',
          }}
        />
        <Container className="space-y-6">
          <SectionLabel number="01" label="SERVICES" />
          <TextReveal
            text="Engineering Services Built Around Your Goals."
            as="h1"
            animateOnMount
            className="max-w-[20ch]"
          />
          <p className="max-w-[62ch] text-[var(--text-secondary)]">
            Four integrated domains covering software, hardware, AI, and hands-on technical mentorship.
          </p>
        </Container>
      </section>

      {/* Sticky Category Nav + Service Grids */}
      <section className="band-alt section-pad section-after-hero">
        <Container>
          {/* Mobile Horizontal Scroll-Snap Chips (under 1024px) */}
          <div className="sticky top-[72px] z-20 -mx-[20px] mb-8 border-b border-[var(--border-subtle)] bg-[#0D1628]/95 px-[20px] py-3 backdrop-blur-md sm:-mx-[32px] sm:px-[32px] lg:hidden">
            <nav
              aria-label="Service categories"
              className="flex snap-x snap-mandatory gap-2 overflow-x-auto pb-1"
            >
              {serviceGroups.map((group) => {
                const isActive = activeGroupId === group.id;
                const isAmber = group.id === 'education-mentorship';
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => scrollToGroup(group.id)}
                    className={cn(
                      'relative shrink-0 snap-start rounded-[10px] border border-[var(--border-subtle)] px-3.5 py-2 text-xs font-medium transition-colors duration-200',
                      isActive
                        ? isAmber
                          ? 'text-[var(--accent-amber)]'
                          : 'text-[var(--accent-sky)]'
                        : 'bg-[var(--bg-card)] text-[var(--text-secondary)]'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="services-nav-active-mobile"
                        transition={
                          motionPaused
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 34 }
                        }
                        aria-hidden="true"
                        className={cn(
                          'absolute inset-0 rounded-[10px] border',
                          isAmber
                            ? 'border-[#F5A524]/45 bg-[#F5A524]/10'
                            : 'border-[#38BDF8]/45 bg-[#38BDF8]/10'
                        )}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      <span className="font-mono">{group.code}</span>
                      <span>{group.title}</span>
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="grid gap-12 lg:grid-cols-12">
            {/* Desktop Sticky Left Category Navigation (A-D) + Helper Card */}
            <aside className="hidden lg:col-span-4 lg:block">
              <div className="space-y-6 lg:sticky lg:top-28">
                <div className="space-y-3">
                  <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    Service Categories (A–D)
                  </p>
                  <nav aria-label="Service categories" className="flex flex-col gap-2">
                    {serviceGroups.map((group) => {
                      const isActive = activeGroupId === group.id;
                      const isAmber = group.id === 'education-mentorship';
                      return (
                        <button
                          key={group.id}
                          type="button"
                          onClick={() => scrollToGroup(group.id)}
                          className={cn(
                            'relative flex items-center justify-between rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3 text-left transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                            !motionPaused && 'hover:translate-x-[4px]',
                            isActive
                              ? isAmber
                                ? 'text-[var(--accent-amber)]'
                                : 'text-[var(--accent-sky)]'
                              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          )}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="services-nav-active"
                              transition={
                                motionPaused
                                  ? { duration: 0 }
                                  : { type: 'spring', stiffness: 420, damping: 34 }
                              }
                              aria-hidden="true"
                              className={cn(
                                'absolute inset-0 rounded-[10px] border',
                                isAmber
                                  ? 'border-[#F5A524]/45 bg-[#F5A524]/10'
                                  : 'border-[#38BDF8]/45 bg-[#38BDF8]/10'
                              )}
                            />
                          )}

                          <span className="relative z-10 flex items-center gap-3 text-sm font-medium">
                            <span className="font-mono text-xs">{group.code}</span>
                            <span>{group.title}</span>
                          </span>

                          <motion.span
                            key={isActive ? `${group.id}-active` : `${group.id}-idle`}
                            initial={false}
                            animate={
                              isActive && !motionPaused
                                ? { scale: [1, 1.22, 1] }
                                : { scale: 1 }
                            }
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="relative z-10 font-mono text-xs"
                          >
                            {group.items.length}
                          </motion.span>
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* Sticky Helper Card */}
                <Card interactive={false} className="space-y-4">
                  <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--accent-sky)]">
                    NOT SURE WHERE YOUR IDEA FITS?
                  </p>
                  <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    Tell us what you want to build, and we&apos;ll point you in the right direction.
                  </p>
                  <div>
                    <Button to="/contact" variant="secondary">
                      Share your idea <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </div>
            </aside>

            {/* Right Category Sections */}
            <div className="space-y-20 lg:col-span-8">
              {serviceGroups.map((group) => {
                const GroupIcon = GROUP_ICONS[group.id] || Layers;
                const isAmber = group.id === 'education-mentorship';
                return (
                  <div key={group.id} id={group.id} className="scroll-mt-32 space-y-8">
                    <motion.div
                      initial={motionPaused ? false : { opacity: 0.001, y: 12 }}
                      animate={forceVisible || motionPaused ? { opacity: 1, y: 0 } : undefined}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.05, margin: '0px 0px -8% 0px' }}
                      transition={{ duration: motionPaused ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-4"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            'inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-base)]',
                            isAmber ? 'text-[var(--accent-amber)]' : 'text-[var(--accent-sky)]'
                          )}
                        >
                          <GroupIcon className="h-5 w-5" />
                        </span>
                        <div>
                          <span
                            className={cn(
                              'font-mono text-[12px] uppercase tracking-[0.14em]',
                              isAmber ? 'text-[var(--accent-amber)]' : 'text-[var(--accent-sky)]'
                            )}
                          >
                            {group.code} / {group.number}
                          </span>
                          <h2>{group.title}</h2>
                        </div>
                      </div>

                      {/* Thin accent underline drawing left to right (400ms) */}
                      <div className="h-px w-full overflow-hidden bg-[var(--border-subtle)]">
                        <motion.div
                          initial={motionPaused ? { scaleX: 1 } : { scaleX: 0 }}
                          animate={forceVisible || motionPaused ? { scaleX: 1 } : undefined}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true, amount: 0.05, margin: '0px 0px -8% 0px' }}
                          transition={{ duration: motionPaused ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
                          style={{ transformOrigin: 'left center' }}
                          className={cn(
                            'h-full w-full',
                            isAmber ? 'bg-[var(--accent-amber)]/65' : 'bg-[var(--accent-sky)]/65'
                          )}
                        />
                      </div>
                    </motion.div>

                    <StaggerGroup stagger={0.06} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {group.items.map((item, idx) => {
                        const name = typeof item === 'string' ? item : item.name;
                        return (
                          <StaggerItem key={name}>
                            <ServiceCard
                              item={item}
                              description={serviceDescriptions[name] || name}
                              index={idx}
                              accent={isAmber ? 'amber' : 'sky'}
                            />
                          </StaggerItem>
                        );
                      })}
                    </StaggerGroup>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Our Process (moved from Home) */}
      <ProcessSection />

      {/* End CTA */}
      <section className="band-alt section-pad">
        <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <SectionLabel number="05" label="COLLABORATE" />
            <h2 className="max-w-[20ch]">Need a Custom Solution or Mentorship?</h2>
          </div>
          <Button to="/contact" variant="primary">
            Let&apos;s Work Together <ArrowRight className="h-4 w-4" />
          </Button>
        </Container>
      </section>
    </div>
  );
}
