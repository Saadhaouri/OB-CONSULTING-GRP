"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { pick, type Dictionary, type Locale } from "@/content/i18n";
import { stats, type Stat } from "@/content/stats";

/** Digits per column strip: two full turns (0–9, 0–9) plus the landing turn. */
const STRIP = 30;

/** Rolling digits: each column spins from 0 to its digit, left to right. */
function Odometer({ value, run }: { value: number; run: boolean }) {
  const digits = String(value).split("").map(Number);
  return (
    <span aria-hidden="true" className="inline-flex overflow-hidden leading-none">
      {digits.map((d, i) => (
        <span key={i} className="relative inline-block h-[1em] w-[0.72em] overflow-hidden">
          <span
            className="absolute inset-x-0 top-0 flex flex-col items-center transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              // Two full turns before landing, so even small numbers roll.
              transform: `translateY(-${run ? ((20 + d) * 100) / STRIP : 0}%)`,
              transitionDelay: `${i * 120}ms`,
            }}
          >
            {Array.from({ length: STRIP }, (_, k) => (
              <span key={k} className="block h-[1em]">
                {k % 10}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

function Counter({ stat, locale, note }: { stat: Stat; locale: Locale; note: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduced = useReducedMotion();
  const [run, setRun] = useState(false);

  // Start on the next frame so the transition runs from 0.
  useEffect(() => {
    if (!inView) return;
    const f = requestAnimationFrame(() => setRun(true));
    return () => cancelAnimationFrame(f);
  }, [inView]);

  return (
    <div ref={ref} className="relative px-1 py-8 sm:px-6">
      <dt className="order-2 mt-3 max-w-[18ch] text-[0.98rem] leading-snug text-mist">
        {pick(stat.label, locale)}
        {stat.placeholder ? (
          <span className="mt-3 block w-fit rounded-full border border-dashed border-signal/50 px-2.5 py-0.5 text-[0.75rem] text-signal-soft">
            {note}
          </span>
        ) : null}
      </dt>
      <dd className="order-1 flex items-baseline font-display text-[clamp(2.6rem,1.6rem+3.5vw,4.2rem)] leading-none font-medium tracking-[-0.04em] text-snow tabular-nums">
        {reduced ? <span aria-hidden="true">{stat.value}</span> : <Odometer value={stat.value} run={run} />}
        <span className="sr-only">{stat.value}</span>
        {stat.suffix ? <span className="text-signal">{stat.suffix}</span> : null}
      </dd>
    </div>
  );
}

export function Stats({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return (
    <section aria-labelledby="stats-title" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="stats-title" className="sr-only">
          {dict.stats.title}
        </h2>
        <dl className="grid grid-cols-2 divide-line border-y border-line lg:grid-cols-4 lg:divide-x [&>div]:flex [&>div]:flex-col">
          {stats.map((s) => (
            <Counter key={s.id} stat={s} locale={locale} note={dict.stats.placeholderNote} />
          ))}
        </dl>
      </div>
    </section>
  );
}
