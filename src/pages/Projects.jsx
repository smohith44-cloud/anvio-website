import { useMemo, useState } from 'react';
import { PageMeta } from '../components/layout/PageMeta';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, FolderGit2, Layers } from 'lucide-react';
import { projects } from '../data/projects';
import { products } from '../data/products';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Tag } from '../components/ui/Tag';
import { TextReveal } from '../components/animations/TextReveal';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { cn } from '../utils/cn';

export default function Projects() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [selectedDomain, setSelectedDomain] = useState('All');

  const isEmptyProjects = projects.length === 0;

  const entries = useMemo(() => {
    if (!isEmptyProjects) return projects;
    return products.map((product) => ({
      id: product.id,
      title: product.name,
      domain: product.category,
      summary: product.summary,
      tags: product.techStack.slice(0, 5),
      to: `/products/${product.slug}`,
      isFlagship: true,
    }));
  }, [isEmptyProjects]);

  const domains = useMemo(() => {
    const unique = Array.from(new Set(entries.map((item) => item.domain)));
    return ['All', ...unique];
  }, [entries]);

  const filtered = useMemo(() => {
    if (selectedDomain === 'All') return entries;
    return entries.filter((item) => item.domain === selectedDomain);
  }, [entries, selectedDomain]);

  return (
    <div>
      <PageMeta
        title="Projects"
        description="Explore engineering projects and flagship platforms built at ANVIO TECH."
      />

      {/* Hero */}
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
          <SectionLabel number="01" label="PROJECTS" />
          <TextReveal
            text="Engineering Work & Flagship Systems."
            as="h1"
            animateOnMount
            className="max-w-[20ch]"
          />
          <p className="max-w-[62ch] text-[var(--text-secondary)]">
            {isEmptyProjects
              ? 'Featured in-house flagship platforms while additional client and research project case studies are being prepared.'
              : 'Selected software, hardware, embedded, and AI/ML engineering builds.'}
          </p>
        </Container>
      </section>

      {/* Filterable Grid */}
      <section className="band-alt section-pad section-after-hero">
        <Container className="space-y-12">
          {/* Domain Filter Chips */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by domain">
            {domains.map((domain) => {
              const active = selectedDomain === domain;
              return (
                <button
                  key={domain}
                  type="button"
                  onClick={() => setSelectedDomain(domain)}
                  className={cn(
                    'rounded-[8px] border px-4 py-2 font-mono text-[13px] uppercase tracking-wider transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    active
                      ? 'border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[var(--accent-sky)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  )}
                >
                  {domain}
                </button>
              );
            })}
          </div>

          {/* Grid */}
          <motion.div layout={!prefersReducedMotion} className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <motion.div
                  key={item.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0.001, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Card className="flex h-full flex-col justify-between gap-5">
                    <div className="space-y-4">
                      <div className="flex h-36 items-center justify-center rounded-[12px] border border-dashed border-[var(--border-subtle)] bg-[var(--bg-base)]">
                        <Layers className="h-6 w-6 text-[var(--accent-sky)]" />
                      </div>
                      <span className="block font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--accent-sky)]">
                        {item.isFlagship ? `Flagship · ${item.domain}` : item.domain}
                      </span>
                      <h2>{item.title}</h2>
                      <p className="max-w-[62ch] text-[var(--text-secondary)]">
                        {item.summary}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags?.map((tag) => (
                          <Tag key={tag}>{tag}</Tag>
                        ))}
                      </div>
                    </div>

                    {item.to && (
                      <div className="pt-2">
                        <Button to={item.to} variant="tertiary">
                          View Details <ArrowRight className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </Card>
                </motion.div>
              ))}

              {isEmptyProjects && (
                <motion.div
                  key="coming-soon"
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0.001, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Card className="flex h-full flex-col items-start justify-between gap-5 border-dashed">
                    <div className="space-y-3">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--accent-sky)]">
                        <FolderGit2 className="h-5 w-5" />
                      </div>
                      <span className="block font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        Showcase
                      </span>
                      <h2>More projects coming soon</h2>
                      <p className="max-w-[62ch] text-[var(--text-secondary)]">
                        Additional hardware, embedded, software, and research project documentation will be published here once verified.
                      </p>
                    </div>
                    <Button to="/contact" variant="primary">
                      Start a Project <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </Container>
      </section>
    </div>
  );
}
