'use client';

import { ArrowUpRight, Mail } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { type ComponentType, useId, useState } from "react";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { PortfolioDialog } from "@/components/ui/PortfolioDialog";
import { PORTFOLIO_IDENTITY } from "@/data/portfolio";

interface ContactChannelItem {
  id: string;
  index: string;
  label: string;
  description: string;
  href: string | null;
  displayValue: string;
  external?: boolean;
  configField: string;
  icon: ComponentType<{ className?: string }>;
}

/**
 * Vintage editorial Contact section (`08 / GET IN TOUCH — Let's build something meaningful.`).
 * Set on deep charcoal `#17191C` with cream `#F0EAD2` typography, subtle grid texture,
 * crimson-burgundy `#A30D25` glow/hover accents, and oversized editorial link rows.
 */
export function ContactSection() {
  const prefersReduced = Boolean(useReducedMotion());
  const headingId = useId();
  const [pendingItem, setPendingItem] = useState<ContactChannelItem | null>(
    null
  );

  const channels: ContactChannelItem[] = [
    {
      id: "email",
      index: "01",
      label: "Email",
      description: "Direct inquiry & collaboration",
      href: PORTFOLIO_IDENTITY.email
        ? `https://mail.google.com/mail/?view=cm&fs=1&to=${PORTFOLIO_IDENTITY.email}`
        : null,
      displayValue: PORTFOLIO_IDENTITY.email ?? "Direct email link",
      external: true,
      configField: "PORTFOLIO_IDENTITY.email",
      icon: Mail,
    },
    {
      id: "linkedin",
      index: "02",
      label: "LinkedIn",
      description: "Academic & engineering network",
      href: PORTFOLIO_IDENTITY.socials.linkedin,
      displayValue:
        PORTFOLIO_IDENTITY.socials.linkedin ?? "Professional profile",
      external: true,
      configField: "PORTFOLIO_IDENTITY.socials.linkedin",
      icon: LinkedInIcon,
    },
    {
      id: "github",
      index: "03",
      label: "GitHub",
      description: "Source code & web experiments",
      href: PORTFOLIO_IDENTITY.socials.github,
      displayValue:
        PORTFOLIO_IDENTITY.socials.github ?? "Open-source repositories",
      external: true,
      configField: "PORTFOLIO_IDENTITY.socials.github",
      icon: GitHubIcon,
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby={headingId}
      className="charcoal-grid relative w-full overflow-x-clip bg-[#17191C] py-24 text-[#F0EAD2] sm:py-32 lg:py-36"
    >
      {/* Subtle burgundy background glow */}
      <motion.div
        aria-hidden="true"
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: prefersReduced ? 0 : 1.1, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-28 right-[-8%] h-[28rem] w-[28rem] rounded-full blur-3xl sm:h-[34rem] sm:w-[34rem]"
          style={{
            background:
              "radial-gradient(circle, rgba(163, 13, 37, 0.24) 0%, rgba(163, 13, 37, 0.08) 45%, rgba(23, 25, 28, 0) 75%)",
          }}
        />
        <div
          className="absolute -bottom-32 left-[-10%] h-[24rem] w-[24rem] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(163, 13, 37, 0.16) 0%, rgba(23, 25, 28, 0) 72%)",
          }}
        />
      </motion.div>

      <SectionContainer className="relative z-10">
        {/* Section Eyebrow & Oversized Serif Heading */}
        <div className="border-b border-[#F0EAD2]/16 pb-12 sm:pb-16">
          <motion.p
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: prefersReduced ? 0 : 0.45 }}
            className="flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#F0EAD2]"
          >
            <span
              aria-hidden="true"
              className="inline-block h-px w-8 bg-[#A30D25]"
            />
            <span className="border border-[#A30D25]/65 bg-[#A30D25]/30 px-2.5 py-1 text-[#F0EAD2]">
              08 / GET IN TOUCH
            </span>
          </motion.p>

          <motion.h2
            id={headingId}
            initial={
              prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: prefersReduced ? 0 : 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 max-w-4xl font-serif text-[clamp(2.5rem,1.4rem+4.5vw,5.25rem)] font-semibold leading-[1.03] tracking-tight text-[#F0EAD2]"
          >
            Let&apos;s build something{" "}
            <span className="italic underline decoration-[#A30D25] decoration-2 underline-offset-8">
              meaningful
            </span>
            .
          </motion.h2>

          <motion.div
            initial={
              prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: prefersReduced ? 0 : 0.55,
              delay: prefersReduced ? 0 : 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <p className="max-w-xl text-base leading-relaxed text-[#F0EAD2]/80 sm:text-lg">
              {PORTFOLIO_IDENTITY.intro}
            </p>
            <p className="shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F0EAD2]/65">
              {PORTFOLIO_IDENTITY.location.city},{" "}
              {PORTFOLIO_IDENTITY.location.country} ·{" "}
              {PORTFOLIO_IDENTITY.location.label}
            </p>
          </motion.div>
        </div>

        {/* Large Editorial Contact Link Rows */}
        <div className="divide-y divide-[#F0EAD2]/16 border-b border-[#F0EAD2]/16">
          {channels.map((channel, idx) => {
            const Icon = channel.icon;
            const rowClasses =
              "group relative flex w-full cursor-pointer items-center justify-between gap-6 px-2 py-7 text-left transition-colors duration-300 hover:bg-[#A30D25]/14 focus-visible:bg-[#A30D25]/14 sm:px-4 sm:py-9";

            const rowInner = (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-[#A30D25] transition-transform duration-300 ease-out group-hover:scale-y-100 motion-reduce:transition-none"
                />

                <div className="flex min-w-0 items-center gap-4 sm:gap-8">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#F0EAD2]/55 transition-colors duration-300 group-hover:text-[#F0EAD2]">
                    {channel.index}
                  </span>

                  <span className="hidden h-10 w-10 shrink-0 items-center justify-center border border-[#F0EAD2]/18 text-[#F0EAD2]/80 transition-colors duration-300 group-hover:border-[#A30D25] group-hover:bg-[#A30D25] group-hover:text-[#F0EAD2] sm:inline-flex">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>

                  <div className="min-w-0">
                    <span className="block font-serif text-2xl font-medium tracking-tight text-[#F0EAD2] transition-transform duration-300 ease-out group-hover:translate-x-1.5 motion-reduce:group-hover:translate-x-0 sm:text-4xl">
                      {channel.label}
                    </span>
                    <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#F0EAD2]/60 transition-colors duration-300 group-hover:text-[#F0EAD2]/85">
                      {channel.description}
                    </span>
                    {channel.id === "email" && (
                      <span className="mt-1 block font-mono text-xs text-[#F0EAD2]/80 transition-colors duration-300 group-hover:text-[#F0EAD2] md:hidden">
                        {channel.displayValue}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-4 sm:gap-6">
                  <span className="hidden font-mono text-xs text-[#F0EAD2]/70 transition-colors duration-300 group-hover:text-[#F0EAD2] md:inline-block">
                    {channel.displayValue}
                  </span>

                  <span
                    aria-hidden="true"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#F0EAD2]/22 text-[#F0EAD2] transition-colors duration-300 group-hover:border-[#A30D25] group-hover:bg-[#A30D25] group-hover:text-[#F0EAD2] sm:h-12 sm:w-12"
                  >
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
                  </span>
                </div>
              </>
            );

            return (
              <motion.div
                key={channel.id}
                initial={
                  prefersReduced
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 18 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.5,
                  delay: prefersReduced ? 0 : 0.1 + idx * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {channel.href ? (
                  <a
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    aria-label={`${channel.label}: ${channel.displayValue}`}
                    className={rowClasses}
                  >
                    {rowInner}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setPendingItem(channel)}
                    aria-label={`${channel.label} — open link status`}
                    className={rowClasses}
                  >
                    {rowInner}
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </SectionContainer>

      <PortfolioDialog
        open={pendingItem !== null}
        onClose={() => setPendingItem(null)}
        eyebrow="Link Pending"
        title={pendingItem ? pendingItem.label : "Contact Link"}
        closeLabel="Close contact link notice"
      >
        <div className="rounded-2xl border border-forest/12 bg-sand-soft/55 p-4 text-sm leading-relaxed text-charcoal/85">
          Your verified {pendingItem?.label} destination is currently set to{" "}
          <code className="rounded bg-cream px-1.5 py-0.5 font-mono text-xs text-forest">
            null
          </code>{" "}
          in{" "}
          <code className="rounded bg-cream px-1.5 py-0.5 font-mono text-xs text-forest">
            data/portfolio.ts
          </code>
          . Set{" "}
          <code className="font-mono text-xs text-forest">
            {pendingItem?.configField}
          </code>{" "}
          to activate the direct link.
        </div>
      </PortfolioDialog>
    </section>
  );
}
