'use client';

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  ImageIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import {
  type KeyboardEvent,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { PortfolioDialog } from "@/components/ui/PortfolioDialog";
import { FEATURED_PROJECTS, type ProjectEntry } from "@/data/portfolio";

interface PendingProjectAssetInfo {
  projectTitle: string;
  kind: "Live Demo" | "GitHub Repository";
  field: "liveUrl" | "githubUrl";
}

function ProjectCardVisual({ project }: { project: ProjectEntry }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#242424]/18 bg-[#F0EAD2] transition-colors duration-300 group-hover:border-[#F0EAD2]/35">
      {project.screenshot ? (
        <Image
          src={project.screenshot.src}
          alt={project.screenshot.alt}
          fill
          sizes="(max-width: 640px) 84vw, (max-width: 1024px) 380px, 410px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
        />
      ) : (
        <div className="flex h-full w-full flex-col justify-between bg-[#DDD6C3] p-5 text-[#242424] transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100">
          <div className="flex items-center justify-between border-b border-[#242424]/14 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#242424]/60">
            <span>{project.index}</span>
            <span>{project.isPrimary ? "Primary" : "Selected"}</span>
          </div>

          <div className="my-auto flex flex-col items-center justify-center text-center">
            <span className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#A30D25]/35 bg-[#F0EAD2] text-[#A30D25]">
              <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <p className="font-serif text-2xl font-medium tracking-tight text-[#242424]">
              {project.title}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-[#242424]/14 pt-2 font-mono text-[9px] uppercase tracking-widest text-[#242424]/55">
            <span>Screenshot Pending</span>
            <span>16 : 10</span>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectCardLinks({
  project,
  onMissingLink,
}: {
  project: ProjectEntry;
  onMissingLink: (info: PendingProjectAssetInfo) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-1">
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group/demo inline-flex min-h-10 items-center gap-2 border border-[#A30D25] bg-[#A30D25] px-4 py-2 font-mono text-xs font-medium uppercase tracking-wider text-[#F0EAD2] transition-colors hover:bg-[#7E0A1D] group-hover:border-[#F0EAD2] group-hover:bg-[#F0EAD2] group-hover:text-[#242424]"
        >
          <span>Live Demo</span>
          <ExternalLink
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/demo:translate-x-0.5 group-hover/demo:-translate-y-0.5 motion-reduce:group-hover/demo:translate-x-0 motion-reduce:group-hover/demo:translate-y-0"
            aria-hidden="true"
          />
        </a>
      ) : (
        <button
          type="button"
          onClick={() =>
            onMissingLink({
              projectTitle: project.title,
              kind: "Live Demo",
              field: "liveUrl",
            })
          }
          className="inline-flex min-h-10 items-center gap-2 border border-dashed border-[#242424]/28 bg-transparent px-4 py-2 font-mono text-xs font-medium uppercase tracking-wider text-[#242424]/70 transition-colors hover:border-[#A30D25] hover:text-[#A30D25] group-hover:border-[#F0EAD2]/40 group-hover:text-[#F0EAD2]/85 group-hover:hover:border-[#F0EAD2] group-hover:hover:text-[#F0EAD2]"
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Live Demo</span>
        </button>
      )}

      {project.githubUrl ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link inline-flex min-h-10 items-center gap-2 border border-[#242424]/25 bg-[#F0EAD2] px-4 py-2 font-mono text-xs font-medium uppercase tracking-wider text-[#242424] transition-colors hover:border-[#242424] hover:bg-[#242424] hover:text-[#F0EAD2] group-hover:border-[#F0EAD2]/40 group-hover:bg-[#7E0A1D] group-hover:text-[#F0EAD2] group-hover:hover:bg-[#F0EAD2] group-hover:hover:text-[#242424]"
        >
          <GitHubIcon className="h-3.5 w-3.5" />
          <span>GitHub</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:group-hover/link:translate-x-0 motion-reduce:group-hover/link:translate-y-0"
            aria-hidden="true"
          />
        </a>
      ) : (
        <button
          type="button"
          onClick={() =>
            onMissingLink({
              projectTitle: project.title,
              kind: "GitHub Repository",
              field: "githubUrl",
            })
          }
          className="inline-flex min-h-10 items-center gap-2 border border-dashed border-[#242424]/28 bg-transparent px-4 py-2 font-mono text-xs font-medium uppercase tracking-wider text-[#242424]/70 transition-colors hover:border-[#A30D25] hover:text-[#A30D25] group-hover:border-[#F0EAD2]/40 group-hover:text-[#F0EAD2]/85 group-hover:hover:border-[#F0EAD2] group-hover:hover:text-[#F0EAD2]"
        >
          <GitHubIcon className="h-3.5 w-3.5" />
          <span>GitHub</span>
        </button>
      )}
    </div>
  );
}

/**
 * Full-width, left-aligned horizontal Projects carousel (`04 / SELECTED WORK`).
 * Keeps the section heading inside the editorial container while breaking the
 * carousel out across the viewport width.
 */
export function ProjectsSection() {
  const prefersReduced = Boolean(useReducedMotion());
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const dragState = useRef<{
    active: boolean;
    startX: number;
    scrollLeft: number;
  }>({ active: false, startX: 0, scrollLeft: 0 });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [pendingLinkInfo, setPendingLinkInfo] =
    useState<PendingProjectAssetInfo | null>(null);

  const totalProjects = FEATURED_PROJECTS.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const cards = cardRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );
    if (cards.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        const topTarget = visible[0]?.target as HTMLElement | undefined;
        if (!topTarget) return;

        const idx = cards.indexOf(topTarget);
        if (idx !== -1) {
          setActiveIndex(idx);
        }
      },
      { root: track, threshold: [0.55, 0.75] }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const scrollToProject = (index: number) => {
    const clamped = Math.max(0, Math.min(index, totalProjects - 1));
    const track = trackRef.current;
    const targetCard = cardRefs.current[clamped];
    if (!track || !targetCard) return;

    const padLeft = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    const leftOffset = targetCard.offsetLeft - track.offsetLeft - padLeft;

    track.scrollTo({
      left: Math.max(0, leftOffset),
      behavior: prefersReduced ? "auto" : "smooth",
    });
    setActiveIndex(clamped);
  };

  const handleTrackKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollToProject(activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToProject(activeIndex - 1);
    }
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const target = e.target as HTMLElement;
    if (target.closest("a, button")) return;

    const track = trackRef.current;
    if (!track) return;

    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: track.scrollLeft,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || e.pointerType !== "mouse") return;
    const track = trackRef.current;
    if (!track) return;

    const dx = e.clientX - dragState.current.startX;
    track.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const handlePointerEnd = () => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    setIsDragging(false);
  };

  return (
    <section
      id="projects"
      className="canvas-grid relative w-full overflow-x-clip border-b border-[#242424]/12 bg-[#F0EAD2] py-24 text-[#242424] sm:py-28 lg:py-32"
    >
      {/* Full-width left-aligned heading & controls */}
      <SectionContainer>
        <div className="flex flex-col justify-between gap-8 border-b border-[#242424]/14 pb-10 md:flex-row md:items-end">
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
              <span>04 / SELECTED WORK</span>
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
              Projects that bring ideas to life.
            </motion.h2>
          </div>

          <div className="flex items-center gap-4 self-start md:self-end">
            <div
              aria-live="polite"
              className="font-mono text-xs tracking-widest text-[#242424]/75"
            >
              <span className="font-semibold text-[#A30D25]">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <span className="mx-1 text-[#242424]/35">/</span>
              <span>{String(totalProjects).padStart(2, "0")}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToProject(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous project"
                className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#242424]/25 bg-[#E7E4DE] text-[#242424] transition-colors hover:border-[#A30D25] hover:bg-[#A30D25] hover:text-[#F0EAD2] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#242424]/25 disabled:hover:bg-[#E7E4DE] disabled:hover:text-[#242424]"
              >
                <ArrowLeft
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:group-hover:translate-x-0"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => scrollToProject(activeIndex + 1)}
                disabled={activeIndex === totalProjects - 1}
                aria-label="Next project"
                className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#242424]/25 bg-[#E7E4DE] text-[#242424] transition-colors hover:border-[#A30D25] hover:bg-[#A30D25] hover:text-[#F0EAD2] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#242424]/25 disabled:hover:bg-[#E7E4DE] disabled:hover:text-[#242424]"
              >
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </SectionContainer>

      {/* Full-width left-aligned carousel breakout */}
      <div className="mt-12 w-full">
        <div
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured projects showcase"
          onKeyDown={handleTrackKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onPointerLeave={handlePointerEnd}
          className={`no-scrollbar carousel-gutter flex snap-x snap-proximity gap-5 overflow-x-auto pb-2 outline-none sm:gap-6 ${
            isDragging ? "cursor-grabbing select-none" : "cursor-grab"
          }`}
        >
          {FEATURED_PROJECTS.map((project, idx) => {
            const categoryLabel = project.isPrimary
              ? "Primary Featured"
              : "Featured Project";

            return (
              <motion.article
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                initial={
                  prefersReduced
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.45,
                  delay: prefersReduced ? 0 : Math.min(idx * 0.07, 0.28),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex w-[84vw] max-w-[360px] shrink-0 snap-start flex-col justify-between rounded-[4px] border border-[#242424]/20 bg-[#E7E4DE] p-5 transition-colors duration-300 hover:border-[#A30D25] hover:bg-[#A30D25] hover:text-[#F0EAD2] sm:w-[380px] sm:max-w-none sm:p-6 lg:w-[400px] xl:w-[410px]"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3 border-b border-[#242424]/14 pb-3 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 group-hover:border-[#F0EAD2]/25">
                    <div className="flex items-center gap-2.5">
                      <span className="font-semibold text-[#A30D25] transition-colors duration-300 group-hover:text-[#F0EAD2]">
                        {project.index}
                      </span>
                      <span className="text-[#242424]/65 transition-colors duration-300 group-hover:text-[#F0EAD2]/80">
                        {categoryLabel}
                      </span>
                    </div>

                    <ArrowUpRight
                      className="h-4 w-4 text-[#242424]/55 transition-[transform,color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F0EAD2] motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                      aria-hidden="true"
                    />
                  </div>

                  <ProjectCardVisual project={project} />

                  <div className="space-y-2.5">
                    <h3 className="font-serif text-3xl font-semibold tracking-tight text-[#242424] transition-colors duration-300 group-hover:text-[#F0EAD2]">
                      {project.title}
                    </h3>

                    {project.description && (
                      <p className="font-sans text-sm leading-relaxed text-[#242424]/80 transition-colors duration-300 group-hover:text-[#F0EAD2]/90">
                        {project.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6 space-y-4 border-t border-[#242424]/14 pt-4 transition-colors duration-300 group-hover:border-[#F0EAD2]/25">
                  {project.techStack.length > 0 && (
                    <ul className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="border border-[#242424]/18 bg-[#F0EAD2] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#242424] transition-colors duration-300 group-hover:border-[#F0EAD2]/35 group-hover:bg-[#7E0A1D] group-hover:text-[#F0EAD2]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}

                  <ProjectCardLinks
                    project={project}
                    onMissingLink={setPendingLinkInfo}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom carousel indicators aligned with expanded carousel edges */}
        <div className="section-gutter mt-4 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Project slide indicators"
            className="flex items-center gap-2"
          >
            {FEATURED_PROJECTS.map((project, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => scrollToProject(idx)}
                  aria-label={`Go to ${project.index} ${project.title}`}
                  aria-pressed={isActive}
                  className={`h-2 transition-all duration-300 ${
                    isActive
                      ? "w-8 bg-[#A30D25]"
                      : "w-3 bg-[#242424]/25 hover:bg-[#A30D25]/60"
                  }`}
                />
              );
            })}
          </div>

          <span className="font-mono text-[11px] uppercase tracking-widest text-[#242424]/60">
            Drag, swipe, or use arrows to browse
          </span>
        </div>
      </div>

      <PortfolioDialog
        open={pendingLinkInfo !== null}
        onClose={() => setPendingLinkInfo(null)}
        eyebrow="Link Pending"
        title={
          pendingLinkInfo
            ? `${pendingLinkInfo.projectTitle} · ${pendingLinkInfo.kind}`
            : "Project Link"
        }
        closeLabel="Close project link notice"
      >
        <div className="rounded-2xl border border-forest/12 bg-sand-soft/55 p-4 text-sm leading-relaxed text-charcoal/85">
          The verified {pendingLinkInfo?.kind} URL for{" "}
          <strong>{pendingLinkInfo?.projectTitle}</strong> is currently set to{" "}
          <code className="rounded bg-cream px-1.5 py-0.5 font-mono text-xs text-forest">
            null
          </code>{" "}
          in{" "}
          <code className="rounded bg-cream px-1.5 py-0.5 font-mono text-xs text-forest">
            data/portfolio.ts
          </code>
          . Set{" "}
          <code className="font-mono text-xs text-forest">
            {pendingLinkInfo?.field}
          </code>{" "}
          under{" "}
          <code className="font-mono text-xs text-forest">
            FEATURED_PROJECTS
          </code>{" "}
          to activate the external link.
        </div>
      </PortfolioDialog>
    </section>
  );
}
