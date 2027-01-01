import { Suspense, lazy } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion, useScroll, useReducedMotion } from 'framer-motion';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { EDITORIAL_EASE } from './utils/motion';

const WorkIndexPage = lazy(() =>
  import('./pages/WorkIndexPage').then((m) => ({ default: m.WorkIndexPage })),
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({
    default: m.ProjectDetailPage,
  })),
);

function ScrollProgressHairline() {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-[#790B13]"
    />
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
        transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<WorkIndexPage />} />
          <Route path="/work/:slug" element={<ProjectDetailPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#FAF6EE] text-[#171717]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#790B13] focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:uppercase focus:text-white"
        >
          Skip to main content
        </a>

        <ScrollProgressHairline />
        <Navbar />

        <Suspense
          fallback={
            <div className="mx-auto max-w-[1260px] px-5 py-24 font-mono text-xs uppercase text-[#5A5D66] sm:px-8">
              Loading portfolio...
            </div>
          }
        >
          <AnimatedRoutes />
        </Suspense>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
