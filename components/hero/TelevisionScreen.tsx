'use client';

import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  ABOUT_CONTENT,
  EDUCATION_TIMELINE,
  FEATURED_PROJECTS,
  PORTFOLIO_IDENTITY,
  SKILL_CATEGORIES,
  type TvChannelMeta,
} from "@/data/portfolio";

interface TelevisionScreenProps {
  channel: TvChannelMeta;
  isPoweredOn: boolean;
}

type CrtPowerPhase =
  | "black"
  | "line-in"
  | "expanding"
  | "on"
  | "collapsing"
  | "dot-fade"
  | "off";

/**
 * Miniature preview layouts mirroring each real section of the portfolio.
 */
function MiniatureSectionPreview({ channel }: { channel: TvChannelMeta }) {
  switch (channel.id) {
    case "about":
      return (
        <div className="grid h-full grid-cols-12 items-center gap-3">
          {/* Mini About prose & focus chips */}
          <div className="col-span-8 space-y-2">
            <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-[#A30D25]">
              01 / {ABOUT_CONTENT.eyebrow}
            </span>
            <h2 className="font-serif text-base font-semibold leading-snug text-[#F0EAD2] sm:text-lg">
              {PORTFOLIO_IDENTITY.name}
            </h2>
            <p className="line-clamp-3 text-[11px] leading-relaxed text-[#E7E4DE]/78">
              {PORTFOLIO_IDENTITY.intro}
            </p>
            <div className="flex flex-wrap gap-1 pt-0.5">
              {ABOUT_CONTENT.interests.slice(0, 3).map((item) => (
                <span
                  key={item.index}
                  className="rounded-sm border border-[#E7E4DE]/15 bg-[#221F1D] px-1.5 py-0.5 font-mono text-[9px] text-[#E7E4DE]/80"
                >
                  {item.title.split(" ").slice(0, 2).join(" ")}
                </span>
              ))}
            </div>
          </div>

          {/* Mini editorial monogram frame */}
          <div className="col-span-4 flex flex-col items-center justify-center rounded-lg border border-[#E7E4DE]/15 bg-[#221F1D] p-3 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#A30D25]/60 bg-[#161413] font-serif text-base font-semibold text-[#F0EAD2]">
              {PORTFOLIO_IDENTITY.brandMark}
            </div>
            <span className="mt-2 font-mono text-[9px] uppercase tracking-wider text-[#E7E4DE]/70">
              {PORTFOLIO_IDENTITY.location.city}
            </span>
            <span className="font-mono text-[8px] text-[#E7E4DE]/45">
              Full-Stack
            </span>
          </div>
        </div>
      );

    case "projects": {
      const [primary, ...rest] = FEATURED_PROJECTS;
      return (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#A30D25]">
              02 / Selected Work
            </span>
            <a
              href="#projects"
              className="inline-flex items-center gap-0.5 font-mono text-[9px] uppercase tracking-wider text-[#E7E4DE]/75 hover:text-[#F0EAD2]"
            >
              <span>Explore</span>
              <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
            </a>
          </div>

          {/* Mini primary split preview (Code Nova) */}
          {primary && (
            <div className="grid grid-cols-12 items-center gap-2.5 rounded-lg border border-[#E7E4DE]/15 bg-[#221F1D] p-2.5">
              <div className="col-span-5 flex aspect-[16/10] items-center justify-center rounded border border-[#E7E4DE]/12 bg-[#161413]">
                <span className="font-serif text-xs font-medium text-[#F0EAD2]">
                  {primary.title}
                </span>
              </div>
              <div className="col-span-7 space-y-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[9px] text-[#A30D25]">
                    {primary.index}
                  </span>
                  <span className="rounded-sm bg-[#A30D25] px-1.5 py-0.5 font-mono text-[8px] uppercase text-[#F0EAD2]">
                    Primary
                  </span>
                </div>
                <p className="font-serif text-sm font-semibold text-[#F0EAD2]">
                  {primary.title}
                </p>
                <p className="font-mono text-[9px] text-[#E7E4DE]/60">
                  Featured Project Showcase
                </p>
              </div>
            </div>
          )}

          {/* Mini alternating rows */}
          <div className="grid grid-cols-2 gap-1.5">
            {rest.map((project) => (
              <div
                key={project.id}
                className="flex items-center justify-between rounded border border-[#E7E4DE]/12 bg-[#1D1A18] px-2 py-1"
              >
                <span className="font-serif text-[11px] text-[#F0EAD2]">
                  {project.title}
                </span>
                <span className="font-mono text-[9px] text-[#A30D25]">
                  {project.index}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case "skills":
      return (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#A30D25]">
              03 / Capabilities
            </span>
            <a
              href="#skills"
              className="inline-flex items-center gap-0.5 font-mono text-[9px] uppercase tracking-wider text-[#E7E4DE]/75 hover:text-[#F0EAD2]"
            >
              <span>Full Stack</span>
              <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
            </a>
          </div>

          <div className="space-y-1.5">
            {SKILL_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="grid grid-cols-12 items-center gap-2 border-b border-[#E7E4DE]/10 pb-1 last:border-b-0"
              >
                <span className="col-span-4 font-mono text-[10px] font-medium text-[#F0EAD2]">
                  {category.label}
                </span>
                <div className="col-span-8 flex flex-wrap justify-end gap-1">
                  {category.items.slice(0, 3).map((item) => (
                    <span
                      key={item.id}
                      className="rounded-sm border border-[#E7E4DE]/12 bg-[#221F1D] px-1.5 py-0.5 font-mono text-[8px] text-[#E7E4DE]/75"
                    >
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "education": {
      const edu = EDUCATION_TIMELINE[0];
      return (
        <div className="space-y-2.5">
          <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-[#A30D25]">
            04 / Academic Timeline
          </span>

          <div className="relative space-y-2 border-l-2 border-[#E7E4DE]/20 pl-4">
            <span
              aria-hidden="true"
              className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-[#A30D25]"
            />
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] text-[#E7E4DE]/75">
                {edu?.period}
              </span>
              <span className="rounded-sm bg-[#A30D25] px-1.5 py-0.5 font-mono text-[9px] uppercase text-[#F0EAD2]">
                {edu?.status}
              </span>
            </div>
            <h2 className="font-serif text-lg font-semibold leading-snug text-[#F0EAD2]">
              {edu?.degree}
            </h2>
            <p className="font-mono text-[11px] text-[#E7E4DE]/85">
              {edu?.institution}
            </p>
            <p className="line-clamp-2 text-[11px] leading-relaxed text-[#E7E4DE]/65">
              {edu?.focus}
            </p>
          </div>
        </div>
      );
    }

    case "contact":
    default:
      return (
        <div className="grid h-full grid-cols-12 items-center gap-3">
          <div className="col-span-6 space-y-2">
            <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-[#A30D25]">
              05 / Contact
            </span>
            <h2 className="font-serif text-base font-semibold leading-snug text-[#F0EAD2]">
              Let&apos;s build something together.
            </h2>
            <p className="font-mono text-[10px] text-[#E7E4DE]/70">
              {PORTFOLIO_IDENTITY.location.city},{" "}
              {PORTFOLIO_IDENTITY.location.country}
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-1 rounded-full border border-[#E7E4DE]/20 px-2.5 py-1 font-mono text-[9px] text-[#F0EAD2] hover:border-[#A30D25]"
            >
              <span>Open Form</span>
              <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
            </a>
          </div>

          {/* Mini contact form layout */}
          <div className="col-span-6 space-y-1.5 rounded-lg border border-[#E7E4DE]/15 bg-[#221F1D] p-2.5">
            <div className="h-4 rounded border border-[#E7E4DE]/12 bg-[#161413] px-2 font-mono text-[8px] leading-4 text-[#E7E4DE]/45">
              Name
            </div>
            <div className="h-4 rounded border border-[#E7E4DE]/12 bg-[#161413] px-2 font-mono text-[8px] leading-4 text-[#E7E4DE]/45">
              Email
            </div>
            <div className="h-9 rounded border border-[#E7E4DE]/12 bg-[#161413] px-2 pt-1 font-mono text-[8px] text-[#E7E4DE]/45">
              Message...
            </div>
            <div className="inline-block rounded-full bg-[#A30D25] px-2.5 py-0.5 font-mono text-[8px] text-[#F0EAD2]">
              Send
            </div>
          </div>
        </div>
      );
  }
}

/**
 * Curved dark-glass CRT screen featuring:
 * - Authentic CRT power-on expansion from a thin bright white line with gentle flicker
 * - Static RF disturbance during channel changes
 * - Authentic CRT power-off collapse into a white line -> center dot -> black screen
 */
export function TelevisionScreen({
  channel,
  isPoweredOn,
}: TelevisionScreenProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const [powerPhase, setPowerPhase] = useState<CrtPowerPhase>(() =>
    prefersReduced ? (isPoweredOn ? "on" : "off") : isPoweredOn ? "black" : "off"
  );
  const [switchBurstKey, setSwitchBurstKey] = useState(0);
  const prevChannelIdRef = useRef(channel.id);

  // CRT Power-On / Power-Off sequencing driven by `isPoweredOn`
  useEffect(() => {
    const timers: number[] = [];

    if (prefersReduced) {
      timers.push(
        window.setTimeout(() => {
          setPowerPhase(isPoweredOn ? "on" : "off");
        }, 0)
      );
      return () => timers.forEach((t) => window.clearTimeout(t));
    }

    if (isPoweredOn) {
      timers.push(window.setTimeout(() => setPowerPhase("black"), 0));
      timers.push(window.setTimeout(() => setPowerPhase("line-in"), 160));
      timers.push(window.setTimeout(() => setPowerPhase("expanding"), 310));
      timers.push(window.setTimeout(() => setPowerPhase("on"), 720));
    } else {
      timers.push(window.setTimeout(() => setPowerPhase("collapsing"), 0));
      timers.push(window.setTimeout(() => setPowerPhase("dot-fade"), 220));
      timers.push(window.setTimeout(() => setPowerPhase("off"), 520));
    }

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [isPoweredOn, prefersReduced]);

  // Trigger brief RF static disturbance when channel switches while TV is on
  useEffect(() => {
    if (prevChannelIdRef.current === channel.id) return;
    prevChannelIdRef.current = channel.id;

    if (!isPoweredOn || prefersReduced) return;

    const timer = window.setTimeout(() => {
      setSwitchBurstKey((k) => k + 1);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [channel.id, isPoweredOn, prefersReduced]);

  const showScreenContent =
    powerPhase === "expanding" ||
    powerPhase === "on" ||
    powerPhase === "collapsing";

  const contentScaleY =
    powerPhase === "expanding"
      ? [0.02, 1.02, 1]
      : powerPhase === "collapsing"
        ? 0.015
        : powerPhase === "on"
          ? 1
          : 0.015;

  const contentOpacity =
    powerPhase === "expanding"
      ? [0, 0.9, 0.72, 1]
      : powerPhase === "on"
        ? 1
        : powerPhase === "collapsing"
          ? 0.25
          : 0;

  // Phosphor beam transform & opacity across power-on and power-off phases
  const beamAnimate = (() => {
    switch (powerPhase) {
      case "black":
      case "off":
        return { opacity: 0, scaleX: 0.1, scaleY: 0.012 };
      case "line-in":
        return { opacity: 1, scaleX: 1, scaleY: 0.014 };
      case "expanding":
        return { opacity: 0, scaleX: 1, scaleY: 1 };
      case "on":
        return { opacity: 0, scaleX: 1, scaleY: 1 };
      case "collapsing":
        return { opacity: 0.95, scaleX: 1, scaleY: 0.014 };
      case "dot-fade":
        return { opacity: [1, 0.95, 0], scaleX: [1, 0.022, 0.01], scaleY: [0.014, 0.022, 0.01] };
    }
  })();

  const beamTransition = (() => {
    if (prefersReduced) return { duration: 0 };
    switch (powerPhase) {
      case "line-in":
        return { duration: 0.14, ease: [0.22, 1, 0.36, 1] as const };
      case "expanding":
        return { duration: 0.36, ease: [0.16, 1, 0.3, 1] as const };
      case "collapsing":
        return { duration: 0.21, ease: [0.4, 0, 0.2, 1] as const };
      case "dot-fade":
        return { duration: 0.29, ease: "easeOut" as const };
      default:
        return { duration: 0.12 };
    }
  })();

  return (
    <div className="relative flex h-[240px] w-full shrink-0 flex-col justify-between overflow-hidden rounded-[22px] border-[3px] border-[#242424] bg-[#070707] p-4 text-[#F0EAD2] shadow-[inset_0_3px_18px_rgba(0,0,0,0.92)] sm:h-[264px] sm:p-5">
      {/* Warm dark-glass CRT phosphor backdrop lit only while TV is active */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: showScreenContent ? 1 : 0,
        }}
        transition={{ duration: prefersReduced ? 0 : 0.2 }}
        className="pointer-events-none absolute inset-0 bg-[#161413]"
      />

      {/* Subtle scanlines strictly confined inside the CRT screen */}
      <div
        aria-hidden="true"
        className="crt-scanlines pointer-events-none absolute inset-0 z-20"
      />

      {/* Main CRT screen interior (expands vertically from center white line on power-on, collapses on power-off) */}
      <motion.div
        initial={false}
        animate={{
          opacity: contentOpacity,
          scaleY: contentScaleY,
        }}
        transition={{
          duration: prefersReduced
            ? 0
            : powerPhase === "expanding"
              ? 0.38
              : powerPhase === "collapsing"
                ? 0.21
                : 0.15,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformOrigin: "50% 50%" }}
        className="relative z-10 flex min-h-0 min-w-0 flex-1 flex-col justify-between overflow-hidden"
      >
        {/* Screen top bar */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#E7E4DE]/12 pb-2">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#A30D25]"
            />
            <span className="font-semibold text-[#F0EAD2]">
              {channel.channelNumber}
            </span>
            <span className="uppercase text-[#E7E4DE]/65">
              · {channel.label}
            </span>
          </div>

          <span className="font-mono text-[9px] tracking-wider text-[#E7E4DE]/45">
            {channel.frequency}
          </span>
        </div>

        {/* Channel viewport with authentic RF static switch transition */}
        <div className="relative min-h-0 min-w-0 flex-1 overflow-hidden py-2.5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={channel.id}
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, scaleY: 1.04, y: 2 }
              }
              animate={{ opacity: 1, scaleY: 1, y: 0 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, scaleY: 0.92, skewX: -1.5 }
              }
              transition={{
                duration: prefersReduced ? 0 : 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full w-full overflow-hidden"
            >
              <MiniatureSectionPreview channel={channel} />
            </motion.div>
          </AnimatePresence>

          {/* Brief CRT RF static & sync bar disturbance on channel change */}
          {switchBurstKey > 0 && !prefersReduced && isPoweredOn && (
            <motion.div
              key={switchBurstKey}
              aria-hidden="true"
              initial={{ opacity: 0.95 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="crt-static-snow pointer-events-none absolute inset-0 z-30 flex flex-col justify-between"
            >
              <motion.span
                initial={{ y: -8, opacity: 0.7 }}
                animate={{ y: 150, opacity: 0 }}
                transition={{ duration: 0.2, ease: "linear" }}
                className="h-2.5 w-full bg-[#F0EAD2]/30"
              />
            </motion.div>
          )}
        </div>

        {/* Screen bottom bar */}
        <div className="flex shrink-0 items-center justify-between border-t border-[#E7E4DE]/10 pt-1.5 font-mono text-[9px] text-[#E7E4DE]/40">
          <span>ZS-24 CRT</span>
          <span>CH PREVIEW</span>
        </div>
      </motion.div>

      {/* Center white CRT phosphor beam (power-on expansion line & power-off collapse dot) */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={beamAnimate}
        transition={beamTransition}
        style={{ transformOrigin: "50% 50%" }}
        className="pointer-events-none absolute inset-0 z-30 rounded-[18px] bg-white shadow-[0_0_24px_rgba(255,255,255,0.9)]"
      />
    </div>
  );
}
