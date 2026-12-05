"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { pick, type Dictionary, type Locale } from "@/content/i18n";
import { processSteps } from "@/content/process";

export function Process({ dict, locale }: { dict: Dictionary; locale: Locale }) {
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
