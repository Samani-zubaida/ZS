'use client';

import { ArrowUpRight, Download, ExternalLink } from "lucide-react";
import { useState } from "react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { PortfolioDialog } from "@/components/ui/PortfolioDialog";
import { PORTFOLIO_IDENTITY } from "@/data/portfolio";

interface ResumeButtonProps {
  variant?: "primary" | "outline" | "nav" | "burgundy" | "minimal" | "compact";
  className?: string;
}

/**
 * Shared Download Resume control.
 * Renders a direct download link when `PORTFOLIO_IDENTITY.resumeUrl` is configured,
 * or opens a clear pending-asset notice when `resumeUrl` is null.
 */
export function ResumeButton({
  variant = "outline",
  className = "",
}: ResumeButtonProps) {
  const [noticeOpen, setNoticeOpen] = useState(false);

  const variantClasses =
    variant === "primary"
      ? "min-h-11 rounded-full bg-forest text-cream hover:bg-forest-deep px-6 py-2.5 text-sm font-semibold"
      : variant === "burgundy"
        ? "min-h-11 rounded-full border border-[#242424]/25 bg-[#E7E4DE] text-[#242424] hover:border-[#A30D25] hover:text-[#A30D25] px-6 py-2.5 text-sm font-semibold"
        : variant === "compact"
          ? "min-h-9 border border-[#242424] bg-[#242424] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#F0EAD2] hover:border-[#A30D25] hover:bg-[#A30D25]"
          : variant === "minimal"
            ? "min-h-9 font-mono text-[11px] uppercase tracking-[0.16em] text-[#242424]/75 underline decoration-[#A30D25]/60 underline-offset-4 hover:text-[#A30D25]"
            : variant === "nav"
              ? "min-h-9 rounded-full border border-forest/25 bg-forest text-cream hover:bg-forest-deep px-4 py-1.5 text-xs font-semibold"
              : "min-h-11 rounded-full border border-forest/25 bg-transparent text-forest hover:border-forest hover:bg-sand-soft/65 px-6 py-2.5 text-sm font-semibold";

  const iconSize = variant === "compact" ? "h-3.5 w-3.5" : "h-4 w-4";
  const sharedClasses = `inline-flex items-center justify-center gap-2 transition-colors duration-200 ${variantClasses} ${className}`;

  if (PORTFOLIO_IDENTITY.resumeUrl) {
    const isCompact = variant === "compact";
    const isMinimal = variant === "minimal";
    const viewClasses = isCompact
      ? "inline-flex min-h-9 items-center justify-center border border-l-0 border-[#242424]/25 bg-[#E7E4DE]/65 px-2.5 text-[#242424] transition-colors duration-200 hover:border-[#A30D25] hover:text-[#A30D25]"
      : isMinimal
        ? "inline-flex min-h-9 items-center font-mono text-[11px] uppercase tracking-[0.16em] text-[#242424]/75 underline decoration-[#A30D25]/60 underline-offset-4 transition-colors hover:text-[#A30D25]"
        : "inline-flex min-h-11 items-center justify-center rounded-full border border-[#242424]/25 bg-[#E7E4DE]/70 px-3.5 text-sm font-medium text-[#242424] transition-colors hover:border-[#A30D25] hover:text-[#A30D25]";

    return (
      <div
        className={`inline-flex items-stretch ${isCompact ? "gap-0" : "gap-2"}`}
      >
        <a
          href={PORTFOLIO_IDENTITY.resumeUrl}
          download="Zubaida_Samani_Resume.pdf"
          className={sharedClasses}
        >
          <Download className={iconSize} aria-hidden="true" />
          <span>Download Resume</span>
        </a>
        <a
          href={PORTFOLIO_IDENTITY.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View resume PDF in new tab"
          title="View Resume"
          className={viewClasses}
        >
          <ExternalLink className={iconSize} aria-hidden="true" />
          {!isCompact && <span className="ml-1.5">View</span>}
        </a>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setNoticeOpen(true)}
        className={sharedClasses}
      >
        <Download className={iconSize} aria-hidden="true" />
        <span>Download Resume</span>
      </button>

      <PortfolioDialog
        open={noticeOpen}
        onClose={() => setNoticeOpen(false)}
        eyebrow="Asset Pending"
        title="Resume PDF"
        closeLabel="Close resume notice"
      >
        <div className="rounded-2xl border border-forest/12 bg-sand-soft/55 p-4 text-sm leading-relaxed text-charcoal/85">
          The resume PDF asset is currently marked as pending in{" "}
          <code className="rounded bg-cream px-1.5 py-0.5 font-mono text-xs text-forest">
            data/portfolio.ts
          </code>
          . Add your file at{" "}
          <code className="rounded bg-cream px-1.5 py-0.5 font-mono text-xs text-forest">
            public/resume.pdf
          </code>{" "}
          and set <code className="font-mono text-xs text-forest">resumeUrl</code>{" "}
          to enable direct download.
        </div>
      </PortfolioDialog>
    </>
  );
}

interface SocialLinksProps {
  tone?: "light" | "dark" | "burgundy";
}

/**
 * Shared GitHub & LinkedIn link pair driven by `PORTFOLIO_IDENTITY.socials`.
 * Avoids inventing placeholder URLs when actual URLs are not yet configured.
 */
export function SocialLinks({ tone = "light" }: SocialLinksProps) {
  const [pendingLabel, setPendingLabel] = useState<string | null>(null);

  const items = [
    {
      label: "GitHub",
      url: PORTFOLIO_IDENTITY.socials.github,
      field: "socials.github",
      icon: GitHubIcon,
    },
    {
      label: "LinkedIn",
      url: PORTFOLIO_IDENTITY.socials.linkedin,
      field: "socials.linkedin",
      icon: LinkedInIcon,
    },
  ];

  const baseClass =
    tone === "dark"
      ? "border-cream/20 text-cream hover:border-clay hover:text-sand"
      : tone === "burgundy"
        ? "border-[#242424]/20 bg-[#E7E4DE]/70 text-[#242424] hover:border-[#A30D25] hover:bg-[#A30D25] hover:text-[#F0EAD2]"
        : "border-forest/20 text-forest hover:border-forest hover:bg-sand-soft/60";

  const pendingClass =
    tone === "dark"
      ? "border-cream/15 text-sand/75"
      : tone === "burgundy"
        ? "border-[#242424]/20 bg-[#E7E4DE]/70 text-[#242424] hover:border-[#A30D25] hover:text-[#A30D25]"
        : "border-forest/15 text-charcoal/65";

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        {items.map(({ label, url, icon: Icon }) =>
          url ? (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${baseClass}`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{label}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 opacity-80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                aria-hidden="true"
              />
            </a>
          ) : tone === "burgundy" ? (
            <button
              key={label}
              type="button"
              onClick={() => setPendingLabel(label)}
              className={`group inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${pendingClass}`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{label}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                aria-hidden="true"
              />
            </button>
          ) : (
            <span
              key={label}
              aria-label={`${label} link pending in data/portfolio.ts`}
              className={`inline-flex min-h-10 items-center gap-2 rounded-full border border-dashed px-4 py-2 text-sm font-medium ${pendingClass}`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{label}</span>
              <span className="font-mono text-[10px] uppercase tracking-wider opacity-75">
                Pending
              </span>
            </span>
          )
        )}
      </div>

      <PortfolioDialog
        open={pendingLabel !== null}
        onClose={() => setPendingLabel(null)}
        eyebrow="Link Pending"
        title={`${pendingLabel ?? "Social"} Profile`}
        closeLabel="Close profile link notice"
      >
        <div className="rounded-2xl border border-forest/12 bg-sand-soft/55 p-4 text-sm leading-relaxed text-charcoal/85">
          Your {pendingLabel} URL is currently set to{" "}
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
    </>
  );
}
