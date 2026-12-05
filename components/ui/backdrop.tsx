"use client";

import { useEffect, useRef } from "react";

/**
 * Fixed page background:
 *  - a faint zellige lattice
 *  - the same lattice in amber, revealed only around the cursor (cursor-follow glow)
 *  - film grain
 * Decorative only (aria-hidden). The cursor layer is skipped on touch
 * devices and when reduced motion is requested.
 */
export function Backdrop() {
  const litRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = litRef.current;
    if (!el || !fine || reduced) return;

    let frame = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 3;
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame) {
        frame = requestAnimationFrame(() => {
          el.style.setProperty("--mx", `${x}px`);
          el.style.setProperty("--my", `${y}px`);
          el.style.opacity = "1";
          frame = 0;
        });
      }
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_80%_-10%,#13224a_0%,transparent_55%),radial-gradient(90%_70%_at_0%_100%,#0d1838_0%,transparent_60%)]" />
      <div className="zellige-layer absolute inset-0 opacity-[0.045]" />
      <div
        ref={litRef}
        className="zellige-layer-signal absolute inset-0 opacity-0 transition-opacity duration-500"
        style={{
          maskImage:
            "radial-gradient(220px circle at var(--mx, 50%) var(--my, 30%), rgba(0,0,0,0.55), transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(220px circle at var(--mx, 50%) var(--my, 30%), rgba(0,0,0,0.55), transparent 75%)",
        }}
      />
      <div className="grain absolute inset-0 opacity-[0.06] mix-blend-overlay" />
    </div>
  );
}
