"use client";

/**
 * Opening scene (about 2.5 s, once per tab session):
 *  1. an amber line draws the zellige star of the mark (square, then diamond)
 *  2. four echoes ripple out, like the first tiles of a lattice
 *  3. the amber "bit" comes down on a thin cable, like a crane setting a
 *     block, and the cable pulls back up
 *  4. the name comes in, then the mark flies into its place in the header
 *     while the curtain fades.
 * Any key, click or wheel skips it. It is server-rendered so there is no flash
 * of the page before it; a CSS failsafe hides it if scripts never run.
 */
import { motion, useAnimate } from "framer-motion";
import { useEffect, useState } from "react";
import { INTRO_SEEN_ATTR, INTRO_STORAGE_KEY, markIntroDone } from "./intro-store";

const EASE = [0.65, 0, 0.35, 1] as const;
const OUT = [0.22, 1, 0.36, 1] as const;

function finishFlags() {
  document.documentElement.setAttribute(INTRO_SEEN_ATTR, "");
  try {
    sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
  } catch {
    /* storage can be blocked; the intro just plays again next time */
  }
}
export function LogoIntro({ name }: { name: string }) {
  const [scope, run] = useAnimate();
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (document.documentElement.hasAttribute(INTRO_SEEN_ATTR)) {
      markIntroDone();
      setGone(true);
      return;
    }

    let cancelled = false;
    let skipping = false;

    const events = ["keydown", "pointerdown", "wheel", "touchmove"] as const;
    const detach = () => events.forEach((e) => window.removeEventListener(e, skip));

    const flyToHeader = async (fast: boolean) => {
      if (!scope.current) return;
      skipping = true;
      detach();
      const target = document.querySelector<SVGElement>("[data-logo-mark]");
      const mark = (scope.current as HTMLElement | null)?.querySelector<HTMLElement>("[data-intro-mark]");
      markIntroDone();
      const d = fast ? 0.35 : 0.85;
      const fades = [
        run("[data-intro-curtain]", { opacity: 0 }, { duration: d, ease: OUT }),
        run("[data-intro-name]", { opacity: 0, y: -8 }, { duration: d * 0.6, ease: OUT }),
      ];
      if (target && mark) {
        const a = mark.getBoundingClientRect();
        const b = target.getBoundingClientRect();
        fades.push(
          run(
            mark,
            {
              x: b.left + b.width / 2 - (a.left + a.width / 2),
              y: b.top + b.height / 2 - (a.top + a.height / 2),
              scale: b.width / a.width,
            },
            { duration: d, ease: EASE },
          ),
        );
      }
      await Promise.all(fades);
      finishFlags();
      setGone(true);
    };

    const play = async () => {
      await run("[data-intro-square]", { pathLength: 1, opacity: 1 }, { duration: 0.6, ease: EASE });
      if (cancelled || skipping) return;
      await run("[data-intro-diamond]", { pathLength: 1, opacity: 1 }, { duration: 0.5, ease: EASE });
      if (cancelled || skipping) return;
      run("[data-intro-echo]", { opacity: [0, 0.6, 0], scale: [0.6, 1.9] }, { duration: 0.9, ease: OUT });
      run("[data-intro-cable]", { scaleY: 1 }, { duration: 0.45, ease: EASE });
      await run("[data-intro-bit]", { y: 0, opacity: 1 }, { duration: 0.55, ease: [0.34, 1.56, 0.64, 1] });
      if (cancelled || skipping) return;
      run("[data-intro-cable]", { scaleY: 0 }, { duration: 0.35, ease: EASE });
      await run("[data-intro-name]", { opacity: 1, y: 0 }, { duration: 0.45, ease: OUT });
      if (cancelled || skipping) return;
      await new Promise((r) => setTimeout(r, 260));
      if (cancelled || skipping) return;
      await flyToHeader(false);
    };

    function skip() {
      if (skipping || cancelled || !scope.current) return;
      skipping = true;
      // Snap the drawing to its end state, then leave quickly.
      run("[data-intro-square], [data-intro-diamond]", { pathLength: 1, opacity: 1 }, { duration: 0.15 });
      run("[data-intro-bit]", { y: 0, opacity: 1 }, { duration: 0.15 });
      run("[data-intro-cable]", { scaleY: 0 }, { duration: 0.1 });
      void flyToHeader(true);
    }

    const opts = { passive: true, once: true } as const;
    events.forEach((e) => window.addEventListener(e, skip, opts));
    void play();

    return () => {
      cancelled = true;
      detach();
    };
  }, [run, scope]);

  // Safety net: never leave the curtain up if something above throws.
  useEffect(() => {
    const t = setTimeout(() => {
      markIntroDone();
      finishFlags();
      setGone(true);
    }, 6000);
    return () => clearTimeout(t);
  }, []);

  if (gone) return null;

  return (
    <div ref={scope} aria-hidden="true" className="intro-overlay pointer-events-none fixed inset-0 z-[60]">
      <div data-intro-curtain className="absolute inset-0 bg-ink" />
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {/* Cable (comes from the top edge to the centre of the mark) */}
        <motion.div
          data-intro-cable
          className="absolute top-0 left-1/2 h-[calc(50%-1.25rem)] w-px origin-top -translate-x-1/2 bg-signal/70"
          initial={{ scaleY: 0 }}
        />
        <div data-intro-mark className="relative size-40">
          {/* Echoes */}
          {[0, 1, 2, 3].map((i) => (
            <motion.svg
              key={i}
              data-intro-echo
              viewBox="0 0 32 32"
              fill="none"
              className="absolute inset-0 size-full text-signal"
              style={{ x: `${(i % 2 ? 1 : -1) * 60}%`, y: `${(i < 2 ? -1 : 1) * 60}%` }}
              initial={{ opacity: 0, scale: 0.6 }}
            >
              <rect x="7.5" y="7.5" width="17" height="17" stroke="currentColor" strokeWidth="0.8" />
              <path d="M16 4 28 16 16 28 4 16Z" stroke="currentColor" strokeWidth="0.8" />
            </motion.svg>
          ))}
          <svg viewBox="0 0 32 32" fill="none" className="relative size-full overflow-visible">
            <motion.path
              data-intro-square
              d="M7.5 7.5H24.5V24.5H7.5Z"
              stroke="#eaf0f8"
              strokeWidth="1.2"
              initial={{ pathLength: 0, opacity: 0 }}
            />
            <motion.path
              data-intro-diamond
              d="M16 4 28 16 16 28 4 16Z"
              stroke="#eaf0f8"
              strokeWidth="1.2"
              initial={{ pathLength: 0, opacity: 0 }}
            />
            <motion.rect
              data-intro-bit
              x="13"
              y="13"
              width="6"
              height="6"
              fill="#ffb224"
              style={{ filter: "drop-shadow(0 0 3px rgba(255,178,36,0.8))" }}
              initial={{ y: -40, opacity: 0 }}
            />
          </svg>
        </div>
        <motion.p
          data-intro-name
          className="mt-8 font-display text-[clamp(1.1rem,0.8rem+1vw,1.6rem)] font-medium tracking-tight text-snow"
          initial={{ opacity: 0, y: 10 }}
        >
          {name}
        </motion.p>
      </div>
    </div>
  );
}
