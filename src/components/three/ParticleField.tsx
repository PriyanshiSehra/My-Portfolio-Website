"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, type RootState } from "@react-three/fiber";
import * as THREE from "three";

/* ──────────────────────────────────────────────────────────
   DENSITY FIRST — many small stars, layered, clustered, bright.
   ────────────────────────────────────────────────────────── */
const LAYERS = {
  far: { count: 34000, scale: [1.8, 3.6], spread: 28, depth: 9, speed: 0.008, twSpeed: 1.5, twAmt: 0.3, brightness: 0.85, clusterRatio: 0.35 },
  mid: { count: 18000, scale: [2.8, 5.4], spread: 23, depth: 7, speed: 0.018, twSpeed: 2.1, twAmt: 0.4, brightness: 1.0, clusterRatio: 0.45 },
  near: { count: 8000, scale: [4.2, 8.5], spread: 19, depth: 5, speed: 0.032, twSpeed: 2.8, twAmt: 0.5, brightness: 1.15, clusterRatio: 0.5 },
};

const PALETTE = ["#dbe4ff", "#ffffff", "#ffffff", "#bfdbfe", "#93c5fd", "#c4b5fd", "#a78bfa", "#f9a8d4"];

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uTwSpeed;
  uniform float uTwAmt;
  attribute float aScale;
  attribute float aPhase;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vTw;
  void main() {
    vColor = aColor;
    float tw = (1.0 - uTwAmt) + uTwAmt * (0.5 + 0.5 * sin(uTime * uTwSpeed + aPhase));
    vTw = tw;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aScale * tw * uPixelRatio;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uBrightness;
  varying vec3 vColor;
  varying float vTw;
  void main() {
    float d = distance(gl_PointCoord, vec2(0.5));
    if (d > 0.5) discard;
    // soft glowing star — bright core + halo
    float glow = pow(max(0.0, 1.0 - d * 2.0), 1.25);
    gl_FragColor = vec4(vColor * uBrightness, glow * vTw);
  }
`;

interface LayerConfig {
  count: number;
  scale: number[];
  spread: number;
  depth: number;
  speed: number;
  twSpeed: number;
  twAmt: number;
  brightness: number;
  clusterRatio: number;
}

function gauss() {
  // approx normal in [-1,1] via averaging
  return ((Math.random() + Math.random() + Math.random()) / 3 - 0.5) * 2;
}

function StarLayer({ cfg, scaleMul, pixelRatio }: { cfg: LayerConfig; scaleMul: number; pixelRatio: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const { positions, colors, scales, phases } = useMemo(() => {
    const count = Math.round(cfg.count * scaleMul);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);

    // cluster centers (galaxy clumps)
    const clusterCount = 22;
    const centers: [number, number, number][] = Array.from({ length: clusterCount }, () => [
      (Math.random() - 0.5) * cfg.spread,
      (Math.random() - 0.5) * cfg.spread,
      (Math.random() - 0.5) * cfg.depth,
    ]);

    for (let i = 0; i < count; i++) {
      if (Math.random() < cfg.clusterRatio) {
        const c = centers[Math.floor(Math.random() * clusterCount)];
        positions[i * 3] = c[0] + gauss() * cfg.spread * 0.16;
        positions[i * 3 + 1] = c[1] + gauss() * cfg.spread * 0.16;
        positions[i * 3 + 2] = c[2] + gauss() * cfg.depth * 0.2;
      } else {
        positions[i * 3] = (Math.random() - 0.5) * cfg.spread;
        positions[i * 3 + 1] = (Math.random() - 0.5) * cfg.spread;
        positions[i * 3 + 2] = (Math.random() - 0.5) * cfg.depth;
      }
      const col = new THREE.Color(PALETTE[Math.floor(Math.random() * PALETTE.length)]);
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
      scales[i] = (cfg.scale[0] + Math.random() * (cfg.scale[1] - cfg.scale[0])) * pixelRatio;
      phases[i] = Math.random() * Math.PI * 2;
    }
    return { positions, colors, scales, phases };
  }, [cfg, scaleMul, pixelRatio]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uTwSpeed: { value: cfg.twSpeed },
      uTwAmt: { value: cfg.twAmt },
      uBrightness: { value: cfg.brightness },
    }),
    [cfg, pixelRatio]
  );

  useFrame((state: RootState) => {
    if (matRef.current) matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * cfg.speed;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * cfg.speed * 0.5) * 0.04;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Galaxy({ scaleMul, parallax, pixelRatio }: { scaleMul: number; parallax: boolean; pixelRatio: number }) {
  const group = useRef<THREE.Group>(null);
  // Track the pointer at the window level so parallax responds everywhere —
  // not just over the bare canvas. Elements above the canvas (name, cards)
  // would otherwise swallow the pointer events R3F relies on.
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!parallax) return;
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [parallax]);

  useFrame(() => {
    if (!group.current || !parallax) return;
    const tx = pointer.current.y * 0.08;
    const ty = pointer.current.x * 0.08;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, tx, 0.04);
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, ty, 0.04);
  });

  return (
    <group ref={group}>
      <StarLayer cfg={LAYERS.far} scaleMul={scaleMul} pixelRatio={pixelRatio} />
      <StarLayer cfg={LAYERS.mid} scaleMul={scaleMul} pixelRatio={pixelRatio} />
      <StarLayer cfg={LAYERS.near} scaleMul={scaleMul} pixelRatio={pixelRatio} />
    </group>
  );
}

export default function ParticleField() {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pixelRatio =
    typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 2) : 1;
  const scaleMul = isMobile ? 0.55 : 1;

  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 70 }}
        gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
        dpr={[1, 2]}
      >
        <Galaxy scaleMul={scaleMul} parallax={!reduced && !isMobile} pixelRatio={pixelRatio} />
      </Canvas>
    </div>
  );
}
