"use client";

import { RoundedBox } from "@react-three/drei";
import { useMemo } from "react";
import { Object3D, type InstancedMesh } from "three";

const TOP_Y = 0; // top surface of the desk
const LEG_H = 1.25;

function Keyboard() {
  const cols = 14;
  const rows = 4;
  const count = cols * rows;
  const ref = useMemo(() => ({ current: null as InstancedMesh | null }), []);

  const setRef = (mesh: InstancedMesh | null) => {
    ref.current = mesh;
    if (!mesh) return;
    const o = new Object3D();
    let i = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        o.position.set(-0.455 + c * 0.07, 0.03, -0.1 + r * 0.068);
        o.updateMatrix();
        mesh.setMatrixAt(i++, o.matrix);
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
  };

  return (
    <group position={[-0.3, TOP_Y + 0.02, 0.5]} rotation={[0.04, 0, 0]}>
      <RoundedBox args={[1.08, 0.035, 0.34]} radius={0.015}>
        <meshStandardMaterial color="#141c30" metalness={0.5} roughness={0.4} />
      </RoundedBox>
      <instancedMesh ref={setRef} args={[undefined, undefined, count]}>
        <boxGeometry args={[0.056, 0.02, 0.054]} />
        <meshStandardMaterial color="#232d47" roughness={0.6} />
      </instancedMesh>
      {/* Space bar with an amber edge */}
      <mesh position={[0, 0.032, 0.17]}>
        <boxGeometry args={[0.42, 0.018, 0.045]} />
        <meshStandardMaterial color="#2a3554" roughness={0.6} />
      </mesh>
    </group>
  );
}

function Mug() {
  return (
    <group position={[-1.75, TOP_Y, 0.35]}>
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.09, 0.08, 0.24, 20]} />
        <meshStandardMaterial color="#e7ebf3" roughness={0.35} />
      </mesh>
      <mesh position={[0.1, 0.13, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.05, 0.014, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#e7ebf3" roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.235, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.078, 20]} />
        <meshStandardMaterial color="#3a2210" roughness={0.2} />
      </mesh>
    </group>
  );
}

function Lamp() {
  return (
    <group position={[-1.85, TOP_Y, -0.55]}>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.16, 0.18, 0.04, 24]} />
        <meshStandardMaterial color="#1a2238" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0.12, 0.4, 0]} rotation={[0, 0, -0.35]}>
        <cylinderGeometry args={[0.014, 0.014, 0.8, 8]} />
        <meshStandardMaterial color="#2a3554" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[0.4, 0.8, 0]} rotation={[0, 0, -1.25]}>
        <cylinderGeometry args={[0.012, 0.012, 0.55, 8]} />
        <meshStandardMaterial color="#2a3554" metalness={0.8} roughness={0.25} />
      </mesh>
      <group position={[0.66, 0.9, 0.05]} rotation={[0.2, 0, -2.3]}>
        <mesh>
          <coneGeometry args={[0.13, 0.18, 20, 1, true]} />
          <meshStandardMaterial color="#1a2238" metalness={0.6} roughness={0.35} side={2} />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshBasicMaterial color="#ffd27a" toneMapped={false} />
        </mesh>
      </group>
      <pointLight position={[0.62, 0.78, 0.1]} color="#ffb224" intensity={2.2} distance={3.2} decay={2} />
    </group>
  );
}

export function Desk() {
  const legs: [number, number][] = [
    [-2.05, -0.8],
    [2.05, -0.8],
    [-2.05, 0.8],
    [2.05, 0.8],
  ];
  return (
    <group>
      {/* Top */}
      <RoundedBox args={[4.4, 0.1, 1.9]} radius={0.04} position={[0, TOP_Y - 0.05, 0]}>
        <meshStandardMaterial color="#121a2e" metalness={0.25} roughness={0.55} />
      </RoundedBox>
      {/* Amber edge strip */}
      <mesh position={[0, TOP_Y - 0.05, 0.951]}>
        <boxGeometry args={[4.3, 0.012, 0.004]} />
        <meshBasicMaterial color="#ffb224" toneMapped={false} />
      </mesh>
      {legs.map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, TOP_Y - 0.1 - LEG_H / 2, z]}>
          <boxGeometry args={[0.07, LEG_H, 0.07]} />
          <meshStandardMaterial color="#1a2238" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
      <Keyboard />
      <Mug />
      <Lamp />
      {/* Notebook */}
      <RoundedBox args={[0.5, 0.025, 0.36]} radius={0.01} position={[0.85, TOP_Y + 0.013, 0.45]} rotation={[0, -0.25, 0]}>
        <meshStandardMaterial color="#1f2b4a" roughness={0.7} />
      </RoundedBox>
    </group>
  );
}

export const FLOOR_Y = TOP_Y - 0.1 - LEG_H;
