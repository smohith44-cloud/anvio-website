import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { company } from '../../data/company';
import { products } from '../../data/products';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { Container } from '../ui/Container';
import { AnimatedLogo } from '../ui/AnimatedLogo';
import { cn } from '../../utils/cn';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Products', to: '/products', hasDropdown: true },
  { label: 'Projects', to: '/projects' },
  { label: 'Team', to: '/team' },
  { label: 'Workshops', to: '/workshops' },
  { label: 'Contact', to: '/contact' },
];

const ANNOUNCEMENT_KEY = 'anvio_announcement_dismissed';

export function Navbar() {
  const { pathname } = useLocation();
  const prefersReducedMotion = usePrefersReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.sessionStorage.getItem(ANNOUNCEMENT_KEY);
  });

  const menuButtonRef = useRef(null);
  const mobileDrawerRef = useRef(null);
  const dropdownRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const drawer = mobileDrawerRef.current;
    const focusables = drawer?.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    const firstEl = focusables?.[0];
    const lastEl = focusables?.[focusables.length - 1];
    firstEl?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      } else if (e.key === 'Tab' && focusables?.length) {
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl?.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const dismissAnnouncement = () => {
    setShowAnnouncement(false);
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(ANNOUNCEMENT_KEY, '1');
    }
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 right-0 left-0 z-40 border-b border-[var(--border-subtle)] transition-colors duration-200',
          scrolled ? 'bg-[#0A1020]/98 backdrop-blur-md' : 'bg-[#0A1020]/92 backdrop-blur-sm'
        )}
      >
        {/* Dismissible Announcement Bar */}
        {showAnnouncement && (
          <div className="border-b border-[var(--border-subtle)] bg-[#070B17]">
            <Container className="flex h-9 items-center justify-between gap-3">
              <div className="w-6 shrink-0" aria-hidden="true" />
              <Link
                to="/workshops"
                className="flex min-w-0 items-center gap-1.5 text-center font-mono text-[11px] tracking-wide text-[var(--text-muted)] transition-colors hover:text-[var(--accent-sky)] sm:text-xs"
              >
                <span className="truncate">
                  Shaping Future Engineers: explore our hardware and C programming workshops
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--accent-sky)]" />
              </Link>
              <button
                type="button"
                onClick={dismissAnnouncement}
                aria-label="Dismiss announcement"
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-[var(--text-muted)] transition-colors hover:bg-white/10 hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </Container>
          </div>
        )}

        {/* Main Navbar */}
        <Container className="flex h-[72px] items-center justify-between gap-4 py-3">
          <div className="flex items-center gap-5">
            <Link
              to="/"
              className="flex shrink-0 items-center overflow-visible focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-dark)] rounded"
              aria-label={`${company.name} Home`}
            >
              <AnimatedLogo
                src={company.logo.src}
                alt="ANVIO TECH logo"
                className="h-10 w-auto object-contain md:h-11"
                sweepMode="navbar"
                pulseRing
              />
            </Link>

            <span
              aria-hidden="true"
              className="hidden h-6 w-px bg-[var(--border-dark)] lg:block"
            />

            <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((item) =>
                item.hasDropdown ? (
                  <div
                    key={item.to}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={dropdownOpen}
                      aria-haspopup="true"
                      onClick={() => setDropdownOpen((prev) => !prev)}
                      className={cn(
                        'relative inline-flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors rounded',
                        pathname.startsWith('/products')
                          ? 'text-[var(--text-primary)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 transition-transform duration-200',
                          dropdownOpen && 'rotate-180'
                        )}
                      />
                      {pathname.startsWith('/products') && (
                        <span className="absolute right-3 bottom-0.5 left-3 h-[2px] bg-[var(--accent-sky)]" />
                      )}
                    </button>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, y: 6 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute top-full left-0 mt-1 w-64 rounded-[12px] border border-[var(--border-subtle)] bg-[#0D1628] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
                          role="menu"
                        >
                          <Link
                            to="/products"
                            role="menuitem"
                            className="block rounded-[8px] px-3 py-2 font-mono text-xs tracking-wider uppercase text-[var(--text-muted)] hover:bg-white/5 hover:text-[var(--text-primary)]"
                          >
                            All Products
                          </Link>
                          {products.map((product) => (
                            <Link
                              key={product.id}
                              to={`/products/${product.slug}`}
                              role="menuitem"
                              className="mt-1 block rounded-[8px] px-3 py-2.5 transition-colors hover:bg-white/5"
                            >
                              <div className="text-sm font-medium text-[var(--text-primary)]">
                                {product.name}
                              </div>
                              <div className="text-xs text-[var(--text-muted)]">
                                {product.category}
                              </div>
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        'relative px-3 py-2 text-sm font-medium transition-colors rounded',
                        isActive
                          ? 'text-[var(--text-primary)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="absolute right-3 bottom-0.5 left-3 h-[2px] bg-[var(--accent-sky)]" />
                        )}
                      </>
                    )}
                  </NavLink>
                )
              )}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden items-center justify-center rounded-[10px] bg-white px-4 py-2 text-sm font-medium text-[#0A1020] transition-colors duration-200 hover:bg-[#E2E8F0] lg:inline-flex"
            >
              Let&apos;s Work Together
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </Container>

        {/* Scroll progress bar */}
        <motion.div
          style={{ scaleX: prefersReducedMotion ? 0 : scaleX, transformOrigin: '0% 50%' }}
          className="h-[2px] w-full bg-[var(--accent-sky)]"
          aria-hidden="true"
        />
      </header>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            ref={mobileDrawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg-base)] px-6 py-6 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center" onClick={() => setMobileOpen(false)}>
                <img
                  src={company.logo.src}
                  alt="ANVIO TECH logo"
                  className="h-10 w-auto object-contain"
                />
              </Link>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => {
                  setMobileOpen(false);
                  menuButtonRef.current?.focus();
                }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation links" className="my-8 flex flex-col gap-2">
              {NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: prefersReducedMotion ? 0 : 0.04 * idx, duration: 0.2 }}
                >
                  <NavLink
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'block rounded px-3 py-2.5 font-display text-2xl font-semibold transition-colors',
                        isActive ? 'text-[var(--accent-sky)]' : 'text-[var(--text-primary)]'
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: prefersReducedMotion ? 0 : 0.34, duration: 0.2 }}
              >
                <NavLink
                  to="/careers"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'block rounded px-3 py-2.5 font-display text-2xl font-semibold transition-colors',
                      isActive ? 'text-[var(--accent-sky)]' : 'text-[var(--text-secondary)]'
                    )
                  }
                >
                  Careers
                </NavLink>
              </motion.div>
            </nav>

            <div className="border-t border-[var(--border-subtle)] pt-5">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-12 w-full items-center justify-center rounded-[10px] bg-white px-5 text-sm font-medium text-[#0A1020]"
              >
                Let&apos;s Work Together
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
