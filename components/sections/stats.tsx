"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { pick, type Dictionary, type Locale } from "@/content/i18n";
import { stats, type Stat } from "@/content/stats";

function Counter({ stat, locale, note }: { stat: Stat; locale: Locale; note: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduced = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setValue(stat.value);
      return;
    }
    const controls = animate(0, stat.value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduced, stat.value]);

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
        <span aria-hidden="true">{value}</span>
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
