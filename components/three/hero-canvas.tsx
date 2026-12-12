"use client";

import {
  ContactShadows,
  Environment,
  Lightformer,
  PerformanceMonitor,
  Sparkles,
} from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import { Suspense, useState, type RefObject } from "react";
import { Agent } from "./agent";
import { CameraRig } from "./camera-rig";
import { Desk, FLOOR_Y } from "./desk";
import { Monitor } from "./monitor";
import type { Locale } from "@/content/i18n";
import { ZelligeFloor } from "./zellige-floor";

/**
 * The live hero scene. Loaded with next/dynamic (ssr: false) so three.js
 * never blocks the first paint. Everything is built from primitives:
 * no external models, textures or HDR files are downloaded.
 */
export default function HeroCanvas({
  progress,
  eventSource,
  running,
  onReady,
  locale,
}: {
  progress: MotionValue<number>;
  eventSource: RefObject<HTMLElement | null>;
  running: boolean;
  onReady: () => void;
  locale: Locale;
}) {
  const [maxDpr, setMaxDpr] = useState(2);

  return (
    <Canvas
      dpr={[1, maxDpr]}
      frameloop={running ? "always" : "never"}
      eventSource={eventSource as RefObject<HTMLElement>}
      eventPrefix="client"
      camera={{ position: [-0.1, 1.6, 6.4], fov: 34, near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={() => onReady()}
      aria-hidden="true"
    >
      <PerformanceMonitor onDecline={() => setMaxDpr(1.25)} onIncline={() => setMaxDpr(2)} />
      <fog attach="fog" args={["#070c1a", 7, 17]} />

      <ambientLight intensity={0.35} color="#9fb3e0" />
      <directionalLight position={[3, 5, 4]} intensity={1.4} color="#f2f5ff" />
      <pointLight position={[3, 1.5, -2]} intensity={6} distance={7} color="#2fc4b2" />

      {/* Local environment for soft reflections, no HDR download */}
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2} color="#cfd9ff" position={[0, 4, 2]} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#ffb224" position={[-4, 1, 1]} rotation-y={Math.PI / 2} scale={[3, 1, 1]} />
        <Lightformer form="ring" intensity={1.2} color="#2fc4b2" position={[4, 1, -2]} scale={2} />
      </Environment>

      <Suspense fallback={null}>
        <CameraRig progress={progress} />
        <Desk />
        <Monitor progress={progress} portal={eventSource} locale={locale} />
        <Agent progress={progress} />
        <ZelligeFloor />
        <ContactShadows
          position={[0, FLOOR_Y + 0.01, 0]}
          scale={7}
          blur={2.4}
          opacity={0.55}
          far={2}
          frames={1}
          resolution={256}
          color="#000000"
        />
        <Sparkles count={70} scale={[9, 4, 6]} position={[0, 1, -0.5]} size={2.2} speed={0.25} opacity={0.5} color="#ffd27a" />
      </Suspense>
    </Canvas>
  );
}
