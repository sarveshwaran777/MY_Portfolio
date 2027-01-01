import { motion, useReducedMotion } from 'framer-motion';
import { BEYOND_TECH_INTERESTS } from '../data/portfolio';
import { EditorialReveal } from './EditorialMotion';

export function BeyondTechSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="beyond" className="bg-[#FAF6EE] pb-16 sm:pb-20">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <EditorialReveal className="flex flex-col justify-between gap-4 border-t border-[#171717]/10 pt-14 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl">
              Outside the <span className="text-[#790B13]">Engineering Lab</span>
            </h2>
            <p className="mt-2 text-base text-[#5A5D66]">
              Football, music, chess, and everyday curiosity beyond code.
            </p>
          </div>
          <span className="rounded-full bg-[#EFE9DD] px-4 py-1.5 font-mono text-xs font-medium text-[#171717]">
            {BEYOND_TECH_INTERESTS.length} Everyday Pursuits
          </span>
        </EditorialReveal>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BEYOND_TECH_INTERESTS.map((interest, idx) => (
            <EditorialReveal
              key={interest.name}
              delay={0.04 * idx}
            >
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group h-full rounded-[24px] border border-[#171717]/8 bg-[#EFE9DD] p-5 transition-colors hover:border-[#790B13] hover:shadow-[0_14px_28px_rgba(121,11,19,0.1)]"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF6EE] font-mono text-xs font-semibold text-[#790B13] transition-colors group-hover:bg-[#790B13] group-hover:text-white">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-[#171717]">
                  {interest.name}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#5A5D66]">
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
