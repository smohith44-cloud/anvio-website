import { PageMeta } from '../components/layout/PageMeta';
import {
  BrainCircuit,
  Code2,
  Cpu,
  FlaskConical,
  GraduationCap,
  Radio,
  Wifi,
} from 'lucide-react';
import { technologyDomains } from '../data/technologies';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { Card } from '../components/ui/Card';
import { Tag } from '../components/ui/Tag';
import { Reveal } from '../components/animations/Reveal';
import { StaggerGroup, StaggerItem } from '../components/animations/StaggerGroup';
import { TextReveal } from '../components/animations/TextReveal';
import { TiltCard } from '../components/animations/TiltCard';

const DOMAIN_ICONS = {
  'software-digital': Code2,
  'embedded-systems': Cpu,
  'electronics-engineering': Radio,
  'ai-ml': BrainCircuit,
  iot: Wifi,
  edtech: GraduationCap,
  'research-innovation': FlaskConical,
};

export default function Technologies() {
  return (
    <div>
      <PageMeta
        title="Technologies & Domains"
        description="Engineering domains and technologies used across ANVIO TECH platforms and solutions."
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
          <SectionLabel number="01" label="TECHNOLOGIES & DOMAINS" />
          <TextReveal
            text="Domains & Technical Stack"
            as="h1"
            animateOnMount
            className="max-w-[20ch]"
          />
          <p className="max-w-[62ch] text-[var(--text-secondary)]">
            Core engineering domains and technologies powering our products and prototypes.
          </p>
        </Container>
      </section>

      {/* Domains Grid */}
      <section className="band-alt section-pad section-after-hero">
        <Container className="space-y-12">
          <Reveal>
            <div className="space-y-2">
              <SectionLabel number="02" label="DOMAINS" />
              <h2 className="max-w-[20ch]">Seven Core Engineering Domains</h2>
            </div>
          </Reveal>

          <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {technologyDomains.map((item, idx) => {
              const Icon = DOMAIN_ICONS[item.id] || Code2;
              const isAmber = item.id === 'edtech';
              return (
                <StaggerItem key={item.id}>
                  <TiltCard className="h-full">
                    <Card
                      accent={isAmber ? 'amber' : 'sky'}
                      className="flex h-full flex-col justify-between gap-5"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={
                            isAmber
                              ? 'inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--accent-amber)]'
                              : 'inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--accent-sky)]'
                          }
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3>{item.domain}</h3>
                      <div className="flex flex-wrap gap-2">
                        {item.technologies.map((tech) => (
                          <Tag key={tech} accent={isAmber ? 'amber' : 'sky'}>
                            {tech}
                          </Tag>
                        ))}
                      </div>
                    </Card>
                  </TiltCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </Container>
      </section>

      {/* Grouped Technology Chip Cloud */}
      <section className="band-base section-pad">
        <Container className="space-y-12">
          <Reveal>
            <div className="space-y-2">
              <SectionLabel number="03" label="STACK BY DOMAIN" />
              <h2 className="max-w-[20ch]">Technology Chip Cloud</h2>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {technologyDomains.map((item) => (
              <Reveal key={item.id}>
                <Card className="space-y-4">
                  <h3 className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--text-primary)]">
                    {item.domain}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <Tag key={tech}>{tech}</Tag>
                    ))}
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
