import { PageMeta } from '../components/layout/PageMeta';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { products } from '../data/products';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { Button } from '../components/ui/Button';
import { Tag } from '../components/ui/Tag';
import { Card } from '../components/ui/Card';
import { Reveal } from '../components/animations/Reveal';
import { StaggerGroup, StaggerItem } from '../components/animations/StaggerGroup';
import { TextReveal } from '../components/animations/TextReveal';
import { ProductTourSection } from '../components/sections/ProductTourSection';
import {
  AptiNexusEcosystemDiagram,
  GridSentrixArchitectureDiagram,
} from '../components/sections/ProductDiagrams';
import NotFound from './NotFound';

export default function ProductDetail({ slug: forcedSlug }) {
  const slug = forcedSlug;
  const index = products.findIndex((p) => p.slug === slug);
  if (index === -1) return <NotFound />;

  const product = products[index];
  const prevProduct = products[(index - 1 + products.length) % products.length];
  const nextProduct = products[(index + 1) % products.length];

  return (
    <div>
      <PageMeta title={product.name} description={product.summary} />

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
        <Container className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <SectionLabel number={`0${index + 1}`} label={product.category} />
            {product.status && <Tag>{product.status}</Tag>}
          </div>

          <div className="space-y-8">
            <div className="space-y-5">
              <TextReveal
                text={product.name}
                as="h1"
                animateOnMount
                className="max-w-[20ch]"
              />
              <p className="max-w-[62ch] text-[var(--text-secondary)]">
                {product.summary}
              </p>
            </div>

            <ProductTourSection product={product} />
          </div>
        </Container>
      </section>

      {/* Problem & Solution Split */}
      <section className="band-alt section-pad section-after-hero">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <Reveal>
              <Card className="h-full space-y-3">
                <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--accent-sky)]">
                  The Problem
                </span>
                <h2>Challenge</h2>
                <p className="max-w-[62ch] text-[var(--text-secondary)]">
                  {product.problem}
                </p>
              </Card>
            </Reveal>

            <Reveal delay={0.07}>
              <Card className="h-full space-y-3 border-[#38BDF8]/30">
                <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--accent-sky)]">
                  Our Approach
                </span>
                <h2>Solution</h2>
                <p className="max-w-[62ch] text-[var(--text-secondary)]">
                  {product.solution}
                </p>
              </Card>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Features Grid + Architecture Diagram */}
      <section className="band-base section-pad">
        <Container className="space-y-12">
          <Reveal>
            <div className="space-y-3">
              <SectionLabel number="02" label="CAPABILITIES" />
              <h2 className="max-w-[20ch]">Key Features</h2>
            </div>
          </Reveal>

          <StaggerGroup stagger={0.07} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature) => (
              <StaggerItem key={feature}>
                <Card className="flex items-center gap-3.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--accent-sky)]" />
                  <span className="font-medium text-[var(--text-primary)]">{feature}</span>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div className="pt-4">
            {product.id === 'aptinexus' ? (
              <AptiNexusEcosystemDiagram />
            ) : (
              <GridSentrixArchitectureDiagram />
            )}
          </div>
        </Container>
      </section>

      {/* Grouped Tech Stack */}
      <section className="band-alt section-pad">
        <Container className="space-y-12">
          <Reveal>
            <div className="space-y-3">
              <SectionLabel number="03" label="TECHNOLOGY STACK" />
              <h2 className="max-w-[20ch]">Built With</h2>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {product.techGroups?.map((group) => (
              <Reveal key={group.group}>
                <Card className="h-full space-y-3">
                  <h3 className="font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-primary)]">
                    {group.group}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <Tag key={tech}>{tech}</Tag>
                    ))}
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Next / Prev Product Navigation + Contact CTA */}
      <section className="band-base section-pad">
        <Container className="space-y-12">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-10 sm:flex-row sm:items-center">
            <Button to={`/products/${prevProduct.slug}`} variant="secondary">
              <ArrowLeft className="h-4 w-4" /> Previous: {prevProduct.name}
            </Button>
            <Button to={`/products/${nextProduct.slug}`} variant="secondary">
              Next: {nextProduct.name} <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="space-y-2">
              <h2 className="max-w-[20ch]">Interested in {product.name}?</h2>
              <p className="max-w-[62ch] text-[var(--text-secondary)]">
                Reach out to discuss collaboration, deployment, or technical details.
              </p>
            </div>
            <Button to="/contact" variant="primary">
              Let&apos;s Work Together <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
