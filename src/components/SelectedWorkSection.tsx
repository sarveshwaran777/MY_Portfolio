import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { CornerNotchButton } from './CornerNotchButton';
import { EditorialReveal } from './EditorialMotion';

export function SelectedWorkSection() {
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const workRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: workRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });
  const innerShiftX = useTransform(smoothProgress, [0, 1], [24, -24]);

  return (
    <section
      ref={workRef}
      id="work"
      className="bg-[#FAF6EE] pt-8 pb-11 sm:pt-12 sm:pb-16"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        {/* Header Row: Left Display Title + Right Controls & "See All" Pill */}
        <EditorialReveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold leading-[1.12] tracking-tight text-[#171717] sm:text-5xl">
              Let&apos;s Have a Look at
              <br />
              my <span className="text-[#790B13]">Portfolio</span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <motion.button
              type="button"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume project reel' : 'Pause project reel'}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#171717]/15 bg-[#EFE9DD] px-3.5 py-2 text-xs font-semibold text-[#171717] transition-colors hover:border-[#790B13] hover:text-[#790B13] sm:px-4 sm:py-2.5 sm:text-sm"
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Pause</span>
                </>
              )}
            </motion.button>

            <motion.div whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}>
              <Link
                to="/work"
                className="group inline-flex items-center gap-1.5 rounded-full bg-[#790B13] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#171717] sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
              >
                <span>See All (04)</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4" />
              </Link>
            </motion.div>
          </div>
        </EditorialReveal>

        {/* Contained 4-Project Marquee Track aligned with page margins */}
        <div className="relative mt-6 overflow-hidden sm:mt-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-5 bg-gradient-to-r from-[#FAF6EE] to-transparent sm:w-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-5 bg-gradient-to-l from-[#FAF6EE] to-transparent sm:w-10"
          />

          <motion.div
            style={prefersReducedMotion ? undefined : { x: innerShiftX }}
            className="w-max"
          >
            <div
              style={{ animationPlayState: isPaused ? 'paused' : undefined }}
              className="animate-marquee-projects flex w-max py-3"
            >
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1}
                  className="flex shrink-0 gap-5 pr-5"
                >
                  {PROJECTS.map((project) => (
                    <Link
                      key={`${dup}-${project.id}`}
                      to={`/work/${project.slug}`}
                      tabIndex={dup === 1 ? -1 : undefined}
                      aria-label={`Open full case study for ${project.title}`}
                      className="group relative block w-[275px] shrink-0 overflow-hidden rounded-[20px] bg-[#EFE9DD] shadow-[0_8px_22px_rgba(23,23,23,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_36px_rgba(121,11,19,0.16)] sm:w-[340px] sm:rounded-[22px] lg:w-[380px]"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E6DFD1]">
                        <img
                          src={project.coverAsset.src}
                          alt={project.coverAsset.alt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#171717]/85 via-[#171717]/30 to-transparent"
                        />
                        <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-[#FAF6EE]/95 px-3 py-1 text-[11px] font-semibold text-[#171717] shadow-sm backdrop-blur-sm transition-colors group-hover:bg-[#790B13] group-hover:text-white">
                          <span className="font-mono text-[#790B13] transition-colors group-hover:text-white">
                            {project.number}
                          </span>
                          <span>{project.category.split('/')[0].trim()}</span>
                        </div>
                        <div className="absolute right-16 bottom-3 left-4 text-white">
                          <p className="truncate font-display text-base font-bold leading-snug sm:text-lg">
                            {project.title}
                          </p>
                        </div>
                      </div>

                      <CornerNotchButton
                        compact
                        notchColor="#FAF6EE"
                        buttonClassName="bg-[#171717] text-white group-hover:bg-[#790B13]"
                        ariaLabel={`Open ${project.title}`}
                      />
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
