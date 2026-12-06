import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  Check,
  Info,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Tag,
  User,
} from 'lucide-react';
import { faqItems } from '../data/faq';
import { useFormValidation } from '../hooks/useFormValidation';
import { PageMeta } from '../components/layout/PageMeta';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { Card } from '../components/ui/Card';
import { Accordion } from '../components/ui/Accordion';
import { Reveal } from '../components/animations/Reveal';
import { StaggerGroup, StaggerItem } from '../components/animations/StaggerGroup';
import { TextReveal } from '../components/animations/TextReveal';
import { ContactSidePanel } from '../components/sections/ContactSidePanel';
import { cn } from '../utils/cn';

const NEED_OPTIONS = [
  'Software or Web',
  'Hardware or Embedded',
  'AI / ML',
  'Electronics',
  'UI/UX Design',
  'Mentorship or Workshop',
  'Other',
];

const SCHEMA = {
  name: { required: true, requiredMessage: 'Name is required.' },
  email: { required: true, email: true, requiredMessage: 'Email address is required.' },
  phone: { required: true, phone: true, requiredMessage: 'Phone number is required.' },
  organization: { required: false },
  need: { required: true, requiredMessage: 'Please select what you need.' },
  subject: { required: true, requiredMessage: 'Subject is required.' },
  message: {
    required: true,
    minLength: 15,
    requiredMessage: 'Please enter a message (at least 15 characters).',
  },
};

const NEED_PARAM_MAP = {
  project: 'Software or Web',
  workshop: 'Mentorship or Workshop',
  mentorship: 'Mentorship or Workshop',
};

function resolveNeedParam(rawNeed) {
  if (!rawNeed) return '';
  const normalized = rawNeed.trim().toLowerCase();
  if (NEED_PARAM_MAP[normalized]) return NEED_PARAM_MAP[normalized];
  const exact = NEED_OPTIONS.find((option) => option.toLowerCase() === normalized);
  return exact || '';
}

function sanitizeServiceParam(rawService) {
  if (!rawService) return '';
  return rawService.replace(/[<>]/g, '').trim().slice(0, 120);
}

export default function Contact() {
  const [searchParams] = useSearchParams();
  const sanitizedService = sanitizeServiceParam(searchParams.get('service'));
  const prefilledSubject =
    searchParams.get('subject') || (sanitizedService ? `Enquiry: ${sanitizedService}` : '');
  const prefilledNeed = resolveNeedParam(searchParams.get('need'));

  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef(null);
  const nameInputRef = useRef(null);
  const textareaRef = useRef(null);

  const { values, setValues, errors, touched, submitResult, handleChange, handleBlur, handleSubmit } =
    useFormValidation({
      initialValues: {
        name: '',
        email: '',
        phone: '',
        organization: '',
        need: prefilledNeed,
        subject: prefilledSubject,
        message: '',
      },
      schema: SCHEMA,
      formType: 'contact',
    });

  useEffect(() => {
    if (prefilledSubject || prefilledNeed) {
      setValues((prev) => ({
        ...prev,
        ...(prefilledSubject ? { subject: prefilledSubject } : {}),
        ...(prefilledNeed ? { need: prefilledNeed } : {}),
      }));
    }
  }, [prefilledSubject, prefilledNeed, setValues]);

  // Auto-grow textarea up to 8 rows
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const maxHeight = 224; // ~8 rows + padding
    el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`;
  }, [values.message]);

  const handleFormSubmit = async (e) => {
    setIsSubmitting(true);
    try {
      await handleSubmit(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSelectQuickPath = (needValue) => {
    setValues((prev) => ({ ...prev, need: needValue }));
    if (typeof window !== 'undefined' && window.innerWidth < 1024 && formRef.current) {
      if (window.__anvioLenis) {
        window.__anvioLenis.scrollTo(formRef.current, { offset: -112 });
      } else {
        formRef.current.scrollIntoView({ behavior: 'smooth' });
      }
      window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 250);
    }
  };

  const isFieldValid = (field) =>
    Boolean(touched[field] && !errors[field] && String(values[field] || '').trim().length > 0);

  const inputClass = (field, { hasRightCheck = true } = {}) =>
    cn(
      'h-[52px] w-full rounded-[12px] border bg-[#0A1020] pl-11 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-[border-color,box-shadow] duration-200 focus:outline-none',
      hasRightCheck ? 'pr-10' : 'pr-4',
      touched[field] && errors[field]
        ? 'border-rose-400 focus:border-rose-400 focus:ring-[3px] focus:ring-rose-400/20'
        : 'border-[var(--border-subtle)] focus:border-[#38BDF8] focus:ring-[3px] focus:ring-[#38BDF8]/18'
    );

  return (
    <div>
      <PageMeta
        title="Contact"
        description="Get in touch with ANVIO TECH for software, hardware, embedded systems, AI/ML, workshops, or mentorship."
      />

      {/* Page Header (~64px clear below fixed navbar) */}
      <section className="band-base overflow-hidden pt-40 pb-0 sm:pt-44">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 80% 25%, rgba(56, 189, 248, 0.07) 0%, transparent 70%)',
          }}
        />
        <Container className="space-y-5">
          <SectionLabel label="CONTACT" />
          <TextReveal
            text="Have an Idea? Let's Build It Together."
            as="h1"
            animateOnMount
            className="max-w-[20ch] text-[clamp(34px,4.4vw,56px)] leading-[1.1] font-semibold [text-wrap:balance]"
          />
          <p className="max-w-[62ch] text-[var(--text-secondary)]">
            Share your project goals, workshop enquiry, or technical mentorship request.
          </p>
        </Container>
      </section>

      {/* Two-Column Layout (60% Form / 40% Sticky Side Panel) */}
      <section className="band-alt section-pad section-after-hero">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Form Card */}
            <div ref={formRef} className="lg:col-span-7">
              <Card interactive={false} className="relative overflow-hidden">
                {/* Soft sky-blue radial glow at top (8%) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-44"
                  style={{
                    background:
                      'radial-gradient(ellipse 80% 100% at 50% 0%, rgba(56, 189, 248, 0.08) 0%, transparent 75%)',
                  }}
                />

                <div className="relative z-10 space-y-6">
                  <div className="space-y-1.5">
                    <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                      Tell us about your idea
                    </h2>
                    <p className="text-xs text-[var(--text-muted)]">
                      Fields marked * are required.
                    </p>
                  </div>

                  <form onSubmit={handleFormSubmit} noValidate>
                    <StaggerGroup stagger={0.05} className="space-y-5">
                      {/* Name + Email */}
                      <StaggerItem>
                        <div className="grid gap-5 sm:grid-cols-2">
                          <div>
                            <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">
                              Name *
                            </label>
                            <div className="group relative">
                              <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)] transition-colors group-focus-within:text-[var(--accent-sky)]" />
                              <input
                                ref={nameInputRef}
                                id="contact-name"
                                name="name"
                                type="text"
                                value={values.name}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                aria-invalid={Boolean(touched.name && errors.name)}
                                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                                className={inputClass('name')}
                              />
                              {isFieldValid('name') && (
                                <Check className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[var(--accent-sky)]" />
                              )}
                            </div>
                            {touched.name && errors.name && (
                              <p id="contact-name-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                                <span>{errors.name}</span>
                              </p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">
                              Email *
                            </label>
                            <div className="group relative">
                              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)] transition-colors group-focus-within:text-[var(--accent-sky)]" />
                              <input
                                id="contact-email"
                                name="email"
                                type="email"
                                value={values.email}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                aria-invalid={Boolean(touched.email && errors.email)}
                                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                                className={inputClass('email')}
                              />
                              {isFieldValid('email') && (
                                <Check className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[var(--accent-sky)]" />
                              )}
                            </div>
                            {touched.email && errors.email && (
                              <p id="contact-email-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                                <span>{errors.email}</span>
                              </p>
                            )}
                          </div>
                        </div>
                      </StaggerItem>

                      {/* Phone + Company */}
                      <StaggerItem>
                        <div className="grid gap-5 sm:grid-cols-2">
                          <div>
                            <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">
                              Phone *
                            </label>
                            <div className="group relative">
                              <Phone className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)] transition-colors group-focus-within:text-[var(--accent-sky)]" />
                              <input
                                id="contact-phone"
                                name="phone"
                                type="tel"
                                value={values.phone}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                aria-invalid={Boolean(touched.phone && errors.phone)}
                                aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                                className={inputClass('phone')}
                              />
                              {isFieldValid('phone') && (
                                <Check className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[var(--accent-sky)]" />
                              )}
                            </div>
                            {touched.phone && errors.phone && (
                              <p id="contact-phone-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                                <span>{errors.phone}</span>
                              </p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="contact-org" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">
                              Company / Organisation
                            </label>
                            <div className="group relative">
                              <Building2 className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)] transition-colors group-focus-within:text-[var(--accent-sky)]" />
                              <input
                                id="contact-org"
                                name="organization"
                                type="text"
                                value={values.organization}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={inputClass('organization', { hasRightCheck: false })}
                              />
                            </div>
                          </div>
                        </div>
                      </StaggerItem>

                      {/* What do you need? Pill Radio Chips */}
                      <StaggerItem>
                        <div className="space-y-2.5">
                          <span id="contact-need-label" className="block text-sm font-medium text-[var(--text-primary)]">
                            What do you need? *
                          </span>
                          <div
                            role="radiogroup"
                            aria-labelledby="contact-need-label"
                            aria-invalid={Boolean(touched.need && errors.need)}
                            aria-describedby={errors.need ? 'contact-need-error' : undefined}
                            className="flex flex-wrap gap-2"
                          >
                            {NEED_OPTIONS.map((option) => {
                              const selected = values.need === option;
                              const isAmber = option === 'Mentorship or Workshop';
                              return (
                                <label
                                  key={option}
                                  className={cn(
                                    'relative inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border px-3.5 py-2 text-xs font-medium transition-colors duration-200 focus-within:ring-2 focus-within:ring-[var(--accent-sky)] focus-within:ring-offset-2 focus-within:ring-offset-[#0A1020]',
                                    selected
                                      ? isAmber
                                        ? 'border-[#F5A524]/60 bg-[#F5A524]/15 text-[var(--accent-amber)]'
                                        : 'border-[#38BDF8]/60 bg-[#38BDF8]/15 text-[var(--accent-sky)]'
                                      : 'border-[var(--border-subtle)] bg-[#0A1020] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                                  )}
                                >
                                  <input
                                    type="radio"
                                    name="need"
                                    value={option}
                                    checked={selected}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    className="sr-only"
                                  />
                                  {selected && <Check className="h-3.5 w-3.5 shrink-0" />}
                                  <span>{option}</span>
                                </label>
                              );
                            })}
                          </div>
                          {touched.need && errors.need && (
                            <p id="contact-need-error" className="flex items-center gap-1.5 text-xs text-rose-400">
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                              <span>{errors.need}</span>
                            </p>
                          )}
                        </div>
                      </StaggerItem>

                      {/* Subject */}
                      <StaggerItem>
                        <div>
                          <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">
                            Subject *
                          </label>
                          <div className="group relative">
                            <Tag className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)] transition-colors group-focus-within:text-[var(--accent-sky)]" />
                            <input
                              id="contact-subject"
                              name="subject"
                              type="text"
                              value={values.subject}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              aria-invalid={Boolean(touched.subject && errors.subject)}
                              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                              className={inputClass('subject')}
                            />
                            {isFieldValid('subject') && (
                              <Check className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[var(--accent-sky)]" />
                            )}
                          </div>
                          {touched.subject && errors.subject && (
                            <p id="contact-subject-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                              <span>{errors.subject}</span>
                            </p>
                          )}
                        </div>
                      </StaggerItem>

                      {/* Message with auto-grow & character counter */}
                      <StaggerItem>
                        <div>
                          <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">
                            Message *
                          </label>
                          <div className="group relative">
                            <MessageSquare className="pointer-events-none absolute top-4 left-3.5 h-4 w-4 text-[var(--text-muted)] transition-colors group-focus-within:text-[var(--accent-sky)]" />
                            <textarea
                              ref={textareaRef}
                              id="contact-message"
                              name="message"
                              rows={4}
                              value={values.message}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              aria-invalid={Boolean(touched.message && errors.message)}
                              aria-describedby={errors.message ? 'contact-message-error' : undefined}
                              className={cn(
                                'min-h-[124px] w-full resize-none rounded-[12px] border bg-[#0A1020] py-3.5 pr-10 pl-11 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-[border-color,box-shadow] duration-200 focus:outline-none',
                                touched.message && errors.message
                                  ? 'border-rose-400 focus:border-rose-400 focus:ring-[3px] focus:ring-rose-400/20'
                                  : 'border-[var(--border-subtle)] focus:border-[#38BDF8] focus:ring-[3px] focus:ring-[#38BDF8]/18'
                              )}
                            />
                            {isFieldValid('message') && (
                              <Check className="pointer-events-none absolute top-4 right-3.5 h-4 w-4 text-[var(--accent-sky)]" />
                            )}
                          </div>
                          <div className="mt-1.5 flex items-center justify-between gap-4">
                            <div>
                              {touched.message && errors.message && (
                                <p id="contact-message-error" className="flex items-center gap-1.5 text-xs text-rose-400">
                                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                                  <span>{errors.message}</span>
                                </p>
                              )}
                            </div>
                            <span className="font-mono text-[11px] text-[var(--text-muted)]">
                              {values.message.length} characters
                            </span>
                          </div>
                        </div>
                      </StaggerItem>

                      {/* Submit Button + Not Connected Notice + Privacy Link */}
                      <StaggerItem>
                        <div className="space-y-3 pt-1">
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="group inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[12px] bg-white px-6 text-sm font-medium text-[#0A1020] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#E2E8F0] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60"
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                <span>Sending…</span>
                              </>
                            ) : (
                              <>
                                <span>Send Message</span>
                                <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
                              </>
                            )}
                          </button>

                          {submitResult && (
                            <div
                              role="status"
                              className="flex items-start gap-2.5 rounded-[12px] border border-[var(--border-subtle)] bg-[#0A1020] px-4 py-3 text-xs text-[var(--text-secondary)]"
                            >
                              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-sky)]" />
                              <span>{submitResult.notice}</span>
                            </div>
                          )}

                          <p className="text-xs text-[var(--text-muted)]">
                            This form is not connected to an email service yet, so nothing is sent.{' '}
                            <Link
                              to="/privacy"
                              className="font-medium text-[var(--accent-sky)] underline-offset-2 hover:underline"
                            >
                              Privacy Notice
                            </Link>
                          </p>
                        </div>
                      </StaggerItem>
                    </StaggerGroup>
                  </form>
                </div>
              </Card>
            </div>

            {/* Right Column: Sticky Side Panel */}
            <aside className="lg:col-span-5 lg:sticky lg:top-28">
              <ContactSidePanel onSelectQuickPath={handleSelectQuickPath} />
            </aside>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="band-base section-pad">
        <Container className="space-y-12">
          <Reveal>
            <div className="space-y-3">
              <SectionLabel number="02" label="FAQ" />
              <h2 className="max-w-[20ch]">
                Questions, <span className="text-[var(--accent-sky)]">answered.</span>
              </h2>
            </div>
          </Reveal>

          <div className="max-w-4xl">
            <Accordion items={faqItems} />
          </div>
        </Container>
      </section>
    </div>
  );
}
