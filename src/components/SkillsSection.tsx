import { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolio';
import { EDITORIAL_EASE } from '../utils/motion';
import { EditorialReveal } from './EditorialMotion';

type DomainFilter = 'all' | string;

export function SkillsSection() {
  const [activeDomain, setActiveDomain] = useState<DomainFilter>('all');
  const prefersReducedMotion = useReducedMotion();

  const visibleGroups =
    activeDomain === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === activeDomain);

  return (
    <section id="skills" className="bg-[#FAF6EE] py-12 sm:py-18">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        {/* Header + Sliding Domain Filter Pills */}
        <EditorialReveal className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end lg:gap-6">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#171717] sm:text-5xl">
              Technical <span className="text-[#790B13]">Skills</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#5A5D66] sm:text-base">
              Languages, frameworks, embedded hardware, and applied AI tools I build with.
            </p>
          </div>

          <LayoutGroup id="skills-tabs">
            <div
              role="tablist"
              aria-label="Filter skills by engineering domain"
              className="flex flex-wrap gap-1.5 sm:gap-2"
            >
              {[
                { id: 'all', label: 'All' },
                ...SKILL_GROUPS.map((g) => ({ id: g.id, label: g.category })),
              ].map((tab) => {
                const active = activeDomain === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveDomain(tab.id)}
                    className={`relative cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-colors sm:px-4 sm:py-2 sm:text-sm ${
                      active
                        ? 'text-white'
                        : 'bg-[#EFE9DD] text-[#3D4047] hover:bg-[#E6DFD1]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="skills-domain-pill"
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

        {/* Clean Rounded Editorial Skill Showcase */}
        <EditorialReveal
          delay={0.05}
          className="mt-6 rounded-[24px] bg-[#EFE9DD] p-4 sm:mt-8 sm:rounded-[38px] sm:p-9"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDomain}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              className="divide-y divide-[#171717]/10"
            >
              {visibleGroups.map((group, idx) => (
                <div
                  key={group.id}
                  className="grid grid-cols-1 gap-4 py-5 first:pt-0 last:pb-0 md:grid-cols-12 md:items-center md:gap-6"
                >
                  {/* Left: Domain Title & Concise Summary */}
                  <div className="md:col-span-4">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#FCF9F4] font-mono text-[11px] font-bold text-[#790B13]">
                        0{idx + 1}
                      </span>
                      <h3 className="font-display text-xl font-bold text-[#171717]">
                        {group.category}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5A5D66]">
                      {group.summary}
                    </p>
                  </div>

                  {/* Right: Clean Skill Pills with Tactile Hover Lift */}
                  <div className="flex flex-wrap gap-2 md:col-span-8 sm:gap-2.5">
                    {group.items.map((skill) => (
                      <motion.span
                        key={skill.name}
                        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                        title={`${skill.name} — ${skill.proficiency}`}
                        className="inline-flex cursor-default items-center gap-1.5 rounded-full border border-[#171717]/8 bg-[#FCF9F4] px-3 py-1.5 text-xs font-semibold text-[#171717] shadow-[0_2px_8px_rgba(23,23,23,0.03)] transition-colors hover:border-[#790B13] hover:shadow-[0_6px_16px_rgba(121,11,19,0.12)] sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
                      >
                        <span
                          className={`h-2 w-2 shrink-0 rounded-full ${
                            skill.proficiency === 'Intermediate–Advanced'
                              ? 'bg-[#790B13]'
                              : skill.proficiency === 'Intermediate'
                                ? 'bg-[#171717]'
                                : 'border border-[#171717] bg-transparent'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{skill.name}</span>
                      </motion.span>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Minimal Honest Proficiency Legend */}
          <div className="mt-5 flex flex-wrap items-center justify-start gap-3 border-t border-[#171717]/10 pt-4 text-[11px] font-medium text-[#5A5D66] sm:mt-6 sm:justify-end sm:gap-5 sm:text-xs">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#790B13]" aria-hidden="true" />
              <span>Intermediate–Advanced</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#171717]" aria-hidden="true" />
              <span>Intermediate</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full border border-[#171717] bg-transparent"
                aria-hidden="true"
              />
              <span>Beginner–Intermediate</span>
            </span>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
