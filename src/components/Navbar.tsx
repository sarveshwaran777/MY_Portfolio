import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG } from '../config/site';
import { EDITORIAL_EASE } from '../utils/motion';

interface NavLinkItem {
  label: string;
  sectionId: string;
}

const NAV_ITEMS: NavLinkItem[] = [
  { label: 'Home', sectionId: 'hero' },
  { label: 'Projects', sectionId: 'work' },
  { label: 'About', sectionId: 'about' },
  { label: 'Milestones', sectionId: 'experience' },
  { label: 'Skills', sectionId: 'skills' },
  { label: 'Contact', sectionId: 'contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const sectionIds = ['hero', 'work', 'about', 'experience', 'skills', 'contact'];
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      if (location.pathname.startsWith('/work')) {
        setActiveSection('work');
        return;
      }

      const scrollY = window.scrollY + 120;
      let current = 'hero';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const handleSectionNavigation = (sectionId: string) => {
    setMobileOpen(false);
    setActiveSection(sectionId);
    if (location.pathname === '/') {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
        return;
      }
    }
    navigate(`/#${sectionId}`);
  };

  return (
    <>
      {/* Transparent text-only navigation header */}
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
          scrolled
            ? 'bg-[#FAF6EE]/80 backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-[1220px] items-center justify-between px-4 py-2.5 sm:px-8 md:justify-center md:py-3">
          {/* Compact Text Nav on Mobile (< md) + Menu Drawer Trigger */}
          <nav
            aria-label="Mobile quick navigation"
            className="flex items-center gap-3.5 sm:gap-5 md:hidden"
          >
            {[
              { label: 'Home', sectionId: 'hero' },
              { label: 'Projects', sectionId: 'work' },
              { label: 'About', sectionId: 'about' },
              { label: 'Contact', sectionId: 'contact' },
            ].map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <button
                  key={item.sectionId}
                  type="button"
                  onClick={() => handleSectionNavigation(item.sectionId)}
                  className={`cursor-pointer bg-transparent py-1 text-[13px] transition-colors ${
                    isActive
                      ? 'font-semibold text-[#790B13]'
                      : 'font-medium text-[#171717]/75 hover:text-[#790B13]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Centered Evenly Spaced Navigation Links (Tablet & Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 md:flex lg:gap-9 xl:gap-10"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <button
                  key={item.sectionId}
                  type="button"
                  onClick={() => handleSectionNavigation(item.sectionId)}
                  className={`cursor-pointer bg-transparent px-1 py-1 text-[13px] tracking-[0.01em] transition-colors ${
                    isActive
                      ? 'font-semibold text-[#790B13]'
                      : 'font-medium text-[#171717]/75 hover:text-[#790B13]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Mobile Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-end bg-transparent text-[#171717] transition-colors hover:text-[#790B13] md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#FAF6EE] px-6 py-6 text-[#171717] md:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#171717]/10 pb-4">
              <span className="font-display text-base font-bold text-[#171717]">
                {SITE_CONFIG.owner.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center bg-transparent text-[#171717] hover:text-[#790B13]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile links" className="my-auto flex flex-col divide-y divide-[#171717]/10">
              {NAV_ITEMS.map((item, idx) => (
                <button
                  key={item.sectionId}
                  type="button"
                  onClick={() => handleSectionNavigation(item.sectionId)}
                  className="flex cursor-pointer items-baseline justify-between py-3.5 text-left"
                >
                  <span className="font-display text-2xl font-semibold text-[#171717]">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-[#790B13]">
                    0{idx + 1}
                  </span>
                </button>
              ))}
              <Link
                to="/work"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-3.5 text-left"
              >
                <span className="font-display text-2xl font-semibold text-[#790B13]">
                  Project Archive (01–04)
                </span>
                <ArrowUpRight className="h-5 w-5 text-[#790B13]" />
              </Link>
            </nav>

            <p className="text-sm text-[#5A5D66]">
              {SITE_CONFIG.owner.institution} · {SITE_CONFIG.owner.period}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
