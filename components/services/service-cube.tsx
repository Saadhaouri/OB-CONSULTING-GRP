"use client";

/**
 * A small CSS 3D cube for each service: zellige faces, the service icon on
 * the front. It turns with the horizontal scroll. Decorative only, no WebGL.
 */
import { motion, useTransform, type MotionValue } from "framer-motion";
import type { LucideIcon } from "lucide-react";

const S = 168; // edge, px
const H = S / 2;

const faces: { transform: string; front?: boolean }[] = [
  { transform: `translateZ(${H}px)`, front: true },
  { transform: `rotateY(180deg) translateZ(${H}px)` },
  { transform: `rotateY(90deg) translateZ(${H}px)` },
  { transform: `rotateY(-90deg) translateZ(${H}px)` },
  { transform: `rotateX(90deg) translateZ(${H}px)` },
  { transform: `rotateX(-90deg) translateZ(${H}px)` },
];

export function ServiceCube({ Icon, offset }: { Icon: LucideIcon; offset: MotionValue<number> }) {
  // offset: -1 (panel to the right) … 0 (centred) … 1 (panel passed)
  const rotateY = useTransform(offset, [-1, 0, 1], [-110, -24, 70]);
  const rotateX = useTransform(offset, [-1, 0, 1], [-34, -16, 4]);
  const y = useTransform(offset, [-1, 0, 1], [40, 0, -30]);
  const glow = useTransform(offset, [-0.6, 0, 0.6], [0, 1, 0]);

  return (
    <div aria-hidden="true" className="relative flex items-center justify-center" style={{ width: S * 1.9, height: S * 1.9, perspective: 900 }}>
      <motion.div
        className="absolute inset-[12%] rounded-full bg-[radial-gradient(closest-side,rgba(255,178,36,0.28),transparent)] blur-xl"
        style={{ opacity: glow }}
      />
      <motion.div className="relative" style={{ width: S, height: S, transformStyle: "preserve-3d", rotateX, rotateY, y }}>
        {faces.map((f, i) => (
          <div
            key={i}
            className="absolute inset-0 flex items-center justify-center rounded-md border border-signal/35 bg-[#0c1630]/85"
            style={{ transform: f.transform, backfaceVisibility: "hidden" }}
          >
            <div className="zellige-layer-signal absolute inset-0 opacity-[0.22]" style={{ backgroundSize: "56px 56px" }} />
            {f.front ? (
              <span className="relative flex size-16 items-center justify-center rounded-xl border border-signal/60 bg-ink/80 text-signal shadow-[0_0_30px_-6px_rgba(255,178,36,0.7)]">
                <Icon className="size-8" strokeWidth={1.5} />
              </span>
            ) : null}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
