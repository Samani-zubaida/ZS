'use client';

import { motion, useReducedMotion } from "motion/react";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { DEVELOPMENT_JOURNEY } from "@/data/portfolio";

/**
 * Vintage editorial Development Journey section (`06 / DEVELOPMENT JOURNEY — Learning by building.`).
 * Uses a two-column editorial ledger layout rather than a timeline or card carousel,
 * clearly distinguishing academic coursework and independent builds from formal employment.
 */
export function DevelopmentJourneySection() {
  const prefersReduced = Boolean(useReducedMotion());

  return (
    <section
      id="journey"
      className="canvas-grid relative w-full overflow-x-clip border-b border-[#242424]/12 bg-[#F0EAD2] py-24 text-[#242424] sm:py-28 lg:py-32"
    >
      <SectionContainer>
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#242424]/14 pb-10 md:flex-row md:items-end">
          <div>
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
              <span>06 / DEVELOPMENT JOURNEY</span>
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
              Learning by building.
            </motion.h2>
          </div>

          <motion.p
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: prefersReduced ? 0 : 0.5, delay: prefersReduced ? 0 : 0.08 }}
            className="max-w-sm font-mono text-[11px] uppercase tracking-[0.14em] text-[#242424]/65"
          >
            Academic coursework &amp; independent software builds
          </motion.p>
        </div>

        {/* Two-Column Editorial Ledger Entries */}
        <div className="divide-y divide-[#242424]/14 border-b border-[#242424]/14">
          {DEVELOPMENT_JOURNEY.map((entry, idx) => {
            const isProfessional = entry.category === "Professional Experience";

            return (
              <motion.article
                key={entry.id}
                initial={
                  prefersReduced
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.5,
                  delay: prefersReduced ? 0 : idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative grid grid-cols-1 gap-8 border-l-2 border-transparent py-10 pl-0 transition-[border-color,background-color,padding] duration-300 hover:border-l-[#A30D25] hover:bg-[#E7E4DE]/55 sm:py-12 sm:hover:pl-5 lg:grid-cols-12 lg:gap-12"
              >
                {/* Left Column: Category distinction, Role, Organization & Dates */}
                <div className="space-y-3 lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[#A30D25]">
                      {entry.index}
                    </span>
                    <span
                      className={`rounded-full px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                        isProfessional
                          ? "bg-[#A30D25] text-[#F0EAD2]"
                          : "border border-[#242424]/20 bg-[#E7E4DE] text-[#242424]/80"
                      }`}
                    >
                      {entry.category}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold leading-snug tracking-tight text-[#242424] transition-colors duration-300 group-hover:text-[#A30D25] sm:text-3xl">
                    {entry.role}
                  </h3>

                  <p className="font-sans text-sm font-medium text-[#242424]/80 sm:text-base">
                    {entry.organization}
                  </p>

                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#A30D25]">
                    {entry.dates}
                  </p>
                </div>

                {/* Right Column: Responsibilities, Contributions & Outcomes */}
                <div className="space-y-5 lg:col-span-7">
                  <p className="font-sans text-base leading-relaxed text-[#242424]/85">
                    {entry.summary}
                  </p>

                  <ul className="space-y-2.5">
                    {entry.highlights.map((point, pIdx) => (
                      <li
                        key={pIdx}
                        className="flex items-start gap-3 font-sans text-sm leading-relaxed text-[#242424]/78 sm:text-[15px]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A30D25]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {entry.tags.length > 0 && (
                    <ul className="flex flex-wrap gap-2 pt-1">
                      {entry.tags.map((tag) => (
                        <li
                          key={tag}
                          className="border border-[#242424]/18 bg-[#E7E4DE] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#242424]/80 transition-colors duration-300 group-hover:border-[#A30D25]/45 group-hover:bg-[#F0EAD2]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Honest distinction footer */}
        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-[#242424]/60">
          Note: Entries above reflect verified academic coursework and independent
          projects; open to software development internships.
        </p>
      </SectionContainer>
    </section>
  );
}
