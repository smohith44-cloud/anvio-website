import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/layout/PageMeta';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, BrainCircuit, CheckCircle2, Code2, Cpu, Microchip } from 'lucide-react';
import { company } from '../data/company';
import { homeData } from '../data/home';
import { products } from '../data/products';
import { whyChooseItems } from '../data/whyChoose';
import { workshops } from '../data/workshops';
import { technologyDomains } from '../data/technologies';
import { team } from '../data/team';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { Button } from '../components/ui/Button';
import { Tag } from '../components/ui/Tag';
import { Card } from '../components/ui/Card';
import { PortraitFrame } from '../components/ui/PortraitFrame';
import { Reveal } from '../components/animations/Reveal';
import { StaggerGroup, StaggerItem } from '../components/animations/StaggerGroup';
import { TextReveal } from '../components/animations/TextReveal';
import { ParallaxBox } from '../components/animations/ParallaxBox';
import { LineDraw } from '../components/animations/LineDraw';
import { MagneticButton } from '../components/animations/MagneticButton';
import { TiltCard } from '../components/animations/TiltCard';
import { Marquee } from '../components/animations/Marquee';
import { HeroGlowBackground } from '../components/sections/HeroGlowBackground';
import { HeroRotatingWord } from '../components/sections/HeroRotatingWord';
import { HeroWaveLines } from '../components/sections/HeroWaveLines';
import { AptiNexusCardVisual, GridSentrixCardVisual } from '../components/sections/ProductCardVisuals';
import { PathChooserSection } from '../components/sections/PathChooserSection';
import { WhatWeDoSection } from '../components/sections/WhatWeDoSection';
import { ServicesPreviewSection } from '../components/sections/ServicesPreviewSection';
import { FounderMessageSection } from '../components/sections/FounderMessageSection';
import { LifeAtAnvioSection } from '../components/sections/LifeAtAnvioSection';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const UNIQUE_TECH_NAMES = Array.from(
  new Set(technologyDomains.flatMap((domain) => domain.technologies))
);

const BUILT_WITH_TECH = [
  'React',
  'Python',
  'Flask',
  'FastAPI',
  'Firebase',
  'ESP32',
  'MQTT',
  'LoRa',
  'PostgreSQL',
  'AWS',
  'Google Cloud',
  'Gemini API',
];

const CAPABILITY_ICONS = {
  software: Code2,
  hardware: Cpu,
  embedded: Microchip,
  'ai-ml': BrainCircuit,
};

export default function Home() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const heroRef = useRef(null);

  const scrollToProducts = () => {
    const target = document.getElementById('featured-products');
    if (!target) return;
    if (window.__anvioLenis) {
      window.__anvioLenis.scrollTo(target);
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      <PageMeta
        title={`${company.name} — ${company.tagline}`}
        description={company.philosophy}
        isHome
      />

      {/* 1. HERO (animations unchanged; capability strip + Built With row) */}
      <section
        ref={heroRef}
        className="band-base relative flex min-h-screen flex-col justify-between overflow-hidden pt-36 text-[var(--text-primary)] sm:pt-40"
      >
        <HeroGlowBackground containerRef={heroRef} />
        <HeroWaveLines containerRef={heroRef} />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-[#0A1020] via-[#0A1020]/88 to-transparent lg:w-[62%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-40 bg-gradient-to-t from-[#0A1020] to-transparent lg:hidden"
        />

        <Container className="my-auto py-10">
          <div className="max-w-[820px] space-y-6">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-[var(--accent-sky)]" />
              <span className="font-mono text-[12px] font-medium tracking-[0.14em] uppercase text-[var(--accent-sky)]">
                {homeData.hero.eyebrow}
              </span>
            </div>

            <h1 className="max-w-[820px] text-[clamp(40px,5vw,64px)] leading-[1.08] text-white">
              <TextReveal
                text="Engineering ideas"
                as="span"
                animateOnMount
                className="flex flex-wrap gap-x-[0.26em]"
              />
              <span className="flex flex-wrap items-baseline gap-x-[0.26em]">
                <TextReveal
                  text="into intelligent"
                  as="span"
                  delay={0.14}
                  animateOnMount
                  className="inline-flex flex-wrap gap-x-[0.26em]"
                />
                <span className="inline-flex items-baseline whitespace-nowrap">
                  <TextReveal
                    text="solutions"
                    as="span"
                    delay={0.26}
                    animateOnMount
                    className="inline-flex"
                  />
                  <motion.span
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25, delay: 0.34 }}
                    className="text-[var(--accent-sky)]"
                  >
                    .
                  </motion.span>
                </span>
              </span>
            </h1>

            <p className="font-display text-base font-semibold text-white/95 sm:text-lg">
              {company.tagline}
            </p>

            <HeroRotatingWord />

            <p className="max-w-[560px] text-[var(--text-secondary)]">
              {homeData.hero.intro}
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:gap-4">
              <Button type="button" variant="primary" onClick={scrollToProducts}>
                <span>{homeData.hero.primaryCta}</span>
                <ArrowDown className="h-4 w-4" />
              </Button>
              <Button to="/contact" variant="secondary">
                <span>{homeData.hero.secondaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Container>

        {/* Bottom Capability Strip + Built With Row */}
        <Container className="space-y-4 pb-12 sm:pb-6">
          <div className="grid grid-cols-2 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] md:grid-cols-4 md:divide-x md:divide-y-0">
            {homeData.hero.capabilityTiles.map((tile, idx) => {
              const Icon = CAPABILITY_ICONS[tile.id] || Code2;
              return (
                <motion.div
                  key={tile.id}
                  initial={prefersReducedMotion ? false : { opacity: 0.001, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.5,
                    delay: prefersReducedMotion ? 0 : 0.2 + idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group border-t-2 border-t-transparent px-4 py-4 transition-[transform,border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-t-[var(--accent-sky)]"
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5 text-[var(--accent-sky)]" />
                    <span className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[var(--text-primary)]">
                      0{idx + 1} {tile.label}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[14px] leading-snug text-[var(--text-muted)]">
                    {tile.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3">
            <span className="mr-1 font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-white/60">
              BUILT WITH
            </span>
            {BUILT_WITH_TECH.map((tech) => (
              <span
                key={tech}
                className="rounded-[6px] border border-white/10 px-2.5 py-0.5 font-mono text-[11px] text-white/60"
              >
                {tech}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* 2. VISITOR PATH CHOOSER (bg-band) */}
      <PathChooserSection />

      {/* 3. WHO WE ARE + PHILOSOPHY (merged on bg-base) */}
      <section className="band-base section-pad overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 50% at 20% 45%, rgba(56, 189, 248, 0.06) 0%, transparent 70%)',
          }}
        />
        <Container className="space-y-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="space-y-5 lg:col-span-5">
              <SectionLabel number="01" label={homeData.whoWeAre.labelText} />
              <h2 className="max-w-[18ch]">
                Rooted in <span className="text-[var(--accent-sky)]">Care.</span> Driven by Engineering.
              </h2>

              <div className="space-y-2 pt-2">
                <span aria-hidden="true" className="block h-[2px] w-12 bg-[var(--accent-amber)]" />
                <p className="font-display text-lg font-medium text-[var(--accent-amber)]">
                  Anbu (அன்பு) means care.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.07} className="space-y-6 lg:col-span-7">
              <p className="max-w-[62ch] text-[var(--text-secondary)]">
                {homeData.whoWeAre.story}
              </p>
              <div>
                <Button to="/about" variant="secondary">
                  {homeData.whoWeAre.ctaLabel} <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div className="border-t border-[var(--border-subtle)] pt-12 space-y-5">
              <SectionLabel label="OUR PHILOSOPHY" />
              <h2 className="max-w-[24ch] text-[var(--text-primary)]">
                Building technology with{' '}
                <span className="text-[var(--accent-sky)]">purpose</span>, innovation with{' '}
                <span className="text-[var(--accent-amber)]">care</span> and success through{' '}
                <span className="text-white">mentorship</span>.
              </h2>
              <LineDraw width={160} height={4} d="M 0 2 L 160 2" stroke="#38BDF8" strokeWidth={1.5} />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 3. WHAT WE DO (bg-base + amber mentorship block) */}
      <WhatWeDoSection />

      {/* 4. SERVICES COMPACT ROW (bg-band) */}
      <ServicesPreviewSection />

      {/* 5. FEATURED PRODUCTS (bg-band + browser interface mockups) */}
      <section id="featured-products" className="band-alt section-pad overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 50% at 50% 25%, rgba(56, 189, 248, 0.06) 0%, transparent 70%)',
          }}
        />

        <Container className="space-y-12">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="space-y-3">
                <SectionLabel number="04" label="FEATURED PRODUCTS" />
                <h2 className="max-w-[20ch]">
                  Built In-House for <span className="text-[var(--accent-sky)]">Real-World Impact</span>
                </h2>
              </div>
              <Button to="/products" variant="secondary">
                All Products <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </Reveal>

          <StaggerGroup stagger={0.07} className="grid gap-8 lg:grid-cols-2">
            {products.map((product) => (
              <StaggerItem key={product.id}>
                <TiltCard className="h-full">
                  <Card className="relative flex h-full flex-col justify-between gap-6 overflow-hidden">
                    <div className="space-y-5">
                      {product.logo?.src ? (
                        <ParallaxBox range={14}>
                          <div className="flex h-44 items-center justify-center rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4">
                            <img
                              src={product.logo.src}
                              alt={`${product.name} logo`}
                              loading="lazy"
                              className="max-h-32 w-auto object-contain"
                            />
                          </div>
                        </ParallaxBox>
                      ) : product.id === 'aptinexus' ? (
                        <AptiNexusCardVisual screenshot={product.screenshots?.[0]} autoCycle />
                      ) : (
                        <GridSentrixCardVisual screenshot={product.screenshots?.[0]} autoCycle />
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--accent-sky)]">
                          {product.category}
                        </span>
                        {product.status && <Tag>{product.status}</Tag>}
                      </div>

                      <h3>{product.name}</h3>
                      <p className="max-w-[62ch] text-[var(--text-secondary)]">
                        {product.summary}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {product.techStack.slice(0, 6).map((tech) => (
                          <Tag key={tech}>{tech}</Tag>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-[var(--border-subtle)] pt-5">
                      <Button to={`/products/${product.slug}`} variant="tertiary">
                        View Details <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </Card>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* 6. WHY CHOOSE ANVIO TECH (bg-base) */}
      <section className="band-base section-pad overflow-hidden">
        <Container className="space-y-12">
          <Reveal>
            <div className="max-w-2xl space-y-3">
              <SectionLabel number="05" label="WHY CHOOSE ANVIO TECH" />
              <h2 className="max-w-[20ch]">
                Engineering Discipline Meets <span className="text-[var(--accent-sky)]">Human Mentorship</span>
              </h2>
            </div>
          </Reveal>

          <StaggerGroup stagger={0.07} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseItems.map((item, idx) => (
              <StaggerItem key={item.id}>
                <Card className="h-full space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[var(--accent-sky)]">
                      0{idx + 1}
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-[var(--accent-sky)]" />
                  </div>
                  <h3>{item.title}</h3>
                  <p className="max-w-[62ch] text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* OPTIONAL: FOUNDER MESSAGE (renders nothing while quote is empty) */}
      <FounderMessageSection />

      {/* 7. PEOPLE STRIP (bg-band, single row of all 9 real team members) */}
      <section className="band-alt section-pad overflow-hidden">
        <Container className="space-y-12">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="space-y-3">
              <SectionLabel number="06" label="PEOPLE" />
              <h2 className="max-w-[20ch]">
                People Building With <span className="text-[var(--accent-sky)]">Care and Precision.</span>
              </h2>
            </div>
            <Button to="/team" variant="secondary">
              Meet the Team <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 lg:grid lg:grid-cols-9 lg:gap-4 lg:overflow-visible lg:pb-0">
            {team.map((member) => (
              <Link
                key={member.id}
                to="/team"
                className="group flex shrink-0 snap-start flex-col items-center rounded-lg text-center"
              >
                <PortraitFrame
                  src={member.photo}
                  alt={`${member.name}, ${member.role} at ANVIO TECH`}
                  name={member.name}
                  focus={member.focus || '50% 20%'}
                  variant="mini"
                />
                <span className="mt-3 w-[120px] truncate font-display text-[14px] font-medium text-[var(--text-primary)]">
                  {member.name}
                </span>
                <span className="w-[120px] truncate text-[12px] text-[var(--text-muted)]">
                  {member.role}
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* OPTIONAL: LIFE AT ANVIO TECH (renders nothing while gallery.js is empty) */}
      <LifeAtAnvioSection />

      {/* 8. SHAPING FUTURE ENGINEERS (bg-base + amber hairline + 8% amber radial glow) */}
      <section className="band-base section-pad overflow-hidden border-t border-[#F5A524]/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 50% at 75% 20%, rgba(245, 165, 36, 0.08) 0%, transparent 70%)',
          }}
        />

        <Container className="space-y-12">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="space-y-3">
                <SectionLabel number="07" label="SHAPING FUTURE ENGINEERS" accent="amber" />
                <h2 className="max-w-[20ch]">
                  Hands-On Five-Day <span className="text-[var(--accent-amber)]">Technical Workshops</span>
                </h2>
              </div>
              <Button to="/workshops" variant="primary" accent="amber">
                Explore Workshops <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </Reveal>

          <StaggerGroup stagger={0.07} className="grid gap-8 md:grid-cols-2">
            {workshops.map((workshop) => (
              <StaggerItem key={workshop.id}>
                <Card accent="amber" className="flex h-full flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <ParallaxBox range={12}>
                      <div
                        style={{ aspectRatio: workshop.poster.aspectRatio }}
                        className="mx-auto flex max-h-[380px] w-full items-center justify-center overflow-hidden rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-base)]"
                      >
                        <img
                          src={workshop.poster.thumb}
                          alt={workshop.poster.alt}
                          loading="lazy"
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </ParallaxBox>
                    <Tag accent="amber">{workshop.duration.toUpperCase()}</Tag>
                    <h3>{workshop.title}</h3>
                    {workshop.description && (
                      <p className="max-w-[62ch] text-[var(--text-secondary)]">
                        {workshop.description}
                      </p>
                    )}
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* 9. TECHNOLOGIES MARQUEE (bg-band) */}
      <section className="band-alt section-pad overflow-hidden">
        <Container className="space-y-12">
          <SectionLabel number="08" label="TECHNOLOGIES WE WORK WITH" />
          <Marquee
            items={UNIQUE_TECH_NAMES}
            speed={28}
            renderItem={(tech) => <Tag>{tech}</Tag>}
          />
        </Container>
      </section>

      {/* 10. CTA BAND (bg-base + soft sky radial glow) */}
      <section className="band-base section-pad overflow-hidden border-t border-[#38BDF8]/30">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 60% at 50% 100%, rgba(56, 189, 248, 0.08) 0%, transparent 70%)',
          }}
        />
        <Container>
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-4">
                <SectionLabel number="09" label={homeData.ctaBand.labelText} />
                <h2 className="max-w-[20ch] text-white">{homeData.ctaBand.title}</h2>
                <p className="max-w-[62ch] text-[var(--text-secondary)]">
                  {homeData.ctaBand.subtitle}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <MagneticButton>
                  <Button to="/contact" variant="primary">
                    {homeData.ctaBand.primaryCta} <ArrowRight className="h-4 w-4" />
                  </Button>
                </MagneticButton>
                <Button to="/careers" variant="secondary">
                  {homeData.ctaBand.secondaryCta}
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
