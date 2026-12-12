"use client";

/**
 * "Before": a pinned fly-through. Scrolling moves the camera through the
 * clutter most teams live with (five copies of one file that disagree, email
 * threads, lock warnings, sticky notes) while three short statements take
 * turns in the middle. It hands over to "How we work". CSS 3D only.
 * Phones and reduced motion get the statements and a few flat cards.
 */
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useRef, useState } from "react";
import { CHAOS, ChaosCard } from "@/components/problem/chaos-cards";
import type { Dictionary } from "@/content/i18n";
import { useMediaQuery } from "@/hooks/use-media";
import { cn } from "@/lib/utils";

/** How far the camera travels (px of depth) across the whole scene. */
const TRAVEL = 2900;
const OUTRO_AT = 0.8;

function FlyingCard({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const c = CHAOS[index];
  const rel = useTransform(progress, (p) => c.z + p * TRAVEL);
  const transform = useTransform(
    rel,
    (z) => `translate(-50%, -50%) translate3d(${c.x}px, ${c.y}px, ${z}px) rotateY(${c.ry}deg) rotateZ(${c.rz}deg)`,
  );
  // Fade in from the fog, fade out just before it would hit the camera.
  const opacity = useTransform(rel, [-2100, -1500, 200, 520], [0, 1, 1, 0]);
  return (
    <motion.div className="absolute top-1/2 left-1/2 will-change-transform" style={{ transform, opacity }}>
      <div className="chaos-float" style={{ animationDelay: `${-index * 0.7}s` }}>
        <ChaosCard item={c.item} />
      </div>
    </motion.div>
  );
}

function Pinned({ dict }: { dict: Dictionary }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [line, setLine] = useState(0);
  const [outro, setOutro] = useState(false);
  const lines = dict.problem.lines;

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setLine(Math.min(lines.length - 1, Math.floor((p / OUTRO_AT) * lines.length)));
    setOutro(p >= OUTRO_AT);
  });

  return (
    <section ref={ref} id="problem" aria-labelledby="problem-title" className="relative h-[320vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* Space */}
        <div aria-hidden="true" className="absolute inset-0" style={{ perspective: 900, perspectiveOrigin: "50% 45%" }}>
          <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
            {CHAOS.map((_, i) => (
              <FlyingCard key={i} index={i} progress={scrollYProgress} />
            ))}
          </div>
        </div>
        {/* Keep the middle readable */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 h-[52vh] w-[min(900px,90vw)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(7,12,26,0.92),rgba(7,12,26,0.6)_60%,transparent)]"
        />
        <div className="absolute inset-x-0 top-0 h-32 bg-[linear-gradient(180deg,#070c1a,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(0deg,#070c1a,transparent)]" />

        {/* Copy */}
        <div className="relative flex h-full flex-col items-center justify-center px-5 pt-12 text-center">
          <p className="mb-4 font-mono text-[0.8rem] tracking-wide text-ember uppercase">{dict.problem.eyebrow}</p>
          <h2 id="problem-title" className="sr-only">
            {dict.problem.title}
          </h2>
          <ol className="relative grid w-full max-w-[18ch] text-[clamp(2.2rem,1rem+4.4vw,5rem)] leading-[1.02] font-medium tracking-[-0.04em]">
            {lines.map((l, i) => (
              <li
                key={l}
                aria-current={!outro && i === line ? "true" : undefined}
                className={cn(
                  "col-start-1 row-start-1 font-display text-snow transition-[opacity,transform,filter] duration-700",
                  !outro && i === line ? "translate-y-0 opacity-100 blur-0" : i < line || outro ? "-translate-y-6 opacity-0 blur-sm" : "translate-y-6 opacity-0 blur-sm",
                )}
              >
                {l}
              </li>
            ))}
            <li
              aria-hidden={!outro}
              className={cn(
                "col-start-1 row-start-1 font-display transition-[opacity,transform] duration-700",
                outro ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
              )}
            >
              <span className="text-gradient-signal">{dict.problem.outro}</span>
            </li>
          </ol>
          <div
            aria-hidden="true"
            className={cn("mt-10 flex gap-2 transition-opacity duration-500", outro ? "opacity-0" : "opacity-100")}
          >
            {lines.map((_, i) => (
              <span key={i} className={cn("h-1 w-8 rounded-full transition-colors duration-500", i <= line ? "bg-ember" : "bg-line-strong")} />
            ))}
          </div>
          <ArrowDown
            aria-hidden="true"
            className={cn("mt-6 size-5 text-signal transition-opacity duration-500", outro ? "animate-bounce opacity-100" : "opacity-0")}
          />
        </div>
      </div>
    </section>
  );
}

function Static({ dict }: { dict: Dictionary }) {
  const picks = [0, 3, 4, 8];
  return (
    <section id="problem" aria-labelledby="problem-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="mb-4 font-mono text-[0.8rem] tracking-wide text-ember uppercase">{dict.problem.eyebrow}</p>
        <h2 id="problem-title" className="sr-only">
          {dict.problem.title}
        </h2>
        <ul className="space-y-2 font-display text-[clamp(1.7rem,1rem+3vw,3rem)] leading-[1.08] font-medium tracking-[-0.03em] text-snow">
          {dict.problem.lines.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
        <div aria-hidden="true" className="mt-10 flex flex-wrap items-start gap-4 [&>*]:max-w-full">
          {picks.map((i) => (
            <div key={i} style={{ transform: `rotate(${CHAOS[i].rz}deg)` }}>
              <ChaosCard item={CHAOS[i].item} />
            </div>
          ))}
        </div>
        <p className="mt-10 font-display text-[clamp(1.3rem,1rem+1.2vw,1.8rem)] tracking-[-0.02em]">
          <span className="text-gradient-signal">{dict.problem.outro}</span>
        </p>
      </div>
    </section>
  );
}

export function Problem({ dict }: { dict: Dictionary }) {
  const wide = useMediaQuery("(min-width: 900px)", false);
  const reduced = useReducedMotion();
  return wide && !reduced ? <Pinned dict={dict} /> : <Static dict={dict} />;
}
