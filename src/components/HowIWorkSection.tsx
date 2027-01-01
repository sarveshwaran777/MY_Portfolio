import { motion, useReducedMotion } from 'framer-motion';
import { SIGNAL_FLOW_STEPS } from '../data/portfolio';
import { EDITORIAL_EASE } from '../utils/motion';
import { EditorialReveal } from './EditorialMotion';
import { SectionHeader } from './SectionHeader';

export function HowIWorkSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="how-i-work"
      className="blueprint-grid-bg border-y border-[#111111]/12 bg-[#EFE9DD] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          label="03 — How I Work"
          title="Four-Step Signal Flow"
          aside="From problem observation to hardware-verified engineering and impact."
        />

        {/* Horizontal Signal Bus Trace attached closely above the 4 modules */}
        <div className="mt-8">
          <div aria-hidden="true" className="mb-3 hidden items-center lg:block">
            <svg viewBox="0 0 1200 24" className="h-6 w-full" fill="none">
              <motion.path
                d="M 18 12 L 1182 12"
                stroke="#790B13"
                strokeWidth="2"
                initial={
                  prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }
                }
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
              />
              {[18, 406, 794, 1182].map((cx) => (
                <g key={cx}>
                  <circle
                    cx={cx}
                    cy="12"
                    r="5.5"
                    fill="#FAF6EE"
                    stroke="#790B13"
                    strokeWidth="2"
                  />
                  <circle cx={cx} cy="12" r="2" fill="#111111" />
                </g>
              ))}
            </svg>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-4">
            {SIGNAL_FLOW_STEPS.map((step, idx) => (
              <EditorialReveal
                key={step.number}
                delay={0.06 * idx}
                className="flex flex-col justify-between border border-[#111111]/15 bg-[#FAF6EE] p-5 transition-colors hover:border-[#790B13]"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#111111]/12 pb-2.5">
                    <span className="font-mono text-[13px] font-semibold text-[#790B13]">
                      {step.number}
                    </span>
                    <span className="font-mono text-[13px] text-[#4A4943]">
                      {step.code}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#111111]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-[#4A4943]">
                    {step.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#111111]/12 pt-3 font-mono text-[13px] text-[#4A4943]">
                  <span>NODE 0{idx + 1}</span>
                  <span>
                    {idx < SIGNAL_FLOW_STEPS.length - 1
                      ? `SIG → 0${idx + 2}`
                      : 'OUT // READY'}
                  </span>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
