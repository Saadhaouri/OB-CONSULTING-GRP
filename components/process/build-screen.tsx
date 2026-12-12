"use client";

/**
 * The illustrated screen of the "How we work" scene.
 * The same six blocks are rebuilt as you scroll:
 *   01 Discover  → scattered sticky notes linked by arrows (today's process)
 *   02 Design    → the notes snap into a dashed wireframe
 *   03 Build     → the wireframe fills in with a working UI
 *   04 Train     → the team is using it (cursors, a posted invoice, "in daily use")
 * Decorative only (aria-hidden): the steps are described in the DOM next to it.
 * Figures on the mock UI are illustrative, not company or client data.
 */
import { motion, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, type CSSProperties } from "react";
import type { Dictionary } from "@/content/i18n";
import { cn } from "@/lib/utils";
import { lerp, ramp, STAGGER, T_BUILD, T_LIVE, T_WIRE } from "./timeline";

export const SCREEN_W = 720;
export const SCREEN_H = 450;
const CHROME_H = 30;

type Rect = [x: number, y: number, w: number, h: number];
type Kind = "menu" | "kpi" | "chart" | "list";

/** Final dashboard layout and the sticky-note position each block starts from. */
const BLOCKS: { kind: Kind; final: Rect; note: Rect; rot: number; kpi?: number }[] = [
  { kind: "menu", final: [16, 46, 128, 388], note: [34, 62, 150, 96], rot: -6 },
  { kind: "kpi", kpi: 0, final: [160, 46, 172, 84], note: [282, 50, 150, 96], rot: 4 },
  { kind: "kpi", kpi: 1, final: [344, 46, 172, 84], note: [520, 86, 150, 96], rot: -3 },
  { kind: "kpi", kpi: 2, final: [528, 46, 176, 84], note: [96, 262, 150, 96], rot: 5 },
  { kind: "chart", final: [160, 146, 356, 288], note: [318, 228, 150, 96], rot: -4 },
  { kind: "list", final: [528, 146, 176, 288], note: [538, 300, 150, 96], rot: 7 },
];

/** Arrows between notes in the "today's process" map. */
const LINKS: [number, number][] = [
  [0, 1],
  [1, 2],
  [0, 3],
  [3, 4],
  [4, 1],
  [4, 5],
  [2, 5],
];

const KPI_VALUES = ["128", "2,431", "37"]; // illustrative
const BARS = [34, 48, 41, 57, 52, 66, 61, 74, 70, 83, 79, 92];
const mono: CSSProperties = { fontFamily: "var(--font-code), ui-monospace, monospace" };

const center = (r: Rect) => [r[0] + r[2] / 2, r[1] + r[3] / 2] as const;

/* ---------- block contents ---------- */

function Wire({ kind }: { kind: Kind }) {
  return (
    <div className="absolute inset-0 rounded-lg border border-dashed border-[#98a5bd]/45 p-3">
      {kind === "chart" ? (
        <svg className="absolute inset-3 h-[calc(100%-24px)] w-[calc(100%-24px)]" preserveAspectRatio="none" viewBox="0 0 10 10">
          <path d="M0 0L10 10M10 0L0 10" stroke="#98a5bd" strokeOpacity="0.3" strokeWidth="0.05" vectorEffect="non-scaling-stroke" />
        </svg>
      ) : null}
      <div className="relative space-y-2">
        <div className="h-2 w-1/2 rounded bg-[#98a5bd]/35" />
        {kind === "kpi" ? <div className="h-5 w-2/3 rounded bg-[#98a5bd]/20" /> : null}
        {kind === "menu" || kind === "list"
          ? Array.from({ length: kind === "menu" ? 5 : 6 }, (_, i) => (
              <div key={i} className="h-5 rounded border border-dashed border-[#98a5bd]/30" />
            ))
          : null}
      </div>
    </div>
  );
}
function Ui({ kind, kpi, labels, build }: { kind: Kind; kpi?: number; labels: Dictionary["process"]["screen"]; build: MotionValue<number> }) {
  const barScale = useTransform(build, [0.2, 1], [0.08, 1]);
  if (kind === "menu") {
    return (
      <div className="absolute inset-0 rounded-lg border border-white/5 bg-[#0b1530] p-3">
        <div className="mb-4 flex items-center gap-2">
          <span className="size-5 rounded bg-[#ffb224]" />
          <span className="h-2 w-12 rounded bg-white/60" />
        </div>
        <div className="space-y-1.5 text-[11.5px]">
          {labels.menu.map((m, i) => (
            <div key={m} className={cn("rounded px-2 py-1.5", i === 0 ? "bg-[#ffb224]/15 text-[#ffd27a]" : "text-[#98a5bd]")}>
              {m}
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (kind === "kpi") {
    const i = kpi ?? 0;
    return (
      <div className="absolute inset-0 rounded-lg border border-white/5 bg-white/[0.04] p-3">
        <div className="text-[11px] text-[#98a5bd]">{labels.kpis[i]}</div>
        <div className="mt-1 font-display text-[22px] leading-none tracking-[-0.02em] text-[#eaf0f8]" style={mono}>
          {KPI_VALUES[i]}
        </div>
        <div className="mt-2.5 h-1.5 rounded-full bg-white/10">
          <div className={cn("h-full rounded-full", i === 2 ? "bg-[#ffb224]" : "bg-[#2fc4b2]/70")} style={{ width: `${48 + i * 18}%` }} />
        </div>
      </div>
    );
  }
  if (kind === "chart") {
    return (
      <div className="absolute inset-0 flex flex-col rounded-lg border border-white/5 bg-white/[0.03] p-3">
        <div className="mb-3 flex items-center justify-between">
          <span className="h-2 w-24 rounded bg-white/60" />
          <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] text-[#98a5bd]" style={mono}>
            12 mo
          </span>
        </div>
        <div className="flex flex-1 items-end gap-1.5">
          {BARS.map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 origin-bottom rounded-t-sm"
              style={{
                height: `${h}%`,
                scaleY: barScale,
                background: i === BARS.length - 1 ? "#ffb224" : "rgba(47,196,178,0.55)",
              }}
            />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="absolute inset-0 rounded-lg border border-white/5 bg-white/[0.03] p-3">
      <span className="mb-3 block h-2 w-16 rounded bg-white/60" />
      <div className="space-y-2">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex items-center gap-2 rounded border border-white/5 bg-white/[0.03] px-2 py-1.5">
            <span className="size-3.5 rounded bg-[#2fc4b2]/25" />
            <span className="h-1.5 flex-1 rounded bg-white/35" />
            <span className={cn("h-3 w-7 rounded-full", i === 0 ? "bg-[#2fc4b2]/45" : i < 3 ? "bg-[#ffb224]/30" : "bg-white/10")} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Block({
  index,
  progress,
  labels,
}: {
  index: number;
  progress: MotionValue<number>;
  labels: Dictionary["process"]["screen"];
}) {
  const b = BLOCKS[index];
  const off = index * STAGGER;
  const toWire = useTransform(progress, (p) => ramp(p, T_WIRE[0] + off, T_WIRE[1] + off));
  const toUi = useTransform(progress, (p) => ramp(p, T_BUILD[0] + off, T_BUILD[1] + off));

  const left = useTransform(toWire, (t) => lerp(b.note[0], b.final[0], t));
  const top = useTransform(toWire, (t) => lerp(b.note[1], b.final[1], t));
  const width = useTransform(toWire, (t) => lerp(b.note[2], b.final[2], t));
  const height = useTransform(toWire, (t) => lerp(b.note[3], b.final[3], t));
  const rotate = useTransform(toWire, (t) => b.rot * (1 - t));
  const noteOpacity = useTransform(toWire, [0, 0.45], [1, 0]);
  const wireOpacity = useTransform([toWire, toUi], ([w, u]: number[]) => Math.min(w * 1.6, 1) * (1 - u));

  return (
    <motion.div className="absolute" style={{ left, top, width, height, rotate }}>
      {/* 01: sticky note */}
      <motion.div
        className="absolute inset-0 rounded-[3px] bg-[#ffd27a] p-3 text-[13px] leading-snug font-medium text-[#2a1d05] shadow-[0_10px_24px_-10px_rgba(0,0,0,0.7)]"
        style={{ opacity: noteOpacity }}
      >
        <span className="absolute -top-1.5 left-1/2 h-3 w-10 -translate-x-1/2 rotate-2 bg-white/35" />
        {labels.notes[index]}
      </motion.div>
      {/* 02: wireframe */}
      <motion.div className="absolute inset-0" style={{ opacity: wireOpacity }}>
        <Wire kind={b.kind} />
      </motion.div>
      {/* 03: working UI */}
      <motion.div className="absolute inset-0" style={{ opacity: toUi }}>
        <Ui kind={b.kind} kpi={b.kpi} labels={labels} build={toUi} />
      </motion.div>
    </motion.div>
  );
}

/* ---------- step 01 arrows, step 03 build line, step 04 overlay ---------- */

function ProcessArrows({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, (p) => 1 - ramp(p, T_WIRE[0] - 0.04, T_WIRE[0] + 0.04));
  return (
    <motion.svg className="absolute inset-0" width={SCREEN_W} height={SCREEN_H} style={{ opacity }}>
      <defs>
        <marker id="pm-arrow" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L8 4L0 8Z" fill="#ffb224" fillOpacity="0.7" />
        </marker>
      </defs>
      {LINKS.map(([a, z], i) => {
        const [x1, y1] = center(BLOCKS[a].note);
        const [x2, y2] = center(BLOCKS[z].note);
        // Stop short of the target note so the arrow head stays visible.
        const len = Math.hypot(x2 - x1, y2 - y1);
        const k = (len - 62) / len;
        return (
          <path
            key={i}
            d={`M${x1} ${y1} Q${(x1 + x2) / 2 + (i % 2 ? 26 : -26)} ${(y1 + y2) / 2} ${x1 + (x2 - x1) * k} ${y1 + (y2 - y1) * k}`}
            fill="none"
            stroke="#ffb224"
            strokeOpacity="0.55"
            strokeWidth="1.4"
            strokeDasharray="5 5"
            markerEnd="url(#pm-arrow)"
            className="pm-dash"
          />
        );
      })}
    </motion.svg>
  );
}

function BuildLine({ progress }: { progress: MotionValue<number> }) {
  const t = useTransform(progress, (p) => ramp(p, T_BUILD[0], T_BUILD[1] + 5 * STAGGER));
  const y = useTransform(t, [0, 1], [CHROME_H, SCREEN_H]);
  const opacity = useTransform(t, [0, 0.08, 0.9, 1], [0, 1, 1, 0]);
  return (
    <motion.div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ y, opacity }}>
      <div className="h-px bg-[#ffb224] shadow-[0_0_14px_3px_rgba(255,178,36,0.55)]" />
      <div className="h-16 -translate-y-16 bg-[linear-gradient(0deg,rgba(255,178,36,0.12),transparent)]" />
    </motion.div>
  );
}

const CURSORS: { x: number; y: number; delay: number; tone: string }[] = [
  { x: 250, y: 300, delay: 0, tone: "#ffb224" },
  { x: 590, y: 214, delay: 1.1, tone: "#2fc4b2" },
  { x: 430, y: 96, delay: 2.2, tone: "#cfd9ff" },
];

function LiveOverlay({ progress, labels }: { progress: MotionValue<number>; labels: Dictionary["process"]["screen"] }) {
  const t = useTransform(progress, (p) => ramp(p, T_LIVE[0], T_LIVE[1]));
  const toastY = useTransform(t, [0.4, 1], [24, 0]);
  return (
    <motion.div className="pointer-events-none absolute inset-0" style={{ opacity: t }}>
      {CURSORS.map((c, i) => (
        <div
          key={i}
          className="pm-cursor absolute"
          style={{ left: c.x, top: c.y, animationDelay: `${c.delay}s` } as CSSProperties}
        >
          <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true">
            <path d="M1 1l13 7-6 1.5L5 16z" fill={c.tone} stroke="#070c1a" strokeWidth="1.2" strokeLinejoin="round" />
          </svg>
          <span
            className="ml-3 inline-block rounded-full px-2 py-0.5 text-[10.5px] font-semibold text-[#070c1a]"
            style={{ background: c.tone }}
          >
            {labels.roles[i]}
          </span>
        </div>
      ))}
      <motion.div
        className="absolute right-4 bottom-4 flex items-center gap-2 rounded-md border border-[#2fc4b2]/35 bg-[#0b2230]/95 px-3 py-2 text-[12px] text-[#7fe6d8] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)]"
        style={{ y: toastY }}
      >
        <span className="flex size-4 items-center justify-center rounded-full bg-[#2fc4b2] text-[10px] font-bold text-[#062019]">✓</span>
        {labels.toast} <span className="text-[#98a5bd]" style={mono}>INV-0412</span>
      </motion.div>
    </motion.div>
  );
}

/* ---------- the screen ---------- */

export function BuildScreen({
  progress,
  step,
  labels,
  className,
}: {
  progress: MotionValue<number>;
  step: number;
  labels: Dictionary["process"]["screen"];
  className?: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const live = useTransform(progress, (p) => ramp(p, T_LIVE[0], T_LIVE[1]));

  // Scale the fixed 720×450 canvas to the frame width without re-rendering.
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      el.style.setProperty("--s", String(entry.contentRect.width / SCREEN_W));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={frameRef}
      aria-hidden="true"
      className={cn(
        "relative w-full overflow-hidden rounded-xl border border-line-strong bg-[#081022] shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,178,36,0.06)] select-none",
        className,
      )}
      style={{ aspectRatio: `${SCREEN_W} / ${SCREEN_H}` }}
    >
      <div
        className="absolute top-0 left-0 origin-top-left text-[#dbe4f3]"
        style={{ width: SCREEN_W, height: SCREEN_H, transform: "scale(var(--s, 1))" }}
      >
        {/* Chrome */}
        <div className="absolute inset-x-0 top-0 flex items-center gap-1.5 border-b border-white/5 bg-[#0b1530] px-3" style={{ height: CHROME_H }}>
          <span className="size-2 rounded-full bg-[#ff7a66]/80" />
          <span className="size-2 rounded-full bg-[#ffb224]/80" />
          <span className="size-2 rounded-full bg-[#2fc4b2]/80" />
          <span className="ml-3 text-[11px] text-[#98a5bd]" style={mono}>
            {labels.titles[step]}
          </span>
          <motion.span className="ml-auto flex items-center gap-1.5 text-[11px] text-[#7fe6d8]" style={{ opacity: live }}>
            <span className="size-1.5 rounded-full bg-[#2fc4b2]" style={{ animation: "pulse-dot 1.2s infinite" }} />
            {labels.live}
          </motion.span>
        </div>

        <ProcessArrows progress={progress} />
        {BLOCKS.map((_, i) => (
          <Block key={i} index={i} progress={progress} labels={labels} />
        ))}
        <BuildLine progress={progress} />
        <LiveOverlay progress={progress} labels={labels} />
      </div>
    </div>
  );
}
