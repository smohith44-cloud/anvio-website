import { useState } from 'react';
import { PageMeta } from '../components/layout/PageMeta';
import { ArrowRight, Compass, Play, Target } from 'lucide-react';
import { company } from '../data/company';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Tag } from '../components/ui/Tag';
import { Reveal } from '../components/animations/Reveal';
import { TextReveal } from '../components/animations/TextReveal';
import { LeadershipSection } from '../components/sections/LeadershipSection';

export default function About() {
  const [videoOpen, setVideoOpen] = useState(false);
  const introVideoUrl = company.introVideoUrl?.trim();

  return (
    <div>
      <PageMeta title="About" description={company.philosophy} />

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
          <div className="flex flex-wrap items-center gap-3">
            <SectionLabel number="01" label="ABOUT ANVIO TECH" />
            <Tag>{company.registrationStatus}</Tag>
          </div>
          <TextReveal
            text={company.tagline}
            as="h1"
            animateOnMount
            className="max-w-[20ch]"
          />
          <p className="max-w-[62ch] text-[var(--text-secondary)]">
            {company.originNote}
          </p>

          {introVideoUrl && (
            <div className="pt-4 max-w-2xl">
              {videoOpen ? (
                <div className="aspect-video overflow-hidden rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-card)]">
                  <iframe
                    src={introVideoUrl}
                    title="ANVIO TECH introduction video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="group flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-[transform,border-color] duration-200 hover:-translate-y-[3px] hover:border-[#38BDF8]/40"
                >
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[var(--accent-sky)] transition-transform duration-200 group-hover:scale-105">
                    <Play className="h-6 w-6 translate-x-0.5" />
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                    Play Intro Video
                  </span>
                </button>
              )}
            </div>
          )}
        </Container>
      </section>

      {/* Story & Philosophy */}
      <section className="band-alt section-pad section-after-hero">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="space-y-4 lg:col-span-5">
              <SectionLabel number="02" label="OUR STORY" />
              <h2 className="max-w-[18ch]">The Meaning Behind ANVIO</h2>
            </Reveal>

            <Reveal delay={0.07} className="space-y-6 lg:col-span-7">
              <p className="max-w-[62ch] text-[var(--text-secondary)]">
                ANVIO TECH is an {company.registrationStatus.toLowerCase()} built to combine care,
                innovation, and mentorship. {company.originNote}
              </p>
              <Card interactive={false}>
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--accent-sky)]">
                  Our Philosophy
                </p>
                <p className="mt-3 font-display text-xl font-semibold leading-snug text-[var(--text-primary)] sm:text-2xl">
                  &ldquo;{company.philosophy}&rdquo;
                </p>
              </Card>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Vision & Mission */}
      <section className="band-base section-pad">
        <Container className="space-y-12">
          <Reveal>
            <SectionLabel number="03" label="VISION & MISSION" />
          </Reveal>

          <div className="grid gap-8 lg:grid-cols-2">
            <Reveal>
              <Card className="flex h-full flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--accent-sky)]">
                    <Compass className="h-5 w-5" />
                  </div>
                  <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--accent-sky)]">
                    Vision
                  </p>
                  <h2>{company.vision.title}</h2>
                  <p className="max-w-[62ch] text-[var(--text-secondary)]">
                    {company.vision.description}
                  </p>
                </div>
              </Card>
            </Reveal>

            <Reveal delay={0.07}>
              <Card className="flex h-full flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--accent-sky)]">
                    <Target className="h-5 w-5" />
                  </div>
                  <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--accent-sky)]">
                    Mission
                  </p>
                  <h2>{company.mission.title}</h2>
                  <p className="max-w-[62ch] text-[var(--text-secondary)]">
                    {company.mission.description}
                  </p>
                </div>
              </Card>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Leadership Block */}
      <LeadershipSection sectionNumber="04" />

      {/* Bottom CTA */}
      <section className="band-base section-pad">
        <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <h2 className="max-w-[20ch]">Explore How We Work</h2>
            <p className="max-w-[62ch] text-[var(--text-secondary)]">
              See our services across software, hardware, AI, and mentorship.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button to="/services" variant="primary">
              View Services <ArrowRight className="h-4 w-4" />
            </Button>
            <Button to="/contact" variant="secondary">
              Contact Us
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
