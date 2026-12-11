import { Link } from 'react-router-dom';
import { company } from '../../data/company';
import { products } from '../../data/products';
import { Container } from '../ui/Container';
import { AnimatedLogo } from '../ui/AnimatedLogo';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Team', to: '/team' },
  { label: 'Workshops', to: '/workshops' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
  { label: 'Privacy', to: '/privacy' },
];

export function Footer() {
  const connectItems = [
    company.contact.email && { label: 'Email', value: company.contact.email, href: `mailto:${company.contact.email}` },
    company.contact.phone && { label: 'Phone', value: company.contact.phone, href: `tel:${company.contact.phone}` },
    company.contact.location && { label: 'Location', value: company.contact.location },
    company.contact.socials?.linkedin && { label: 'LinkedIn', value: 'LinkedIn', href: company.contact.socials.linkedin, external: true },
    company.contact.socials?.instagram && { label: 'Instagram', value: 'Instagram', href: company.contact.socials.instagram, external: true },
    company.contact.socials?.other && { label: 'Social', value: company.contact.socials.other, href: company.contact.socials.other, external: true },
  ].filter(Boolean);

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-primary)]">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center overflow-visible rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-dark)]">
              <AnimatedLogo
                src={company.logo.src}
                alt={company.logo.alt}
                className="h-10 w-auto object-contain"
                sweepMode="hover"
                pulseRing={false}
              />
            </Link>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {company.tagline}
            </p>
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              {company.registrationStatus}
            </p>
          </div>

          <div>
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--accent-sky)]">
              Quick Links
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--accent-sky)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--accent-sky)]">
              Products
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {products.map((product) => (
                <li key={product.id}>
                  <Link
                    to={`/products/${product.slug}`}
                    className="text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--accent-sky)]"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--accent-sky)]">
              Connect
            </p>
            {connectItems.length > 0 ? (
              <ul className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
                {connectItems.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        className="transition-colors duration-200 hover:text-[var(--accent-sky)]"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span>{item.value}</span>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-[var(--text-secondary)]">
                <Link
                  to="/contact"
                  className="text-[var(--accent-sky)] transition-colors duration-200 hover:underline"
                >
                  Get in touch via Contact &rarr;
                </Link>
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <p>{company.philosophy}</p>
        </div>
      </Container>
    </footer>
  );
}
