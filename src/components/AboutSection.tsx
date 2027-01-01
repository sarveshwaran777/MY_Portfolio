import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { PORTFOLIO_ASSETS } from '../config/assets';
import { ABOUT_CONTENT, HERO_CONTENT } from '../data/portfolio';
import { EDITORIAL_EASE } from '../utils/motion';
import { EditorialReveal } from './EditorialMotion';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const aboutRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const circleY = useTransform(smoothProgress, [0, 1], [26, -26]);
  const burstRotate = useTransform(smoothProgress, [0, 1], [-14, 18]);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={aboutRef}
      id="about"
      className="mx-2 overflow-hidden rounded-[28px] bg-[#EFE9DD] px-5 py-10 sm:mx-4 sm:rounded-[44px] sm:px-10 sm:py-20 lg:px-16"
    >
      <div className="mx-auto grid max-w-[1220px] grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Vibrant Crimson Circle Backdrop with Desktop Scroll Parallax */}
        <EditorialReveal direction="left" className="flex justify-center lg:col-span-5">
          <motion.div
            style={prefersReducedMotion || !isDesktop ? undefined : { y: circleY }}
            className="relative flex h-[235px] w-[235px] items-end justify-center sm:h-[340px] sm:w-[340px] lg:h-[370px] lg:w-[370px]"
          >
            {/* Decorative Burst Dashes rotating smoothly with Scroll */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 90 90"
              style={prefersReducedMotion ? undefined : { rotate: burstRotate }}
              className="pointer-events-none absolute -top-1 -right-1 z-20 h-14 w-14 text-[#171717] sm:-top-2 sm:-right-2 sm:h-20 sm:w-20"
              fill="none"
            >
              <path
                d="M18 32 L26 22 M36 22 L42 10 M54 28 L66 18 M62 46 L76 42 M46 38 L52 30 M30 42 L34 32 M64 62 L76 64"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </motion.svg>

            {/* Vibrant Orange Circle Mask with Slow Rotating Dashed Inner Ring */}
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.92, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
              className="relative flex h-full w-full items-end justify-center overflow-hidden rounded-full bg-gradient-to-b from-[#9E1924] to-[#790B13] shadow-[0_24px_48px_rgba(121,11,19,0.22)]"
            >
              <motion.div
                aria-hidden="true"
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute inset-6 rounded-full border border-dashed border-white/30"
              />

              <img
                src={PORTFOLIO_ASSETS.profileCutout.src}
                alt={PORTFOLIO_ASSETS.profileCutout.alt}
                loading="lazy"
                decoding="async"
                className="relative z-10 h-[94%] w-[90%] object-cover object-top drop-shadow-[0_14px_26px_rgba(23,23,23,0.18)]"
              />
            </motion.div>
          </motion.div>
        </EditorialReveal>

        {/* Right: Why Collaborate / Real Story */}
        <EditorialReveal direction="right" delay={0.08} className="lg:col-span-7">
          <h2 className="font-display text-2xl font-bold leading-tight tracking-tight text-[#171717] sm:text-5xl">
            Why <span className="text-[#790B13]">Collaborate</span> on Your Next
            Build?
          </h2>

          <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#5A5D66] sm:mt-5 sm:text-[17px]">
            <p>{HERO_CONTENT.personalIntroduction[0]}</p>
            <p>{ABOUT_CONTENT.paragraphs[2]}</p>
            <p className="font-medium text-[#171717]">
              &ldquo;{ABOUT_CONTENT.philosophy}&rdquo;
            </p>
          </div>

          <div className="mt-6 flex flex-col items-start gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              onClick={scrollToContact}
              className="cursor-pointer rounded-full border-2 border-[#171717] bg-transparent px-6 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#171717] hover:text-white sm:px-8 sm:py-3 sm:text-base"
            >
              Contact Me
            </motion.button>
            <span className="text-xs font-medium text-[#5A5D66] sm:text-sm">
              Vision 2030 · Creative Technologist &amp; Entrepreneur
            </span>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
