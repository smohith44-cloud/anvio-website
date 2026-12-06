import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  Rocket,
} from 'lucide-react';
import { company } from '../../data/company';
import { Card } from '../ui/Card';
import { Reveal } from '../animations/Reveal';
import { useMotionControl } from '../../hooks/useMotionControl';
import { cn } from '../../utils/cn';

const STEPS = [
  {
    number: '1',
    title: 'Share your idea',
    description: 'Tell us what you want to build or learn.',
  },
  {
    number: '2',
    title: 'We review it',
    description: 'We look at your request and the right way to approach it.',
  },
  {
    number: '3',
    title: 'We get in touch',
    description: 'We reply to continue the conversation.',
  },
];

const QUICK_PATHS = [
  {
    id: 'project',
    label: 'Start a project',
    need: 'Software or Web',
    accent: 'sky',
    Icon: Rocket,
  },
  {
    id: 'workshop',
    label: 'Workshop enquiry',
    need: 'Mentorship or Workshop',
    accent: 'amber',
    Icon: GraduationCap,
  },
  {
    id: 'mentorship',
    label: 'Mentorship request',
    need: 'Mentorship or Workshop',
    accent: 'amber',
    Icon: HeartHandshake,
  },
];

export function ContactSidePanel({ onSelectQuickPath }) {
  const { paused: motionPaused } = useMotionControl();
  const [forceVisible, setForceVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setForceVisible(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  const directItems = [
    company.contact.email && {
      label: 'Email',
      value: company.contact.email,
      href: `mailto:${company.contact.email}`,
      Icon: Mail,
    },
    company.contact.phone && {
      label: 'Phone',
      value: company.contact.phone,
      href: `tel:${company.contact.phone}`,
      Icon: Phone,
    },
    company.contact.location && {
      label: 'Location',
      value: company.contact.location,
      Icon: MapPin,
    },
    company.contact.socials?.linkedin && {
      label: 'LinkedIn',
      value: company.contact.socials.linkedin,
      href: company.contact.socials.linkedin,
      isExternal: true,
      Icon: ExternalLink,
    },
    company.contact.socials?.instagram && {
      label: 'Instagram',
      value: company.contact.socials.instagram,
      href: company.contact.socials.instagram,
      isExternal: true,
      Icon: ExternalLink,
    },
    company.contact.socials?.other && {
      label: 'Other Socials',
      value: company.contact.socials.other,
      href: company.contact.socials.other,
      isExternal: true,
      Icon: ExternalLink,
    },
  ].filter(Boolean);

  return (
    <div className="space-y-6">
      {/* Subtle Connection Decoration */}
      <Reveal>
        <Card interactive={false} className="overflow-hidden py-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-3 w-3 rounded-full border border-[#38BDF8] bg-[#38BDF8]/25" />
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                Your idea
              </span>
            </div>

            <div className="relative flex-1" aria-hidden="true">
              <svg viewBox="0 0 180 28" className="h-7 w-full" fill="none">
                <line
                  x1="4"
                  y1="14"
                  x2="176"
                  y2="14"
                  stroke="rgba(56, 189, 248, 0.25)"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
                {!motionPaused && (
                  <motion.circle
                    cy="14"
                    r="3"
                    fill="#38BDF8"
                    animate={{ cx: [6, 174], opacity: [0, 1, 1, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                )}
              </svg>
            </div>

            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#38BDF8]/35 bg-[#0A1020]">
              {!motionPaused && (
                <>
                  <motion.span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full border border-[#38BDF8]/35"
                    animate={{ scale: [1, 1.45], opacity: [0.55, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeOut' }}
                  />
                  <motion.span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full border border-[#38BDF8]/25"
                    animate={{ scale: [1, 1.75], opacity: [0.4, 0] }}
                    transition={{ duration: 4, delay: 0.5, repeat: Infinity, ease: 'easeOut' }}
                  />
                </>
              )}
              <img
                src={company.logo.src}
                alt={company.name}
                className="h-5 w-5 object-contain"
              />
            </div>
          </div>
        </Card>
      </Reveal>

      {/* Card 1: What happens next */}
      <Reveal delay={0.05}>
        <Card interactive={false} className="space-y-5">
          <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
            What happens next
          </h2>

          <div className="relative pl-9">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3 w-[2px] bg-[var(--border-subtle)]"
            />
            <motion.div
              aria-hidden="true"
              initial={motionPaused ? { scaleY: 1 } : { scaleY: 0 }}
              animate={forceVisible || motionPaused ? { scaleY: 1 } : undefined}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.1, margin: '0px 0px -8% 0px' }}
              transition={{ duration: motionPaused ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'top center' }}
              className="absolute top-3 bottom-3 left-3 w-[2px] bg-[var(--accent-sky)]"
            />

            <ol className="space-y-5">
              {STEPS.map((step) => (
                <li key={step.number} className="relative">
                  <span className="absolute top-0.5 -left-9 inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#38BDF8]/45 bg-[#0A1020] font-mono text-[11px] font-medium text-[var(--accent-sky)]">
                    {step.number}
                  </span>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">{step.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Card>
      </Reveal>

      {/* Card 2: Quick paths */}
      <Reveal delay={0.1}>
        <Card interactive={false} className="space-y-4">
          <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
            Quick paths
          </h2>

          <div className="space-y-2.5">
            {QUICK_PATHS.map((item) => {
              const { Icon } = item;
              const isAmber = item.accent === 'amber';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectQuickPath(item.need)}
                  className={cn(
                    'group flex w-full items-center justify-between rounded-[12px] border border-[var(--border-subtle)] bg-[#0A1020]/70 px-4 py-3 text-left text-sm font-medium text-[var(--text-primary)] transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    isAmber ? 'hover:border-[#F5A524]/45' : 'hover:border-[#38BDF8]/45'
                  )}
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      className={cn(
                        'h-4 w-4 shrink-0',
                        isAmber ? 'text-[var(--accent-amber)]' : 'text-[var(--accent-sky)]'
                      )}
                    />
                    <span>{item.label}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-[var(--text-muted)] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
                </button>
              );
            })}
          </div>
        </Card>
      </Reveal>

      {/* Card 3: Reach us directly (rendered ONLY when company.js has real values) */}
      {directItems.length > 0 && (
        <Reveal delay={0.15}>
          <Card interactive={false} className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
              Reach us directly
            </h2>

            <div className="divide-y divide-[var(--border-subtle)]">
              {directItems.map((item) => {
                const { Icon } = item;
                return (
                  <div key={item.label} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-sky)]" />
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        {item.label}
                      </span>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.isExternal ? '_blank' : undefined}
                          rel={item.isExternal ? 'noopener noreferrer' : undefined}
                          className="break-all text-sm font-medium text-[var(--accent-sky)] underline-offset-2 hover:underline"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-sm font-medium text-[var(--text-primary)]">
                          {item.value}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </Reveal>
      )}
    </div>
  );
}
