import { ArrowRight } from 'lucide-react';
import { products } from '../data/products';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { PageMeta } from '../components/layout/PageMeta';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Tag } from '../components/ui/Tag';
import { Reveal } from '../components/animations/Reveal';
import { TextReveal } from '../components/animations/TextReveal';
import { ParallaxBox } from '../components/animations/ParallaxBox';
import { AptiNexusCardVisual, GridSentrixCardVisual } from '../components/sections/ProductCardVisuals';
import { cn } from '../utils/cn';

export default function Products() {
  return (
    <div>
      <PageMeta
        title="Products"
        description="Explore ANVIO TECH's in-house platforms: AptiNexus and GridSentrix."
      />

      {/* Intro */}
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
          <SectionLabel number="01" label="PRODUCTS" />
          <TextReveal
            text="Intelligent Platforms Built In-House."
            as="h1"
            animateOnMount
            className="max-w-[20ch]"
          />
          <p className="max-w-[62ch] text-[var(--text-secondary)]">
            Purpose-built software, AI, and IoT systems addressing real-world placement preparation and infrastructure monitoring challenges.
          </p>
        </Container>
      </section>

      {/* Product Showcases */}
      <section className="band-alt section-pad section-after-hero">
        <Container className="space-y-12">
          {products.map((product, index) => {
            const hasLogo = Boolean(product.logo?.src);
            const isReversed = index % 2 === 1;

            return (
              <Reveal key={product.id}>
                <Card className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                  <div
                    className={cn(
                      'lg:col-span-5',
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    )}
                  >
                    {hasLogo ? (
                      <ParallaxBox range={14}>
                        <div className="flex h-72 items-center justify-center rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-base)] p-8 sm:h-80">
                          <img
                            src={product.logo.src}
                            alt={`${product.name} logo`}
                            loading="lazy"
                            className="max-h-52 w-auto object-contain"
                          />
                        </div>
                      </ParallaxBox>
                    ) : product.id === 'aptinexus' ? (
                      <AptiNexusCardVisual screenshot={product.screenshots?.[0]} />
                    ) : (
                      <GridSentrixCardVisual screenshot={product.screenshots?.[0]} />
                    )}
                  </div>

                  <div
                    className={cn(
                      'space-y-5 lg:col-span-7',
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    )}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--accent-sky)]">
                        {product.category}
                      </span>
                      {product.status && <Tag>{product.status}</Tag>}
                    </div>

                    <h2>{product.name}</h2>

                    <p className="max-w-[62ch] text-[var(--text-secondary)]">
                      {product.summary}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {product.techStack.map((tech) => (
                        <Tag key={tech}>{tech}</Tag>
                      ))}
                    </div>

                    <div className="pt-2">
                      <Button to={`/products/${product.slug}`} variant="secondary">
                        View Details <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </Container>
      </section>
    </div>
  );
}
