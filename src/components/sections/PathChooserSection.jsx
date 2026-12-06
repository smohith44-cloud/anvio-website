import { ArrowRight, GraduationCap, Rocket, Users } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionLabel } from '../ui/SectionLabel';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { StaggerGroup, StaggerItem } from '../animations/StaggerGroup';
import { cn } from '../../utils/cn';

const PATHS = [
  {
    id: 'build',
    title: 'Build something with us',
    description:
      'Bring a software, hardware, embedded or AI idea. We help take it from concept to a working solution.',
    cta: 'Start a project',
    to: '/contact?need=project',
    accent: 'sky',
    Icon: Rocket,
  },
  {
    id: 'learn',
    title: 'Learn with us',
    description:
      'Hands-on workshops, technical mentorship and project-based learning for aspiring engineers.',
    cta: 'See workshops',
    to: '/workshops',
    accent: 'amber',
    Icon: GraduationCap,
  },
  {
    id: 'join',
    title: 'Join us',
    description:
      'We welcome people who care about technology, innovation and engineering.',
    cta: 'Explore careers',
    to: '/careers',
    accent: 'amber',
    Icon: Users,
  },
];

export function PathChooserSection() {
  return (
    <section className="band-alt section-pad overflow-hidden">
      <Container className="space-y-12">
        <Reveal>
          <div className="space-y-3">
            <SectionLabel label="WHERE DO YOU WANT TO START?" />
            <h2 className="max-w-[20ch]">Three ways to work with ANVIO TECH.</h2>
          </div>
        </Reveal>

        <StaggerGroup stagger={0.07} className="grid gap-6 md:grid-cols-3">
          {PATHS.map((path) => {
            const { Icon } = path;
            const isAmber = path.accent === 'amber';
            return (
              <StaggerItem key={path.id}>
                <Card
                  accent={path.accent}
                  className="group flex h-full flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <span
                      className={cn(
                        'inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-base)] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[3px]',
                        isAmber ? 'text-[var(--accent-amber)]' : 'text-[var(--accent-sky)]'
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3>{path.title}</h3>
                    <p className="max-w-[62ch] text-[var(--text-secondary)]">
                      {path.description}
                    </p>
                  </div>

                  <div className="pt-1">
                    <Button to={path.to} variant="tertiary" accent={path.accent}>
                      {path.cta} <ArrowRight className="h-4 w-4" />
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
