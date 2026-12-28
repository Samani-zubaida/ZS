'use client';

import { BookOpen, GraduationCap } from "lucide-react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { useRef } from "react";
import type { EducationEntry } from "@/data/portfolio";

interface AcademicTimelineProps {
  entries: readonly EducationEntry[];
}

/**
 * Vintage editorial vertical academic timeline with a scroll-drawn burgundy line,
 * sequential circular milestone markers, large serif institution titles,
 * monospace date labels, and reduced-motion support.
 */
export function AcademicTimeline({ entries }: AcademicTimelineProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 82%", "end 62%"],
  });

  return (
    <div ref={timelineRef} className="relative pl-8 sm:pl-12">
      {/* Static subtle guide track */}
      <span
        aria-hidden="true"
        className="absolute bottom-2 left-[11px] top-2 w-px bg-[#242424]/15 sm:left-[15px]"
      />

      {/* Gradually drawn burgundy timeline line on scroll */}
      <motion.span
        aria-hidden="true"
        style={
          prefersReduced
            ? { scaleY: 1, transformOrigin: "top" }
            : { scaleY: scrollYProgress, transformOrigin: "top" }
        }
        className="absolute bottom-2 left-[10.5px] top-2 w-[2px] bg-[#A30D25] sm:left-[14.5px]"
      />

      <ol className="space-y-12 sm:space-y-14">
        {entries.map((entry, idx) => {
          const isCurrent = Boolean(entry.isCurrent);
          const Icon = isCurrent ? GraduationCap : BookOpen;

          return (
            <li key={`${entry.degree}-${idx}`} className="relative">
              {/* Circular timeline marker appearing sequentially */}
              <motion.span
                aria-hidden="true"
                initial={
                  prefersReduced
                    ? { scale: 1, opacity: 1 }
                    : { scale: 0, opacity: 0 }
                }
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.35,
                  delay: prefersReduced ? 0 : idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`absolute -left-8 top-2 flex h-6 w-6 items-center justify-center rounded-full border-2 sm:-left-12 sm:h-8 sm:w-8 ${
                  isCurrent
                    ? "border-[#A30D25] bg-[#A30D25] text-[#F0EAD2] shadow-[0_0_0_5px_#F0EAD2]"
                    : "border-[#242424]/45 bg-[#E7E4DE] text-[#242424] shadow-[0_0_0_5px_#F0EAD2]"
                }`}
              >
                <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              </motion.span>

              {/* Entry content sliding gently into view with subtle hover interaction */}
              <motion.article
                initial={
                  prefersReduced
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: 20 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.5,
                  delay: prefersReduced ? 0 : 0.08 + idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReduced ? undefined : { x: 4 }}
                className={`group grid grid-cols-1 gap-4 border p-6 transition-colors duration-300 sm:p-8 lg:grid-cols-12 lg:gap-8 ${
                  isCurrent
                    ? "border-[#A30D25]/45 bg-[#E7E4DE]/80 hover:border-[#A30D25] hover:bg-[#E7E4DE]"
                    : "border-[#242424]/16 bg-[#E7E4DE]/45 hover:border-[#A30D25]/60 hover:bg-[#E7E4DE]/80"
                }`}
              >
                {/* Left metadata column: Monospace date & status */}
                <div className="space-y-2.5 lg:col-span-4">
                  {entry.period && (
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A30D25]">
                      {entry.period}
                    </p>
                  )}

                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                      isCurrent
                        ? "bg-[#A30D25] text-[#F0EAD2]"
                        : "border border-[#242424]/20 bg-[#F0EAD2] text-[#242424]/80"
                    }`}
                  >
                    {isCurrent && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#F0EAD2]"
                      />
                    )}
                    <span>{entry.status}</span>
                  </span>
                </div>

                {/* Right editorial column: Large institution name, degree & focus */}
                <div className="space-y-2.5 lg:col-span-8">
                  {entry.institution && (
                    <h3 className="font-serif text-2xl font-semibold leading-tight tracking-tight text-[#242424] sm:text-3xl">
                      {entry.institution}
                    </h3>
                  )}

                  <p
                    className={`font-sans text-base font-semibold tracking-tight sm:text-lg ${
                      isCurrent ? "text-[#A30D25]" : "text-[#242424]/85"
                    }`}
                  >
                    {entry.degree}
                  </p>

                  <p className="max-w-2xl font-sans text-sm leading-relaxed text-[#242424]/78 sm:text-base">
                    {entry.focus}
                  </p>
                </div>
              </motion.article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
