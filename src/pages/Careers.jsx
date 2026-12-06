import { Link } from 'react-router-dom';
import { PageMeta } from '../components/layout/PageMeta';
import { company } from '../data/company';
import { useFormValidation } from '../hooks/useFormValidation';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Reveal } from '../components/animations/Reveal';
import { TextReveal } from '../components/animations/TextReveal';
import { cn } from '../utils/cn';

const INTEREST_AREAS = [
  'Software',
  'Hardware',
  'Embedded',
  'AI/ML',
  'Electronics',
  'UI/UX',
  'Other',
];

const SCHEMA = {
  name: { required: true, requiredMessage: 'Full name is required.' },
  email: { required: true, email: true, requiredMessage: 'Email address is required.' },
  phone: { required: true, phone: true, requiredMessage: 'Phone number is required.' },
  interest: { required: true, requiredMessage: 'Please select an area of interest.' },
  message: {
    required: true,
    minLength: 15,
    requiredMessage: 'Please tell us briefly about your interests.',
  },
  portfolio: { required: false, url: true },
};

export default function Careers() {
  const { values, errors, touched, submitResult, handleChange, handleBlur, handleSubmit } =
    useFormValidation({
      initialValues: {
        name: '',
        email: '',
        phone: '',
        interest: 'Software',
        message: '',
        portfolio: '',
      },
      schema: SCHEMA,
      formType: 'careers',
    });

  const inputClass = (field) =>
    cn(
      'w-full rounded-[10px] border bg-[var(--bg-base)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors duration-200',
      touched[field] && errors[field]
        ? 'border-rose-400'
        : 'border-[var(--border-subtle)] focus:border-[var(--accent-amber)]'
    );

  return (
    <div>
      <PageMeta
        title="Careers"
        description="Build your future with ANVIO TECH. Submit an open application in software, hardware, embedded systems, AI/ML, electronics, or UI/UX."
      />

      {/* Hero (Amber radial glow 8%) */}
      <section className="band-base hero-inner-pad overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 80% 25%, rgba(245, 165, 36, 0.08) 0%, transparent 70%)',
          }}
        />
        <Container className="space-y-6">
          <SectionLabel number="01" label="CAREERS" accent="amber" />
          <TextReveal
            text="Build Your Future With ANVIO TECH."
            as="h1"
            animateOnMount
            className="max-w-[20ch]"
          />
          <p className="max-w-[62ch] text-[var(--text-secondary)]">
            We welcome curious builders, learners, and engineers who care about technology, innovation, and thoughtful problem-solving.
          </p>
        </Container>
      </section>

      {/* Open Applications (Amber top hairline + 8% amber radial glow) */}
      <section className="band-alt section-pad section-after-hero overflow-hidden border-t border-[#F5A524]/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 15% 30%, rgba(245, 165, 36, 0.08) 0%, transparent 70%)',
          }}
        />
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="space-y-6 lg:col-span-5">
              <SectionLabel number="02" label="OPEN APPLICATIONS" accent="amber" />
              <h2 className="max-w-[18ch]">No Listed Openings Right Now</h2>
              <p className="max-w-[62ch] text-[var(--text-secondary)]">
                We do not have specific job openings listed at the moment. However, open applications from people interested in software, hardware, embedded systems, AI/ML, electronics, and design are always welcome.
              </p>
              <Card accent="amber" interactive={false} className="space-y-2 border-[#F5A524]/25">
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--accent-amber)]">
                  Our Philosophy
                </p>
                <p className="text-sm text-[var(--text-secondary)]">{company.philosophy}</p>
              </Card>
            </Reveal>

            <Reveal delay={0.07} className="lg:col-span-7">
              <Card accent="amber" interactive={false}>
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="careers-name" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">
                        Full Name *
                      </label>
                      <input
                        id="careers-name"
                        name="name"
                        type="text"
                        value={values.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(touched.name && errors.name)}
                        aria-describedby={errors.name ? 'careers-name-error' : undefined}
                        className={inputClass('name')}
                      />
                      {touched.name && errors.name && (
                        <p id="careers-name-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="careers-email" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">
                        Email Address *
                      </label>
                      <input
                        id="careers-email"
                        name="email"
                        type="email"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(touched.email && errors.email)}
                        aria-describedby={errors.email ? 'careers-email-error' : undefined}
                        className={inputClass('email')}
                      />
                      {touched.email && errors.email && (
                        <p id="careers-email-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="careers-phone" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">
                        Phone Number *
                      </label>
                      <input
                        id="careers-phone"
                        name="phone"
                        type="tel"
                        value={values.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(touched.phone && errors.phone)}
                        aria-describedby={errors.phone ? 'careers-phone-error' : undefined}
                        className={inputClass('phone')}
                      />
                      {touched.phone && errors.phone && (
                        <p id="careers-phone-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="careers-interest" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">
                        Area of Interest *
                      </label>
                      <select
                        id="careers-interest"
                        name="interest"
                        value={values.interest}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(touched.interest && errors.interest)}
                        aria-describedby={errors.interest ? 'careers-interest-error' : undefined}
                        className={inputClass('interest')}
                      >
                        {INTEREST_AREAS.map((area) => (
                          <option key={area} value={area}>
                            {area}
                          </option>
                        ))}
                      </select>
                      {touched.interest && errors.interest && (
                        <p id="careers-interest-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.interest}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="careers-portfolio" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">
                      Portfolio or LinkedIn URL (optional)
                    </label>
                    <input
                      id="careers-portfolio"
                      name="portfolio"
                      type="url"
                      placeholder="https://"
                      value={values.portfolio}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(touched.portfolio && errors.portfolio)}
                      aria-describedby={errors.portfolio ? 'careers-portfolio-error' : undefined}
                      className={inputClass('portfolio')}
                    />
                    {touched.portfolio && errors.portfolio && (
                      <p id="careers-portfolio-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.portfolio}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="careers-message" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">
                      Message *
                    </label>
                    <textarea
                      id="careers-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(touched.message && errors.message)}
                      aria-describedby={errors.message ? 'careers-message-error' : undefined}
                      className={inputClass('message')}
                    />
                    {touched.message && errors.message && (
                      <p id="careers-message-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Button type="submit" variant="primary" accent="amber">
                      Submit Application
                    </Button>
                    {submitResult && (
                      <p role="status" className="mt-2.5 text-xs text-[var(--text-muted)]">
                        {submitResult.notice}
                      </p>
                    )}
                    <p className="mt-3 text-xs text-[var(--text-muted)]">
                      By submitting this form, you agree to our{' '}
                      <Link
                        to="/privacy"
                        className="font-medium text-[var(--accent-amber)] underline-offset-2 hover:underline"
                      >
                        Privacy Notice
                      </Link>
                      .
                    </p>
                  </div>
                </form>
              </Card>
            </Reveal>
          </div>
        </Container>
      </section>
    </div>
  );
}
