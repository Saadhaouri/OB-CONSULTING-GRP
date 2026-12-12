"use client";

/**
 * Closing scene above the contact form. While it is pinned, the zellige
 * lattice from "How we work" builds up to the last tile, the headline lights
 * up word by word, and once the wall is complete every tile glows and the
 * calls to action come in. Phones and reduced motion get the finished state.
 */
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { useRef, useState } from "react";
import { BuildLattice, ScrollLattice, LATTICE_TILES } from "@/components/process/lattice";
import { buttonVariants } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import type { Dictionary } from "@/content/i18n";
import { site } from "@/content/site";
import { useMediaQuery } from "@/hooks/use-media";
import { cn } from "@/lib/utils";

const LATTICE_SPEED = 1.25; // wall is complete at p = 0.8
const GLOW_AT = 0.8;
const WORDS_FROM = 0.08;
const WORDS_TO = 0.62;

function Word({ word, i, n, progress }: { word: string; i: number; n: number; progress: MotionValue<number> }) {
  const step = (WORDS_TO - WORDS_FROM) / n;
  const a = WORDS_FROM + i * step;
  const opacity = useTransform(progress, [a, a + step * 1.4], [0.14, 1]);
  const y = useTransform(progress, [a, a + step * 1.4], [10, 0]);
  return (
    <>
      <motion.span className="inline-block" style={{ opacity, y }}>
        {word}
      </motion.span>
      {/* The space sits outside the inline-block, or it collapses. */}
      {i < n - 1 ? " " : null}
    </>
  );
}

function Headline({ text, progress }: { text: string; progress?: MotionValue<number> }) {
  const words = text.split(" ");
  return (
    <h2
      id="contact-title"
      className="mx-auto max-w-[16ch] text-[clamp(2.4rem,1rem+5.2vw,6rem)] leading-[1] font-medium tracking-[-0.045em] text-snow"
    >
      {progress ? (
        <>
          <span className="sr-only">{text}</span>
          <span aria-hidden="true">
            {words.map((w, i) => (
              <Word key={i} word={w} i={i} n={words.length} progress={progress} />
            ))}
          </span>
        </>
      ) : (
        text
      )}
    </h2>
  );
}

function Ctas({ dict, shown }: { dict: Dictionary; shown: boolean }) {
  return (
    <div
      className={cn(
        "mt-10 flex flex-wrap items-center justify-center gap-3 transition-[opacity,transform] duration-700",
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
      // Hidden CTAs stay out of the tab order until they appear.
      inert={!shown}
    >
      <Magnetic>
        <a
          href="#contact-form"
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-12 gap-2 rounded-full px-6 text-[0.95rem] font-semibold shadow-[0_0_0_1px_rgba(255,178,36,0.4),0_10px_40px_-10px_rgba(255,178,36,0.7)] hover:bg-signal-soft",
          )}
        >
          {dict.contact.toForm}
          <ArrowDown className="size-4" aria-hidden="true" />
        </a>
      </Magnetic>
      <Magnetic>
        <a
          href={`mailto:${site.email}`}
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-12 gap-2 rounded-full border-line-strong bg-white/[0.03] px-6 text-[0.95rem] text-snow hover:border-signal/60 hover:bg-white/[0.06]",
          )}
        >
          <Mail className="size-4" aria-hidden="true" />
          {site.email}
        </a>
      </Magnetic>
    </div>
  );
}

const latticeMask = {
  maskImage: "radial-gradient(80% 90% at 50% 70%, #000 30%, transparent 85%)",
  WebkitMaskImage: "radial-gradient(80% 90% at 50% 70%, #000 30%, transparent 85%)",
};

function Intro({ dict }: { dict: Dictionary }) {
  return <p className="mb-5 font-mono text-[0.8rem] tracking-wide text-signal uppercase">{dict.contact.eyebrow}</p>;
}

function FinalePinned({ dict }: { dict: Dictionary }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [done, setDone] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (p) => setDone(p >= GLOW_AT));
  const bloom = useTransform(scrollYProgress, [GLOW_AT - 0.1, GLOW_AT + 0.05], [0, 1]);

  return (
    <div ref={ref} className="relative h-[260vh]">
      <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden">
        <div className="absolute inset-0" style={latticeMask}>
          <ScrollLattice progress={scrollYProgress} speed={LATTICE_SPEED} glowAt={GLOW_AT} />
        </div>
        <motion.div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 size-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,178,36,0.22),transparent)]"
          style={{ opacity: bloom }}
        />
        <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,#070c1a,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(0deg,#070c1a,transparent)]" />

        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 h-[62vh] w-[min(980px,92vw)] -translate-x-1/2 -translate-y-[44%] bg-[radial-gradient(closest-side,rgba(7,12,26,0.88),rgba(7,12,26,0.55)_60%,transparent)]"
        />
        <div className="relative px-5 pt-16 text-center">
          <Intro dict={dict} />
          <Headline text={dict.contact.title} progress={scrollYProgress} />
          <p
            className={cn(
              "mx-auto mt-6 max-w-[52ch] text-[1.0625rem] leading-relaxed text-mist transition-opacity duration-700",
              done ? "opacity-100" : "opacity-0",
            )}
          >
            {dict.contact.intro}
          </p>
          <Ctas dict={dict} shown={done} />
        </div>
      </div>
    </div>
  );
}

function FinaleStatic({ dict }: { dict: Dictionary }) {
  return (
    <div className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 opacity-70" style={latticeMask}>
        <BuildLattice lit={LATTICE_TILES} glow />
      </div>
      <div className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,#070c1a,transparent)]" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(0deg,#070c1a,transparent)]" />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 h-[90%] w-[min(980px,100%)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(7,12,26,0.88),rgba(7,12,26,0.5)_60%,transparent)]"
      />
      <div className="relative px-5 text-center">
        <Intro dict={dict} />
        <Headline text={dict.contact.title} />
        <p className="mx-auto mt-6 max-w-[52ch] text-[1.0625rem] leading-relaxed text-mist">{dict.contact.intro}</p>
        <Ctas dict={dict} shown />
      </div>
    </div>
  );
}

export function ContactFinale({ dict }: { dict: Dictionary }) {
  const wide = useMediaQuery("(min-width: 900px)", false);
  const reduced = useReducedMotion();
  return wide && !reduced ? <FinalePinned dict={dict} /> : <FinaleStatic dict={dict} />;
}
