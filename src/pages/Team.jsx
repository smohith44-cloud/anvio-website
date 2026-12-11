import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertTriangle, ExternalLink, Plus } from 'lucide-react';
import { company } from '../data/company';
import { team } from '../data/team';
import { PageMeta } from '../components/layout/PageMeta';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { PortraitFrame } from '../components/ui/PortraitFrame';
import { TextReveal } from '../components/animations/TextReveal';
import { LeadershipSection } from '../components/sections/LeadershipSection';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

function TeamMemberItem({ member, index = 0, forceVisible = false }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const hasLinkedIn = Boolean(member.linkedin && member.linkedin !== 'none');

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0.001, y: 16 }}
      animate={forceVisible || prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05, margin: '0px 0px -8% 0px' }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.5,
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.07, 0.21),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col items-center text-center"
    >
      <PortraitFrame
        src={member.photo}
        alt={`${member.name}, ${member.role} at ANVIO TECH`}
        name={member.name}
        focus={member.focus || '50% 20%'}
        variant="team"
      />

      <div className="mt-4 flex w-full flex-col items-center space-y-1">
        <div className="flex min-h-[1.75rem] items-center justify-center gap-1.5">
          <h3 className="whitespace-nowrap text-[16px] font-semibold tracking-tight text-[var(--text-primary)] sm:text-[18px]">
            {member.name}
          </h3>
          {hasLinkedIn && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} on LinkedIn`}
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[8px] border border-[var(--border-subtle)] text-[var(--text-muted)] transition-colors duration-200 hover:border-[#38BDF8]/40 hover:text-[var(--accent-sky)]"
            >
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>

        <p className="min-h-[1.25rem] text-[14px] text-[var(--text-muted)]">
          {member.role}
        </p>

        <div className="relative mt-1.5 h-px w-16 bg-white/10">
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-full origin-left scale-x-0 bg-[var(--accent-sky)] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
          />
        </div>
      </div>
    </motion.article>
  );
}

function GroupHeader({ title, count }) {
  return (
    <div className="flex items-center gap-4">
      <h2 className="shrink-0 font-mono text-[12px] font-medium tracking-[0.14em] uppercase text-[var(--text-primary)]">
        {title}
      </h2>
      <span aria-hidden="true" className="h-px flex-1 bg-[var(--border-subtle)]" />
      <span className="shrink-0 font-mono text-xs text-[var(--text-muted)]">
        {String(count).padStart(2, '0')}
      </span>
    </div>
  );
}

export default function Team() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [forceVisible, setForceVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setForceVisible(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  const iotHardware = team.filter((m) => m.group === 'team' && m.department === 'IOT & HARDWARE');
  const softwareAi = team.filter((m) => m.group === 'team' && m.department === 'SOFTWARE & AI');
  const isEmpty = team.length === 0;
  const totalCountLabel = `${String(team.length).padStart(2, '0')} PEOPLE`;

  return (
    <div className="overflow-hidden">
      <PageMeta
        title="Team"
        description="Meet the people behind ANVIO TECH combining care, engineering, and mentorship."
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
          <SectionLabel label="TEAM" />
          <TextReveal
            text="People Building With Care and Precision."
            as="h1"
            animateOnMount
            className="max-w-[20ch]"
          />
          <p className="max-w-[62ch] text-[var(--text-secondary)]">
            {company.philosophy}
          </p>
          <p className="font-mono text-[12px] font-medium tracking-[0.14em] uppercase text-[var(--accent-sky)]">
            {totalCountLabel}
          </p>
        </Container>
      </section>

      {isEmpty ? (
        <section className="band-alt section-pad">
          <Container>
            <div className="max-w-xl rounded-[16px] border border-dashed border-[var(--border-subtle)] bg-[var(--bg-card)] p-[28px]">
              {import.meta.env.DEV && (
                <div className="mb-3 inline-flex items-center gap-2 rounded bg-amber-500/15 px-3 py-1 font-mono text-xs text-amber-300">
                  <AlertTriangle className="h-4 w-4" />
                  <span>DEV NOTICE: src/data/team.js is currently empty</span>
                </div>
              )}
              <h2>Team Profiles</h2>
              <p className="mt-2 text-[var(--text-secondary)]">
                Team profiles are managed in <code>src/data/team.js</code>.
              </p>
            </div>
          </Container>
        </section>
      ) : (
        <div>
          {/* 01 / LEADERSHIP (band-alt) */}
          <LeadershipSection sectionNumber="01" className="section-after-hero" />

          {/* 02 / TEAM (band-base) */}
          <section className="band-base section-pad">
            <Container className="space-y-12">
              <SectionLabel number="02" label="TEAM" />

              {/* Group 1: IOT & HARDWARE */}
              {iotHardware.length > 0 && (
                <div className="space-y-8">
                  <GroupHeader title="IOT & HARDWARE" count={iotHardware.length} />
                  <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:gap-x-10 lg:gap-y-12 xl:grid-cols-4">
                    {iotHardware.map((member, idx) => (
                      <TeamMemberItem
                        key={member.id}
                        member={member}
                        index={idx}
                        forceVisible={forceVisible}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Group 2: SOFTWARE & AI + 4th cell Join Us arch tile */}
              {softwareAi.length > 0 && (
                <div className="space-y-8">
                  <GroupHeader title="SOFTWARE & AI" count={softwareAi.length} />
                  <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:gap-x-10 lg:gap-y-12 xl:grid-cols-4">
                    {softwareAi.map((member, idx) => (
                      <TeamMemberItem
                        key={member.id}
                        member={member}
                        index={idx}
                        forceVisible={forceVisible}
                      />
                    ))}

                    {/* 4th cell: Arch-shaped Join Us tile */}
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0.001, y: 16 }}
                      animate={forceVisible || prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.05, margin: '0px 0px -8% 0px' }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.5,
                        delay: 0.14,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex flex-col items-center text-center"
                    >
                      <Link
                        to="/careers"
                        className="group flex flex-col items-center rounded-lg"
                      >
                        <div className="flex h-[175px] w-[140px] items-center justify-center rounded-t-full rounded-b-[12px] border border-dashed border-white/25 bg-[var(--bg-card)] transition-[transform,border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[3px] group-hover:border-[#38BDF8]/40 sm:h-[225px] sm:w-[180px]">
                          <Plus className="h-7 w-7 text-[var(--accent-sky)] transition-transform duration-200 group-hover:scale-110" />
                        </div>

                        <div className="mt-4 flex flex-col items-center space-y-1">
                          <span className="flex min-h-[1.75rem] items-center font-mono text-[12px] font-medium tracking-[0.14em] uppercase text-[var(--accent-sky)]">
                            JOIN US
                          </span>
                          <p className="min-h-[1.25rem] text-[14px] text-[var(--text-muted)]">
                            Open applications are welcome.
                          </p>
                        </div>
                      </Link>
                    </motion.div>
                  </div>
                </div>
              )}
            </Container>
          </section>
        </div>
      )}
    </div>
  );
}
