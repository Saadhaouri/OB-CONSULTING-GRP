"use client";

import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import { useRef } from "react";
import { MathUtils, type Group, type Mesh } from "three";
import { AGENT_POS, MONITOR_POS, stageAt } from "./stages";

/*
 * ─── Drop-in slot for a custom model ───────────────────────────────────────
 * To replace the procedural robot with a .glb from Spline / Sketchfab / Blender:
 *   1. export it as GLB (< 2 MB, Draco-compressed: `npx gltf-transform optimize in.glb out.glb`)
 *   2. put it in /public/models/agent.glb
 *   3. render <GltfAgent /> instead of <ProceduralAgent /> in `AgentModel` below:
 *
 *   import { useGLTF } from "@react-three/drei";
 *   function GltfAgent() {
 *     const { scene } = useGLTF("/models/agent.glb");
 *     return <primitive object={scene} scale={0.5} />;
 *   }
 *   useGLTF.preload("/models/agent.glb");
 *
 * Keep the outer <Agent> wrapper: it handles floating, head tracking and waving
 * (name the head node "Head" in your model and adapt `headRef` if you want tracking).
 * ───────────────────────────────────────────────────────────────────────────
 */

const SHELL = "#e3e8f2";
const EYE = "#ffb224";

type Refs = {
  head: React.RefObject<Group | null>;
  armR: React.RefObject<Group | null>;
  armL: React.RefObject<Group | null>;
  eyes: React.RefObject<Group | null>;
  ring: React.RefObject<Mesh | null>;
};

function ProceduralAgent({ head, armR, armL, eyes, ring }: Refs) {
  return (
    <group>
      {/* Body */}
      <mesh castShadow>
        <capsuleGeometry args={[0.2, 0.22, 8, 24]} />
        <meshStandardMaterial color={SHELL} roughness={0.32} metalness={0.08} />
      </mesh>
      {/* Chest light */}
      <mesh position={[0, 0.04, 0.198]}>
        <circleGeometry args={[0.045, 24]} />
        <meshBasicMaterial color={EYE} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.04, 0.197]}>
        <ringGeometry args={[0.06, 0.075, 32]} />
        <meshBasicMaterial color="#2fc4b2" toneMapped={false} transparent opacity={0.8} />
      </mesh>

      {/* Arms (pivot at the shoulder) */}
      <group ref={armL} position={[-0.235, 0.1, 0]}>
        <mesh position={[0, -0.12, 0]}>
          <capsuleGeometry args={[0.045, 0.16, 6, 12]} />
          <meshStandardMaterial color={SHELL} roughness={0.32} />
        </mesh>
      </group>
      <group ref={armR} position={[0.235, 0.1, 0]}>
        <mesh position={[0, -0.12, 0]}>
          <capsuleGeometry args={[0.045, 0.16, 6, 12]} />
          <meshStandardMaterial color={SHELL} roughness={0.32} />
        </mesh>
      </group>

      {/* Head */}
      <group ref={head} position={[0, 0.47, 0]}>
        <RoundedBox args={[0.5, 0.36, 0.38]} radius={0.12} smoothness={4}>
          <meshStandardMaterial color={SHELL} roughness={0.3} metalness={0.08} />
        </RoundedBox>
        {/* Visor */}
        <RoundedBox args={[0.42, 0.22, 0.05]} radius={0.06} smoothness={4} position={[0, -0.005, 0.175]}>
          <meshStandardMaterial color="#070c1a" roughness={0.12} metalness={0.7} />
        </RoundedBox>
        {/* Eyes */}
        <group ref={eyes} position={[0, 0, 0.203]}>
          <mesh position={[-0.085, 0, 0]}>
            <capsuleGeometry args={[0.026, 0.035, 4, 12]} />
            <meshBasicMaterial color={EYE} toneMapped={false} />
          </mesh>
          <mesh position={[0.085, 0, 0]}>
            <capsuleGeometry args={[0.026, 0.035, 4, 12]} />
            <meshBasicMaterial color={EYE} toneMapped={false} />
          </mesh>
        </group>
        {/* Antenna */}
        <mesh position={[0, 0.23, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 0.1, 6]} />
          <meshStandardMaterial color="#9aa6bf" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.29, 0]}>
          <sphereGeometry args={[0.025, 12, 12]} />
          <meshBasicMaterial color="#2fc4b2" toneMapped={false} />
        </mesh>
      </group>

      {/* Holographic orbit ring */}
      <mesh ref={ring} rotation={[Math.PI / 2.3, 0, 0]} position={[0, 0.15, 0]}>
        <torusGeometry args={[0.42, 0.004, 6, 96]} />
        <meshBasicMaterial color={EYE} toneMapped={false} transparent opacity={0.55} />
      </mesh>
      {/* Hover pad glow */}
      <mesh position={[0, -0.42, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.12, 0.2, 40]} />
        <meshBasicMaterial color="#2fc4b2" toneMapped={false} transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

const WAVE_DURATION = 2.6;

export function Agent({ progress }: { progress: MotionValue<number> }) {
  const root = useRef<Group>(null);
  const head = useRef<Group>(null);
  const armR = useRef<Group>(null);
  const armL = useRef<Group>(null);
  const eyes = useRef<Group>(null);
  const ring = useRef<Mesh>(null);

  const waveStart = useRef<number | null>(null);
  const waveRequested = useRef(false);
  const nextBlink = useRef(2.5);
  const lastStage = useRef(0);
  const lookAtScreen = useRef(0); // 0 = follow cursor, 1 = look at monitor

  // Yaw needed to face the monitor from the agent's position
  const screenYaw = Math.atan2(MONITOR_POS[0] - AGENT_POS[0], 1.4);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (waveStart.current === null) waveStart.current = t + 0.4;
    if (waveRequested.current) {
      waveRequested.current = false;
      waveStart.current = t;
    }

    // Float
    if (root.current) {
      root.current.position.y = AGENT_POS[1] + Math.sin(t * 1.4) * 0.05;
      root.current.rotation.z = Math.sin(t * 0.9) * 0.03;
    }

    // Turn toward the monitor briefly whenever the screen changes
    const stage = stageAt(progress.get());
    if (stage !== lastStage.current) {
      lastStage.current = stage;
      lookAtScreen.current = 1;
    }
    lookAtScreen.current = Math.max(0, lookAtScreen.current - delta * 0.6);
    const toScreen = MathUtils.smoothstep(lookAtScreen.current, 0, 0.4);

    // Head follows the cursor
    if (head.current) {
      const yaw = MathUtils.lerp(state.pointer.x * 0.7, screenYaw, toScreen);
      const pitch = MathUtils.lerp(-state.pointer.y * 0.35, 0.1, toScreen);
      head.current.rotation.y = MathUtils.damp(head.current.rotation.y, yaw, 5, delta);
      head.current.rotation.x = MathUtils.damp(head.current.rotation.x, pitch, 5, delta);
    }

    // Blink
    if (eyes.current) {
      if (t > nextBlink.current) {
        const k = (t - nextBlink.current) / 0.16;
        eyes.current.scale.y = k < 1 ? Math.max(0.1, Math.abs(1 - 2 * k)) : 1;
        if (k >= 1) nextBlink.current = t + 2.2 + Math.random() * 3;
      }
    }

    // Wave on load (and again on click)
    if (armR.current && armL.current) {
      const w = t - waveStart.current;
      let target = 0.12;
      if (w > 0 && w < WAVE_DURATION) {
        const envelope = Math.sin((w / WAVE_DURATION) * Math.PI);
        target = 0.12 + envelope * (2.5 + Math.sin(w * 11) * 0.35);
      }
      armR.current.rotation.z = MathUtils.damp(armR.current.rotation.z, target, 10, delta);
      armL.current.rotation.z = -0.12 + Math.sin(t * 1.4) * 0.04;
    }

    if (ring.current) {
      ring.current.rotation.z = t * 0.6;
      ring.current.rotation.x = Math.PI / 2.3 + Math.sin(t * 0.7) * 0.12;
    }
  });

  return (
    <group
      ref={root}
      position={AGENT_POS}
      rotation={[0, -0.35, 0]}
      onClick={(e) => {
        e.stopPropagation();
        waveRequested.current = true;
      }}
      onPointerOver={() => (document.body.style.cursor = "pointer")}
      onPointerOut={() => (document.body.style.cursor = "")}
    >
      <AgentModel refs={{ head, armR, armL, eyes, ring }} />
    </group>
  );
}

/** The visual model. Swap ProceduralAgent for a GLB here (see the note at the top). */
function AgentModel({ refs }: { refs: Refs }) {
  return <ProceduralAgent {...refs} />;
}
