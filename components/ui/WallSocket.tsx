'use client';

import { useSocketConnection } from "@/components/layout/HeroAboutCableBridge";

/**
 * Realistic vintage warm-ivory wall socket mounted in the About section header.
 * Exposes `data-wall-socket` and `data-socket-holes` for exact plug pin alignment
 * and shows a subtle warm ring highlight only when a dragged plug aligns near it.
 */
export function WallSocket() {
  const { isNearSocket, isPluggedIn } = useSocketConnection();

  return (
    <div
      aria-hidden="true"
      data-wall-socket
      data-connected={isPluggedIn ? "true" : "false"}
      className="relative z-[6] shrink-0 select-none"
    >
      {/* Subtle wall faceplate with beveled edge and soft drop shadow */}
      <div
        className={`relative flex h-14 w-14 items-center justify-center rounded-lg border bg-[#F7F2E4] p-1.5 shadow-[0_6px_16px_rgba(36,36,36,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] transition-colors duration-200 sm:h-16 sm:w-16 ${
          isNearSocket
            ? "border-[#A30D25] ring-2 ring-[#A30D25]/30"
            : "border-[#242424]/22"
        }`}
      >
        {/* Inner beveled trim */}
        <div className="relative flex h-full w-full items-center justify-center rounded-[5px] border border-[#242424]/12 bg-[#EFE8D5] shadow-[inset_0_1px_2px_rgba(36,36,36,0.08)]">
          {/* Top & bottom faceplate mounting screws */}
          <span className="absolute top-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#242424]/30" />
          <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#242424]/30" />

          {/* Recessed circular socket well */}
          <div
            data-socket-holes
            className={`flex h-8 w-8 items-center justify-center gap-[9px] rounded-full border bg-[#E4DCC7] shadow-[inset_0_2px_5px_rgba(36,36,36,0.18)] transition-colors duration-200 sm:h-9 sm:w-9 ${
              isNearSocket ? "border-[#A30D25]/60" : "border-[#242424]/18"
            }`}
          >
            {/* Left & right pin receptacles (14px center-to-center) */}
            <span className="h-[5px] w-[5px] rounded-full bg-[#1C1A18] ring-1 ring-[#242424]/25" />
            <span className="h-[5px] w-[5px] rounded-full bg-[#1C1A18] ring-1 ring-[#242424]/25" />
          </div>
        </div>
      </div>
    </div>
  );
}
