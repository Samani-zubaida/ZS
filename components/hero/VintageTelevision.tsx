'use client';

import { ChevronLeft, ChevronRight, Pause, Play, Power } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { type KeyboardEvent, useEffect, useState } from "react";
import { TV_CHANNELS } from "@/data/portfolio";
import { TelevisionScreen } from "./TelevisionScreen";

const AUTO_ROTATE_INTERVAL_MS = 5000;

/**
 * Compact deep-red vintage CRT television with top carrying handle, antenna,
 * curved CRT screen, two stacked rotary tuning dials, horizontal speaker grille,
 * bottom-right switches, short feet, and accessible channel & power controls.
 */
export function VintageTelevision() {
  const prefersReduced = Boolean(useReducedMotion());
  const [channelIndex, setChannelIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [isPoweredOn, setIsPoweredOn] = useState(true);

  const currentChannel = TV_CHANNELS[channelIndex];
  const autoRotateActive =
    isPoweredOn && isAutoPlaying && !userPaused && !prefersReduced;

  useEffect(() => {
    if (!autoRotateActive) return;

    const timer = window.setInterval(() => {
      setChannelIndex((prev) => (prev + 1) % TV_CHANNELS.length);
    }, AUTO_ROTATE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [autoRotateActive]);

  const pauseAutoRotation = () => {
    setIsAutoPlaying(false);
    setUserPaused(true);
  };

  const ensurePowerOnForChannel = () => {
    if (!isPoweredOn) {
      setIsPoweredOn(true);
    }
  };

  const goPrev = () => {
    ensurePowerOnForChannel();
    pauseAutoRotation();
    setChannelIndex(
      (prev) => (prev - 1 + TV_CHANNELS.length) % TV_CHANNELS.length
    );
  };

  const goNext = () => {
    ensurePowerOnForChannel();
    pauseAutoRotation();
    setChannelIndex((prev) => (prev + 1) % TV_CHANNELS.length);
  };

  const selectChannel = (nextIndex: number) => {
    ensurePowerOnForChannel();
    pauseAutoRotation();
    if (nextIndex !== channelIndex) {
      setChannelIndex(nextIndex);
    }
  };

  const toggleAutoPlay = () => {
    if (!isPoweredOn) {
      setIsPoweredOn(true);
      setUserPaused(false);
      setIsAutoPlaying(true);
      return;
    }

    if (autoRotateActive) {
      setIsAutoPlaying(false);
      setUserPaused(true);
    } else {
      setUserPaused(false);
      setIsAutoPlaying(true);
    }
  };

  const togglePower = () => {
    setIsPoweredOn((prev) => !prev);
  };

  const handleControlKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  const topDialAngle = channelIndex * 54 - 108;
  const bottomDialAngle = channelIndex * 36 - 72;

  return (
    <div
      className="pointer-events-none relative z-20 mx-auto flex w-full max-w-[540px] shrink-0 flex-col items-center"
      role="region"
      aria-label="Interactive portfolio television"
      onKeyDown={handleControlKeyDown}
    >
      {/* Top slim carrying handle + dipole antenna */}
      <div
        aria-hidden="true"
        className="relative flex h-8 w-full max-w-[440px] items-end justify-between px-10"
      >
        {/* Slim carrying handle on top left-center */}
        <div className="flex flex-col items-center">
          <div className="h-3.5 w-28 rounded-t-lg border-x-[3px] border-t-[3px] border-[#242424] bg-transparent" />
          <div className="flex w-32 justify-between px-0.5">
            <span className="h-1 w-2.5 rounded-t-xs bg-[#242424]" />
            <span className="h-1 w-2.5 rounded-t-xs bg-[#242424]" />
          </div>
        </div>

        {/* Dipole antenna on top right */}
        <div className="relative flex h-8 w-20 items-end justify-center">
          <span className="h-8 w-0.5 origin-bottom -rotate-[28deg] rounded-full bg-[#242424]/75" />
          <span className="h-2 w-5 rounded-t-sm bg-[#242424]" />
          <span className="h-8 w-0.5 origin-bottom rotate-[28deg] rounded-full bg-[#242424]/75" />
        </div>
      </div>

      {/* Wide, box-shaped deep-red vintage cabinet */}
      <div
        data-tv-cabinet
        className="pointer-events-auto relative w-full rounded-[20px] border-2 border-[#4B0611] bg-[#7A0D1E] p-3.5 shadow-[0_18px_36px_rgba(36,36,36,0.16),inset_0_2px_0_rgba(240,234,210,0.18)] sm:p-4"
      >
        {/* Inner warm off-white molded frame with locked 3:1 desktop track ratio */}
        <div className="grid grid-cols-1 gap-3 rounded-[14px] border border-[#3E050E] bg-[#E7E4DE] p-2.5 shadow-[inset_0_1px_3px_rgba(36,36,36,0.16)] sm:grid-cols-[minmax(0,3fr)_minmax(0,1fr)] sm:gap-3.5 sm:p-3">
          {/* Left: Large curved CRT screen */}
          <div className="min-w-0">
            <TelevisionScreen
              channel={currentChannel}
              isPoweredOn={isPoweredOn}
            />
          </div>

          {/* Right: Two stacked round tuning dials, horizontal speaker grille & small bottom-right switches */}
          <div className="flex min-w-0 flex-row items-center justify-between gap-3 rounded-xl border border-[#242424]/15 bg-[#DAD5CA] px-3 py-2.5 sm:flex-col sm:py-3">
            {/* Two stacked round tuning dials */}
            <div className="flex flex-row items-center gap-3 sm:flex-col sm:gap-2.5">
              {/* Top tuning dial (next channel) */}
              <button
                type="button"
                onClick={goNext}
                aria-label={`Upper tuning dial, currently ${currentChannel.channelNumber} ${currentChannel.label}. Click for next channel.`}
                style={{ transform: `rotate(${topDialAngle}deg)` }}
                className="relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#242424] bg-[#F0EAD2] shadow-[0_2px_0_#242424] transition-transform duration-300 ease-out hover:border-[#A30D25] active:translate-y-0.5 motion-reduce:transition-none"
              >
                <span className="h-7 w-7 rounded-full border border-[#242424]/30 bg-[#242424]" />
                <span
                  aria-hidden="true"
                  className="absolute top-1 h-2.5 w-1 rounded-full bg-[#A30D25]"
                />
              </button>

              {/* Bottom tuning dial (previous channel) */}
              <button
                type="button"
                onClick={goPrev}
                aria-label={`Lower tuning dial, currently ${currentChannel.channelNumber} ${currentChannel.label}. Click for previous channel.`}
                style={{ transform: `rotate(${bottomDialAngle}deg)` }}
                className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#242424] bg-[#E7E4DE] shadow-[0_2px_0_#242424] transition-transform duration-300 ease-out hover:border-[#A30D25] active:translate-y-0.5 motion-reduce:transition-none"
              >
                <span className="h-6 w-6 rounded-full border border-[#242424]/30 bg-[#242424]" />
                <span
                  aria-hidden="true"
                  className="absolute top-1 h-2 w-1 rounded-full bg-[#E7E4DE]"
                />
              </button>
            </div>

            {/* Horizontal speaker grille below the dials */}
            <div
              aria-hidden="true"
              className="hidden w-14 flex-col gap-1.5 py-1 sm:flex"
            >
              <span className="h-[2px] w-full rounded-full bg-[#242424]/40" />
              <span className="h-[2px] w-full rounded-full bg-[#242424]/40" />
              <span className="h-[2px] w-full rounded-full bg-[#242424]/40" />
              <span className="h-[2px] w-full rounded-full bg-[#242424]/40" />
              <span className="h-[2px] w-full rounded-full bg-[#242424]/40" />
            </div>

            {/* Small switches & live power LED along the bottom-right edge */}
            <div
              aria-hidden="true"
              className="flex items-center gap-1.5 self-end sm:self-center"
            >
              <span className="h-2.5 w-2 rounded-xs border border-[#242424]/50 bg-[#242424]" />
              <span className="h-2.5 w-2 rounded-xs border border-[#242424]/50 bg-[#242424]" />
              <span
                className={`h-2 w-2 rounded-full transition-colors duration-200 ${
                  isPoweredOn ? "bg-[#A30D25]" : "bg-[#242424]/35"
                }`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Short feet & soft ground shadow beneath the cabinet */}
      <div className="relative flex w-full flex-col items-center">
        <div aria-hidden="true" className="flex w-[78%] justify-between px-4">
          <span className="h-2.5 w-5 rounded-b-sm bg-[#242424]" />
          <span className="h-2.5 w-5 rounded-b-sm bg-[#242424]" />
        </div>
        <div
          aria-hidden="true"
          className="mt-0.5 h-3 w-[86%] rounded-full bg-[#242424]/12 blur-[6px]"
        />
      </div>

      {/* Instruction caption below the TV */}
      <p className="pointer-events-auto mt-4 text-center font-mono text-xs tracking-wide text-[#242424]/65">
        Click the dials to change channel.
      </p>

      {/* Compact single-line toolbar controller centered below TV */}
      <div className="no-scrollbar pointer-events-auto mt-2.5 inline-flex max-w-full flex-nowrap items-center justify-center gap-1.5 overflow-x-auto rounded-full border border-[#242424]/15 bg-[#E7E4DE]/80 px-2 py-1 sm:gap-2 sm:px-3 sm:py-1">
        {/* ON AIR / OFF indicator & active channel name */}
        <div
          aria-live="polite"
          className="flex shrink-0 items-center gap-1.5 font-mono text-[10px] text-[#242424] sm:text-[11px]"
        >
          <span
            className={`inline-flex h-5 w-[50px] shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full px-1.5 text-[8.5px] font-semibold leading-none tracking-wider transition-colors duration-200 sm:w-[54px] sm:text-[9px] ${
              isPoweredOn
                ? "bg-[#A30D25] text-[#F0EAD2]"
                : "bg-[#242424]/20 text-[#242424]/75"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                isPoweredOn ? "bg-[#F0EAD2]" : "bg-[#242424]/50"
              }`}
            />
            <span>{isPoweredOn ? "ON AIR" : "OFF"}</span>
          </span>
          <span className="inline-block w-[96px] shrink-0 truncate whitespace-nowrap text-left font-semibold text-[#242424] sm:w-[116px]">
            {isPoweredOn
              ? `${currentChannel.channelNumber} · ${currentChannel.label}`
              : "Standby"}
          </span>
        </div>

        <span
          aria-hidden="true"
          className="hidden h-3.5 w-px shrink-0 bg-[#242424]/15 sm:block"
        />

        {/* Channel dots */}
        <div
          role="group"
          aria-label="Channel indicators"
          className="flex shrink-0 items-center gap-0.5 sm:gap-1"
        >
          {TV_CHANNELS.map((ch, idx) => {
            const active = isPoweredOn && idx === channelIndex;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => selectChannel(idx)}
                aria-label={`${ch.channelNumber}: ${ch.label}`}
                aria-pressed={active}
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full transition-colors sm:h-4.5 sm:w-4.5 ${
                  active ? "bg-[#A30D25]/15" : "hover:bg-[#242424]/10"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`block rounded-full transition-all ${
                    active
                      ? "h-2 w-2 bg-[#A30D25]"
                      : "h-1.5 w-1.5 bg-[#242424]/35"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <span
          aria-hidden="true"
          className="hidden h-3.5 w-px shrink-0 bg-[#242424]/15 sm:block"
        />

        {/* Previous, Next, Play/Pause & Power controls */}
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous channel"
            className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#242424]/15 bg-[#F0EAD2] text-[#242424] transition-colors hover:border-[#A30D25] hover:text-[#A30D25] sm:h-6 sm:w-6"
          >
            <ChevronLeft className="h-3 w-3" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next channel"
            className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#242424]/15 bg-[#F0EAD2] text-[#242424] transition-colors hover:border-[#A30D25] hover:text-[#A30D25] sm:h-6 sm:w-6"
          >
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={toggleAutoPlay}
            aria-label={
              autoRotateActive
                ? "Pause automatic channel rotation"
                : "Play automatic channel rotation"
            }
            disabled={prefersReduced}
            title={
              prefersReduced
                ? "Auto-rotation disabled for reduced motion"
                : autoRotateActive
                  ? "Pause auto-rotation"
                  : "Resume auto-rotation"
            }
            className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#242424]/15 bg-[#F0EAD2] text-[#242424] transition-colors hover:border-[#A30D25] hover:text-[#A30D25] disabled:cursor-not-allowed disabled:opacity-45 sm:h-6 sm:w-6"
          >
            {autoRotateActive ? (
              <Pause className="h-2.5 w-2.5 text-[#A30D25]" aria-hidden="true" />
            ) : (
              <Play className="h-2.5 w-2.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={togglePower}
            aria-label={isPoweredOn ? "Turn TV off" : "Turn TV on"}
            aria-pressed={!isPoweredOn}
            title={isPoweredOn ? "Power off TV" : "Power on TV"}
            className={`inline-flex h-5 w-5 items-center justify-center rounded-full border transition-colors sm:h-6 sm:w-6 ${
              isPoweredOn
                ? "border-[#242424]/15 bg-[#F0EAD2] text-[#A30D25] hover:border-[#A30D25] hover:bg-[#A30D25] hover:text-[#F0EAD2]"
                : "border-[#A30D25] bg-[#A30D25] text-[#F0EAD2] hover:bg-[#7E0A1D]"
            }`}
          >
            <Power className="h-2.5 w-2.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
