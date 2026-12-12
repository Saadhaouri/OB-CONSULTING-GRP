"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useRef, useState } from "react";
import { BuildScreen } from "@/components/process/build-screen";
import { ScrollLattice } from "@/components/process/lattice";
import { STEP_COUNT, stepAt } from "@/components/process/timeline";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { pick, type Dictionary, type Locale } from "@/content/i18n";
import { processSteps } from "@/content/process";
import { useMediaQuery } from "@/hooks/use-media";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "How we work". On wide screens it is a pinned scroll scene: one screen is
 * rebuilt step by step (notes → mockups → working app → team using it) while a
 * zellige lattice fills in behind it. Phones and reduced motion get the static list.
 */
export function Process({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const wide = useMediaQuery("(min-width: 900px)", false);
  const reduced = useReducedMotion();
  return wide && !reduced ? <ProcessPinned dict={dict} locale={locale} /> : <ProcessStatic dict={dict} locale={locale} />;
}

/* ---------- pinned scene (desktop) ---------- */

function ProcessPinned({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const track = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });

  useMotionValueEvent(scrollYProgress, "change", (p) => setStep(stepAt(p)));

  const active = processSteps[step];

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-title"
      className="relative h-[420vh] scroll-mt-0"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* Lattice, faded so it never competes with the copy */}
        <div
          className="absolute inset-0"
          style={{
            maskImage: "radial-gradient(75% 85% at 68% 60%, #000 25%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(75% 85% at 68% 60%, #000 25%, transparent 80%)",
          }}
        >
          <ScrollLattice progress={scrollYProgress} speed={1.04} />
        </div>
        <div className="absolute inset-x-0 top-0 h-32 bg-[linear-gradient(180deg,#070c1a,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(0deg,#070c1a,transparent)]" />

        <div className="relative mx-auto grid h-full max-w-7xl grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-center gap-12 px-8 pt-20 xl:gap-16">
          {/* Copy */}
          <div className="max-w-[30rem]">
            <h2
              id="process-title"
              className="text-[clamp(1.75rem,1.2rem+2.2vw,2.9rem)] leading-[1.08] font-medium tracking-[-0.02em] text-snow"
            >
              {dict.process.title}
            </h2>
            <p className="mt-4 max-w-[46ch] leading-relaxed text-mist">{dict.process.intro}</p>

            {/* Big step counter: 01 / 04 */}
            <div className="mt-10 flex items-end gap-3 font-display" aria-hidden="true">
              <span className="relative block h-[clamp(4rem,2rem+5vw,6.5rem)] overflow-hidden leading-none">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={step}
                    className="text-gradient-signal block text-[clamp(4rem,2rem+5vw,6.5rem)] leading-none font-medium tracking-[-0.05em]"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {pad(step + 1)}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="pb-2 text-xl text-mist/70">/ {pad(STEP_COUNT)}</span>
            </div>

            {/* Steps: the active one expands */}
            <div className="relative mt-8 grid grid-cols-[2px_1fr] gap-6">
              <div className="relative rounded-full bg-line-strong" aria-hidden="true">
                <motion.div className="absolute inset-0 origin-top rounded-full bg-signal" style={{ scaleY: track }} />
              </div>
              <ol aria-label={dict.process.progressLabel} className="space-y-1">
                {processSteps.map((s, i) => {
                  const on = i === step;
                  return (
                    <li key={s.id} aria-current={on ? "step" : undefined}>
                      <h3
                        className={cn(
                          "py-1.5 font-display text-[clamp(1.05rem,0.7rem+0.9vw,1.4rem)] leading-tight tracking-[-0.02em] transition-colors duration-500",
                          on ? "text-snow" : i < step ? "text-mist" : "text-mist/50",
                        )}
                      >
                        <span className="sr-only">
                          {dict.process.stepLabel} {i + 1}:{" "}
                        </span>
                        {pick(s.title, locale)}
                      </h3>
                      <div
                        className={cn(
                          "grid transition-[grid-template-rows,opacity] duration-500",
                          on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                        )}
                      >
                        <div className="overflow-hidden">
                          <p className="pt-1 pb-3 leading-relaxed text-mist">{pick(s.description, locale)}</p>
                          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-[0.85rem] text-snow/85">
                            <span className="size-1.5 rounded-full bg-tile" aria-hidden="true" />
                            <span className="text-mist">{dict.process.deliverableLabel}:</span> {pick(s.deliverable, locale)}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
            {/* Announce step changes to screen readers */}
            <p className="sr-only" aria-live="polite">
              {dict.process.stepLabel} {step + 1}: {pick(active.title, locale)}
            </p>
          </div>

          {/* Screen */}
          <div className="relative">
            <div className="absolute -inset-10 rounded-[2rem] bg-[radial-gradient(closest-side,rgba(255,178,36,0.12),transparent)]" aria-hidden="true" />
            <BuildScreen progress={scrollYProgress} step={step} labels={dict.process.screen} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- static list (phones, reduced motion) ---------- */

function ProcessStatic({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section id="process" aria-labelledby="process-title" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="process-title" title={dict.process.title} intro={dict.process.intro} />

        <div ref={ref} className="relative mt-16">
          {/* Track: vertical on mobile, horizontal on desktop; fills as you scroll */}
          <div aria-hidden="true" className="absolute top-0 bottom-0 left-[19px] w-px bg-line-strong lg:top-[19px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto">
            <motion.div
              className="h-full w-full origin-top bg-signal lg:hidden"
              style={reduced ? undefined : { scaleY: progress }}
            />
            <motion.div
              className="hidden h-full w-full origin-left bg-signal lg:block"
              style={reduced ? undefined : { scaleX: progress }}
            />
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((step, i) => (
              <Reveal as="li" key={step.id} delay={i * 0.08} className="relative grid grid-cols-[40px_1fr] gap-5 lg:block">
                <span className="relative z-10 flex size-10 items-center justify-center rounded-full border border-signal/60 bg-ink font-display text-[0.95rem] text-signal shadow-[0_0_0_6px_#070c1a]">
                  {i + 1}
                </span>
                <div className="lg:mt-8 lg:pr-6">
                  <h3 className="text-[1.3rem] font-medium tracking-[-0.02em] text-snow">{pick(step.title, locale)}</h3>
                  <p className="mt-3 max-w-[40ch] leading-relaxed text-mist">{pick(step.description, locale)}</p>
                  <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-[0.85rem] text-snow/85">
                    <span className="size-1.5 rounded-full bg-tile" aria-hidden="true" />
                    {pick(step.deliverable, locale)}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
