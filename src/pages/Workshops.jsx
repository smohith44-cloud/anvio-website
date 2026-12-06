import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { company } from '../data/company';
import { workshops } from '../data/workshops';
import { PageMeta } from '../components/layout/PageMeta';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Tag } from '../components/ui/Tag';
import { Reveal } from '../components/animations/Reveal';
import { TextReveal } from '../components/animations/TextReveal';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function Workshops() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [forceVisible, setForceVisible] = useState(false);
  const dialogRef = useRef(null);
  const lastTriggerRef = useRef(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setForceVisible(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  const openLightbox = (index, triggerEl) => {
    lastTriggerRef.current = triggerEl;
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 0);
  };

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const dialog = dialogRef.current;
    const focusables = dialog?.querySelectorAll(
      'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
    );
    const firstEl = focusables?.[0];
    const lastEl = focusables?.[focusables.length - 1];
    firstEl?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % workshops.length);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + workshops.length) % workshops.length);
      } else if (e.key === 'Tab' && focusables?.length) {
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl?.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl?.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex]);

  const activeWorkshop = lightboxIndex !== null ? workshops[lightboxIndex] : null;

  return (
    <div>
      <PageMeta
        title="Workshops"
        description="Shaping Future Engineers through five-day hands-on hardware and programming workshops at ANVIO TECH."
      />

      {/* Hero (Amber radial glow 8%) */}
      <section className="band-base hero-inner-pad overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 80% 25%, rgba(245, 165, 36, 0.08) 0%, transparent 70%)',
          }}
        />
        <Container className="space-y-6">
          <SectionLabel number="01" label="WORKSHOPS & MENTORSHIP" accent="amber" />
          <TextReveal
            text="Shaping Future Engineers"
            as="h1"
            animateOnMount
            className="max-w-[20ch]"
          />
          <p className="max-w-[62ch] font-display text-lg text-[var(--accent-amber)]">
            &ldquo;{company.tagline}&rdquo;
          </p>
          <p className="max-w-[62ch] text-[var(--text-secondary)]">
            Guided by our philosophy—{company.philosophy}—our five-day workshops focus on practical learning and hands-on engineering.
          </p>
        </Container>
      </section>

      {/* Two Feature Cards (Amber top hairline + 8% amber radial glow) */}
      <section className="band-alt section-pad section-after-hero overflow-hidden border-t border-[#F5A524]/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 50% at 20% 25%, rgba(245, 165, 36, 0.08) 0%, transparent 70%)',
          }}
        />
        <Container className="space-y-12">
          <Reveal>
            <div className="space-y-3">
              <SectionLabel number="02" label="FIVE-DAY PROGRAMS" accent="amber" />
              <h2 className="max-w-[20ch]">Upcoming &amp; Featured Workshops</h2>
            </div>
          </Reveal>

          <div className="grid gap-8 md:grid-cols-2">
            {workshops.map((workshop, idx) => (
              <motion.div
                key={workshop.id}
                initial={prefersReducedMotion ? false : { opacity: 0.001, y: 16 }}
                animate={forceVisible || prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05, margin: '0px 0px -8% 0px' }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.5,
                  delay: prefersReducedMotion ? 0 : idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
              >
                <Card accent="amber" className="flex h-full flex-col justify-between gap-6">
                  <div className="space-y-5">
                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={(e) => openLightbox(idx, e.currentTarget)}
                        aria-label={`Open full-size poster for ${workshop.title}`}
                        style={{ aspectRatio: workshop.poster.aspectRatio }}
                        className="group relative mx-auto flex max-h-[520px] w-full items-center justify-center overflow-hidden rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-base)]"
                      >
                        <img
                          src={workshop.poster.thumb}
                          alt={workshop.poster.alt}
                          loading="lazy"
                          className="h-full w-full object-contain transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                        />
                      </button>

                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={(e) => openLightbox(idx, e.currentTarget)}
                          className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)] transition-colors duration-200 hover:border-[#F5A524]/40 hover:text-[var(--accent-amber)]"
                        >
                          <Maximize2 className="h-3.5 w-3.5" /> Preview Poster
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Tag accent="amber">{workshop.duration.toUpperCase()}</Tag>
                      {workshop.logistics && (
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                          {workshop.logistics}
                        </span>
                      )}
                    </div>

                    <h3>{workshop.title}</h3>
                    {workshop.description && (
                      <p className="max-w-[62ch] text-[var(--text-secondary)]">
                        {workshop.description}
                      </p>
                    )}

                    {workshop.topics?.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {workshop.topics.map((topic) => (
                          <Tag key={topic} accent="amber">
                            {topic}
                          </Tag>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="border-t border-[var(--border-subtle)] pt-5">
                    <Button
                      to={`/contact?subject=${encodeURIComponent(workshop.title)}`}
                      variant="primary"
                      accent="amber"
                    >
                      Enquire About This Workshop <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Accessible Full-Resolution Poster Lightbox */}
      <AnimatePresence>
        {activeWorkshop && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeWorkshop.title} poster preview`}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeLightbox();
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-band)] p-5 text-[var(--text-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:p-7"
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-amber)]">
                  {activeWorkshop.title}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close poster preview"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors hover:border-[#F5A524]/40"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex max-h-[72vh] w-full items-center justify-center overflow-hidden rounded-[12px] bg-[var(--bg-base)]">
                <img
                  src={activeWorkshop.poster.full}
                  alt={activeWorkshop.poster.alt}
                  className="max-h-[72vh] w-auto object-contain"
                />
              </div>

              <div className="mt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) => (prev - 1 + workshops.length) % workshops.length)
                  }
                  aria-label="Previous poster"
                  className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--border-subtle)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[#F5A524]/40"
                >
                  <ChevronLeft className="h-4 w-4" /> Prev
                </button>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {lightboxIndex + 1} / {workshops.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((prev) => (prev + 1) % workshops.length)}
                  aria-label="Next poster"
                  className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--border-subtle)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[#F5A524]/40"
                >
                  Next <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
