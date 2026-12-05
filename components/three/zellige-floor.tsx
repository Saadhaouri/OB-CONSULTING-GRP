"use client";

import { useEffect, useMemo } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";
import { FLOOR_Y } from "./desk";

/** Draws the zellige lattice (same proportions as the CSS tile) with a radial fade. */
function makeLatticeTexture(size = 1024, tile = 64) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const k = tile / 88;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1.6;

  for (let y = 0; y < size; y += tile) {
    for (let x = 0; x < size; x += tile) {
      const cx = x + 44 * k;
      const cy = y + 44 * k;
      const h = 16 * k;
      const d = 22.6 * k;
      ctx.strokeRect(cx - h, cy - h, h * 2, h * 2);
      ctx.beginPath();
      ctx.moveTo(cx, cy - d);
      ctx.lineTo(cx + d, cy);
      ctx.lineTo(cx, cy + d);
      ctx.lineTo(cx - d, cy);
      ctx.closePath();
      ctx.moveTo(cx + d, cy);
      ctx.lineTo(x + tile, cy);
      ctx.moveTo(cx, cy + d);
      ctx.lineTo(cx, y + tile);
      ctx.moveTo(x, cy);
      ctx.lineTo(cx - d, cy);
      ctx.moveTo(cx, y);
      ctx.lineTo(cx, cy - d);
      ctx.stroke();
    }
  }

  // Radial fade so the floor dissolves into the background
  ctx.globalCompositeOperation = "destination-in";
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(0,0,0,1)");
  g.addColorStop(0.45, "rgba(0,0,0,0.55)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function makeGlowTexture(size = 256) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,178,36,0.55)");
  g.addColorStop(0.5, "rgba(255,178,36,0.12)");
  g.addColorStop(1, "rgba(255,178,36,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

export function ZelligeFloor() {
  const lattice = useMemo(() => makeLatticeTexture(), []);
  const glow = useMemo(() => makeGlowTexture(), []);

  useEffect(
    () => () => {
      lattice.dispose();
      glow.dispose();
    },
    [lattice, glow],
  );

  return (
    <group position={[0, FLOOR_Y, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshBasicMaterial
          map={lattice}
          color="#6b80b8"
          transparent
          opacity={0.5}
          depthWrite={false}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <planeGeometry args={[7, 7]} />
        <meshBasicMaterial map={glow} transparent depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}
