'use client';

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { useSocketConnection } from "@/components/layout/HeroAboutCableBridge";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { PortfolioDialog } from "@/components/ui/PortfolioDialog";
import { WallSocket } from "@/components/ui/WallSocket";
import { ABOUT_CONTENT, PORTFOLIO_IDENTITY } from "@/data/portfolio";

const CONCISE_ABOUT_PARAGRAPHS = [
  "I'm Zubaida Samani, a Computer Engineering diploma student at Government Polytechnic Mumbai (2024–2027) interested in full-stack development, React, and building interactive web applications.",
  "Through building projects including Code Nova, SpendLens, ChitChat, Imagify, and WayPoint, I focus on pairing responsive interfaces with dependable backend systems and practical AI integrations.",
] as const;

const CURRENTLY_FOCUSED_ON = [
  {
    index: "01",
    title: "Full-Stack Development",
    detail: "Building maintainable web applications with the MERN stack.",
  },
  {
    index: "02",
    title: "AI Integration",
    detail: "Exploring practical uses of LLMs in web applications.",
  },
  {
    index: "03",
    title: "Software Engineering",
    detail:
      "Improving backend architecture, debugging, and application performance.",
  },
  {
    index: "04",
    title: "Real-World Experience",
    detail: "Seeking a full-time software development internship.",
  },
] as const;

/**
 * Full-width vintage editorial About Me section (`02 / ABOUT ME — Behind the code.`).
 * Fits header, wall socket, portrait identity card, quote, concise bio, and a 2x2
 * "Currently Focused On" grid comfortably within a typical desktop viewport.
 */
export function AboutSection() {
  const prefersReduced = Boolean(useReducedMotion());
  const { isPluggedIn, revealCount } = useSocketConnection();
  const [pendingSocial, setPendingSocial] = useState<
    "LinkedIn" | "GitHub" | null
  >(null);

  const socialItems = [
    {
      label: "LinkedIn" as const,
      url: PORTFOLIO_IDENTITY.socials.linkedin,
      linkText: "Connect on LinkedIn",
      icon: LinkedInIcon,
    },
    {
      label: "GitHub" as const,
      url: PORTFOLIO_IDENTITY.socials.github,
      linkText: "View Repositories",
      icon: GitHubIcon,
    },
  ];

  const socialControlClasses =
    "group/social inline-flex items-center gap-1.5 text-right font-medium text-[#242424] transition-colors duration-200 hover:text-[#A30D25] focus-visible:text-[#A30D25]";

  return (
    <section
      id="about"
      className="relative w-full overflow-x-clip border-b border-[#242424]/12 bg-transparent py-16 text-[#242424] sm:py-20 lg:flex lg:min-h-dvh lg:flex-col lg:justify-center lg:py-8 xl:py-10"
    >
      <SectionContainer className="relative">
        {/* Section Header with dedicated WallSocket slot on the right */}
        <div className="flex items-end justify-between gap-6 border-b border-[#242424]/14 pb-5 lg:pb-6">
          <div className="relative z-20 min-w-0">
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
              <span>{ABOUT_CONTENT.eyebrow}</span>
            </motion.p>

            <motion.h2
              data-about-heading
              initial={
                prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: prefersReduced ? 0 : 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-2.5 font-serif text-[clamp(2rem,1.3rem+2.3vw,3.15rem)] font-semibold leading-[1.06] tracking-tight text-[#242424]"
            >
              {ABOUT_CONTENT.heading}
            </motion.h2>
          </div>

          <WallSocket />
        </div>

        {/* Balanced two-column layout sized for a single desktop viewport */}
        <div className="relative z-20 mt-6 grid grid-cols-1 items-center gap-9 md:gap-10 lg:mt-7 lg:grid-cols-[295px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[320px_minmax(0,1fr)] xl:gap-14">
          {/* Left column: Compact layered vintage developer identity card */}
          <motion.div
            initial={
              prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: prefersReduced ? 0 : 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={prefersReduced ? undefined : { y: -3 }}
            className="w-full max-w-[300px] sm:max-w-[320px] lg:max-w-none"
          >
            <div className="group relative">
              {/* Offset archival backing plate for subtle physical depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-x-2 translate-y-2 border border-[#242424]/15 bg-[#D6C6AE]/45 transition-transform duration-300 group-hover:translate-x-2.5 group-hover:translate-y-2.5 motion-reduce:transition-none"
              />

              {/* Primary outer card mount */}
              <div className="relative border border-[#242424]/24 bg-[#E7E4DE] p-2.5 shadow-[0_18px_38px_-14px_rgba(36,36,36,0.16),0_2px_6px_rgba(36,36,36,0.06)] transition-colors duration-300 group-hover:border-[#A30D25]/60 sm:p-3">
                {/* Four-corner printmaker registration marks */}
                <span
                  aria-hidden="true"
                  className="absolute -left-px -top-px h-3 w-3 border-l-2 border-t-2 border-[#A30D25]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-px -top-px h-3 w-3 border-r-2 border-t-2 border-[#242424]/45 transition-colors duration-300 group-hover:border-[#A30D25]/70"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-[#242424]/45 transition-colors duration-300 group-hover:border-[#A30D25]/70"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-[#A30D25]"
                />

                {/* Inner tactile paper card face */}
                <div
                  className="relative flex flex-col justify-between border border-[#242424]/15 bg-[#F4EFE0] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),inset_0_0_24px_rgba(36,36,36,0.035)]"
                  style={{
                    backgroundImage:
                      "radial-gradient(rgba(36, 36, 36, 0.055) 0.65px, transparent 0.65px), linear-gradient(180deg, rgba(255, 255, 255, 0.35) 0%, rgba(231, 228, 222, 0.25) 100%)",
                    backgroundSize: "10px 10px, 100% 100%",
                  }}
                >
                  {/* Top technical index & coordinates */}
                  <div className="flex items-center justify-between gap-2 border-b border-[#242424]/14 pb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#242424]/65">
                    <span className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="inline-block h-1.5 w-1.5 rounded-full bg-[#A30D25]"
                      />
                      <span>PLATE · ZS-02</span>
                    </span>
                    <span>{PORTFOLIO_IDENTITY.location.label}</span>
                  </div>

                  {/* Portrait-style photograph frame (empty until plug connects to wall socket) */}
                  <div className="my-2.5">
                    <div className="relative aspect-[4/4.2] w-full overflow-hidden border border-[#242424]/20 bg-[#E7E4DE] p-1.5">
                      <div className="relative h-full w-full overflow-hidden border border-[#242424]/14 bg-[#EDE6D2]">
                        {/* Subtle empty archival corner marks visible when photo area is empty */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-3 border border-dashed border-[#242424]/14"
                        />

                        {PORTFOLIO_IDENTITY.profilePhoto && (
                          <motion.div
                            key={revealCount}
                            initial={
                              prefersReduced
                                ? { opacity: isPluggedIn ? 1 : 0 }
                                : isPluggedIn
                                  ? {
                                      opacity: 0,
                                      filter:
                                        "blur(12px) sepia(0.38) brightness(1.06)",
                                    }
                                  : {
                                      opacity: 0,
                                      filter: "blur(6px)",
                                    }
                            }
                            animate={
                              isPluggedIn
                                ? prefersReduced
                                  ? { opacity: 1 }
                                  : {
                                      opacity: [0, 0.28, 0.22, 0.62, 0.56, 0.9, 1],
                                      filter: [
                                        "blur(12px) sepia(0.38) brightness(1.06)",
                                        "blur(7px) sepia(0.24) brightness(1.03)",
                                        "blur(2px) sepia(0.1) brightness(1.01)",
                                        "blur(0px) sepia(0.04) brightness(1)",
                                      ],
                                    }
                                : prefersReduced
                                  ? { opacity: 0 }
                                  : {
                                      opacity: 0,
                                      filter: "blur(6px)",
                                    }
                            }
                            transition={
                              prefersReduced
                                ? { duration: 0 }
                                : isPluggedIn
                                  ? {
                                      duration: 1.55,
                                      ease: [0.22, 1, 0.36, 1],
                                    }
                                  : {
                                      duration: 0.55,
                                      ease: "easeOut",
                                    }
                            }
                            className="relative h-full w-full"
                          >
                            <Image
                              src={PORTFOLIO_IDENTITY.profilePhoto.src}
                              alt={
                                isPluggedIn
                                  ? PORTFOLIO_IDENTITY.profilePhoto.alt
                                  : ""
                              }
                              aria-hidden={!isPluggedIn}
                              fill
                              sizes="(max-width: 1024px) 320px, 320px"
                              className="object-cover object-[center_20%] transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                            />

                            {/* Subtle warm vintage darkroom glow & film grain during reveal */}
                            {!prefersReduced && (
                              <motion.div
                                aria-hidden="true"
                                initial={{ opacity: 0 }}
                                animate={
                                  isPluggedIn
                                    ? { opacity: [0, 0.42, 0.25, 0.08] }
                                    : { opacity: 0 }
                                }
                                transition={{
                                  duration: isPluggedIn ? 1.55 : 0.45,
                                  ease: "easeOut",
                                }}
                                className="pointer-events-none absolute inset-0"
                                style={{
                                  backgroundImage:
                                    "radial-gradient(circle at 50% 42%, rgba(235, 198, 138, 0.32) 0%, rgba(169, 132, 103, 0.16) 55%, rgba(36, 36, 36, 0.14) 100%), radial-gradient(rgba(36, 36, 36, 0.16) 0.7px, transparent 0.7px)",
                                  backgroundSize: "100% 100%, 4px 4px",
                                }}
                              />
                            )}
                          </motion.div>
                        )}
                      </div>
                    </div>

                    <div className="mt-2 flex items-baseline justify-between gap-2">
                      <p className="font-serif text-base font-medium tracking-wide text-[#242424]">
                        {PORTFOLIO_IDENTITY.name}
                      </p>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#A30D25]">
                        {PORTFOLIO_IDENTITY.role}
                      </p>
                    </div>
                  </div>

                  {/* Bottom dossier rows: Status, LinkedIn, GitHub */}
                  <dl className="divide-y divide-[#242424]/10 border-t border-[#242424]/14 pt-0.5 font-mono text-[10.5px]">
                    <div className="flex items-center justify-between gap-3 py-1.5">
                      <dt className="uppercase tracking-wider text-[#242424]/55">
                        Status
                      </dt>
                      <dd className="text-right font-medium text-[#242424]">
                        {PORTFOLIO_IDENTITY.studentStatus}
                      </dd>
                    </div>

                    {socialItems.map(({ label, url, linkText, icon: Icon }) => {
                      const rowContent = (
                        <>
                          <Icon className="h-3.5 w-3.5 text-[#A30D25]/85 transition-transform duration-200 group-hover/social:scale-110 motion-reduce:group-hover/social:scale-100" />
                          <span>{linkText}</span>
                          <ArrowUpRight
                            className="h-3 w-3 opacity-75 transition-transform duration-200 group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5 motion-reduce:group-hover/social:translate-x-0 motion-reduce:group-hover/social:translate-y-0"
                            aria-hidden="true"
                          />
                        </>
                      );

                      return (
                        <div
                          key={label}
                          className="flex items-center justify-between gap-3 py-1.5 last:pb-0"
                        >
                          <dt className="uppercase tracking-wider text-[#242424]/55">
                            {label}
                          </dt>
                          <dd className="text-right">
                            {url ? (
                              <a
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={socialControlClasses}
                              >
                                {rowContent}
                              </a>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setPendingSocial(label)}
                                className={socialControlClasses}
                              >
                                {rowContent}
                              </button>
                            )}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column: Editorial quote, concise bio & 2x2 Currently Focused On grid */}
          <motion.div
            initial={
              prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: prefersReduced ? 0 : 0.6,
              delay: prefersReduced ? 0 : 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="min-w-0 space-y-5"
          >
            {/* Editorial pull-quote lead */}
            <blockquote className="border-l-2 border-[#A30D25] pl-4 sm:pl-5">
              <p className="max-w-xl font-serif text-lg font-medium italic leading-snug text-[#242424] sm:text-xl">
                &ldquo;{ABOUT_CONTENT.pullQuote}&rdquo;
              </p>
            </blockquote>

            {/* Concise verified biography & project summary */}
            <div className="max-w-[66ch] space-y-3">
              {CONCISE_ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="font-sans text-[15px] leading-[1.68] text-[#242424]/85 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Compact 2x2 Currently Focused On subsection */}
            <div className="border-t border-[#242424]/14 pt-4">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A30D25]">
                Currently Focused On
              </h3>

              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:gap-3">
                {CURRENTLY_FOCUSED_ON.map((item, idx) => (
                  <motion.li
                    key={item.index}
                    initial={
                      prefersReduced
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 10 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: prefersReduced ? 0 : 0.38,
                      delay: prefersReduced ? 0 : 0.06 + idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="border border-[#242424]/16 bg-[#E7E4DE]/65 px-3.5 py-2.5 transition-colors duration-200 hover:border-[#A30D25]/60 hover:bg-[#E7E4DE]"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#A30D25]"
                      />
                      <span className="font-serif text-[15px] font-semibold leading-snug text-[#242424]">
                        {item.title}
                      </span>
                    </div>
                    <p className="mt-1 font-sans text-[13px] leading-snug text-[#242424]/78">
                      {item.detail}
                    </p>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </SectionContainer>

      <PortfolioDialog
        open={pendingSocial !== null}
        onClose={() => setPendingSocial(null)}
        eyebrow="Link Pending"
        title={`${pendingSocial ?? "Social"} Profile`}
        closeLabel="Close profile link notice"
      >
        <div className="rounded-2xl border border-forest/12 bg-sand-soft/55 p-4 text-sm leading-relaxed text-charcoal/85">
          Your {pendingSocial} URL is currently set to{" "}
          <code className="rounded bg-cream px-1.5 py-0.5 font-mono text-xs text-forest">
            null
          </code>{" "}
          in{" "}
          <code className="rounded bg-cream px-1.5 py-0.5 font-mono text-xs text-forest">
            data/portfolio.ts
          </code>
          . Add your verified URL under{" "}
          <code className="font-mono text-xs text-forest">
            PORTFOLIO_IDENTITY.socials
          </code>{" "}
          to activate the direct external link.
        </div>
      </PortfolioDialog>
    </section>
  );
}
