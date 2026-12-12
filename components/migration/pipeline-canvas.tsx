"use client";

/**
 * The channel between the two ledgers. Lines of data leave each Cegid account
 * as amber particles, pass through a zellige "check" star in the middle, and
 * arrive in Odoo as teal (validated). Plain 2D canvas: no WebGL, no assets.
 * Decorative only. Runs only while visible.
 */
import type { MotionValue } from "framer-motion";
import { useEffect, useRef, type RefObject } from "react";
import { ACCOUNTS, rowState } from "./model";

type Particle = { row: number; t: number; speed: number; wobble: number };

const AMBER = [255, 178, 36] as const;
const TEAL = [47, 196, 178] as const;
const rgba = (c: readonly number[], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

function bezier(p0: number, c1: number, c2: number, p1: number, t: number) {
  const u = 1 - t;
  return u * u * u * p0 + 3 * u * u * t * c1 + 3 * u * t * t * c2 + t * t * t * p1;
}

/** Point on the path of `row`: t in [0,1] → source to centre, [1,2] → centre to target. */
function pointAt(t: number, y: number, w: number, cy: number): [number, number] {
  if (t <= 1) {
    return [bezier(0, w * 0.28, w * 0.36, w / 2, t), bezier(y, y, cy, cy, t)];
  }
  const s = t - 1;
  return [bezier(w / 2, w * 0.64, w * 0.72, w, s), bezier(cy, cy, y, y, s)];
}

function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, rot: number) {
  // 8-point star: two overlapping squares, like the zellige tile.
  for (const base of [0, Math.PI / 4]) {
    ctx.beginPath();
    for (let k = 0; k < 4; k++) {
      const a = rot + base + (k * Math.PI) / 2;
      const px = x + Math.cos(a) * r;
      const py = y + Math.sin(a) * r;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
  }
}

export function PipelineCanvas({
  progress,
  rowYs,
  running,
}: {
  progress: MotionValue<number>;
  /** Centre y of each account row, in canvas css px. Kept up to date by the parent. */
  rowYs: RefObject<number[]>;
  running: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !running) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const particles: Particle[] = [];
    const spawnDebt = new Array(ACCOUNTS.length).fill(0);
    let glow = 0;
    let last = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const p = progress.get();
      const ys = rowYs.current ?? [];
      const cy = h / 2;

      ctx.clearRect(0, 0, w, h);

      // Guide paths: faint, brighter for accounts in transit
      let moving = 0;
      ACCOUNTS.forEach((_, i) => {
        const y = ys[i];
        if (y == null) return;
        const st = rowState(i, p);
        if (st === "moving") moving++;
        ctx.beginPath();
        for (let t = 0; t <= 2.001; t += 0.05) {
          const [x, yy] = pointAt(t, y, w, cy);
          if (t === 0) ctx.moveTo(x, yy);
          else ctx.lineTo(x, yy);
        }
        ctx.strokeStyle =
          st === "moving" ? rgba(AMBER, 0.32) : st === "done" ? rgba(TEAL, 0.16) : rgba([152, 165, 189], 0.1);
        ctx.lineWidth = 1;
        ctx.setLineDash(st === "pending" ? [3, 5] : []);
        ctx.stroke();

        // Spawn: ~38 lines/sec per account in transit
        if (st === "moving") {
          spawnDebt[i] += dt * 38;
          while (spawnDebt[i] >= 1) {
            spawnDebt[i] -= 1;
            particles.push({ row: i, t: Math.random() * 0.04, speed: 0.55 + Math.random() * 0.35, wobble: (Math.random() - 0.5) * 6 });
          }
        }
      });
      ctx.setLineDash([]);

      // Particles
      for (let k = particles.length - 1; k >= 0; k--) {
        const pt = particles[k];
        pt.t += pt.speed * dt;
        const y = ys[pt.row];
        if (pt.t >= 2 || y == null) {
          particles.splice(k, 1);
          continue;
        }
        const [x, yy] = pointAt(pt.t, y, w, cy);
        const near = 1 - Math.min(1, Math.abs(pt.t - 1) * 3); // squeeze through the star
        const off = pt.wobble * (1 - near);
        const col = pt.t < 1 ? AMBER : TEAL;
        ctx.fillStyle = rgba(col, 0.9);
        ctx.shadowColor = rgba(col, 0.8);
        ctx.shadowBlur = 8;
        ctx.fillRect(x - 1.5, yy + off - 1.5, 3, 3);
      }
      ctx.shadowBlur = 0;

      // Check star in the middle
      glow += ((moving > 0 ? 1 : 0.25) - glow) * Math.min(1, dt * 4);
      const rot = now / 4000;
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = rgba(AMBER, 0.35 + glow * 0.55);
      ctx.shadowColor = rgba(AMBER, 0.9);
      ctx.shadowBlur = 18 * glow;
      drawStar(ctx, w / 2, cy, 22, rot);
      ctx.shadowBlur = 0;
      ctx.strokeStyle = rgba(TEAL, 0.25 + glow * 0.45);
      drawStar(ctx, w / 2, cy, 12, -rot * 1.5);

      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, [progress, rowYs, running]);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
