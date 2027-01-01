import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';
import { EDITORIAL_EASE } from '../utils/motion';
import { EditorialFigure } from './EditorialFigure';
import { EditorialReveal } from './EditorialMotion';

export function ExperienceSection() {
  const [openProofIds, setOpenProofIds] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 68%'],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const toggleProof = (id: string) => {
    setOpenProofIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      className="bg-[#FAF6EE] py-12 sm:py-20"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
        <EditorialReveal className="text-center">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#171717] sm:text-5xl">
            Competition &amp; <span className="text-[#790B13]">Milestones</span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-[#5A5D66] sm:mt-3 sm:text-base">
            Verified national selections, hackathons, and entrepreneurship recognitions.
          </p>
        </EditorialReveal>

        {/* Reference 3-Column Timeline with Live Scroll-Drawn Crimson Progress Spine */}
        <div ref={timelineRef} className="relative mt-8 overflow-x-clip sm:mt-14">
          {/* Continuous Background Dashed Line + Scroll-Linked Orange Signal Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 bottom-12 left-1/2 hidden -translate-x-1/2 border-l-2 border-dashed border-[#171717]/20 md:block"
          />
          <motion.div
            aria-hidden="true"
            style={
              prefersReducedMotion
                ? undefined
                : { scaleY: spineScaleY }
            }
            className="pointer-events-none absolute top-10 bottom-12 left-1/2 hidden w-[2.5px] -translate-x-1/2 origin-top bg-gradient-to-b from-[#790B13] to-[#A61E29] md:block"
          />

          {ACHIEVEMENTS.map((item, idx) => {
            const isOpen = Boolean(openProofIds[item.id]);
            const isOrangeNode = idx % 2 === 0;

            return (
              <EditorialReveal
                key={item.id}
                direction={isOrangeNode ? 'left' : 'right'}
                delay={0.04 * idx}
                className="group relative border-l-2 border-dashed border-[#790B13]/25 pl-5 md:border-none md:pl-0"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-6 -left-[7px] h-3 w-3 rounded-full ring-4 ring-[#FAF6EE] md:hidden ${
                    isOrangeNode ? 'bg-[#790B13]' : 'bg-[#242424]'
                  }`}
                />
                <div className="grid grid-cols-1 gap-3 py-5 md:grid-cols-11 md:items-start md:gap-0 md:py-6">
                  {/* Left: Organization / Milestone Title & Status */}
                  <div className="md:col-span-5 md:pr-8">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-[#790B13]">
                        {item.index}
                      </span>
                      <span className="rounded-full bg-[#EFE9DD] px-3 py-0.5 font-mono text-[11px] font-medium text-[#171717] transition-colors group-hover:bg-[#790B13]/12 group-hover:text-[#790B13] sm:text-xs">
                        {item.achievement}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[#171717] transition-colors group-hover:text-[#790B13] sm:text-2xl">
                      {item.title}
                    </h3>
                    {item.organiser && (
                      <p className="mt-1 text-xs text-[#5A5D66] sm:text-sm">{item.organiser}</p>
                    )}
                    {item.date && (
                      <p className="mt-0.5 text-xs text-[#5A5D66] sm:mt-1 sm:text-sm">{item.date}</p>
                    )}
                  </div>

                  {/* Center: Double-Ring Node sitting cleanly over the Spine */}
                  <div className="relative hidden flex-col items-center md:col-span-1 md:flex">
                    <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 border-dashed border-[#171717]/65 bg-[#FAF6EE] transition-transform duration-300 group-hover:scale-110 group-hover:border-[#790B13]">
                      <span
                        className={`h-5 w-5 rounded-full transition-transform duration-300 group-hover:scale-95 ${
                          isOrangeNode ? 'bg-[#790B13]' : 'bg-[#242424]'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Right: Role / Summary & Smooth Proof Drawer */}
                  <div className="md:col-span-5 md:pl-8">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h4 className="hidden font-display text-xl font-bold text-[#171717] md:block sm:text-2xl">
                        {item.achievement}
                      </h4>
                      <motion.button
                        type="button"
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                        onClick={() => toggleProof(item.id)}
                        aria-expanded={isOpen}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors sm:px-4 ${
                          isOpen
                            ? 'bg-[#790B13] text-white'
                            : 'bg-[#EFE9DD] text-[#171717] hover:bg-[#171717] hover:text-white'
                        }`}
                      >
                        <span>{isOpen ? 'Hide proof' : 'View proof'}</span>
                        {isOpen ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </motion.button>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#5A5D66] sm:text-base">
                      {item.highlight}
                    </p>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { opacity: 0, height: 0, y: -6 }
                          }
                          animate={{ opacity: 1, height: 'auto', y: 0 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0, y: -6 }
                          }
                          transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 rounded-2xl border border-[#171717]/10 bg-[#EFE9DD] p-3">
                            <EditorialFigure
                              asset={item.asset}
                              aspectClass="aspect-[1.414/1]"
                              objectFitClass={
                                item.asset.isPlaceholder
                                  ? 'object-cover'
                                  : 'object-contain'
                              }
                              hideBadgeOnRealAsset
                            />
                            {item.proofUrl && (
                              <div className="mt-3">
                                <a
                                  href={item.proofUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1.5 rounded-full bg-[#171717] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#790B13]"
                                >
                                  <span>Open Original PDF</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
