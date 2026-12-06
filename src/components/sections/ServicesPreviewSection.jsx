import { ArrowRight, BrainCircuit, Code2, Cpu, GraduationCap } from 'lucide-react';
import { serviceGroups } from '../../data/services';
import { Container } from '../ui/Container';
import { SectionLabel } from '../ui/SectionLabel';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { StaggerGroup, StaggerItem } from '../animations/StaggerGroup';

const DOMAIN_SUMMARIES = {
  'software-digital': 'Web applications, portals, dashboards, and custom software built for real workflows.',
  'hardware-engineering': 'Embedded firmware, IoT sensor nodes, and PCB prototypes engineered end-to-end.',
  'ai-emerging': 'Practical AI/ML models, intelligent automation, and data-driven platforms.',
  'education-mentorship': 'Hands-on workshops, technical training, and mentorship for aspiring engineers.',
};

const DOMAIN_ICONS = {
  'software-digital': Code2,
  'hardware-engineering': Cpu,
  'ai-emerging': BrainCircuit,
  'education-mentorship': GraduationCap,
};

export function ServicesPreviewSection() {
  return (
    <section className="band-base section-pad overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 15% 30%, rgba(56, 189, 248, 0.06) 0%, transparent 70%)',
        }}
      />

      <Container className="space-y-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="space-y-3">
              <SectionLabel number="03" label="SERVICES" />
              <h2 className="max-w-[20ch]">
                End-to-End Capabilities Across{' '}
                <span className="text-[var(--accent-sky)]">Four Domains</span>
              </h2>
            </div>
            <Button to="/services" variant="secondary">
              View All Services <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Reveal>

        <StaggerGroup stagger={0.07} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {serviceGroups.map((group) => {
            const Icon = DOMAIN_ICONS[group.id] || Code2;
            const isAmber = group.id === 'education-mentorship';
            return (
              <StaggerItem key={group.id}>
                <Card
                  accent={isAmber ? 'amber' : 'sky'}
                  className="flex h-full flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={
                          isAmber
                            ? 'inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--accent-amber)]'
                            : 'inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--accent-sky)]'
                        }
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {group.number}
                      </span>
                    </div>
                    <h3>{group.title}</h3>
                    <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                      {DOMAIN_SUMMARIES[group.id]}
                    </p>
                  </div>

                  <div className="pt-1">
                    <Button
                      to="/services"
                      variant="tertiary"
                      accent={isAmber ? 'amber' : 'sky'}
                    >
                      Explore <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}
