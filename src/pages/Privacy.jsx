// FOUNDER REVIEW: have this notice checked before launch.
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/layout/PageMeta';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { Card } from '../components/ui/Card';
import { TextReveal } from '../components/animations/TextReveal';
import { company } from '../data/company';

export default function Privacy() {
  const contactEmail = company.contact?.email?.trim();

  return (
    <>
      <PageMeta
        title="Privacy Notice"
        description={`How ${company.name} handles information shared through our Contact and Careers forms.`}
      />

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
          <SectionLabel number="01" label="PRIVACY NOTICE" />
          <TextReveal
            text="How we handle the details you share with us."
            as="h1"
            animateOnMount
            className="max-w-[20ch]"
          />
          <p className="max-w-[62ch] text-[var(--text-secondary)]">
            We keep things simple and collect only what you choose to send when reaching out to us.
          </p>
        </Container>
      </section>

      <section className="band-alt section-pad section-after-hero">
        <Container className="space-y-6">
          <div className="max-w-3xl space-y-6">
            <Card interactive={false} className="space-y-3">
              <h2>Information you share through our forms</h2>
              <p className="max-w-[62ch] text-[var(--text-secondary)]">
                When you fill out the{' '}
                <Link to="/contact" className="font-medium text-[var(--accent-sky)] hover:underline">
                  Contact form
                </Link>
                , we ask for your name, email address, what you need, subject, and message, along with
                an optional phone number and organisation name. When you submit the{' '}
                <Link to="/careers" className="font-medium text-[var(--accent-sky)] hover:underline">
                  Careers expression of interest form
                </Link>
                , we ask for your name, email address, area of interest, and a short message, along with
                an optional portfolio or LinkedIn link.
              </p>
            </Card>

            <Card interactive={false} className="space-y-3">
              <h2>Why we collect it</h2>
              <p className="max-w-[62ch] text-[var(--text-secondary)]">
                We use this information solely to read your enquiry or expression of interest and
                respond to you. We do not sell, rent, or share your details with third parties for
                marketing.
              </p>
            </Card>

            <Card interactive={false} className="space-y-3">
              <h2>Updating or removing your details</h2>
              <p className="max-w-[62ch] text-[var(--text-secondary)]">
                You can ask us to correct or delete any details you have previously shared with us at
                any time.
                {contactEmail ? (
                  <>
                    {' '}
                    To make a request, write to{' '}
                    <a
                      href={`mailto:${contactEmail}`}
                      className="font-medium text-[var(--accent-sky)] hover:underline"
                    >
                      {contactEmail}
                    </a>
                    .
                  </>
                ) : null}
              </p>
            </Card>
          </div>
        </Container>
      </section>
    </>
  );
}
