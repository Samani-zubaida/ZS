'use client';

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";
import { TvPowerCable } from "@/components/motion/TvPowerCable";

interface SocketConnectionContextValue {
  isPluggedIn: boolean;
  isNearSocket: boolean;
  revealCount: number;
}

const SocketConnectionContext = createContext<SocketConnectionContextValue>({
  isPluggedIn: false,
  isNearSocket: false,
  revealCount: 0,
});

export function useSocketConnection(): SocketConnectionContextValue {
  return useContext(SocketConnectionContext);
}

interface HeroAboutCableBridgeProps {
  hero: ReactNode;
  about: ReactNode;
}

/**
 * Shared relative wrapper bridging HeroSection and AboutSection so the
 * TV power cable can track both sections cleanly across their boundary
 * and coordinate socket connection state with the About portrait reveal.
 */
export function HeroAboutCableBridge({
  hero,
  about,
}: HeroAboutCableBridgeProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);

  const [isPluggedIn, setIsPluggedIn] = useState(false);
  const [isNearSocket, setIsNearSocket] = useState(false);
  const [revealCount, setRevealCount] = useState(0);
  const pluggedRef = useRef(false);

  const handleConnectionChange = useCallback((connected: boolean) => {
    if (connected === pluggedRef.current) return;
    pluggedRef.current = connected;
    setIsPluggedIn(connected);
    if (connected) {
      setRevealCount((c) => c + 1);
    }
  }, []);

  return (
    <SocketConnectionContext.Provider
      value={{ isPluggedIn, isNearSocket, revealCount }}
    >
      <div
        ref={wrapperRef}
        className="canvas-grid relative w-full overflow-x-clip bg-[#F0EAD2]"
      >
        <TvPowerCable
          wrapperRef={wrapperRef}
          aboutRef={aboutRef}
          onConnectionChange={handleConnectionChange}
          onNearSocketChange={setIsNearSocket}
        />
        {hero}
        <div ref={aboutRef}>{about}</div>
      </div>
    </SocketConnectionContext.Provider>
  );
}
