'use client';

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  ExternalLink,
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
import { PortfolioDialog } from "@/components/ui/PortfolioDialog";
import { CERTIFICATIONS, type CertificationEntry } from "@/data/portfolio";

function CertificatePreview({
  cert,
  onInspectImage,
}: {
  cert: CertificationEntry;
  onInspectImage: (cert: CertificationEntry) => void;
}) {
  if (cert.image) {
    return (
      <button
        type="button"
        onClick={() => onInspectImage(cert)}
        aria-label={`View full certificate image for ${cert.title}`}
        className="relative block aspect-[16/11] w-full overflow-hidden border border-[#242424]/18 bg-[#F0EAD2] text-left transition-colors duration-300 group-hover:border-[#F0EAD2]/35"
      >
        <Image
          src={cert.image.src}
          alt={cert.image.alt}
          fill
          sizes="(max-width: 640px) 84vw, 410px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
        />
      </button>
    );
  }

  return (
    <div className="relative flex aspect-[16/11] w-full flex-col justify-between overflow-hidden border border-[#242424]/18 bg-[#F0EAD2] p-5 text-[#242424] transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:group-hover:scale-100">
      <div className="flex items-center justify-between border-b border-[#242424]/14 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#242424]/60">
        <span>{cert.index}</span>
        <span>Document Record</span>
      </div>

      <div className="my-auto flex flex-col items-center justify-center px-3 text-center">
        <span className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#A30D25]/35 bg-[#E7E4DE] text-[#A30D25]">
          <Award className="h-4 w-4" aria-hidden="true" />
        </span>
        <p className="font-serif text-xl font-semibold leading-snug text-[#242424]">
          {cert.title}
        </p>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[#242424]/65">
          {cert.issuer}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-[#242424]/14 pt-2 font-mono text-[9px] uppercase tracking-widest text-[#242424]/50">
        <span>Verified Entry</span>
        <span>{cert.issueDate ?? "Archive"}</span>
      </div>
    </div>
  );
}

/**
 * Vintage editorial Certifications section (`07 / CONTINUOUS LEARNING — Knowledge in progress.`).
 * Renders a full-width horizontal certificate carousel when verified entries exist,
 * or a dignified archival disclosure when no certificates have been published yet.
 */
export function CertificationsSection() {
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
  const [inspectedCert, setInspectedCert] =
    useState<CertificationEntry | null>(null);

  const totalCerts = CERTIFICATIONS.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track || totalCerts === 0) return;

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
  }, [totalCerts]);

  const scrollToCert = (index: number) => {
    if (totalCerts === 0) return;
    const clamped = Math.max(0, Math.min(index, totalCerts - 1));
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
      scrollToCert(activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToCert(activeIndex - 1);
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
    <>
      <section
        id="certifications"
        className="canvas-grid relative w-full overflow-x-clip border-b border-[#242424]/12 bg-[#F0EAD2] py-24 text-[#242424] sm:py-28 lg:py-32"
      >
        {/* Full-Width Section Heading */}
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
                <span>07 / CONTINUOUS LEARNING</span>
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
                Knowledge in progress.
              </motion.h2>
            </div>

            {totalCerts > 0 && (
              <div className="flex items-center gap-4 self-start md:self-end">
                <div
                  aria-live="polite"
                  className="font-mono text-xs tracking-widest text-[#242424]/75"
                >
                  <span className="font-semibold text-[#A30D25]">
                    {String(activeIndex + 1).padStart(2, "0")}
                  </span>
                  <span className="mx-1 text-[#242424]/35">/</span>
                  <span>{String(totalCerts).padStart(2, "0")}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollToCert(activeIndex - 1)}
                    disabled={activeIndex === 0}
                    aria-label="Previous certificate"
                    className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#242424]/25 bg-[#E7E4DE] text-[#242424] transition-colors hover:border-[#A30D25] hover:bg-[#A30D25] hover:text-[#F0EAD2] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#242424]/25 disabled:hover:bg-[#E7E4DE] disabled:hover:text-[#242424]"
                  >
                    <ArrowLeft
                      className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:group-hover:translate-x-0"
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToCert(activeIndex + 1)}
                    disabled={activeIndex === totalCerts - 1}
                    aria-label="Next certificate"
                    className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#242424]/25 bg-[#E7E4DE] text-[#242424] transition-colors hover:border-[#A30D25] hover:bg-[#A30D25] hover:text-[#F0EAD2] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#242424]/25 disabled:hover:bg-[#E7E4DE] disabled:hover:text-[#242424]"
                  >
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            )}
          </div>
        </SectionContainer>

        {/* Carousel Showcase when verified certificates exist; otherwise dignified editorial archive notice */}
        {totalCerts > 0 ? (
          <div className="mt-12 w-full">
            <div
              ref={trackRef}
              tabIndex={0}
              role="region"
              aria-roledescription="carousel"
              aria-label="Verified certificates showcase"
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
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.article
                  key={cert.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  initial={
                    prefersReduced
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 18 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.45,
                    delay: prefersReduced ? 0 : Math.min(idx * 0.07, 0.28),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex w-[84vw] max-w-[360px] shrink-0 snap-start flex-col justify-between rounded-[4px] border border-[#242424]/20 bg-[#E7E4DE] p-5 transition-colors duration-300 hover:border-[#A30D25] hover:bg-[#A30D25] hover:text-[#F0EAD2] sm:w-[380px] sm:max-w-none sm:p-6 lg:w-[400px] xl:w-[420px]"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-2 border-b border-[#242424]/14 pb-3 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 group-hover:border-[#F0EAD2]/25">
                      <span className="font-semibold text-[#A30D25] transition-colors duration-300 group-hover:text-[#F0EAD2]">
                        {cert.index}
                      </span>
                      {cert.issueDate && (
                        <span className="text-[#242424]/65 transition-colors duration-300 group-hover:text-[#F0EAD2]/80">
                          {cert.issueDate}
                        </span>
                      )}
                    </div>

                    <CertificatePreview
                      cert={cert}
                      onInspectImage={setInspectedCert}
                    />

                    <div className="space-y-1.5">
                      <h3 className="font-serif text-2xl font-semibold leading-snug tracking-tight text-[#242424] transition-colors duration-300 group-hover:text-[#F0EAD2]">
                        {cert.title}
                      </h3>
                      <p className="font-mono text-xs uppercase tracking-wider text-[#242424]/70 transition-colors duration-300 group-hover:text-[#F0EAD2]/85">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>

                  {(cert.credentialUrl || cert.image) && (
                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#242424]/14 pt-4 transition-colors duration-300 group-hover:border-[#F0EAD2]/25">
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex min-h-10 items-center gap-2 border border-[#242424]/25 bg-[#F0EAD2] px-4 py-2 font-mono text-xs font-medium uppercase tracking-wider text-[#242424] transition-colors hover:border-[#242424] hover:bg-[#242424] hover:text-[#F0EAD2] group-hover:border-[#F0EAD2]/40 group-hover:bg-[#7E0A1D] group-hover:text-[#F0EAD2] group-hover:hover:bg-[#F0EAD2] group-hover:hover:text-[#242424]"
                        >
                          <span>View Credential</span>
                          <ExternalLink
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:group-hover/link:translate-x-0 motion-reduce:group-hover/link:translate-y-0"
                            aria-hidden="true"
                          />
                        </a>
                      )}

                      {cert.image && !cert.credentialUrl && (
                        <button
                          type="button"
                          onClick={() => setInspectedCert(cert)}
                          className="group/view inline-flex min-h-10 items-center gap-2 border border-[#242424]/25 bg-[#F0EAD2] px-4 py-2 font-mono text-xs font-medium uppercase tracking-wider text-[#242424] transition-colors hover:border-[#242424] hover:bg-[#242424] hover:text-[#F0EAD2] group-hover:border-[#F0EAD2]/40 group-hover:bg-[#7E0A1D] group-hover:text-[#F0EAD2] group-hover:hover:bg-[#F0EAD2] group-hover:hover:text-[#242424]"
                        >
                          <span>Inspect Certificate</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/view:translate-x-0.5 group-hover/view:-translate-y-0.5 motion-reduce:group-hover/view:translate-x-0 motion-reduce:group-hover/view:translate-y-0"
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </div>
                  )}
                </motion.article>
              ))}
            </div>

            <div className="section-gutter mt-4 flex flex-wrap items-center justify-between gap-4">
              <div
                role="group"
                aria-label="Certificate slide indicators"
                className="flex items-center gap-2"
              >
                {CERTIFICATIONS.map((cert, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={cert.id}
                      type="button"
                      onClick={() => scrollToCert(idx)}
                      aria-label={`Go to ${cert.index} ${cert.title}`}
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
        ) : (
          <motion.div
            initial={
              prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: prefersReduced ? 0 : 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="section-gutter mt-12"
          >
            <div className="relative border border-[#242424]/20 bg-[#E7E4DE] p-2.5 sm:p-3.5">
              <span
                aria-hidden="true"
                className="absolute -left-px -top-px h-3.5 w-3.5 border-l-2 border-t-2 border-[#A30D25]"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-px -right-px h-3.5 w-3.5 border-b-2 border-r-2 border-[#A30D25]"
              />

              <div className="grid grid-cols-1 items-center gap-6 border border-[#242424]/14 bg-[#F0EAD2]/85 p-6 sm:p-8 lg:grid-cols-12">
                <div className="flex items-center gap-4 lg:col-span-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#A30D25]/35 bg-[#E7E4DE] text-[#A30D25]">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A30D25]">
                      Credential Archive
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-[#242424]">
                      Certifications in progress
                    </h3>
                  </div>
                </div>

                <p className="font-sans text-sm leading-relaxed text-[#242424]/80 sm:text-base lg:col-span-7">
                  Verified certificates, technical credentials, and learning
                  records will be published here as completed coursework and
                  assessments are documented.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </section>

      <PortfolioDialog
        open={inspectedCert !== null}
        onClose={() => setInspectedCert(null)}
        eyebrow={
          inspectedCert
            ? `${inspectedCert.index} / ${inspectedCert.issuer}`
            : ""
        }
        title={inspectedCert?.title ?? ""}
        closeLabel="Close certificate preview"
      >
        {inspectedCert?.image && (
          <div className="relative aspect-[16/11] w-full overflow-hidden border border-[#242424]/20 bg-[#E7E4DE]">
            <Image
              src={inspectedCert.image.src}
              alt={inspectedCert.image.alt}
              fill
              sizes="(max-width: 768px) 92vw, 480px"
              className="object-contain"
            />
          </div>
        )}
      </PortfolioDialog>
    </>
  );
}
