"use client";

import { Html, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import { useRef, useState, type RefObject } from "react";
import type { Mesh } from "three";
import { MonitorScreens, SCREEN_W } from "./screens";
import type { Locale } from "@/content/i18n";
import { MONITOR_POS, stageAt } from "./stages";

const SCREEN_WIDTH = 1.86; // world units
const SCREEN_HEIGHT = SCREEN_WIDTH * (384 / 640);

/**
 * `portal` must be the canvas eventSource. Without it, drei <Html> first mounts
 * into the canvas parent, then re-targets once R3F connects the eventSource,
 * unmounting its React root mid-commit ("synchronously unmount a root" warning).
 */
export function Monitor({
  progress,
  portal,
  locale,
}: {
  progress: MotionValue<number>;
  portal: RefObject<HTMLElement | null>;
  locale: Locale;
}) {
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const glowRef = useRef<Mesh>(null);

  useFrame((state) => {
    const next = stageAt(progress.get());
    if (next !== activeRef.current) {
      activeRef.current = next;
      setActive(next);
    }
    // Soft screen-light flicker on the desk
    if (glowRef.current) {
      const m = glowRef.current.material as { opacity: number };
      m.opacity = 0.16 + Math.sin(state.clock.elapsedTime * 2) * 0.02;
    }
  });

  return (
    <group position={MONITOR_POS}>
      {/* Bezel */}
      <RoundedBox args={[SCREEN_WIDTH + 0.12, SCREEN_HEIGHT + 0.12, 0.07]} radius={0.035} smoothness={3}>
        <meshStandardMaterial color="#0b111f" metalness={0.6} roughness={0.35} />
      </RoundedBox>
      {/* Screen glass (behind the HTML) */}
      <mesh position={[0, 0, 0.036]}>
        <planeGeometry args={[SCREEN_WIDTH, SCREEN_HEIGHT]} />
        <meshBasicMaterial color="#081022" toneMapped={false} />
      </mesh>
      {/* Live screen content. distanceFactor maps 640 css px onto SCREEN_WIDTH. */}
      <Html
        transform
        portal={portal as RefObject<HTMLElement>}
        position={[0, 0, 0.038]}
        distanceFactor={(SCREEN_WIDTH * 400) / SCREEN_W}
        pointerEvents="none"
        zIndexRange={[10, 0]}
        wrapperClass="monitor-html"
      >
        <MonitorScreens active={active} locale={locale} />
      </Html>
      {/* Thin amber status LED */}
      <mesh position={[0, -SCREEN_HEIGHT / 2 - 0.035, 0.037]}>
        <boxGeometry args={[0.08, 0.008, 0.002]} />
        <meshBasicMaterial color="#ffb224" toneMapped={false} />
      </mesh>
      {/* Neck and base */}
      <mesh position={[0, -SCREEN_HEIGHT / 2 - 0.22, -0.06]}>
        <boxGeometry args={[0.1, 0.42, 0.05]} />
        <meshStandardMaterial color="#1a2238" metalness={0.7} roughness={0.3} />
      </mesh>
      <RoundedBox
        args={[0.62, 0.035, 0.34]}
        radius={0.015}
        position={[0, -SCREEN_HEIGHT / 2 - 0.43, 0.02]}
      >
        <meshStandardMaterial color="#1a2238" metalness={0.7} roughness={0.3} />
      </RoundedBox>
      {/* Screen light spill on the desk */}
      <mesh
        ref={glowRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -SCREEN_HEIGHT / 2 - 0.445, 0.55]}
      >
        <planeGeometry args={[2.4, 1]} />
        <meshBasicMaterial color="#6f8fd8" transparent opacity={0.16} depthWrite={false} />
      </mesh>
    </group>
  );
}
