import { Link, useLocation } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function FloatingContact() {
  const { pathname } = useLocation();
  const prefersReducedMotion = usePrefersReducedMotion();

  if (pathname === '/contact') return null;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.35 }}
      className="fixed right-4 bottom-4 z-30 sm:right-6 sm:bottom-6"
    >
      <Link
        to="/contact"
        aria-label="Contact ANVIO TECH"
        className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 text-xs font-medium text-[var(--text-primary)] backdrop-blur-md transition-colors duration-200 hover:border-[#38BDF8]/40 hover:text-[var(--accent-sky)]"
      >
        <MessageSquare className="h-3.5 w-3.5 text-[var(--accent-sky)]" />
        <span className="hidden sm:inline">Contact</span>
      </Link>
    </motion.div>
  );
}
