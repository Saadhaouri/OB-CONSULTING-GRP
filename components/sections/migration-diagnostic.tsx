"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { baseSteps, levelFor, questions, type DiagnosticOption, type Level } from "@/content/diagnostic";
import { pick, type Dictionary, type Locale } from "@/content/i18n";
import { PREFILL_EVENT, type PrefillDetail } from "@/lib/contact-prefill";
import { cn } from "@/lib/utils";

const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));

const LEVELS: Level[] = ["low", "medium", "high"];
const levelTone: Record<Level, string> = { low: "bg-tile", medium: "bg-signal", high: "bg-ember" };
const levelText: Record<Level, string> = { low: "text-tile", medium: "text-signal", high: "text-ember" };

type Answers = Record<string, string>;

function chosen(answers: Answers) {
  return questions.flatMap((q) => {
    const o = q.options.find((opt) => opt.id === answers[q.id]);
    return o ? [{ q, o }] : [];
  });
}

/** Base steps with the answer-specific ones slotted in where they belong. */
function planSteps(picked: { o: DiagnosticOption }[], locale: Locale) {
  const seen = new Set<string>();
  const start: string[] = [];
  const middle: string[] = [];
  const late: string[] = [];
  for (const { o } of picked) {
    if (!o.step) continue;
    const text = pick(o.step, locale);
    if (seen.has(text)) continue;
    seen.add(text);
    (o.stepAt === "start" ? start : o.stepAt === "beforeSwitch" ? late : middle).push(text);
  }
  const [map, test, check, sw] = baseSteps.map((s) => pick(s.text, locale));
  return [...start, map, ...middle, test, check, ...late, sw];
}

export function MigrationDiagnostic({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const t = dict.diagnostic;
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [dir, setDir] = useState(1);
  // Set when the visitor moves on; the next question (or the result) takes focus as it mounts.
  const pendingFocus = useRef(false);
  const takeFocus = (el: HTMLElement | null) => {
    if (el && pendingFocus.current) {
      pendingFocus.current = false;
      el.focus({ preventScroll: true });
    }
  };
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const total = questions.length;
  const done = step >= total;
  const q = questions[Math.min(step, total - 1)];

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const go = (next: number) => {
    if (timer.current) clearTimeout(timer.current);
    pendingFocus.current = true;
    setDir(next > step ? 1 : -1);
    setStep(next);
  };

  const choose = (optionId: string, byPointer: boolean) => {
    setAnswers((a) => ({ ...a, [q.id]: optionId }));
    // A click moves on by itself; arrow keys only change the choice.
    if (byPointer) {
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => go(step + 1), 280);
    }
  };

  const picked = chosen(answers);
  const score = picked.reduce((s, { o }) => s + o.weight, 0);
  const level = levelFor(score);
  const heavy = picked.filter(({ o }) => o.weight > 0 && o.why).sort((a, b) => b.o.weight - a.o.weight);
  const steps = planSteps(picked, locale);

  const sendAnswers = () => {
    const lines = picked.map(({ q, o }) => `- ${pick(q.title, locale)} ${pick(o.label, locale)}`).join("\n");
    const detail: PrefillDetail = {
      message: fill(t.prefill, { answers: lines, level: t.levels[level] }),
      service: "data-migration",
    };
    window.dispatchEvent(new CustomEvent<PrefillDetail>(PREFILL_EVENT, { detail }));
  };

  const restart = () => {
    setAnswers({});
    go(0);
  };

  const slide = reduced
    ? { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 1 } }
    : {
        initial: { opacity: 0, x: 24 * dir },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -24 * dir },
      };

  return (
    <section id="diagnostic" aria-labelledby="diagnostic-title" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="font-mono text-[0.78rem] tracking-[0.2em] text-signal uppercase">{t.eyebrow}</p>
          </Reveal>
          <SectionHeading id="diagnostic-title" title={t.title} intro={t.intro} className="mt-4" />
          <Reveal delay={0.08}>
            <ul className="mt-8 space-y-3">
              {t.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-snow/90">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-tile/50 text-tile">
                    <Check className="size-3" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.05} className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
          {/* Progress */}
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-[0.8rem] whitespace-nowrap text-mist" aria-live="polite">
              {done ? t.resultEyebrow : fill(t.progress, { n: step + 1, total })}
            </p>
            <ol className="flex gap-1.5" aria-hidden="true">
              {questions.map((qq, i) => (
                <li
                  key={qq.id}
                  className={cn(
                    "h-1.5 w-6 rounded-full transition-colors duration-300 sm:w-8",
                    done || i < step ? "bg-signal" : i === step ? "bg-signal/50" : "bg-white/10",
                  )}
                />
              ))}
            </ol>
          </div>

          <div className="relative mt-8">
            <AnimatePresence mode="wait" initial={false} custom={dir}>
              {!done ? (
                <motion.fieldset
                  key={q.id}
                  {...slide}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="min-w-0"
                >
                  <legend
                    ref={takeFocus}
                    tabIndex={-1}
                    className="text-[clamp(1.3rem,1.05rem+1vw,1.75rem)] leading-snug font-medium tracking-[-0.02em] text-snow outline-none"
                  >
                    {pick(q.title, locale)}
                  </legend>
                  {q.hint ? <p className="mt-2 text-mist">{pick(q.hint, locale)}</p> : null}

                  <div className="mt-7 grid gap-3">
                    {q.options.map((o) => {
                      const checked = answers[q.id] === o.id;
                      return (
                        <label
                          key={o.id}
                          className={cn(
                            "group flex cursor-pointer items-center gap-4 rounded-2xl border px-5 py-4 transition-colors",
                            "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-signal/40",
                            checked
                              ? "border-signal/60 bg-signal/[0.08]"
                              : "border-line-strong bg-white/[0.02] hover:border-signal/35 hover:bg-white/[0.04]",
                          )}
                        >
                          <input
                            type="radio"
                            name={`diag-${q.id}`}
                            value={o.id}
                            checked={checked}
                            onChange={() => {}}
                            onClick={(e) => choose(o.id, e.detail > 0)}
                            className="peer sr-only"
                          />
                          {/* Zellige-diamond radio mark */}
                          <span
                            aria-hidden="true"
                            className={cn(
                              "flex size-5 shrink-0 rotate-45 items-center justify-center rounded-[3px] border transition-colors",
                              checked ? "border-signal" : "border-mist/50 group-hover:border-signal/60",
                            )}
                          >
                            <span className={cn("size-2 rounded-[1px] transition-transform", checked ? "scale-100 bg-signal" : "scale-0")} />
                          </span>
                          <span className={cn("leading-snug", checked ? "text-snow" : "text-snow/85")}>{pick(o.label, locale)}</span>
                        </label>
                      );
                    })}
                  </div>
                </motion.fieldset>
              ) : (
                <motion.div key="result" {...slide} transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}>
                  <h3
                    ref={takeFocus}
                    tabIndex={-1}
                    className={cn(
                      "font-display text-[clamp(1.7rem,1.2rem+1.8vw,2.5rem)] leading-tight font-medium tracking-[-0.02em] outline-none",
                      levelText[level],
                    )}
                  >
                    {t.levels[level]}
                  </h3>
                  <p className="mt-3 max-w-[52ch] leading-relaxed text-mist">{t.levelText[level]}</p>

                  {/* Three-step meter */}
                  <div className="mt-6">
                    <p className="text-sm text-mist">{t.meter}</p>
                    <div className="mt-2 grid grid-cols-3 gap-1.5" aria-hidden="true">
                      {LEVELS.map((l, i) => (
                        <span
                          key={l}
                          className={cn(
                            "h-2 rounded-full",
                            i <= LEVELS.indexOf(level) ? levelTone[level] : "bg-white/10",
                          )}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 grid gap-8 md:grid-cols-2">
                    <div>
                      <h4 className="font-sans text-sm font-semibold text-snow">{t.weighs}</h4>
                      {heavy.length ? (
                        <ul className="mt-3 space-y-3">
                          {heavy.map(({ q: qq, o }) => (
                            <li key={qq.id} className="flex gap-3 text-[0.95rem] leading-relaxed text-mist">
                              <span
                                aria-hidden="true"
                                className={cn("mt-2 size-2 shrink-0 rotate-45 rounded-[1px]", o.weight === 2 ? "bg-ember" : "bg-signal")}
                              />
                              {pick(o.why!, locale)}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-3 text-[0.95rem] leading-relaxed text-mist">{t.nothingHeavy}</p>
                      )}
                    </div>
                    <div>
                      <h4 className="font-sans text-sm font-semibold text-snow">{t.steps}</h4>
                      <ol className="mt-3 space-y-2.5">
                        {steps.map((s, i) => (
                          <li key={s} className="flex gap-3 text-[0.95rem] leading-relaxed text-snow/85">
                            <span className="font-mono text-[0.8rem] leading-[1.6rem] text-signal/80">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            {s}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
            {done ? (
              <>
                <button
                  type="button"
                  onClick={restart}
                  className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-mist transition-colors hover:text-snow"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  {t.restart}
                </button>
                <a
                  href="#contact-form"
                  onClick={sendAnswers}
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-signal px-6 font-semibold text-ink transition-colors hover:bg-signal-soft"
                >
                  {t.cta}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" aria-hidden="true" />
                </a>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => go(step - 1)}
                  disabled={step === 0}
                  className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-mist transition-colors hover:text-snow disabled:pointer-events-none disabled:opacity-0"
                >
                  <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
                  {t.back}
                </button>
                <button
                  type="button"
                  onClick={() => go(step + 1)}
                  disabled={!answers[q.id]}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-signal px-6 font-semibold text-ink transition-colors hover:bg-signal-soft disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-mist"
                >
                  {step === total - 1 ? t.seeResult : t.next}
                  <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
          {done ? <p className="mt-5 text-[0.82rem] leading-relaxed text-mist">{t.note}</p> : null}
        </Reveal>
      </div>
    </section>
  );
}
