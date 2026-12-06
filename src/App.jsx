import { Suspense, lazy } from 'react';
import { Route, Routes, useLocation, useParams } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useLenis } from './hooks/useLenis';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingContact } from './components/layout/FloatingContact';
import { AnimationPauseToggle } from './components/layout/AnimationPauseToggle';
import { DevChecklist } from './components/layout/DevChecklist';
import { Preloader } from './components/layout/Preloader';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { PageTransition } from './components/layout/PageTransition';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Technologies = lazy(() => import('./pages/Technologies'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Projects = lazy(() => import('./pages/Projects'));
const Team = lazy(() => import('./pages/Team'));
const Workshops = lazy(() => import('./pages/Workshops'));
const Contact = lazy(() => import('./pages/Contact'));
const Careers = lazy(() => import('./pages/Careers'));
const Privacy = lazy(() => import('./pages/Privacy'));
const NotFound = lazy(() => import('./pages/NotFound'));

function ProductDetailRoute() {
  const { slug } = useParams();
  return <ProductDetail slug={slug} />;
}

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[var(--bg-dark)] text-[var(--text-dark-muted)]">
      <span className="font-mono text-xs uppercase tracking-[0.2em]">Loading…</span>
    </div>
  );
}

export default function App() {
  useLenis();
  const location = useLocation();

  return (
    <div className="relative flex min-h-screen flex-col bg-[var(--bg-base)] text-[var(--text-secondary)]">
      {/* Page-wide faint fixed dot grid (4% opacity, 32px) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          backgroundImage: 'radial-gradient(rgba(241, 245, 251, 0.04) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-[10px] focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#0A1020]"
      >
        Skip to main content
      </a>

      <Preloader />
      <ScrollToTop />
      <Navbar />

      <main id="main-content" className="w-full min-w-0 flex-1 overflow-x-clip">
        <Suspense fallback={<RouteFallback />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<PageTransition><Home /></PageTransition>} />
              <Route path="/about" element={<PageTransition><About /></PageTransition>} />
              <Route path="/services" element={<PageTransition><Services /></PageTransition>} />
              <Route path="/technologies" element={<PageTransition><Technologies /></PageTransition>} />
              <Route path="/products" element={<PageTransition><Products /></PageTransition>} />
              <Route path="/products/:slug" element={<PageTransition><ProductDetailRoute /></PageTransition>} />
              <Route path="/projects" element={<PageTransition><Projects /></PageTransition>} />
              <Route path="/team" element={<PageTransition><Team /></PageTransition>} />
              <Route path="/workshops" element={<PageTransition><Workshops /></PageTransition>} />
              <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
              <Route path="/careers" element={<PageTransition><Careers /></PageTransition>} />
              <Route path="/privacy" element={<PageTransition><Privacy /></PageTransition>} />
              <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>

      <AnimationPauseToggle />
      <FloatingContact />
      {import.meta.env.DEV && <DevChecklist />}
      <Footer />
    </div>
  );
}
