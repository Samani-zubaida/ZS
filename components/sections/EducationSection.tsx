'use client';

import { motion, useReducedMotion } from "motion/react";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { AcademicTimeline } from "@/components/ui/AcademicTimeline";
import { EDUCATION_TIMELINE } from "@/data/portfolio";

/**
 * Vintage editorial Education section (`05 / ACADEMIC JOURNEY — Where it all began.`).
 * Renders a spacious vertical timeline with scroll-drawn burgundy line and verified milestones.
 */
export function EducationSection() {
  const prefersReduced = Boolean(useReducedMotion());

  return (
    <section
      id="education"
      className="canvas-grid relative w-full overflow-x-clip border-b border-[#242424]/12 bg-[#F0EAD2] py-24 text-[#242424] sm:py-28 lg:py-32"
    >
      <SectionContainer>
        {/* Section Heading */}
        <div className="border-b border-[#242424]/14 pb-10">
          <motion.p
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: prefersReduced ? 0 : 0.45 }}
            className="flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#A30D25]"
          >
            <span
              aria-hidden="true"
              className="inline-block h-px w-8 bg-[#A30D25]"
            />
            <span>05 / ACADEMIC JOURNEY</span>
          </motion.p>

          <motion.h2
            initial={
              prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: prefersReduced ? 0 : 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-4 font-serif text-[clamp(2.25rem,1.4rem+3vw,3.75rem)] font-semibold leading-[1.06] tracking-tight text-[#242424]"
          >
            Where it all began.
          </motion.h2>
        </div>

        {/* Spacious Editorial Academic Timeline */}
        <div className="mt-14">
          <AcademicTimeline entries={EDUCATION_TIMELINE} />
        </div>
      </SectionContainer>
    </section>
  );
}
