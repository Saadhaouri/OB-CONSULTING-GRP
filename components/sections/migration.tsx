"use client";

import {
  animate,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  type MotionValue,
} from "framer-motion";
import { Check, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import {
  ACCOUNTS,
  BALANCED_AT,
  DUPLICATE_AMOUNT,
  ERROR_ROW,
  formatAmount,
  rowState,
  SOURCE_TOTAL,
  stepState,
  targetTotal,
  type RowState,
  type StepState,
} from "@/components/migration/model";
import { PipelineCanvas } from "@/components/migration/pipeline-canvas";
import type { Dictionary } from "@/content/i18n";
import { useMediaQuery } from "@/hooks/use-media";
import { cn } from "@/lib/utils";

type Snapshot = { rows: RowState[]; steps: StepState[]; balanced: boolean };

function snapshotAt(p: number, steps: number): Snapshot {
  return {
    rows: ACCOUNTS.map((_, i) => rowState(i, p)),
    steps: Array.from({ length: steps }, (_, i) => stepState(i, p)),
    balanced: p >= BALANCED_AT,
  };
}
const keyOf = (s: Snapshot) => `${s.rows.join()}|${s.steps.join()}|${s.balanced}`;

/** Amount that counts to its new value instead of jumping. */
function Amount({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      el.textContent = formatAmount(value);
      prev.current = value;
      return;
    }
    const controls = animate(prev.current, value, {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        el.textContent = formatAmount(v);
      },
    });
    prev.current = value;
    return () => controls.stop();
  }, [value, reduced]);
  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {formatAmount(value)}
    </span>
  );
}

const rowBase = "flex h-11 items-center gap-3 rounded-lg border px-3 font-mono text-[0.82rem] transition-colors duration-500";

function SourceRow({ i, state, rowRef }: { i: number; state: RowState; rowRef?: (el: HTMLLIElement | null) => void }) {
  const a = ACCOUNTS[i];
  return (
    <li
      ref={rowRef}
      className={cn(
        rowBase,
        state === "moving" ? "border-signal/50 bg-signal/[0.07]" : "border-line bg-white/[0.02]",
        state !== "pending" && state !== "moving" && "opacity-60",
      )}
    >
      <span className="text-mist">{a.code}</span>
      <span className="min-w-0 flex-1 truncate font-sans text-snow/90">{a.label}</span>
      <span className="text-snow/80 tabular-nums">{formatAmount(a.amount)}</span>
    </li>
  );
}

function TargetRow({ i, state, dict }: { i: number; state: RowState; dict: Dictionary["migration"] }) {
  const a = ACCOUNTS[i];
  const fixedRow = i === ERROR_ROW && state === "done";
  return (
    <li
      className={cn(
        rowBase,
        "relative overflow-hidden",
        state === "pending" && "border-dashed border-line-strong bg-transparent",
        state === "moving" && "border-signal/50 bg-signal/[0.05]",
        state === "mismatch" && "border-ember/70 bg-ember/[0.08]",
        state === "done" && "border-tile/35 bg-tile/[0.06]",
      )}
    >
      {state === "moving" ? (
        <span className="absolute inset-y-0 left-0 w-full origin-left animate-[mig-fill_1.1s_ease-in-out_infinite] bg-[linear-gradient(90deg,transparent,rgba(255,178,36,0.16),transparent)]" />
      ) : null}
      <span className={cn("relative", state === "pending" ? "text-mist/50" : "text-mist")}>{a.code}</span>
      <span className={cn("relative min-w-0 flex-1 truncate font-sans", state === "pending" ? "text-mist/50" : "text-snow/90")}>
        {a.label}
      </span>
      {state === "mismatch" ? (
        <span className="relative rounded-full bg-ember/15 px-2 py-0.5 font-sans text-[0.72rem] text-ember">{dict.status.mismatch}</span>
      ) : fixedRow ? (
        <span className="relative hidden rounded-full bg-tile/15 px-2 py-0.5 font-sans text-[0.72rem] text-tile xl:inline">{dict.status.fixed}</span>
      ) : null}
      <span className="relative text-snow/85 tabular-nums">
        {state === "pending" ? "—" : state === "moving" ? "…" : formatAmount(a.amount + (state === "mismatch" ? DUPLICATE_AMOUNT : 0))}
      </span>
      <span className="relative flex size-4 items-center justify-center" aria-hidden="true">
        {state === "done" ? <Check className="size-4 text-tile" /> : state === "mismatch" ? <X className="size-4 text-ember" /> : null}
      </span>
      <span className="sr-only">
        {state === "pending" ? dict.status.pending : state === "moving" ? dict.status.moving : state === "mismatch" ? dict.status.mismatch : dict.status.checked}
      </span>
    </li>
  );
}

function Ledger({ title, tone, children }: { title: string; tone: "source" | "target"; children: React.ReactNode }) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="mb-3 flex items-center justify-between px-1">
        <p className={cn("font-display text-[0.95rem] tracking-[-0.01em]", tone === "target" ? "text-signal-soft" : "text-snow")}>{title}</p>
        <span className={cn("size-2 rounded-full", tone === "target" ? "bg-signal" : "bg-mist/50")} aria-hidden="true" />
      </div>
      <ol className="space-y-2">{children}</ol>
    </div>
  );
}

function Checklist({ dict, steps }: { dict: Dictionary["migration"]; steps: StepState[] }) {
  return (
    <ol aria-label={dict.progressLabel} className="space-y-2.5">
      {dict.steps.map((label, i) => {
        const st = steps[i];
        return (
          <li key={label} aria-current={st === "active" ? "step" : undefined} className="flex items-center gap-3">
            <span
              className={cn(
                "flex size-6 shrink-0 items-center justify-center rounded-full border text-[0.72rem] transition-colors duration-500",
                st === "done" && "border-tile/60 bg-tile/15 text-tile",
                st === "active" && "border-signal bg-signal/15 text-signal",
                st === "todo" && "border-line-strong text-mist/60",
              )}
              aria-hidden="true"
            >
              {st === "done" ? <Check className="size-3.5" /> : i + 1}
            </span>
            <span className={cn("transition-colors duration-500", st === "todo" ? "text-mist/60" : st === "active" ? "text-snow" : "text-mist")}>
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function Totals({ dict, snap }: { dict: Dictionary["migration"]; snap: Snapshot }) {
  const target = targetTotal(snap.rows);
  const diff = SOURCE_TOTAL - target;
  return (
    <div className="glass grid gap-4 rounded-2xl px-5 py-4 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-center">
      <div>
        <p className="text-[0.8rem] text-mist">{dict.totals.source}</p>
        <p className="font-mono text-[1.05rem] text-snow">{formatAmount(SOURCE_TOTAL)}</p>
      </div>
      <div>
        <p className="text-[0.8rem] text-mist">{dict.totals.target}</p>
        <Amount value={target} className="font-mono text-[1.05rem] text-signal-soft" />
      </div>
      <div>
        <p className="text-[0.8rem] text-mist">{dict.totals.difference}</p>
        <Amount
          value={diff}
          className={cn("font-mono text-[1.05rem]", snap.balanced ? "text-tile" : diff < 0 ? "text-ember" : "text-snow")}
        />
      </div>
      <p
        className={cn(
          "inline-flex items-center gap-2 justify-self-start rounded-full border px-3 py-1.5 text-[0.85rem] transition-all duration-500 sm:justify-self-end",
          snap.balanced ? "border-tile/45 bg-tile/10 text-tile opacity-100" : "border-transparent opacity-0",
        )}
        aria-hidden={!snap.balanced}
      >
        <span className="size-1.5 rounded-full bg-tile" style={{ animation: "pulse-dot 1.4s infinite" }} />
        {dict.totals.balanced}
      </p>
    </div>
  );
}

/** Keeps the centre y of each source row (relative to the channel) in a ref for the canvas. */
function useRowCentres(channelRef: RefObject<HTMLDivElement | null>, rows: RefObject<(HTMLLIElement | null)[]>, wrapRef: RefObject<HTMLDivElement | null>) {
  const ys = useRef<number[]>([]);
  useLayoutEffect(() => {
    const measure = () => {
      const c = channelRef.current?.getBoundingClientRect();
      if (!c) return;
      ys.current = (rows.current ?? []).map((el) => {
        const r = el?.getBoundingClientRect();
        return r ? r.top + r.height / 2 - c.top : 0;
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (wrapRef.current) ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, [channelRef, rows, wrapRef]);
  return ys;
}

export function Migration({ dict }: { dict: Dictionary }) {
  const wide = useMediaQuery("(min-width: 1024px)", false);
  const reduced = useReducedMotion();
  const pinned = wide && !reduced;
  const m = dict.migration;

  const sectionRef = useRef<HTMLElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const channelRef = useRef<HTMLDivElement>(null);
  const rowEls = useRef<(HTMLLIElement | null)[]>([]);
  const rowYs = useRowCentres(channelRef, rowEls, wrapRef);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const [snap, setSnap] = useState<Snapshot>(() => snapshotAt(1, m.steps.length));
  const [inView, setInView] = useState(false);

  // Without the pinned scene, show the finished, reconciled state.
  useEffect(() => {
    setSnap(snapshotAt(pinned ? scrollYProgress.get() : 1, m.steps.length));
  }, [pinned, scrollYProgress, m.steps.length]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!pinned) return;
    const next = snapshotAt(p, m.steps.length);
    setSnap((cur) => (keyOf(cur) === keyOf(next) ? cur : next));
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="migration"
      aria-labelledby="migration-title"
      className={cn("relative", pinned ? "h-[340vh]" : "py-24 sm:py-32")}
    >
      <div className={cn(pinned && "sticky top-0 flex h-svh flex-col justify-center overflow-hidden")}>
        <div ref={wrapRef} className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:pt-16">
          {/* Heading + checklist */}
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 font-mono text-[0.8rem] tracking-wide text-signal uppercase">{m.eyebrow}</p>
              <h2
                id="migration-title"
                className="text-[clamp(1.75rem,1.2rem+2.2vw,2.9rem)] leading-[1.08] font-medium tracking-[-0.02em] text-snow"
              >
                {m.title}
              </h2>
              <p className="mt-4 max-w-[58ch] leading-relaxed text-mist">{m.intro}</p>
            </div>
            <Checklist dict={m} steps={snap.steps} />
          </div>

          {/* Ledgers and the channel between them */}
          <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_minmax(140px,0.55fr)_1fr] lg:gap-0">
            <Ledger title={m.source} tone="source">
              {ACCOUNTS.map((a, i) => (
                <SourceRow
                  key={a.code}
                  i={i}
                  state={snap.rows[i]}
                  rowRef={(el) => {
                    rowEls.current[i] = el;
                  }}
                />
              ))}
            </Ledger>
            <div ref={channelRef} className="relative hidden lg:block">
              {pinned ? <PipelineCanvas progress={scrollYProgress as MotionValue<number>} rowYs={rowYs} running={inView} /> : null}
            </div>
            <Ledger title={m.target} tone="target">
              {ACCOUNTS.map((a, i) => (
                <TargetRow key={a.code} i={i} state={snap.rows[i]} dict={m} />
              ))}
            </Ledger>
          </div>

          <div className="mt-4">
            <Totals dict={m} snap={snap} />
            <p className="mt-2 text-[0.78rem] text-mist/70">{m.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
