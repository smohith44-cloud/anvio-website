import { company } from '../../data/company';
import { Container } from '../ui/Container';
import { SectionLabel } from '../ui/SectionLabel';
import { Card } from '../ui/Card';
import { PortraitFrame } from '../ui/PortraitFrame';
import { Reveal } from '../animations/Reveal';

export function FounderMessageSection() {
  const { name, role, quote, photo } = company.founderMessage || {};
  if (!quote?.trim()) return null;

  return (
    <section className="band-alt section-pad">
      <Container className="space-y-8">
        <Reveal>
          <SectionLabel label="A NOTE FROM OUR FOUNDER" />
        </Reveal>

        <Reveal delay={0.07}>
          <Card interactive={false} className="flex flex-col items-start gap-8 sm:flex-row sm:items-center">
            {photo && (
              <PortraitFrame
                src={photo}
                alt={name ? `${name}, ${role || 'Founder'}` : 'Founder'}
                name={name}
                variant="leader"
              />
            )}
            <div className="space-y-4">
              <blockquote className="font-display text-xl leading-snug font-medium text-[var(--text-primary)] sm:text-2xl">
                &ldquo;{quote}&rdquo;
              </blockquote>
              {(name || role) && (
                <div>
                  {name && (
                    <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                      {name}
                    </p>
                  )}
                  {role && (
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-sky)]">
                      {role}
                    </p>
                  )}
                </div>
              )}
            </div>
          </Card>
        </Reveal>
      </Container>
    </section>
  );
}
