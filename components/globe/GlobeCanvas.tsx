'use client';

import dynamic from "next/dynamic";
import { Component, type ReactNode, useSyncExternalStore } from "react";
import { GlobeFallback } from "./GlobeFallback";

const LazyGlobeScene = dynamic(() => import("./GlobeScene"), {
  ssr: false,
  loading: () => <GlobeFallback reason="loading" />,
});

interface GlobeErrorBoundaryState {
  hasError: boolean;
}

class GlobeErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  GlobeErrorBoundaryState
> {
  state: GlobeErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): GlobeErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

let cachedWebGLSupport: boolean | null = null;

function getWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");
    cachedWebGLSupport = Boolean(gl);
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

const noopSubscribe = () => () => {};

function subscribeReducedMotion(callback: () => void): () => void {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useGlobeCapabilities() {
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
  const webglSupported = useSyncExternalStore(
    noopSubscribe,
    getWebGLSupport,
    () => false
  );
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  return { mounted, webglSupported, prefersReducedMotion };
}

interface GlobeCanvasProps {
  isPaused: boolean;
  centerTrigger: number;
  force3DInReducedMotion?: boolean;
}

/**
 * Client-side WebGL & reduced-motion gate for the interactive 3D globe.
 * Renders the lightweight SVG GlobeFallback if WebGL is unsupported,
 * if the WebGL context errors, or while reduced motion is preferred.
 */
export function GlobeCanvas({
  isPaused,
  centerTrigger,
  force3DInReducedMotion = false,
}: GlobeCanvasProps) {
  const { mounted, webglSupported, prefersReducedMotion } =
    useGlobeCapabilities();

  if (!mounted) {
    return <GlobeFallback reason="loading" />;
  }

  if (!webglSupported) {
    return <GlobeFallback reason="no-webgl" />;
  }

  if (prefersReducedMotion && !force3DInReducedMotion) {
    return <GlobeFallback reason="reduced-motion" />;
  }

  return (
    <GlobeErrorBoundary fallback={<GlobeFallback reason="no-webgl" />}>
      <LazyGlobeScene isPaused={isPaused} centerTrigger={centerTrigger} />
    </GlobeErrorBoundary>
  );
}
