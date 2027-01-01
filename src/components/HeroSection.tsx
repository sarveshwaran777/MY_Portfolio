import { useRef } from 'react';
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
  const heroRef = useRef<HTMLElement | null>(null);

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
      className="relative overflow-hidden border-b border-[#171717]/10 bg-[#FAF6EE] pt-4 sm:pt-6"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {/* Top Centered "Hello!" Pill + Headline with Scroll Parallax */}
        <motion.div
          style={
            prefersReducedMotion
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
            <div className="relative inline-flex items-center rounded-full border border-[#171717]/80 bg-[#FAF6EE] px-5 py-1 text-[13px] font-semibold text-[#171717]">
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
            className="relative z-20 mt-3 text-center font-display text-[clamp(2.1rem,4.3vw,3.65rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#171717]"
          >
            I&apos;m <span className="text-[#790B13]">Sarveshwaran,</span>
            <br />
            Creative Technologist
          </motion.h1>
        </motion.div>

        {/* 3-Column Hero Composition */}
        <div className="mt-3 grid grid-cols-1 items-end gap-6 sm:mt-4 lg:mt-2 lg:grid-cols-12 lg:items-center lg:gap-4">
          {/* Left: Quote & Real Academic Baseline */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EDITORIAL_EASE }}
            style={prefersReducedMotion ? undefined : { y: sideY }}
            className="order-2 pb-2 text-center lg:order-1 lg:col-span-3 lg:pb-10 lg:text-left"
          >
            <span
              aria-hidden="true"
              className="block font-display text-4xl font-bold leading-none text-[#171717]"
            >
              &ldquo;
            </span>
            <p className="mx-auto mt-1 max-w-[250px] text-sm font-medium leading-relaxed text-[#3D4047] lg:mx-0">
              {HERO_CONTENT.supportingStatement} Built across AI, robotics,
              drones &amp; full-stack engineering.
            </p>
            <div className="mt-5">
              <p className="font-display text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
                2024–2028
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#5A5D66] sm:text-sm">
                {SITE_CONFIG.owner.degree} · Karur
              </p>
            </div>
          </motion.div>

          {/* Center: Clean Airy Cutout Portrait + Vibrant Orange Semicircle */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EDITORIAL_EASE }}
            className="relative order-1 flex flex-col items-center justify-end lg:order-2 lg:col-span-6 lg:self-end"
          >
            <div className="relative flex w-full max-w-[560px] flex-col items-center justify-end">
              {/* Soft Ambient Orange Aura */}
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [1, 1.07, 1], opacity: [0.7, 1, 0.7] }
                }
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute bottom-6 left-1/2 h-[280px] w-[280px] -translate-x-1/2 rounded-full bg-[#790B13]/15 blur-3xl sm:h-[340px] sm:w-[340px]"
              />

              {/* Expanded Vibrant Orange Semicircle with Scroll Scale */}
              <motion.div
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.08, ease: EDITORIAL_EASE }}
                style={prefersReducedMotion ? undefined : { scale: domeScale }}
                className="pointer-events-none absolute bottom-0 left-1/2 h-[215px] w-[335px] origin-bottom -translate-x-1/2 rounded-t-full bg-gradient-to-b from-[#9E1924] to-[#790B13] shadow-[0_-12px_40px_rgba(121,11,19,0.2)] sm:h-[265px] sm:w-[485px] lg:h-[290px] lg:w-[550px]"
              />

              {/* Expanded Cutout Portrait with Scroll Parallax */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.14, ease: EDITORIAL_EASE }}
                style={prefersReducedMotion ? undefined : { y: portraitY }}
                className="relative z-10 h-[310px] w-[300px] overflow-hidden sm:h-[385px] sm:w-[390px] lg:h-[430px] lg:w-[440px]"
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
                className="absolute bottom-4 left-1/2 z-20 flex w-max -translate-x-1/2 items-center gap-1 rounded-full border border-[#FAF6EE]/90 bg-[#FBF8F2]/95 p-1 shadow-[0_12px_30px_rgba(23,23,23,0.2)] backdrop-blur-md sm:bottom-5"
              >
                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  onClick={() => onScrollToSection('work')}
                  className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#790B13] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#171717]"
                >
                  <span>Portfolio</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  onClick={() => onScrollToSection('contact')}
                  className="cursor-pointer rounded-full px-5 py-2 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#EFE9DD]"
                >
                  Contact Me
                </motion.button>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Real Domain Summary & Project Count */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: EDITORIAL_EASE }}
            style={prefersReducedMotion ? undefined : { y: sideY }}
            className="order-3 pb-8 text-center lg:col-span-3 lg:pb-10 lg:text-right"
          >
            <div
              aria-hidden="true"
              className="flex items-center justify-center gap-1.5 lg:justify-end"
            >
              {[0, 1, 2, 3, 4].map((dot) => (
                <span
                  key={dot}
                  className="h-2.5 w-2.5 rounded-full bg-[#790B13]"
                />
              ))}
            </div>
            <p className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
              04 Core
            </p>
            <p className="text-sm font-medium text-[#3D4047] sm:text-base">
              Systems Built
            </p>
            <div className="mx-auto mt-2.5 h-[2px] w-24 bg-[#171717] lg:mr-0 lg:ml-auto" />
            <p className="mt-2 font-mono text-xs uppercase tracking-wider text-[#5A5D66]">
              AI · Drones · Full-Stack
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
