'use client';

import { ArrowUp } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { PORTFOLIO_IDENTITY } from "@/data/portfolio";

const COPYRIGHT_YEAR = 2026;

/**
 * Minimal cream editorial footer grounded in `#F0EAD2`.
 * Displays identity, copyright year, verified build stack, and smooth Back to Top control.
 */
export function Footer() {
  const prefersReduced = Boolean(useReducedMotion());

  const handleBackToTop = () => {
    const hero = document.getElementById("home");
    if (hero) {
      hero.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <footer className="w-full border-t border-[#242424]/14 bg-[#F0EAD2] text-[#242424]">
      <SectionContainer className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-serif text-xl font-semibold tracking-tight text-[#242424]">
              {PORTFOLIO_IDENTITY.name}
            </span>
            <span
              aria-hidden="true"
              className="hidden h-3 w-px bg-[#242424]/25 sm:inline-block"
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#242424]/70">
              &copy; {COPYRIGHT_YEAR}
            </span>
          </div>

          <p className="font-mono text-[11px] tracking-[0.06em] text-[#242424]/65">
            Built with Next.js, TypeScript, Tailwind CSS &amp; Motion
          </p>
        </div>

        <div className="flex items-center justify-between gap-6 md:justify-end">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#242424]/60">
            {PORTFOLIO_IDENTITY.location.city},{" "}
            {PORTFOLIO_IDENTITY.location.country}
          </span>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="group inline-flex min-h-10 items-center gap-2 border border-[#242424]/22 bg-[#F0EAD2] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#242424] transition-colors duration-200 hover:border-[#A30D25] hover:bg-[#A30D25] hover:text-[#F0EAD2]"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-y-0"
              aria-hidden="true"
            />
          </button>
        </div>
      </SectionContainer>
    </footer>
  );
}
