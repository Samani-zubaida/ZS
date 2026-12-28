'use client';

import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import {
  CONTINENT_OUTLINES,
  latLonToVector3Tuple,
  MUMBAI_COORDS,
} from "@/data/world-continents";

interface GlobeSceneProps {
  isPaused: boolean;
  centerTrigger: number;
}

const GLOBE_RADIUS = 1.35;
const CAMERA_DISTANCE = 5.05;

function getMumbaiCameraPosition(distance = CAMERA_DISTANCE): [number, number, number] {
  return latLonToVector3Tuple(
    MUMBAI_COORDS.lat + 4,
    MUMBAI_COORDS.lon - 8,
    distance
  );
}

/**
 * Generates an equirectangular CanvasTexture (2048x1024) with warm sandy-beige oceans,
 * clearly filled terracotta & muted-orange continents, and crisp warm-brown coastlines.
 */
function createEarthTexture(): THREE.CanvasTexture {
  const width = 2048;
  const height = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Warm sandy-beige / light-cream ocean base (bright and readable behind bottle-green text)
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
    oceanGrad.addColorStop(0, "#F3E9D2");
    oceanGrad.addColorStop(0.5, "#ECE0C3");
    oceanGrad.addColorStop(1, "#E4D3B1");
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle warm terracotta/muted-orange continent fill
    const landGrad = ctx.createLinearGradient(0, 0, 0, height);
    landGrad.addColorStop(0, "#D99262");
    landGrad.addColorStop(0.48, "#CC7248");
    landGrad.addColorStop(1, "#DF9E72");

    ctx.fillStyle = landGrad;
    ctx.strokeStyle = "#6F4A32";
    ctx.lineWidth = 2.2;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    for (const continent of CONTINENT_OUTLINES) {
      if (continent.points.length < 3) continue;
      ctx.beginPath();
      continent.points.forEach(([lon, lat], index) => {
        const x = ((lon + 180) / 360) * width;
        const y = ((90 - lat) / 180) * height;
        if (index === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Clean latitude and longitude graticule lines without triangulated wireframe or dot artifacts.
 */
function CleanGraticule() {
  const graticuleGeometry = useMemo(() => {
    const positions: number[] = [];
    const r = GLOBE_RADIUS * 1.004;

    // Latitude parallels every 30°
    for (let lat = -60; lat <= 60; lat += 30) {
      for (let lon = -180; lon < 180; lon += 5) {
        const a = latLonToVector3Tuple(lat, lon, r);
        const b = latLonToVector3Tuple(lat, lon + 5, r);
        positions.push(...a, ...b);
      }
    }

    // Longitude meridians every 30°
    for (let lon = -180; lon < 180; lon += 30) {
      for (let lat = -85; lat < 85; lat += 5) {
        const a = latLonToVector3Tuple(lat, lon, r);
        const b = latLonToVector3Tuple(lat + 5, lon, r);
        positions.push(...a, ...b);
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );
    return geom;
  }, []);

  useEffect(() => {
    return () => {
      graticuleGeometry.dispose();
    };
  }, [graticuleGeometry]);

  return (
    <lineSegments geometry={graticuleGeometry}>
      <lineBasicMaterial
        color="#7A563C"
        transparent
        opacity={0.2}
        depthWrite={false}
      />
    </lineSegments>
  );
}

/**
 * Soft warm atmospheric limb glow in muted orange and cream.
 */
function AtmosphereRim() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uColorInner: { value: new THREE.Color("#E8BA8E") },
          uColorOuter: { value: new THREE.Color("#D47B4E") },
        },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vViewDir;
          void main() {
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            vNormal = normalize(normalMatrix * normal);
            vViewDir = normalize(-mvPosition.xyz);
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          uniform vec3 uColorInner;
          uniform vec3 uColorOuter;
          varying vec3 vNormal;
          varying vec3 vViewDir;
          void main() {
            float rim = 1.0 - max(dot(vNormal, vViewDir), 0.0);
            float intensity = pow(rim, 3.0) * 0.34;
            vec3 color = mix(uColorInner, uColorOuter, rim);
            gl_FragColor = vec4(color, intensity);
          }
        `,
        transparent: true,
        blending: THREE.NormalBlending,
        depthWrite: false,
        side: THREE.FrontSide,
      }),
    []
  );

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  return (
    <mesh material={material}>
      <sphereGeometry args={[GLOBE_RADIUS * 1.035, 64, 64]} />
    </mesh>
  );
}

/**
 * Highlighted terracotta & muted-orange glowing beacon anchored accurately at Mumbai (19.076° N, 72.8777° E).
 */
function MumbaiBeacon({ isPaused }: { isPaused: boolean }) {
  const pulseRingRef = useRef<THREE.Mesh>(null);
  const secondaryRingRef = useRef<THREE.Mesh>(null);

  const { position, quaternion } = useMemo(() => {
    const surfaceTuple = latLonToVector3Tuple(
      MUMBAI_COORDS.lat,
      MUMBAI_COORDS.lon,
      GLOBE_RADIUS * 1.01
    );
    const pos = new THREE.Vector3(...surfaceTuple);
    const normal = pos.clone().normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      normal
    );
    return { position: pos, quaternion: quat };
  }, []);

  useFrame(({ clock }) => {
    const t = isPaused ? 0.35 : clock.getElapsedTime();

    if (pulseRingRef.current) {
      const cycle1 = (t * 0.65) % 1;
      const scale1 = 1 + cycle1 * 2.2;
      pulseRingRef.current.scale.set(scale1, scale1, 1);
      const mat = pulseRingRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - cycle1) * 0.78;
    }

    if (secondaryRingRef.current) {
      const cycle2 = (t * 0.65 + 0.5) % 1;
      const scale2 = 1 + cycle2 * 2.2;
      secondaryRingRef.current.scale.set(scale2, scale2, 1);
      const mat = secondaryRingRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - cycle2) * 0.52;
    }
  });

  return (
    <group position={position} quaternion={quaternion}>
      {/* Warm surface glow disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.085, 32]} />
        <meshBasicMaterial
          color="#E0844E"
          transparent
          opacity={0.42}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Expanding terracotta pulse rings */}
      <mesh ref={pulseRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <ringGeometry args={[0.038, 0.052, 32]} />
        <meshBasicMaterial
          color="#B94B2B"
          transparent
          opacity={0.78}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={secondaryRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.003, 0]}>
        <ringGeometry args={[0.038, 0.049, 32]} />
        <meshBasicMaterial
          color="#E0844E"
          transparent
          opacity={0.52}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Pin stem & terracotta beacon crown */}
      <mesh position={[0, 0.068, 0]}>
        <cylinderGeometry args={[0.005, 0.0085, 0.135, 8]} />
        <meshBasicMaterial color="#6F4A32" transparent opacity={0.95} />
      </mesh>
      <mesh position={[0, 0.14, 0]}>
        <sphereGeometry args={[0.032, 16, 16]} />
        <meshBasicMaterial color="#B94B2B" />
      </mesh>
      <mesh position={[0, 0.14, 0]}>
        <sphereGeometry args={[0.064, 16, 16]} />
        <meshBasicMaterial
          color="#E0844E"
          transparent
          opacity={0.35}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function GlobeRig({ isPaused, centerTrigger }: GlobeSceneProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const initialCam = useMemo(() => getMumbaiCameraPosition(CAMERA_DISTANCE), []);
  const earthTexture = useMemo(() => createEarthTexture(), []);

  useEffect(() => {
    return () => {
      earthTexture.dispose();
    };
  }, [earthTexture]);

  useEffect(() => {
    if (centerTrigger === 0 || !controlsRef.current) return;
    const targetPos = getMumbaiCameraPosition(CAMERA_DISTANCE);
    controlsRef.current.object.position.set(...targetPos);
    controlsRef.current.target.set(0, 0, 0);
    controlsRef.current.update();
  }, [centerTrigger]);

  return (
    <>
      {/* Balanced warm multi-source lighting eliminating black shadows */}
      <hemisphereLight args={["#FFF8EA", "#C9986B", 1.15]} />
      <ambientLight intensity={0.45} color="#FFF5E2" />
      <directionalLight position={[5, 3.5, 4.5]} intensity={1.05} color="#FFF6E5" />
      <directionalLight position={[-4.5, -2.5, -3.5]} intensity={0.45} color="#E08A54" />

      <group>
        {/* Textured Earth sphere rotated -PI/2 around Y to align Prime Meridian with +Z */}
        <mesh rotation={[0, -Math.PI / 2, 0]}>
          <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
          <meshStandardMaterial
            map={earthTexture}
            roughness={0.82}
            metalness={0.04}
          />
        </mesh>

        <CleanGraticule />
        <AtmosphereRim />
        <MumbaiBeacon isPaused={isPaused} />

        {/* Subtle tilted orbital ring */}
        <mesh rotation={[Math.PI / 2.35, 0.26, 0]}>
          <torusGeometry args={[GLOBE_RADIUS * 1.13, 0.0045, 8, 128]} />
          <meshBasicMaterial
            color="#A66543"
            transparent
            opacity={0.4}
            depthWrite={false}
          />
        </mesh>
      </group>

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.6}
        autoRotate={!isPaused}
        autoRotateSpeed={0.45}
        minPolarAngle={Math.PI * 0.2}
        maxPolarAngle={Math.PI * 0.8}
      />

      <CameraInit position={initialCam} />
    </>
  );
}

function CameraInit({ position }: { position: [number, number, number] }) {
  const initialized = useRef(false);
  useFrame(({ camera }) => {
    if (!initialized.current) {
      camera.position.set(...position);
      camera.lookAt(0, 0, 0);
      initialized.current = true;
    }
  });
  return null;
}

export default function GlobeScene({ isPaused, centerTrigger }: GlobeSceneProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{
        fov: 34,
        near: 0.1,
        far: 100,
        position: getMumbaiCameraPosition(CAMERA_DISTANCE),
      }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.04,
      }}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      <GlobeRig isPaused={isPaused} centerTrigger={centerTrigger} />
    </Canvas>
  );
}
