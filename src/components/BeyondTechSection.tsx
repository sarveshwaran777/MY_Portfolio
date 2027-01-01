import { motion, useReducedMotion } from 'framer-motion';
import { BEYOND_TECH_INTERESTS } from '../data/portfolio';
import { EditorialReveal } from './EditorialMotion';

export function BeyondTechSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="beyond" className="bg-[#FAF6EE] pb-12 sm:pb-20">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        <EditorialReveal className="flex flex-col justify-between gap-3 border-t border-[#171717]/10 pt-10 sm:flex-row sm:items-end sm:gap-4 sm:pt-14">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#171717] sm:text-4xl">
              Outside the <span className="text-[#790B13]">Engineering Lab</span>
            </h2>
            <p className="mt-1.5 text-sm text-[#5A5D66] sm:mt-2 sm:text-base">
              Football, music, chess, and everyday curiosity beyond code.
            </p>
          </div>
          <span className="w-fit rounded-full bg-[#EFE9DD] px-3.5 py-1 font-mono text-[11px] font-medium text-[#171717] sm:px-4 sm:py-1.5 sm:text-xs">
            {BEYOND_TECH_INTERESTS.length} Everyday Pursuits
          </span>
        </EditorialReveal>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 lg:grid-cols-4">
          {BEYOND_TECH_INTERESTS.map((interest, idx) => (
            <EditorialReveal
              key={interest.name}
              delay={0.04 * idx}
            >
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group h-full rounded-[20px] border border-[#171717]/8 bg-[#EFE9DD] p-4 transition-colors hover:border-[#790B13] hover:shadow-[0_14px_28px_rgba(121,11,19,0.1)] sm:rounded-[24px] sm:p-5"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#FAF6EE] font-mono text-[11px] font-semibold text-[#790B13] transition-colors group-hover:bg-[#790B13] group-hover:text-white sm:h-7 sm:w-7 sm:text-xs">
                  0{idx + 1}
                </span>
                <h3 className="mt-2.5 font-display text-base font-bold leading-snug text-[#171717] sm:mt-3 sm:text-xl">
                  {interest.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#5A5D66] sm:text-sm">
                  {interest.note}
                </p>
              </motion.div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
