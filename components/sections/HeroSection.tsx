'use client';

import { Mail } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { VintageTelevision } from "@/components/hero/VintageTelevision";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { PortfolioDialog } from "@/components/ui/PortfolioDialog";
import { ResumeButton } from "@/components/ui/PortfolioLinks";
import { PORTFOLIO_IDENTITY } from "@/data/portfolio";

/**
 * Compact minimal Hero section:
 * upper-left editorial label, moderate Playfair Display heading, two compact
 * verified actions (Download Resume & Email Me), and the interactive burgundy TV
 * centered horizontally below in balanced whitespace.
 */
export function HeroSection() {
  const prefersReduced = Boolean(useReducedMotion());
  const [emailDialogOpen, setEmailDialogOpen] = useState(false);

  const emailButtonClasses =
    "inline-flex min-h-9 items-center justify-center gap-2 border border-[#242424]/25 bg-[#E7E4DE]/65 px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#242424] transition-colors duration-200 hover:border-[#A30D25] hover:text-[#A30D25]";

  return (
    <section
      id="home"
      className="relative w-full overflow-x-clip border-b border-[#242424]/10 bg-transparent text-[#242424]"
    >
      <SectionContainer className="pointer-events-none relative z-20 flex min-h-dvh flex-col pt-8 pb-14 md:pt-10 md:pb-16 lg:pb-20">
        {/* Minimal upper-left introduction */}
        <div className="pointer-events-auto w-full max-w-xl text-left">
          <motion.p
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: prefersReduced ? 0 : 0.45 }}
            className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A30D25] sm:text-[11px]"
          >
            COMPUTER ENGINEERING · FULL-STACK DEVELOPMENT
          </motion.p>

          <motion.h1
            id="main-content"
            tabIndex={-1}
            initial={
              prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReduced ? 0 : 0.55,
              delay: prefersReduced ? 0 : 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-3 font-serif text-[clamp(1.75rem,1.25rem+1.65vw,2.65rem)] font-semibold leading-[1.12] tracking-tight text-[#242424] outline-none"
          >
            Building full-stack web experiences.
          </motion.h1>

          <motion.div
            initial={
              prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReduced ? 0 : 0.5,
              delay: prefersReduced ? 0 : 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 flex flex-wrap items-center gap-3"
          >
            <ResumeButton variant="compact" />

            {PORTFOLIO_IDENTITY.email ? (
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${PORTFOLIO_IDENTITY.email}`}
                target="_blank"
                rel="noopener noreferrer"
                className={emailButtonClasses}
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email Me</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setEmailDialogOpen(true)}
                className={emailButtonClasses}
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email Me</span>
              </button>
            )}
          </motion.div>
        </div>

        {/* Interactive vintage TV centered horizontally below the introduction */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: prefersReduced ? 0 : 0.55, delay: 0.08 }}
          className="pointer-events-none mt-10 flex w-full flex-1 items-center justify-center md:mt-12"
        >
          <VintageTelevision />
        </motion.div>
      </SectionContainer>

      <PortfolioDialog
        open={emailDialogOpen}
        onClose={() => setEmailDialogOpen(false)}
        eyebrow="Contact Pending"
        title="Email Me"
        closeLabel="Close email notice"
      >
        <div className="rounded-2xl border border-forest/12 bg-sand-soft/55 p-4 text-sm leading-relaxed text-charcoal/85">
          Your verified email address is currently set to{" "}
          <code className="rounded bg-cream px-1.5 py-0.5 font-mono text-xs text-forest">
            null
          </code>{" "}
          in{" "}
          <code className="rounded bg-cream px-1.5 py-0.5 font-mono text-xs text-forest">
            data/portfolio.ts
          </code>
          . Set{" "}
          <code className="font-mono text-xs text-forest">
            PORTFOLIO_IDENTITY.email
          </code>{" "}
          to enable direct{" "}
          <code className="font-mono text-xs text-forest">mailto:</code>{" "}
          launching.
        </div>
      </PortfolioDialog>
    </section>
  );
}
