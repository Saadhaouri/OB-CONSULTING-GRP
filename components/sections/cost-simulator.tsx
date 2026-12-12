"use client";

import { animate, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { localeTag, type Dictionary, type Locale } from "@/content/i18n";
import { PREFILL_EVENT, type PrefillDetail } from "@/lib/contact-prefill";
import { cn } from "@/lib/utils";

/**
 * "How much does manual work cost you?"
 * Every figure comes from the visitor's own inputs. The defaults are example
 * values the visitor is told to adjust, not statistics about clients.
 */

const WEEKS = 45;
const HOURS_PER_DAY = 7;

type Currency = "EUR" | "MAD";
const RATE: Record<Currency, { min: number; max: number; step: number; initial: number }> = {
  EUR: { min: 15, max: 150, step: 5, initial: 35 },
  MAD: { min: 50, max: 600, step: 10, initial: 150 },
};

const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));

/** Counts from the previous value to the new one. Plain text when motion is reduced. */
function AnimatedNumber({ value, format }: { value: number; format: (n: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const from = useRef(value);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      el.textContent = format(value);
      from.current = value;
      return;
    }
    const controls = animate(from.current, value, {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        el.textContent = format(v);
        from.current = v;
      },
    });
    return () => controls.stop();
  }, [value, format, reduced]);

  return <span ref={ref}>{format(value)}</span>;
}

function Slider({
  label,
  hint,
  unit,
  value,
  min,
  max,
  step,
  onChange,
  format = String,
}: {
  label: string;
  hint?: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format?: (n: number) => string;
}) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const clamp = (n: number) => Math.min(max, Math.max(min, Math.round(n / step) * step));
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className="py-6 first:pt-0 last:pb-0">
      <div className="flex items-end justify-between gap-4">
        <label htmlFor={`${id}-range`} className="text-[0.95rem] leading-snug font-medium text-snow">
          {label}
        </label>
        <span className="flex shrink-0 items-baseline gap-1.5">
          <input
            aria-label={`${label} (${unit})`}
            type="number"
            inputMode="numeric"
            min={min}
            max={max}
            step={step}
            value={draft ?? value}
            onChange={(e) => {
              setDraft(e.target.value);
              const n = Number(e.target.value);
              if (e.target.value !== "" && Number.isFinite(n) && n >= min && n <= max) onChange(clamp(n));
            }}
            onBlur={() => {
              if (draft !== null) {
                const n = Number(draft);
                onChange(Number.isFinite(n) && draft !== "" ? clamp(n) : value);
                setDraft(null);
              }
            }}
            className="cost-num w-20 rounded-lg border border-line-strong bg-ink-2/70 px-2 py-1 text-right font-mono text-[0.95rem] text-snow tabular-nums outline-none focus-visible:border-signal focus-visible:ring-2 focus-visible:ring-signal/25"
          />
          <span className="text-sm text-mist">{unit}</span>
        </span>
      </div>
      <input
        id={`${id}-range`}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={`${format(value)} ${unit}`}
        aria-describedby={hint ? `${id}-hint` : undefined}
        onChange={(e) => {
          setDraft(null);
          onChange(Number(e.target.value));
        }}
        className="cost-range mt-4 w-full"
        style={{ "--fill": `${pct}%` } as React.CSSProperties}
      />
      {hint ? (
        <p id={`${id}-hint`} className="mt-2 text-sm text-mist">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function CostSimulator({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const t = dict.cost;
  const tag = localeTag[locale];
  const [people, setPeople] = useState(3);
  const [hours, setHours] = useState(6);
  const [currency, setCurrency] = useState<Currency>("EUR");
  const [rate, setRate] = useState(RATE.EUR.initial);
  const [automation, setAutomation] = useState(60);

  const fmt = useMemo(() => {
    const money = new Intl.NumberFormat(tag, { style: "currency", currency, maximumFractionDigits: 0 });
    const num = new Intl.NumberFormat(tag, { maximumFractionDigits: 0 });
    return { money: (n: number) => money.format(Math.round(n)), num: (n: number) => num.format(Math.round(n)) };
  }, [tag, currency]);

  const totalHours = people * hours * WEEKS;
  const cost = totalHours * rate;
  const saved = cost * (automation / 100);
  const days = totalHours / HOURS_PER_DAY;

  const switchCurrency = (c: Currency) => {
    if (c === currency) return;
    setCurrency(c);
    setRate(RATE[c].initial);
  };

  const vars = {
    people,
    hours,
    total: fmt.num(totalHours),
    cost: fmt.money(cost),
    pct: automation,
    saved: fmt.money(saved),
  };

  // Announce the result once the visitor stops moving a slider, not on every step.
  const summary = fill(t.summary, vars);
  const [announced, setAnnounced] = useState(summary);
  useEffect(() => {
    const id = setTimeout(() => setAnnounced(summary), 800);
    return () => clearTimeout(id);
  }, [summary]);

  const prefill = () => {
    const detail: PrefillDetail = { message: fill(t.prefill, vars), service: "business-software" };
    window.dispatchEvent(new CustomEvent<PrefillDetail>(PREFILL_EVENT, { detail }));
  };

  const r = RATE[currency];

  return (
    <section id="cost" aria-labelledby="cost-title" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-[0.78rem] tracking-[0.2em] text-signal uppercase">{t.eyebrow}</p>
        </Reveal>
        <SectionHeading id="cost-title" title={t.title} intro={t.intro} className="mt-4" />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          {/* Inputs */}
          <Reveal className="glass rounded-3xl p-6 sm:p-8">
            <div className="divide-y divide-line">
              <Slider label={t.people} unit={t.peopleUnit} value={people} min={1} max={50} step={1} onChange={setPeople} />
              <Slider label={t.hours} unit={t.hoursUnit} value={hours} min={1} max={40} step={1} onChange={setHours} />
              <div className="py-6">
                <fieldset>
                  <legend className="sr-only">{t.currency}</legend>
                  <div className="flex justify-end">
                    <div className="inline-flex rounded-full border border-line-strong p-1" role="radiogroup" aria-label={t.currency}>
                      {(["EUR", "MAD"] as const).map((c) => (
                        <button
                          key={c}
                          type="button"
                          role="radio"
                          aria-checked={currency === c}
                          onClick={() => switchCurrency(c)}
                          className={cn(
                            "rounded-full px-3.5 py-1 font-mono text-[0.8rem] transition-colors",
                            currency === c ? "bg-signal text-ink" : "text-mist hover:text-snow",
                          )}
                        >
                          {c === "EUR" ? "€ EUR" : "MAD"}
                        </button>
                      ))}
                    </div>
                  </div>
                </fieldset>
                <Slider
                  label={t.rate}
                  hint={t.rateHint}
                  unit={currency === "EUR" ? "€ / h" : "MAD / h"}
                  value={rate}
                  min={r.min}
                  max={r.max}
                  step={r.step}
                  onChange={setRate}
                />
              </div>
              <Slider
                label={t.automation}
                hint={t.automationHint}
                unit="%"
                value={automation}
                min={0}
                max={100}
                step={5}
                onChange={setAutomation}
              />
            </div>
          </Reveal>

          {/* Result */}
          <Reveal delay={0.08} className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative overflow-hidden rounded-3xl border border-signal/25 bg-gradient-to-b from-panel to-ink-2 p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-signal/10 blur-3xl"
              />
              <p className="relative text-sm text-mist">{t.resultLabel}</p>
              <p className="relative mt-3 font-display text-[clamp(2.4rem,1.6rem+3.4vw,4.2rem)] leading-none font-medium tracking-[-0.03em] text-signal tabular-nums">
                <AnimatedNumber value={cost} format={fmt.money} />
              </p>

              <dl className="relative mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-line bg-white/[0.02] p-4">
                  <dt className="text-sm text-mist">{t.hoursYear}</dt>
                  <dd className="mt-1 font-display text-2xl text-snow tabular-nums">
                    <AnimatedNumber value={totalHours} format={fmt.num} />
                  </dd>
                </div>
                <div className="rounded-2xl border border-line bg-white/[0.02] p-4">
                  <dt className="text-sm text-mist">{t.days}</dt>
                  <dd className="mt-1 font-display text-2xl text-snow tabular-nums">
                    ≈ <AnimatedNumber value={days} format={fmt.num} />
                  </dd>
                </div>
              </dl>

              {/* Split bar: what a tool could remove vs what stays manual */}
              <div className="relative mt-8" aria-hidden="true">
                <div className="flex h-3 overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className="h-full rounded-l-full bg-tile transition-[width] duration-500 ease-out motion-reduce:transition-none"
                    style={{ width: `${automation}%` }}
                  />
                  <div className="h-full flex-1 bg-[repeating-linear-gradient(135deg,rgb(255_122_102/0.45)_0_6px,rgb(255_122_102/0.18)_6px_12px)]" />
                </div>
              </div>
              <dl className="relative mt-4 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="flex items-center gap-2 text-mist">
                    <span className="size-2.5 rounded-full bg-tile" aria-hidden="true" />
                    {t.recoverable}
                  </dt>
                  <dd className="mt-1 font-mono text-base text-snow tabular-nums">
                    <AnimatedNumber value={saved} format={fmt.money} />
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-2 text-mist">
                    <span className="size-2.5 rounded-full bg-ember/70" aria-hidden="true" />
                    {t.remaining}
                  </dt>
                  <dd className="mt-1 font-mono text-base text-snow tabular-nums">
                    <AnimatedNumber value={cost - saved} format={fmt.money} />
                  </dd>
                </div>
              </dl>

              {/* One readable sentence for screen readers, announced after changes settle. */}
              <p className="sr-only" aria-live="polite">
                {announced}
              </p>

              <a
                href="#contact-form"
                onClick={prefill}
                className="group relative mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-signal px-6 font-semibold text-ink transition-colors hover:bg-signal-soft sm:w-auto"
              >
                {t.cta}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" aria-hidden="true" />
              </a>
              <p className="relative mt-5 text-[0.82rem] leading-relaxed text-mist">
                {fill(t.basis, { weeks: WEEKS })} {t.disclaimer}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
