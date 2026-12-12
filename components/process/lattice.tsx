"use client";

/**
 * Zellige lattice that "gets built" as the process advances: tiles light up
 * in amber from the bottom row upwards, centre first, like courses of a wall.
 * Same tile geometry as the --zellige CSS background. Decorative only.
 */
import { useMotionValueEvent, type MotionValue } from "framer-motion";
import { memo, useMemo, useState } from "react";

const COLS = 16;
const ROWS = 10;
const T = 88;

/** Tile indices in build order: bottom row first, then outward from the centre. */
function buildOrder() {
  const tiles: { c: number; r: number; key: number }[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      // Small deterministic jitter so the rows don't fill as perfect lines.
      const jitter = ((c * 7 + r * 13) % 5) * 0.35;
      tiles.push({ c, r, key: (ROWS - 1 - r) * 100 + Math.abs(c - (COLS - 1) / 2) + jitter });
    }
  }
  return tiles.sort((a, b) => a.key - b.key).map(({ c, r }) => ({ c, r }));
}

export const LATTICE_TILES = COLS * ROWS;

function Tile({ c, r, lit, glow }: { c: number; r: number; lit: boolean; glow: boolean }) {
  return (
    <g
      transform={`translate(${c * T} ${r * T})`}
      stroke={lit ? (glow ? "#ffd27a" : "#ffb224") : "#ffffff"}
      strokeOpacity={lit ? (glow ? 0.72 : 0.5) : 0.05}
      style={{ transition: "stroke 600ms ease, stroke-opacity 600ms ease" }}
    >
      <rect x="28" y="28" width="32" height="32" />
      <path d="M44 21.4 66.6 44 44 66.6 21.4 44Z" />
      <path d="M66.6 44H88M0 44h21.4M44 0v21.4M44 66.6V88" />
    </g>
  );
}

export const BuildLattice = memo(function BuildLattice({ lit, glow = false }: { lit: number; glow?: boolean }) {
  const order = useMemo(buildOrder, []);
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      viewBox={`0 0 ${COLS * T} ${ROWS * T}`}
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      strokeWidth="1"
      style={glow ? { filter: "drop-shadow(0 0 6px rgba(255,178,36,0.55))" } : undefined}
    >
      {order.map(({ c, r }, i) => (
        <Tile key={`${c}-${r}`} c={c} r={r} lit={i < lit} glow={glow} />
      ))}
    </svg>
  );
});

/**
 * Lattice driven by a scroll progress value. Subscribes on its own so only the
 * lattice re-renders as tiles light up. `speed` > 1 completes it before the end;
 * `glowAt` switches every tile to the bright "finished" state.
 */
export function ScrollLattice({
  progress,
  speed = 1,
  glowAt,
}: {
  progress: MotionValue<number>;
  speed?: number;
  glowAt?: number;
}) {
  const [lit, setLit] = useState(0);
  const [glow, setGlow] = useState(false);
  useMotionValueEvent(progress, "change", (p) => {
    setLit(Math.round(Math.min(1, p * speed) * LATTICE_TILES));
    setGlow(glowAt != null && p >= glowAt);
  });
  return <BuildLattice lit={lit} glow={glow} />;
}
