'use client';

import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  type PointerEvent as ReactPointerEvent,
  type RefObject,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

interface CableGeometry {
  width: number;
  height: number;
  /** Rear TV cabinet attachment point */
  startX: number;
  startY: number;
  /** Resting plug anchor beside the TV when coiled */
  coilPlugX: number;
  coilPlugY: number;
  /** Wall socket pin-hole center in About header */
  socketX: number;
  socketHoleY: number;
  /** Document scrollY span computed from About heading & viewport dimensions */
  scrollTargetY: number;
  isCompact: boolean;
}

interface TvPowerCableProps {
  wrapperRef: RefObject<HTMLDivElement | null>;
  aboutRef: RefObject<HTMLDivElement | null>;
  onConnectionChange?: (connected: boolean) => void;
  onNearSocketChange?: (near: boolean) => void;
}

const PLUG_SEATED_OFFSET_Y = 2;
const PLUG_SLEEVE_OFFSET = 33;
const SNAP_DURING_DRAG_RADIUS = 18;
const SNAP_ON_RELEASE_RADIUS = 42;
const DISCONNECT_PULL_RADIUS = 28;

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function getDisconnectedHoverSpot(geo: CableGeometry): { x: number; y: number } {
  return {
    x: geo.socketX,
    y: geo.socketHoleY - 28,
  };
}

function getPlugTransform(
  geo: CableGeometry,
  travel: number,
  insert: number,
  dragX = 0,
  dragY = 0
): { x: number; y: number; angleDeg: number; entryX: number; entryY: number } {
  const hoverSpot = getDisconnectedHoverSpot(geo);
  const travelX = lerp(geo.coilPlugX, hoverSpot.x, travel);
  const travelY = lerp(geo.coilPlugY, hoverSpot.y, travel);

  const seatedY = geo.socketHoleY - PLUG_SEATED_OFFSET_Y;
  const baseX = lerp(travelX, geo.socketX, insert);
  const baseY = lerp(travelY, seatedY, insert);

  const dx = hoverSpot.x - geo.coilPlugX;
  const dy = Math.max(120, hoverSpot.y - geo.coilPlugY);
  const travelAngle = clamp(
    ((-Math.atan2(dx, dy) * 180) / Math.PI) * 0.45,
    -20,
    20
  );
  const restAngle = geo.isCompact ? -14 : -22;

  let uninsertedAngle: number;
  if (travel < 0.35) {
    const t = travel / 0.35;
    uninsertedAngle = lerp(restAngle, travelAngle, t * t * (3 - 2 * t));
  } else if (travel < 0.84) {
    const t = (travel - 0.35) / 0.49;
    uninsertedAngle = lerp(travelAngle, 0, t * t * (3 - 2 * t));
  } else {
    uninsertedAngle = 0;
  }

  // Straighten vertically to 0° as the plug seats into the wall socket
  const baseAngleDeg = lerp(uninsertedAngle, 0, insert);

  const x = baseX + dragX;
  const y = baseY + dragY;

  // Blend plug orientation smoothly toward cable pull vector when dragged
  const dragDist = Math.hypot(dragX, dragY);
  let angleDeg = baseAngleDeg;
  if (dragDist > 0.5) {
    const pullDx = x - geo.startX;
    const pullDy = Math.max(36, y - geo.startY);
    const pullAngle = clamp(
      ((-Math.atan2(pullDx, pullDy) * 180) / Math.PI) * 0.72,
      -52,
      52
    );
    const blend = clamp(dragDist / 46, 0, 1);
    angleDeg = lerp(baseAngleDeg, pullAngle, blend);
  }

  // Clockwise SVG rotation matrix for local (0, -PLUG_SLEEVE_OFFSET)
  const rad = (angleDeg * Math.PI) / 180;
  const entryX = x + Math.sin(rad) * PLUG_SLEEVE_OFFSET;
  const entryY = y - Math.cos(rad) * PLUG_SLEEVE_OFFSET;

  return { x, y, angleDeg, entryX, entryY };
}

/**
 * Computes a 3-segment C1-continuous cubic Bezier path that smoothly morphs
 * from resting coil loops beside/behind the TV into a gravity-curved hanging
 * or interactively stretched cord.
 */
function buildCoiledToHangingPath(
  geo: CableGeometry,
  travel: number,
  insert: number,
  sag: number,
  sway: number,
  dragX = 0,
  dragY = 0
): string {
  const { startX, startY, isCompact } = geo;
  const plug = getPlugTransform(geo, travel, insert, dragX, dragY);
  const endX = plug.entryX;
  const endY = plug.entryY;

  // --- Coiled state (travel = 0): loose loops beside/behind the TV ---
  const loopScale = isCompact ? 0.68 : 1;
  const cP1 = {
    x: startX + 34 * loopScale,
    y: startY + 26 * loopScale,
  };
  const cP2 = {
    x: startX + 8 * loopScale,
    y: startY + 46 * loopScale,
  };

  const coilC1a = { x: startX + 44 * loopScale, y: startY + 2 };
  const coilC1b = { x: startX + 52 * loopScale, y: startY + 24 * loopScale };
  const coilC2a = { x: startX + 26 * loopScale, y: startY + 50 * loopScale };
  const coilC2b = { x: startX - 8 * loopScale, y: startY + 50 * loopScale };
  const coilC3a = { x: startX + 18 * loopScale, y: startY + 24 * loopScale };
  const coilC3b = {
    x: endX - 18 * loopScale,
    y: endY - 14 * loopScale,
  };

  // --- Extended hanging / stretched catenary state ---
  const spanX = endX - startX;
  const spanY = endY - startY;
  const cordDist = Math.hypot(spanX, spanY);
  const dragDist = Math.hypot(dragX, dragY);
  const dragMix = clamp(dragDist / 72, 0, 1);

  const tautDamping = clamp(1 - cordDist / 900, 0.28, 1);
  const midSlack =
    Math.sin(travel * Math.PI) * (isCompact ? 22 : 36) * (1 - dragMix * 0.65);
  const dragSag = dragMix * (isCompact ? 18 : 26) * tautDamping;
  const gravitySag = sag + midSlack * 0.4 + dragSag;

  const lateralLoop1 = lerp(isCompact ? 12 : 24, spanX * 0.04, dragMix);
  const lateralLoop2 = lerp(isCompact ? -10 : -16, -spanX * 0.03, dragMix);

  const hP1 = {
    x: startX + spanX * 0.32 + lateralLoop1 + sway * 0.45,
    y: startY + spanY * 0.35 + gravitySag * 0.5,
  };
  const hP2 = {
    x: startX + spanX * 0.68 + lateralLoop2 + sway * 0.85,
    y: startY + spanY * 0.72 + gravitySag * 0.9,
  };

  const leadDrop = Math.max(22, Math.abs(spanY) * 0.16);
  const hangC1a = {
    x: startX + lateralLoop1 * 0.9 + sway * 0.2,
    y: startY + leadDrop + gravitySag * 0.22,
  };
  const hangC1b = {
    x: hP1.x - spanX * 0.12,
    y: hP1.y - spanY * 0.13,
  };
  const hangC2a = {
    x: hP1.x + spanX * 0.13,
    y: hP1.y + spanY * 0.14 + gravitySag * 0.24,
  };
  const hangC2b = {
    x: hP2.x - spanX * 0.12,
    y: hP2.y - spanY * 0.13 + gravitySag * 0.2,
  };
  const hangC3a = {
    x: hP2.x + spanX * 0.1,
    y: hP2.y + spanY * 0.14 + gravitySag * 0.14,
  };
  const hangC3b = {
    x: endX + sway * 0.12 - Math.sin((plug.angleDeg * Math.PI) / 180) * 18,
    y: endY - Math.min(48, Math.max(18, Math.abs(spanY) * 0.16)),
  };

  const baseEase = travel * travel * (3 - 2 * travel);
  const easeT = Math.max(baseEase, dragMix, insert);

  const p1x = lerp(cP1.x, hP1.x, easeT);
  const p1y = lerp(cP1.y, hP1.y, easeT);
  const p2x = lerp(cP2.x, hP2.x, easeT);
  const p2y = lerp(cP2.y, hP2.y, easeT);

  const c1ax = lerp(coilC1a.x, hangC1a.x, easeT);
  const c1ay = lerp(coilC1a.y, hangC1a.y, easeT);
  const c1bx = lerp(coilC1b.x, hangC1b.x, easeT);
  const c1by = lerp(coilC1b.y, hangC1b.y, easeT);

  const c2ax = lerp(coilC2a.x, hangC2a.x, easeT);
  const c2ay = lerp(coilC2a.y, hangC2a.y, easeT);
  const c2bx = lerp(coilC2b.x, hangC2b.x, easeT);
  const c2by = lerp(coilC2b.y, hangC2b.y, easeT);

  const c3ax = lerp(coilC3a.x, hangC3a.x, easeT);
  const c3ay = lerp(coilC3a.y, hangC3a.y, easeT);
  const c3bx = lerp(coilC3b.x, hangC3b.x, easeT);
  const c3by = lerp(coilC3b.y, hangC3b.y, easeT);

  return [
    `M ${startX.toFixed(1)} ${startY.toFixed(1)}`,
    `C ${c1ax.toFixed(1)} ${c1ay.toFixed(1)}, ${c1bx.toFixed(1)} ${c1by.toFixed(1)}, ${p1x.toFixed(1)} ${p1y.toFixed(1)}`,
    `C ${c2ax.toFixed(1)} ${c2ay.toFixed(1)}, ${c2bx.toFixed(1)} ${c2by.toFixed(1)}, ${p2x.toFixed(1)} ${p2y.toFixed(1)}`,
    `C ${c3ax.toFixed(1)} ${c3ay.toFixed(1)}, ${c3bx.toFixed(1)} ${c3by.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`,
  ].join(" ");
}

/**
 * Interactive TV power cord and two-pin plug.
 * Starts coiled/disconnected beside the TV, uncoils on scroll toward the socket area,
 * supports mouse/touch dragging with dynamic bending and viewport clamping, and
 * snaps naturally into the wall socket on connection to trigger the About portrait reveal.
 */
export function TvPowerCable({
  wrapperRef,
  aboutRef,
  onConnectionChange,
  onNearSocketChange,
}: TvPowerCableProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const uid = useId().replace(/:/g, "");
  const pinClipId = `pin-clip-${uid}`;
  const sheathGradId = `cable-sheath-${uid}`;
  const plugGradId = `plug-body-${uid}`;

  const [geometry, setGeometry] = useState<CableGeometry | null>(null);
  const [isDraggingPlug, setIsDraggingPlug] = useState(false);

  const pinsClipGroupRef = useRef<SVGGElement>(null);
  const pinsGroupRef = useRef<SVGGElement>(null);
  const plugBodyGroupRef = useRef<SVGGElement>(null);

  const rawProgressMv = useMotionValue(0);
  const travelTargetMv = useMotionValue(0);
  const travelMv = useSpring(travelTargetMv, {
    stiffness: 170,
    damping: 26,
    mass: 0.75,
  });

  const insertMv = useMotionValue(0);
  const sagMv = useMotionValue(0);
  const swayMv = useMotionValue(0);
  const dragXMv = useMotionValue(0);
  const dragYMv = useMotionValue(0);

  const connectionRef = useRef<{
    plugged: boolean;
    manualUnpluggedAtSocket: boolean;
    pauseTimer: number | null;
    insertCtrl: { stop: () => void } | null;
    bounceCtrls: Array<{ stop: () => void }>;
  }>({
    plugged: false,
    manualUnpluggedAtSocket: false,
    pauseTimer: null,
    insertCtrl: null,
    bounceCtrls: [],
  });

  const dragSessionRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startClientX: number;
    startClientY: number;
    originPlugX: number;
    originPlugY: number;
    returnCtrls: Array<{ stop: () => void }>;
  }>({
    active: false,
    pointerId: null,
    startClientX: 0,
    startClientY: 0,
    originPlugX: 0,
    originPlugY: 0,
    returnCtrls: [],
  });

  const syncPlugDomTransform = useCallback(
    (
      geo: CableGeometry,
      travel: number,
      ins: number,
      dx: number,
      dy: number
    ) => {
      const p = getPlugTransform(geo, travel, ins, dx, dy);
      const attr = `translate(${p.x.toFixed(2)}, ${p.y.toFixed(2)}) rotate(${p.angleDeg.toFixed(2)})`;
      pinsGroupRef.current?.setAttribute("transform", attr);
      plugBodyGroupRef.current?.setAttribute("transform", attr);

      // Clip pins behind socket faceplate only when seating into the socket
      const isInsertedAtSocket = ins > 0.1 && Math.hypot(dx, dy) < 10;
      if (isInsertedAtSocket) {
        pinsClipGroupRef.current?.setAttribute(
          "clip-path",
          `url(#${pinClipId})`
        );
      } else {
        pinsClipGroupRef.current?.removeAttribute("clip-path");
      }
    },
    [pinClipId]
  );

  // Snap plug naturally into the socket and fire connection callback only on completion
  const snapIntoSocket = useCallback(
    (geo: CableGeometry, delayMs = 0) => {
      const conn = connectionRef.current;
      const drag = dragSessionRef.current;

      conn.plugged = true;
      conn.manualUnpluggedAtSocket = false;
      if (conn.pauseTimer !== null) {
        window.clearTimeout(conn.pauseTimer);
        conn.pauseTimer = null;
      }
      drag.returnCtrls.forEach((c) => c.stop());
      conn.insertCtrl?.stop();
      conn.bounceCtrls.forEach((c) => c.stop());

      onNearSocketChange?.(false);

      // Preserve current world position into base+drag before animating cleanly to seated socket coordinates
      const current = getPlugTransform(
        geo,
        travelMv.get(),
        insertMv.get(),
        dragXMv.get(),
        dragYMv.get()
      );
      travelTargetMv.set(1);
      if (delayMs === 0) {
        travelMv.set(1);
      }
      const hoverSpot = getDisconnectedHoverSpot(geo);
      const curIns = insertMv.get();
      const seatedY = geo.socketHoleY - PLUG_SEATED_OFFSET_Y;
      const nextBaseX = lerp(hoverSpot.x, geo.socketX, curIns);
      const nextBaseY = lerp(hoverSpot.y, seatedY, curIns);
      dragXMv.set(current.x - nextBaseX);
      dragYMv.set(current.y - nextBaseY);

      if (prefersReduced) {
        dragXMv.set(0);
        dragYMv.set(0);
        travelMv.set(1);
        insertMv.set(1);
        syncPlugDomTransform(geo, 1, 1, 0, 0);
        onConnectionChange?.(true);
        return;
      }

      drag.returnCtrls = [
        animate(dragXMv, 0, {
          duration: 0.2,
          ease: [0.22, 1, 0.36, 1],
        }),
        animate(dragYMv, 0, {
          duration: 0.2,
          ease: [0.22, 1, 0.36, 1],
        }),
      ];

      const runInsert = () => {
        if (!connectionRef.current.plugged) return;
        connectionRef.current.insertCtrl = animate(insertMv, 1, {
          duration: 0.26,
          ease: [0.22, 1, 0.36, 1],
          onComplete: () => {
            if (!connectionRef.current.plugged) return;
            sagMv.set(0);
            swayMv.set(0);
            connectionRef.current.bounceCtrls = [
              animate(sagMv, 0, {
                type: "spring",
                stiffness: 205,
                damping: 10,
                mass: 1,
                velocity: 165,
              }),
              animate(swayMv, 0, {
                type: "spring",
                stiffness: 165,
                damping: 10.5,
                mass: 1.05,
                velocity: -75,
              }),
            ];
            onConnectionChange?.(true);
          },
        });
      };

      if (delayMs > 0) {
        conn.pauseTimer = window.setTimeout(() => {
          conn.pauseTimer = null;
          runInsert();
        }, delayMs);
      } else {
        runInsert();
      }
    },
    [
      dragXMv,
      dragYMv,
      insertMv,
      onConnectionChange,
      onNearSocketChange,
      prefersReduced,
      sagMv,
      swayMv,
      syncPlugDomTransform,
      travelMv,
      travelTargetMv,
    ]
  );

  const disconnectFromSocket = useCallback(
    (manual = false) => {
      const conn = connectionRef.current;
      if (conn.pauseTimer !== null) {
        window.clearTimeout(conn.pauseTimer);
        conn.pauseTimer = null;
      }
      if (!conn.plugged && insertMv.get() === 0) return;

      conn.plugged = false;
      conn.manualUnpluggedAtSocket = manual;
      conn.insertCtrl?.stop();
      conn.bounceCtrls.forEach((c) => c.stop());
      sagMv.set(0);
      swayMv.set(0);

      onConnectionChange?.(false);

      if (prefersReduced) {
        insertMv.set(0);
        return;
      }

      conn.insertCtrl = animate(insertMv, 0, {
        duration: 0.2,
        ease: [0.22, 1, 0.36, 1],
        onComplete: () => {
          if (!connectionRef.current.plugged && !dragSessionRef.current.active) {
            travelTargetMv.set(clamp(rawProgressMv.get() / 0.86, 0, 1));
          }
        },
      });
    },
    [insertMv, onConnectionChange, prefersReduced, rawProgressMv, sagMv, swayMv, travelTargetMv]
  );

  // Measure TV cabinet, About heading position, and WallSocket holes responsively
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const measure = () => {
      const tvCabinet = wrapper.querySelector<HTMLElement>("[data-tv-cabinet]");
      const socketHoles = wrapper.querySelector<HTMLElement>(
        "[data-socket-holes]"
      );
      const aboutHeading = wrapper.querySelector<HTMLElement>(
        "[data-about-heading]"
      );
      if (!tvCabinet || !socketHoles || !aboutHeading) return;

      const wrapRect = wrapper.getBoundingClientRect();
      const tvRect = tvCabinet.getBoundingClientRect();
      const holesRect = socketHoles.getBoundingClientRect();
      const headingRect = aboutHeading.getBoundingClientRect();

      const isCompact = wrapRect.width < 640;
      const startX =
        tvRect.left - wrapRect.left + tvRect.width * (isCompact ? 0.68 : 0.75);
      const startY = tvRect.bottom - wrapRect.top - 16;

      const tvRight = tvRect.right - wrapRect.left;
      const tvBottom = tvRect.bottom - wrapRect.top;

      const coilPlugX = isCompact
        ? Math.min(wrapRect.width - 24, tvRight - 14)
        : Math.min(wrapRect.width - 36, tvRight + 28);
      const coilPlugY = isCompact ? tvBottom + 30 : tvBottom + 6;

      const socketX = holesRect.left - wrapRect.left + holesRect.width / 2;
      const socketHoleY = holesRect.top - wrapRect.top + holesRect.height / 2;

      const headingDocTop = headingRect.top + window.scrollY;
      const vh = window.innerHeight || 800;
      const scrollTargetY = Math.max(vh * 0.45, headingDocTop - vh * 0.24);

      setGeometry({
        width: wrapRect.width,
        height: wrapRect.height,
        startX,
        startY,
        coilPlugX,
        coilPlugY,
        socketX,
        socketHoleY,
        scrollTargetY,
        isCompact,
      });
    };

    let active = true;
    measure();
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) measure();
      });
    }

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(wrapper);
    const tvCabinet = wrapper.querySelector<HTMLElement>("[data-tv-cabinet]");
    const socketHoles = wrapper.querySelector<HTMLElement>(
      "[data-socket-holes]"
    );
    if (tvCabinet) resizeObserver.observe(tvCabinet);
    if (socketHoles) resizeObserver.observe(socketHoles);
    if (aboutRef.current) resizeObserver.observe(aboutRef.current);

    window.addEventListener("resize", measure);
    return () => {
      active = false;
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [wrapperRef, aboutRef]);

  const { scrollY } = useScroll();

  // Initialize cable position (disconnected initially unless reduced motion prefers static connected state)
  useEffect(() => {
    if (!geometry) return;

    if (prefersReduced) {
      connectionRef.current.plugged = true;
      travelTargetMv.set(1);
      travelMv.set(1);
      insertMv.set(1);
      sagMv.set(0);
      swayMv.set(0);
      dragXMv.set(0);
      dragYMv.set(0);
      syncPlugDomTransform(geometry, 1, 1, 0, 0);
      onConnectionChange?.(true);
      return;
    }

    const progress = clamp(window.scrollY / geometry.scrollTargetY, 0, 1);
    rawProgressMv.set(progress);
    if (progress >= 0.94) {
      connectionRef.current.plugged = true;
      travelTargetMv.set(1);
      travelMv.set(1);
      insertMv.set(1);
      syncPlugDomTransform(geometry, 1, 1, 0, 0);
      onConnectionChange?.(true);
    } else {
      const initialTravel = clamp(progress / 0.86, 0, 1);
      if (!connectionRef.current.plugged) {
        insertMv.set(0);
        travelTargetMv.set(initialTravel);
        travelMv.set(initialTravel);
        syncPlugDomTransform(
          geometry,
          initialTravel,
          0,
          dragXMv.get(),
          dragYMv.get()
        );
      } else {
        syncPlugDomTransform(
          geometry,
          travelMv.get(),
          insertMv.get(),
          dragXMv.get(),
          dragYMv.get()
        );
      }
    }
  }, [
    geometry,
    prefersReduced,
    rawProgressMv,
    travelTargetMv,
    travelMv,
    insertMv,
    sagMv,
    swayMv,
    dragXMv,
    dragYMv,
    syncPlugDomTransform,
    onConnectionChange,
  ]);

  // Keep native SVG <g> transform synced across scroll, insertion, and drag
  useMotionValueEvent(travelMv, "change", (t) => {
    if (!geometry) return;
    syncPlugDomTransform(
      geometry,
      t,
      insertMv.get(),
      dragXMv.get(),
      dragYMv.get()
    );
  });

  useMotionValueEvent(insertMv, "change", (ins) => {
    if (!geometry) return;
    syncPlugDomTransform(
      geometry,
      travelMv.get(),
      ins,
      dragXMv.get(),
      dragYMv.get()
    );
  });

  useMotionValueEvent(dragXMv, "change", (dx) => {
    if (!geometry) return;
    syncPlugDomTransform(
      geometry,
      travelMv.get(),
      insertMv.get(),
      dx,
      dragYMv.get()
    );
  });

  useMotionValueEvent(dragYMv, "change", (dy) => {
    if (!geometry) return;
    syncPlugDomTransform(
      geometry,
      travelMv.get(),
      insertMv.get(),
      dragXMv.get(),
      dy
    );
  });

  // Support BOTH scroll-driven auto-plug/unplug AND manual drag-in/drag-out
  useMotionValueEvent(scrollY, "change", (y) => {
    if (!geometry || prefersReduced) return;

    const progress = clamp(y / geometry.scrollTargetY, 0, 1);
    rawProgressMv.set(progress);

    if (dragSessionRef.current.active) return;

    const conn = connectionRef.current;

    if (progress <= 0.78) {
      conn.manualUnpluggedAtSocket = false;
      if (conn.plugged) {
        disconnectFromSocket(false);
        return;
      }
      if (insertMv.get() <= 0.14) {
        travelTargetMv.set(clamp(progress / 0.86, 0, 1));
      }
      return;
    }

    if (!conn.plugged && insertMv.get() <= 0.14) {
      travelTargetMv.set(clamp(progress / 0.86, 0, 1));
    }

    if (progress >= 0.94 && !conn.plugged && !conn.manualUnpluggedAtSocket) {
      snapIntoSocket(geometry, 150);
    }
  });

  useEffect(() => {
    const conn = connectionRef.current;
    const drag = dragSessionRef.current;
    return () => {
      if (conn.pauseTimer !== null) {
        window.clearTimeout(conn.pauseTimer);
      }
      conn.insertCtrl?.stop();
      conn.bounceCtrls.forEach((c) => c.stop());
      drag.returnCtrls.forEach((c) => c.stop());
    };
  }, []);

  const handlePlugPointerDown = (e: ReactPointerEvent<SVGGElement>) => {
    if (!geometry || e.button > 0) return;
    e.stopPropagation();
    e.preventDefault();

    const drag = dragSessionRef.current;
    drag.returnCtrls.forEach((c) => c.stop());
    drag.returnCtrls = [];

    const current = getPlugTransform(
      geometry,
      travelMv.get(),
      insertMv.get(),
      dragXMv.get(),
      dragYMv.get()
    );

    drag.active = true;
    drag.pointerId = e.pointerId;
    drag.startClientX = e.clientX;
    drag.startClientY = e.clientY;
    drag.originPlugX = current.x;
    drag.originPlugY = current.y;

    setIsDraggingPlug(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePlugPointerMove = (e: ReactPointerEvent<SVGGElement>) => {
    const drag = dragSessionRef.current;
    const wrapper = wrapperRef.current;
    if (
      !drag.active ||
      drag.pointerId !== e.pointerId ||
      !geometry ||
      !wrapper
    ) {
      return;
    }

    const wrapRect = wrapper.getBoundingClientRect();
    const rawX = drag.originPlugX + (e.clientX - drag.startClientX);
    const rawY = drag.originPlugY + (e.clientY - drag.startClientY);

    // Clamp inside visible viewport / wrapper area
    const minX = Math.max(22, -wrapRect.left + 22);
    const maxX = Math.min(
      geometry.width - 22,
      -wrapRect.left + window.innerWidth - 22
    );
    const minY = Math.max(42, -wrapRect.top + 42);
    const maxY = Math.min(
      geometry.height - 20,
      -wrapRect.top + window.innerHeight - 20
    );

    const clampedX = clamp(rawX, minX, Math.max(minX, maxX));
    const clampedY = clamp(rawY, minY, Math.max(minY, maxY));

    const seatedY = geometry.socketHoleY - PLUG_SEATED_OFFSET_Y;
    const distToSocket = Math.hypot(
      clampedX - geometry.socketX,
      clampedY - seatedY
    );

    // If currently plugged in, pulling past threshold disconnects immediately
    if (connectionRef.current.plugged) {
      if (distToSocket < DISCONNECT_PULL_RADIUS) {
        return;
      }
      disconnectFromSocket(true);
    }

    const hoverSpot = getDisconnectedHoverSpot(geometry);
    const curIns = insertMv.get();
    const baseX = lerp(
      lerp(geometry.coilPlugX, hoverSpot.x, travelMv.get()),
      geometry.socketX,
      curIns
    );
    const baseY = lerp(
      lerp(geometry.coilPlugY, hoverSpot.y, travelMv.get()),
      seatedY,
      curIns
    );

    dragXMv.set(clampedX - baseX);
    dragYMv.set(clampedY - baseY);

    const near = distToSocket <= SNAP_ON_RELEASE_RADIUS;
    onNearSocketChange?.(near);

    // Snap automatically the moment the user drags the plug directly into the socket
    if (distToSocket <= SNAP_DURING_DRAG_RADIUS) {
      drag.active = false;
      drag.pointerId = null;
      setIsDraggingPlug(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      snapIntoSocket(geometry);
    }
  };

  const handlePlugPointerEnd = (e: ReactPointerEvent<SVGGElement>) => {
    const drag = dragSessionRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId || !geometry) return;

    drag.active = false;
    drag.pointerId = null;
    setIsDraggingPlug(false);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    onNearSocketChange?.(false);

    const current = getPlugTransform(
      geometry,
      travelMv.get(),
      insertMv.get(),
      dragXMv.get(),
      dragYMv.get()
    );
    const seatedY = geometry.socketHoleY - PLUG_SEATED_OFFSET_Y;
    const distToSocket = Math.hypot(
      current.x - geometry.socketX,
      current.y - seatedY
    );

    if (!connectionRef.current.plugged && distToSocket <= SNAP_ON_RELEASE_RADIUS) {
      snapIntoSocket(geometry);
      return;
    }

    drag.returnCtrls.forEach((c) => c.stop());

    if (prefersReduced) {
      dragXMv.set(0);
      dragYMv.set(0);
      return;
    }

    drag.returnCtrls = [
      animate(dragXMv, 0, {
        type: "spring",
        stiffness: 190,
        damping: 16,
        mass: 0.9,
      }),
      animate(dragYMv, 0, {
        type: "spring",
        stiffness: 190,
        damping: 16,
        mass: 0.9,
      }),
    ];
  };

  const pathD = useTransform(
    [travelMv, insertMv, sagMv, swayMv, dragXMv, dragYMv],
    ([travel, ins, sag, sway, dx, dy]) => {
      if (!geometry) return "";
      return buildCoiledToHangingPath(
        geometry,
        Number(travel),
        Number(ins),
        Number(sag),
        Number(sway),
        Number(dx),
        Number(dy)
      );
    }
  );

  if (!geometry) return null;

  const outerWidth = geometry.isCompact ? 7.5 : 9;
  const bodyWidth = geometry.isCompact ? 4.8 : 5.8;
  const highlightWidth = geometry.isCompact ? 1.3 : 1.65;

  const initialPlug = getPlugTransform(
    geometry,
    prefersReduced ? 1 : 0,
    prefersReduced ? 1 : 0
  );
  const initialTransform = `translate(${initialPlug.x.toFixed(2)}, ${initialPlug.y.toFixed(2)}) rotate(${initialPlug.angleDeg.toFixed(2)})`;

  return (
    <svg
      aria-hidden="true"
      width={geometry.width}
      height={geometry.height}
      viewBox={`0 0 ${geometry.width} ${geometry.height}`}
      fill="none"
      className="pointer-events-none absolute inset-0 z-[8] overflow-visible"
    >
      <defs>
        <linearGradient
          id={sheathGradId}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#161514" />
          <stop offset="50%" stopColor="#272422" />
          <stop offset="100%" stopColor="#131211" />
        </linearGradient>

        <linearGradient id={plugGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#181716" />
          <stop offset="45%" stopColor="#2F2B28" />
          <stop offset="100%" stopColor="#141312" />
        </linearGradient>

        {/* Clips pins cleanly at the wall socket faceplate so they hide once inserted */}
        <clipPath id={pinClipId}>
          <rect
            x={0}
            y={0}
            width={geometry.width}
            height={geometry.socketHoleY + 1}
          />
        </clipPath>
      </defs>

      {/* Molded strain-relief grommet tucked behind the rear of the TV cabinet */}
      <rect
        x={geometry.startX - 7}
        y={geometry.startY - 6}
        width="14"
        height="14"
        rx="3"
        fill="#1E1C1A"
        stroke="#0F0E0D"
        strokeWidth="1"
      />

      {/* Soft ambient cord shadows */}
      <motion.path
        d={pathD}
        transform="translate(4, 7)"
        stroke="rgba(36, 36, 36, 0.12)"
        strokeWidth={outerWidth + 6}
        strokeLinecap="round"
      />
      <motion.path
        d={pathD}
        transform="translate(2, 4)"
        stroke="rgba(36, 36, 36, 0.18)"
        strokeWidth={outerWidth + 2}
        strokeLinecap="round"
      />

      {/* Outer matte black rubber sheath */}
      <motion.path
        d={pathD}
        stroke={`url(#${sheathGradId})`}
        strokeWidth={outerWidth}
        strokeLinecap="round"
      />

      {/* Inner cylindrical rubber body */}
      <motion.path
        d={pathD}
        stroke="#2C2927"
        strokeWidth={bodyWidth}
        strokeLinecap="round"
      />

      {/* Specular cylindrical edge highlight */}
      <motion.path
        d={pathD}
        transform="translate(-1.2, -1.2)"
        stroke="rgba(240, 234, 210, 0.24)"
        strokeWidth={highlightWidth}
        strokeLinecap="round"
      />

      {/* Two round metal pins (clipped cleanly behind faceplate upon socket insertion) */}
      <g ref={pinsClipGroupRef}>
        <g ref={pinsGroupRef} transform={initialTransform}>
          {/* Left metal prong */}
          <rect
            x="-8.6"
            y="-1"
            width="3.4"
            height="13.5"
            rx="1.7"
            fill="#D4CEC2"
            stroke="#4B463F"
            strokeWidth="0.7"
          />
          <line
            x1="-7.5"
            y1="1"
            x2="-7.5"
            y2="10.5"
            stroke="#FFFFFF"
            strokeWidth="0.9"
            strokeLinecap="round"
          />

          {/* Right metal prong */}
          <rect
            x="5.2"
            y="-1"
            width="3.4"
            height="13.5"
            rx="1.7"
            fill="#D4CEC2"
            stroke="#4B463F"
            strokeWidth="0.7"
          />
          <line
            x1="6.3"
            y1="1"
            x2="6.3"
            y2="10.5"
            stroke="#FFFFFF"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* Interactive draggable molded charcoal-black plug housing + ribbed strain-relief sleeve */}
      <g
        ref={plugBodyGroupRef}
        transform={initialTransform}
        pointerEvents="auto"
        onPointerDown={handlePlugPointerDown}
        onPointerMove={handlePlugPointerMove}
        onPointerUp={handlePlugPointerEnd}
        onPointerCancel={handlePlugPointerEnd}
        style={{ touchAction: "none" }}
        className={isDraggingPlug ? "cursor-grabbing" : "cursor-grab"}
      >
        {/* Invisible expanded mouse/touch hit area */}
        <rect x="-24" y="-44" width="48" height="62" fill="transparent" />

        {/* Plug drop shadow */}
        <path
          d="M -13.5 0 L -13.5 -14 C -13.5 -18.5 -9.5 -21.5 -6.5 -22.5 L 6.5 -22.5 C 9.5 -21.5 13.5 -18.5 13.5 -14 L 13.5 0 Z"
          transform="translate(2.5, 4)"
          fill="rgba(36, 36, 36, 0.24)"
        />

        {/* Ribbed strain-relief sleeve where cable enters plug */}
        <path
          d="M -4.8 -34 L 4.8 -34 L 6.8 -21 L -6.8 -21 Z"
          fill="#1B1918"
          stroke="#0D0C0B"
          strokeWidth="0.9"
        />
        <line
          x1="-5.2"
          y1="-30"
          x2="5.2"
          y2="-30"
          stroke="#46413D"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <line
          x1="-5.7"
          y1="-27"
          x2="5.7"
          y2="-27"
          stroke="#46413D"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <line
          x1="-6.2"
          y1="-24"
          x2="6.2"
          y2="-24"
          stroke="#46413D"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Charcoal-black molded plug body */}
        <path
          d="M -13.5 0 L -13.5 -14 C -13.5 -18.5 -9.5 -21.5 -6.5 -22.5 L 6.5 -22.5 C 9.5 -21.5 13.5 -18.5 13.5 -14 L 13.5 0 Z"
          fill={`url(#${plugGradId})`}
          stroke="#0F0E0D"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />

        {/* Tactile side grip ridges & subtle body highlight */}
        <line
          x1="-9.5"
          y1="-15"
          x2="-9.5"
          y2="-4"
          stroke="rgba(240, 234, 210, 0.22)"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <line
          x1="-5.5"
          y1="-16"
          x2="-5.5"
          y2="-5"
          stroke="rgba(240, 234, 210, 0.12)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <line
          x1="-12.5"
          y1="-1"
          x2="12.5"
          y2="-1"
          stroke="#45403C"
          strokeWidth="1"
        />
      </g>
    </svg>
  );
}
