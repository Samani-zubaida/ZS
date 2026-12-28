'use client';

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  type KeyboardEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { TechIcon } from "@/components/ui/TechIcon";
import {
  TECHNICAL_TOOLKIT,
  type ToolkitCategory,
  type ToolkitCategoryId,
} from "@/data/portfolio";

function getAdaptiveGridClass(category: ToolkitCategory): string {
  const count = category.items.length;
  const maxNameLen = Math.max(...category.items.map((item) => item.name.length));

  // Long labels (e.g. "Data Structures and Algorithms", "AI Chatbot Integration") stay crisp in 1 -> 2 columns
  if (maxNameLen >= 22) {
    return "grid-cols-1 sm:grid-cols-2";
  }

  // Large categories (8-11 skills) adapt to 2 -> 3 -> 4 columns to keep panel height compact
  if (count >= 8) {
    return "grid-cols-1 min-[390px]:grid-cols-2 sm:grid-cols-3 xl:grid-cols-4";
  }

  // Medium categories (5-7 skills) adapt to 2 -> 3 columns
  if (count >= 5) {
    return "grid-cols-2 sm:grid-cols-3";
  }

  // Compact 4-item categories fit cleanly in a single desktop row or balanced 2x2 on tablet/mobile
  return "grid-cols-2 xl:grid-cols-4";
}

/**
 * Vintage editorial Technical Skills section (`03 / TECHNICAL SKILLS — Tools I build with.`).
 * Features a vertical category selector (horizontally scrollable tab row on mobile)
 * paired with an adaptive technical specification sheet display panel.
 */
export function SkillsSection() {
  const [activeId, setActiveId] = useState<ToolkitCategoryId>(
    TECHNICAL_TOOLKIT[0].id
  );
  const prefersReduced = Boolean(useReducedMotion());
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const contentMeasureRef = useRef<HTMLDivElement>(null);
  const [panelHeight, setPanelHeight] = useState<number | "auto">("auto");

  const activeIndex = TECHNICAL_TOOLKIT.findIndex((c) => c.id === activeId);
  const activeCategory =
    TECHNICAL_TOOLKIT[activeIndex >= 0 ? activeIndex : 0];
  const adaptiveGridClass = getAdaptiveGridClass(activeCategory);

  useEffect(() => {
    const el = contentMeasureRef.current;
    if (!el || prefersReduced) return;

    const observer = new ResizeObserver(() => {
      const next = Math.ceil(el.getBoundingClientRect().height);
      if (next > 0) setPanelHeight(next);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [activeCategory.id, prefersReduced]);

  const handleTabKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      nextIdx = (idx + 1) % TECHNICAL_TOOLKIT.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      nextIdx =
        (idx - 1 + TECHNICAL_TOOLKIT.length) % TECHNICAL_TOOLKIT.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = TECHNICAL_TOOLKIT.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveId(TECHNICAL_TOOLKIT[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const listVariants = {
    hidden: { opacity: prefersReduced ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReduced ? 0 : 0.035,
      },
    },
    exit: {
      opacity: 0,
      transition: { duration: prefersReduced ? 0 : 0.12 },
    },
  };

  const itemVariants = {
    hidden: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReduced ? 0 : 0.28,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section
      id="skills"
      className="canvas-grid relative w-full overflow-x-clip border-b border-[#242424]/12 bg-[#F0EAD2] py-20 text-[#242424] sm:py-24 lg:py-28"
    >
      <SectionContainer>
        {/* Section Header */}
        <div className="border-b border-[#242424]/14 pb-9">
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
            <span>03 / TECHNICAL SKILLS</span>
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
            Tools I build with.
          </motion.h2>
        </div>

        {/* Two-column interactive technical toolkit */}
        <motion.div
          initial={
            prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: prefersReduced ? 0 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-10 grid grid-cols-1 items-start gap-7 lg:mt-12 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left: Vertical category selector (horizontally scrollable tab row on mobile) */}
          <div className="lg:col-span-4">
            <div className="mb-2.5 hidden items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#242424]/55 lg:flex">
              <span>Index</span>
              <span>Categories ({TECHNICAL_TOOLKIT.length})</span>
            </div>

            <div
              role="tablist"
              aria-label="Technical skill categories"
              className="no-scrollbar flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-b lg:border-[#242424]/14 lg:pb-0"
            >
              {TECHNICAL_TOOLKIT.map((category, idx) => {
                const isSelected = category.id === activeCategory.id;
                const tabId = `${baseId}-tab-${category.id}`;
                const panelId = `${baseId}-panel`;

                return (
                  <button
                    key={category.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={tabId}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={panelId}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveId(category.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`group relative flex min-h-10 shrink-0 items-center justify-between gap-3 rounded-full border px-4 py-2 text-left transition-colors lg:w-full lg:rounded-none lg:border-0 lg:border-t lg:border-[#242424]/14 lg:px-3.5 lg:py-3 ${
                      isSelected
                        ? "border-[#A30D25] bg-[#E7E4DE] text-[#A30D25] lg:bg-[#E7E4DE]/65"
                        : "border-[#242424]/18 bg-transparent text-[#242424]/75 hover:border-[#A30D25]/50 hover:text-[#242424] lg:hover:bg-[#E7E4DE]/35"
                    }`}
                  >
                    {/* Animated active indicator */}
                    {isSelected && (
                      <motion.span
                        layoutId={
                          prefersReduced ? undefined : "skills-active-bar"
                        }
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 36,
                        }}
                        aria-hidden="true"
                        className="hidden lg:absolute lg:inset-y-0 lg:left-0 lg:block lg:w-[3px] lg:bg-[#A30D25]"
                      />
                    )}

                    <span className="flex min-w-0 items-baseline gap-2.5">
                      <span
                        className={`shrink-0 font-mono text-[11px] font-semibold ${
                          isSelected
                            ? "text-[#A30D25]"
                            : "text-[#242424]/45 group-hover:text-[#A30D25]"
                        }`}
                      >
                        {category.index}
                      </span>
                      <span className="truncate font-sans text-sm font-semibold tracking-tight sm:text-[15px]">
                        {category.label}
                      </span>
                    </span>

                    <span
                      className={`shrink-0 font-mono text-[10px] tracking-wider ${
                        isSelected
                          ? "text-[#A30D25]"
                          : "text-[#242424]/45"
                      }`}
                    >
                      {String(category.items.length).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Adaptive Vintage Technical Specification Sheet Display Panel */}
          <div className="lg:col-span-8">
            <div
              id={`${baseId}-panel`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${activeCategory.id}`}
              className="relative border border-[#242424]/22 bg-[#E7E4DE] p-2.5 shadow-[0_14px_36px_rgba(36,36,36,0.08)] sm:p-3"
            >
              {/* Decorative corner registration markers */}
              <span
                aria-hidden="true"
                className="absolute -left-px -top-px h-3.5 w-3.5 border-l-2 border-t-2 border-[#A30D25]"
              />
              <span
                aria-hidden="true"
                className="absolute -right-px -top-px h-3.5 w-3.5 border-r-2 border-t-2 border-[#242424]/50"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-px -left-px h-3.5 w-3.5 border-b-2 border-l-2 border-[#242424]/50"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-px -right-px h-3.5 w-3.5 border-b-2 border-r-2 border-[#A30D25]"
              />

              <div className="canvas-grid border border-[#242424]/15 bg-[#F0EAD2]/85 p-4 sm:p-6">
                {/* Specification header telemetry */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#242424]/14 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#242424]/65">
                  <span className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#A30D25]"
                    />
                    <span className="font-semibold text-[#242424]">
                      SPEC · {activeCategory.index} / {activeCategory.specCode}
                    </span>
                  </span>
                  <span>
                    STACK INDEX ·{" "}
                    {String(activeCategory.items.length).padStart(2, "0")}{" "}
                    {activeCategory.items.length === 1 ? "ENTRY" : "ENTRIES"}
                  </span>
                </div>

                {/* Smoothly adaptive height container */}
                <motion.div
                  animate={
                    prefersReduced || panelHeight === "auto"
                      ? undefined
                      : { height: panelHeight }
                  }
                  transition={{
                    duration: prefersReduced ? 0 : 0.28,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="overflow-hidden"
                >
                  <div ref={contentMeasureRef} className="pt-5 pb-1">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeCategory.id}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        variants={listVariants}
                        className="space-y-5"
                      >
                        <div className="space-y-1.5">
                          <h3 className="font-serif text-2xl font-semibold tracking-tight text-[#242424] sm:text-[1.75rem]">
                            {activeCategory.label}
                          </h3>
                          <p className="max-w-xl font-sans text-sm leading-relaxed text-[#242424]/75">
                            {activeCategory.summary}
                          </p>
                        </div>

                        <ul className={`grid gap-2.5 sm:gap-3 ${adaptiveGridClass}`}>
                          {activeCategory.items.map((item) => (
                            <motion.li
                              key={item.id}
                              variants={itemVariants}
                              whileHover={prefersReduced ? undefined : { y: -2 }}
                              transition={{ duration: 0.16, ease: "easeOut" }}
                              className="group flex min-w-0 items-center gap-3 border border-[#242424]/16 bg-[#E7E4DE]/75 p-3 transition-colors duration-200 hover:border-[#A30D25] hover:bg-[#E7E4DE]"
                            >
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#242424]/18 bg-[#F0EAD2] text-[#242424] transition-colors duration-200 group-hover:border-[#A30D25]/45 group-hover:text-[#A30D25]">
                                <TechIcon
                                  iconKey={item.iconKey}
                                  className="h-4 w-4"
                                />
                              </span>
                              <div className="min-w-0 flex-1">
                                <p className="font-sans text-[13px] font-semibold leading-snug text-[#242424] break-words sm:text-sm">
                                  {item.name}
                                </p>
                                <p className="mt-0.5 truncate font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#242424]/55">
                                  {item.label}
                                </p>
                              </div>
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </motion.div>

                {/* Workstation footer note */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#242424]/12 pt-3 font-mono text-[10px] uppercase tracking-widest text-[#242424]/50">
                  <span>ZS-WORKSTATION · TECHNICAL SHEET</span>
                  <span>VERIFIED PORTFOLIO STACK</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </SectionContainer>
    </section>
  );
}
