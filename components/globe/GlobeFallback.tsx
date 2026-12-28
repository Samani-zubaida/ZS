import { useId } from "react";
import {
  CONTINENT_OUTLINES,
  MUMBAI_COORDS,
  projectOrthographic,
} from "@/data/world-continents";

interface GlobeFallbackProps {
  reason?: "loading" | "reduced-motion" | "no-webgl";
}

const CX = 180;
const CY = 180;
const RADIUS = 152;

function buildContinentPath(points: readonly (readonly [number, number])[]): string {
  const projected = points.map(([lon, lat]) =>
    projectOrthographic(
      lat,
      lon,
      MUMBAI_COORDS.lat,
      MUMBAI_COORDS.lon,
      RADIUS,
      CX,
      CY
    )
  );

  let d = "";
  let penDown = false;

  for (const pt of projected) {
    if (pt.visible) {
      d += `${penDown ? "L" : "M"}${pt.x.toFixed(1)},${pt.y.toFixed(1)} `;
      penDown = true;
    } else {
      penDown = false;
    }
  }

  return d.trim();
}

function buildGraticulePaths(): string[] {
  const paths: string[] = [];

  for (const lat of [-60, -30, 0, 30, 60]) {
    const pts: [number, number][] = [];
    for (let lon = -180; lon <= 180; lon += 6) {
      pts.push([lon, lat]);
    }
    const d = buildContinentPath(pts);
    if (d) paths.push(d);
  }

  for (let lon = -150; lon <= 180; lon += 30) {
    const pts: [number, number][] = [];
    for (let lat = -84; lat <= 84; lat += 6) {
      pts.push([lon, lat]);
    }
    const d = buildContinentPath(pts);
    if (d) paths.push(d);
  }

  return paths;
}

const GRATICULE_PATHS = buildGraticulePaths();
const CONTINENT_PATHS = CONTINENT_OUTLINES.map((c) => ({
  id: c.id,
  d: buildContinentPath(c.points),
})).filter((c) => c.d.length > 0);

const MUMBAI_POINT = projectOrthographic(
  MUMBAI_COORDS.lat,
  MUMBAI_COORDS.lon,
  MUMBAI_COORDS.lat,
  MUMBAI_COORDS.lon,
  RADIUS,
  CX,
  CY
);

/**
 * Lightweight 2D orthographic cartographic globe fallback rendered in warm sandy beige,
 * terracotta red, muted orange, and subtle brown for reduced-motion and non-WebGL devices.
 */
export function GlobeFallback({ reason = "loading" }: GlobeFallbackProps) {
  const uid = useId().replace(/:/g, "");
  const clipId = `globe-clip-${uid}`;
  const glowId = `mumbai-glow-${uid}`;
  const sphereShadeId = `sphere-shade-${uid}`;
  const landGradId = `land-grad-${uid}`;

  const statusLabel =
    reason === "no-webgl"
      ? "2D cartographic fallback"
      : reason === "reduced-motion"
        ? "Static reduced-motion view"
        : "Initializing 3D globe";

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 360 360"
        role="img"
        aria-label="Stylized Earth globe centered on Mumbai, India at 19.08 degrees north, 72.88 degrees east"
        className="h-full w-full select-none"
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx={CX} cy={CY} r={RADIUS} />
          </clipPath>
          <radialGradient id={sphereShadeId} cx="38%" cy="34%" r="70%">
            <stop offset="0%" stopColor="#F6EED9" />
            <stop offset="68%" stopColor="#ECE0C3" />
            <stop offset="100%" stopColor="#DFCAA6" />
          </radialGradient>
          <linearGradient id={landGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D99262" />
            <stop offset="50%" stopColor="#CC7248" />
            <stop offset="100%" stopColor="#DF9E72" />
          </linearGradient>
          <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#B94B2B" stopOpacity="0.88" />
            <stop offset="45%" stopColor="#E0844E" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#E0844E" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle orbital ring */}
        <ellipse
          cx={CX}
          cy={CY}
          rx={RADIUS + 18}
          ry={(RADIUS + 18) * 0.32}
          transform={`rotate(-16 ${CX} ${CY})`}
          fill="none"
          stroke="#A66543"
          strokeOpacity="0.42"
          strokeWidth="1.2"
        />

        {/* Sandy-beige / light-cream ocean sphere */}
        <circle
          cx={CX}
          cy={CY}
          r={RADIUS}
          fill={`url(#${sphereShadeId})`}
          stroke="#9E7354"
          strokeOpacity="0.38"
          strokeWidth="1.25"
        />

        {/* Clipped graticule & filled terracotta/muted-orange continents */}
        <g clipPath={`url(#${clipId})`}>
          {GRATICULE_PATHS.map((d, idx) => (
            <path
              key={`grat-${idx}`}
              d={d}
              fill="none"
              stroke="#7A563C"
              strokeOpacity="0.18"
              strokeWidth="0.8"
            />
          ))}

          {CONTINENT_PATHS.map((continent) => (
            <path
              key={continent.id}
              d={continent.d}
              fill={`url(#${landGradId})`}
              fillOpacity="0.92"
              stroke="#6F4A32"
              strokeOpacity="0.65"
              strokeWidth="1.15"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* Highlighted terracotta Mumbai marker */}
        <g aria-hidden="true">
          <circle
            cx={MUMBAI_POINT.x}
            cy={MUMBAI_POINT.y}
            r="24"
            fill={`url(#${glowId})`}
          />
          <circle
            cx={MUMBAI_POINT.x}
            cy={MUMBAI_POINT.y}
            r="10"
            fill="none"
            stroke="#B94B2B"
            strokeOpacity="0.72"
            strokeWidth="1.25"
          />
          <circle
            cx={MUMBAI_POINT.x}
            cy={MUMBAI_POINT.y}
            r="4.5"
            fill="#B94B2B"
            stroke="#F6EED9"
            strokeWidth="1.5"
          />
        </g>
      </svg>

      <span className="sr-only">{statusLabel}</span>
    </div>
  );
}
