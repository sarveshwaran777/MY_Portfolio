import { useRef, useState } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { LEADERSHIP_DATA, SIGNAL_FLOW_STEPS } from '../data/portfolio';
import { EDITORIAL_EASE } from '../utils/motion';
import { EditorialReveal } from './EditorialMotion';

type SectionTab = 'workflow' | 'leadership';

export function LeadershipSection() {
  const [activeTab, setActiveTab] = useState<SectionTab>('workflow');
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start 45%'],
  });
  const smoothScale = useSpring(
    useTransform(scrollYProgress, [0, 1], [0.97, 1]),
    { stiffness: 150, damping: 24 },
  );

  const cards =
    activeTab === 'workflow'
      ? SIGNAL_FLOW_STEPS.map((step) => ({
          index: step.number,
          tag: step.code.split('//')[1]?.trim() || 'STAGE',
          title: step.title,
          body: step.description,
        }))
      : LEADERSHIP_DATA.pillars.map((pillar, idx) => ({
          index: `0${idx + 1}`,
          tag: 'PRACTICE',
          title: pillar.title,
          body: pillar.detail,
        }));

  return (
    <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
      <motion.section
        ref={sectionRef}
        style={prefersReducedMotion ? undefined : { scale: smoothScale }}
        id="leadership"
        className="relative origin-top overflow-hidden rounded-[32px] bg-[#EFE9DD] px-5 py-10 text-[#171717] sm:rounded-[38px] sm:px-8 sm:py-12 lg:px-10"
      >
        {/* Header + Sliding Pill Switcher matching Skills & Portfolio Theme */}
        <EditorialReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#171717] sm:text-5xl">
              Workflow &amp; <span className="text-[#790B13]">Leadership</span>
            </h2>
            <p className="mt-2 max-w-xl text-base text-[#5A5D66]">
              {LEADERSHIP_DATA.intro}
            </p>
          </div>

          <LayoutGroup id="leadership-tabs">
            <div
              role="tablist"
              aria-label="Switch between workflow steps and leadership practice"
              className="inline-flex w-fit rounded-full border border-[#171717]/8 bg-[#FCF9F4] p-1.5 shadow-[0_2px_10px_rgba(23,23,23,0.04)]"
            >
              {(
                [
                  { id: 'workflow', label: 'How I Work (01–04)' },
                  { id: 'leadership', label: 'Leadership & E-Cell' },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      active ? 'text-white' : 'text-[#5A5D66] hover:text-[#171717]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="leadership-tab-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#790B13]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </EditorialReveal>

        {/* 4 Crisp White Cards with Connected Flow & Hover Reveal */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className="relative mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {cards.map((card, idx) => (
              <motion.div
                key={card.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                  ease: EDITORIAL_EASE,
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group relative flex flex-col justify-between rounded-[24px] border border-[#171717]/8 bg-[#FCF9F4] p-6 shadow-[0_6px_20px_rgba(23,23,23,0.04)] transition-all duration-300 hover:border-[#790B13] hover:shadow-[0_18px_36px_rgba(121,11,19,0.12)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#790B13]/12 font-mono text-xs font-bold text-[#790B13] transition-colors group-hover:bg-[#790B13] group-hover:text-white">
                      {card.index}
                    </span>
                    <div className="flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#5A5D66]">
                      <span>{card.tag}</span>
                      {idx < cards.length - 1 && activeTab === 'workflow' && (
                        <ArrowRight className="hidden h-3 w-3 text-[#790B13] lg:inline" />
                      )}
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold leading-snug tracking-tight text-[#171717]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A5D66]">
                    {card.body}
                  </p>
                </div>

                {/* Animated Accent Bar */}
                <div className="mt-5 pt-2">
                  <div className="h-1 w-10 rounded-full bg-[#790B13]/30 transition-all duration-300 group-hover:w-full group-hover:bg-[#790B13]" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </motion.section>
    </div>
  );
}
