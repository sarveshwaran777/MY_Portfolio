import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { PORTFOLIO_ASSETS } from '../config/assets';
import { SITE_CONFIG } from '../config/site';
import { HERO_CONTENT } from '../data/portfolio';
import { EDITORIAL_EASE } from '../utils/motion';

interface HeroSectionProps {
  onScrollToSection: (sectionId: string) => void;
}

export function HeroSection({ onScrollToSection }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const headlineY = useTransform(smoothProgress, [0, 1], [0, -34]);
  const headlineOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0.25]);
  const sideY = useTransform(smoothProgress, [0, 1], [0, -24]);
  const portraitY = useTransform(smoothProgress, [0, 1], [0, 26]);
  const domeScale = useTransform(smoothProgress, [0, 1], [1, 1.07]);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative overflow-hidden border-b border-[#171717]/10 bg-[#FAF6EE] pt-2 sm:pt-4 lg:pt-6"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        {/* Top Centered "Hello!" Pill + Headline with Scroll Parallax */}
        <motion.div
          style={
            prefersReducedMotion || !isDesktop
              ? undefined
              : { y: headlineY, opacity: headlineOpacity }
          }
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="flex justify-center"
          >
            <div className="relative inline-flex items-center rounded-full border border-[#171717]/80 bg-[#FAF6EE] px-4 py-0.5 text-xs font-semibold text-[#171717] sm:px-5 sm:py-1 sm:text-[13px]">
              <span>Hello!</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 28 24"
                className="pointer-events-none absolute -top-3.5 -right-5 h-5 w-6 text-[#790B13]"
                fill="none"
              >
                <path
                  d="M4 18 L10 5 M12 19 L20 10 M16 21 L25 18"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: EDITORIAL_EASE }}
            className="relative z-20 mt-2.5 text-center font-display text-[clamp(1.85rem,7vw,3.65rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#171717] sm:mt-3"
          >
            I&apos;m <span className="text-[#790B13]">Sarveshwaran,</span>
            <br />
            Creative Technologist
          </motion.h1>
        </motion.div>

        {/* 3-Column Hero Composition on Desktop, Tight Balanced Composition on Mobile */}
        <div className="mt-2 grid grid-cols-1 items-end gap-5 sm:mt-4 lg:mt-2 lg:grid-cols-12 lg:items-center lg:gap-4">
          {/* Desktop Left Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EDITORIAL_EASE }}
            style={prefersReducedMotion || !isDesktop ? undefined : { y: sideY }}
            className="hidden lg:order-1 lg:col-span-3 lg:block lg:pb-10 lg:text-left"
          >
            <span
              aria-hidden="true"
              className="block font-display text-4xl font-bold leading-none text-[#171717]"
            >
              &ldquo;
            </span>
            <p className="mt-1 max-w-[250px] text-sm font-medium leading-relaxed text-[#3D4047]">
              {HERO_CONTENT.supportingStatement} Built across AI, robotics,
              drones &amp; full-stack engineering.
            </p>
            <div className="mt-5">
              <p className="font-display text-3xl font-bold tracking-tight text-[#171717]">
                2024–2028
              </p>
              <p className="mt-0.5 text-sm font-medium text-[#5A5D66]">
                {SITE_CONFIG.owner.degree} · Karur
              </p>
            </div>
          </motion.div>

          {/* Center: Cutout Portrait + Crimson Semicircle Dome */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EDITORIAL_EASE }}
            className="relative order-1 flex flex-col items-center justify-end lg:order-2 lg:col-span-6 lg:self-end"
          >
            <div className="relative flex w-full max-w-[560px] flex-col items-center justify-end">
              {/* Soft Ambient Crimson Aura */}
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [1, 1.07, 1], opacity: [0.7, 1, 0.7] }
                }
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute bottom-4 left-1/2 h-[220px] w-[220px] -translate-x-1/2 rounded-full bg-[#790B13]/15 blur-3xl sm:bottom-6 sm:h-[340px] sm:w-[340px]"
              />

              {/* Expanded Vibrant Crimson Semicircle with Scroll Scale */}
              <motion.div
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.08, ease: EDITORIAL_EASE }}
                style={prefersReducedMotion || !isDesktop ? undefined : { scale: domeScale }}
                className="pointer-events-none absolute bottom-0 left-1/2 h-[185px] w-[min(90vw,300px)] origin-bottom -translate-x-1/2 rounded-t-full bg-gradient-to-b from-[#9E1924] to-[#790B13] shadow-[0_-12px_40px_rgba(121,11,19,0.2)] sm:h-[265px] sm:w-[485px] lg:h-[290px] lg:w-[550px]"
              />

              {/* Expanded Cutout Portrait with Desktop Scroll Parallax */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.14, ease: EDITORIAL_EASE }}
                style={prefersReducedMotion || !isDesktop ? undefined : { y: portraitY }}
                className="relative z-10 h-[265px] w-[255px] overflow-hidden sm:h-[385px] sm:w-[390px] lg:h-[430px] lg:w-[440px]"
              >
                <img
                  src={PORTFOLIO_ASSETS.profileCutout.src}
                  alt={PORTFOLIO_ASSETS.profileCutout.alt}
                  loading="eager"
                  decoding="async"
                  className="block h-full w-full select-none object-cover object-top drop-shadow-[0_14px_28px_rgba(23,23,23,0.18)]"
                />
              </motion.div>

              {/* Sleek Floating Frosted CTA Capsule */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.25, ease: EDITORIAL_EASE }}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                className="absolute bottom-3 left-1/2 z-20 flex w-max -translate-x-1/2 items-center gap-1 rounded-full border border-[#FAF6EE]/90 bg-[#FBF8F2]/95 p-1 shadow-[0_12px_30px_rgba(23,23,23,0.2)] backdrop-blur-md sm:bottom-5"
              >
                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  onClick={() => onScrollToSection('work')}
                  className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#790B13] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#171717] sm:px-5 sm:py-2 sm:text-sm"
                >
                  <span>Portfolio</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4" />
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  onClick={() => onScrollToSection('contact')}
                  className="cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold text-[#171717] transition-colors hover:bg-[#EFE9DD] sm:px-5 sm:py-2 sm:text-sm"
                >
                  Contact Me
                </motion.button>
              </motion.div>
            </div>
          </motion.div>

          {/* Compact Mobile & Tablet Meta Grid (< lg) */}
          <div className="order-2 pb-6 lg:hidden">
            <p className="mx-auto max-w-[340px] text-center text-xs font-medium leading-relaxed text-[#3D4047] sm:max-w-md sm:text-sm">
              {HERO_CONTENT.supportingStatement} Built across AI, robotics,
              drones &amp; full-stack engineering.
            </p>
            <div className="mt-4 grid grid-cols-2 items-center gap-4 border-t border-[#171717]/10 pt-4">
              <div className="text-left">
                <p className="font-display text-xl font-bold tracking-tight text-[#171717] sm:text-2xl">
                  2024–2028
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#5A5D66] sm:text-xs">
                  {SITE_CONFIG.owner.degree} · Karur
                </p>
              </div>
              <div className="text-right">
                <div aria-hidden="true" className="flex items-center justify-end gap-1">
                  {[0, 1, 2, 3, 4].map((dot) => (
                    <span
                      key={dot}
                      className="h-2 w-2 rounded-full bg-[#790B13]"
                    />
                  ))}
                </div>
                <p className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#171717] sm:text-2xl">
                  04 Core
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#5A5D66] sm:text-xs">
                  AI · Drones · Full-Stack
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Right Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: EDITORIAL_EASE }}
            style={prefersReducedMotion || !isDesktop ? undefined : { y: sideY }}
            className="hidden lg:order-3 lg:col-span-3 lg:block lg:pb-10 lg:text-right"
          >
            <div aria-hidden="true" className="flex items-center justify-end gap-1.5">
              {[0, 1, 2, 3, 4].map((dot) => (
                <span
                  key={dot}
                  className="h-2.5 w-2.5 rounded-full bg-[#790B13]"
                />
              ))}
            </div>
            <p className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#171717]">
              04 Core
            </p>
            <p className="text-base font-medium text-[#3D4047]">
              Systems Built
            </p>
            <div className="mt-2.5 ml-auto h-[2px] w-24 bg-[#171717]" />
            <p className="mt-2 font-mono text-xs uppercase tracking-wider text-[#5A5D66]">
              AI · Drones · Full-Stack
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
