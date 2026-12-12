"use client";

/**
 * Before / after comparison. The "after" layer is clipped at the handle.
 * A native range input covers the frame, so mouse, touch (horizontal drag,
 * vertical page scroll still works) and keyboard (arrows, Home/End) all move
 * it, and screen readers announce it as a slider.
 * When it first comes into view, and each time `sweepKey` changes, the
 * handle sweeps across once to show both sides (skipped with reduced motion
 * or once the visitor has moved it).
 */
import { animate, useInView, useReducedMotion } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function CompareSlider({
  before,
  after,
  beforeLabel,
  afterLabel,
  label,
  hint,
  sweepKey,
  width,
  height,
}: {
  before: ReactNode;
  after: ReactNode;
  beforeLabel: string;
  afterLabel: string;
  label: string;
  hint: string;
  sweepKey: string;
  /** Size of the fixed canvas the mocks are drawn on; scaled to the frame width. */
  width: number;
  height: number;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const touched = useRef(false);
  const inView = useInView(frameRef, { once: true, margin: "0px 0px -25% 0px" });
  const reduced = useReducedMotion();

  // Scale the fixed canvas to the frame width without re-rendering.
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => el.style.setProperty("--s", String(entry.contentRect.width / width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  useEffect(() => {
    if (!inView || reduced || touched.current) return;
    const controls = animate(94, 50, { duration: 1.5, ease: [0.65, 0, 0.35, 1], onUpdate: setPos });
    return () => controls.stop();
  }, [inView, reduced, sweepKey]);

  const layer = (node: ReactNode) => (
    <div className="absolute top-0 left-0 origin-top-left" style={{ width, height, transform: "scale(var(--s, 1))" }}>
      {node}
    </div>
  );

  return (
    <div
      ref={frameRef}
      className="group relative w-full overflow-hidden rounded-2xl border border-line-strong bg-ink-2 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] select-none"
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <div aria-hidden="true">{layer(before)}</div>
      <div aria-hidden="true" className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        {layer(after)}
      </div>

      {/* Side labels */}
      <span aria-hidden="true" className="absolute bottom-3 left-3 rounded-full bg-ink/85 px-3 py-1 text-[0.78rem] font-medium text-snow backdrop-blur">
        {beforeLabel}
      </span>
      <span aria-hidden="true" className="absolute right-3 bottom-3 rounded-full bg-signal px-3 py-1 text-[0.78rem] font-semibold text-ink">
        {afterLabel}
      </span>

      {/* Handle */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -left-px w-0.5 bg-signal shadow-[0_0_18px_2px_rgba(255,178,36,0.55)]" />
        <div className="absolute top-1/2 left-0 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-signal bg-ink text-signal shadow-[0_8px_24px_-6px_rgba(0,0,0,0.8)] transition-transform group-has-[:focus-visible]:scale-110 group-has-[:focus-visible]:ring-2 group-has-[:focus-visible]:ring-signal group-has-[:focus-visible]:ring-offset-2 group-has-[:focus-visible]:ring-offset-ink">
          <MoveHorizontal className="size-5" />
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(pos)}
        onChange={(e) => {
          touched.current = true;
          setPos(Number(e.target.value));
        }}
        aria-label={label}
        aria-valuetext={`${beforeLabel} ${Math.round(pos)}%, ${afterLabel} ${100 - Math.round(pos)}%`}
        title={hint}
        className={cn(
          "absolute inset-0 h-full w-full cursor-ew-resize appearance-none opacity-0 [touch-action:pan-y]",
          "focus-visible:outline-none",
        )}
      />
    </div>
  );
}
