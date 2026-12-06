import { gallery } from '../../data/gallery';
import { Container } from '../ui/Container';
import { SectionLabel } from '../ui/SectionLabel';
import { Reveal } from '../animations/Reveal';

export function LifeAtAnvioSection() {
  const items = gallery.slice(0, 6);
  if (items.length === 0) return null;

  return (
    <section className="band-alt section-pad">
      <Container className="space-y-12">
        <Reveal>
          <div className="space-y-3">
            <SectionLabel label="LIFE AT ANVIO TECH" />
            <h2 className="max-w-[20ch]">Inside Our Studio &amp; Lab</h2>
          </div>
        </Reveal>

        <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {items.map((photo) => (
            <div
              key={photo.id}
              className="group break-inside-avoid overflow-hidden rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-card)]"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-auto w-full object-cover transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
