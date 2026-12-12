"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { AfterMock, BeforeMock, MOCKS, MOCK_H, MOCK_W } from "@/components/work/compare-mocks";
import { CompareSlider } from "@/components/work/compare-slider";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { pick, type Dictionary, type Locale } from "@/content/i18n";
import { projects, type Project } from "@/content/projects";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");

function Details({ project, dict, locale }: { project: Project; dict: Dictionary; locale: Locale }) {
  const result = pick(project.result, locale);
  const isPlaceholder = result.startsWith("PLACEHOLDER");
  const rows: [string, string, boolean][] = [
    [dict.work.problem, pick(project.problem, locale), false],
    [dict.work.solution, pick(project.solution, locale), false],
    [dict.work.result, isPlaceholder ? result.replace(/^PLACEHOLDER:/, dict.work.placeholderPrefix) : result, isPlaceholder],
  ];
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-[clamp(1.4rem,1.1rem+0.9vw,1.9rem)] font-medium tracking-[-0.02em] text-snow">{project.name}</h3>
        <p className="text-sm text-mist">{pick(project.sector, locale)}</p>
      </div>
      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={dict.work.stackLabel}>
        {project.stack.map((s) => (
          <li key={s} className="rounded-full border border-line px-2.5 py-0.5 text-[0.78rem] text-snow/80">
            {s}
          </li>
        ))}
      </ul>
      <dl className="mt-6 grid gap-5 border-t border-line pt-6">
        {rows.map(([term, text, placeholder]) => (
          <div key={term} className="grid gap-1.5">
            <dt className={cn("text-sm font-semibold", term === dict.work.result ? "text-tile" : "text-snow/70")}>{term}</dt>
            <dd
              className={cn(
                "leading-relaxed text-mist",
                placeholder && "rounded-md border border-dashed border-signal/40 px-2.5 py-1.5 text-signal-soft/90",
              )}
            >
              {text}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function CaseStudies({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useReducedMotion();
  const uid = useId();
  const project = projects[active];
  const mock = MOCKS[project.id];

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const delta = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    const to = e.key === "Home" ? 0 : e.key === "End" ? projects.length - 1 : (active + delta + projects.length) % projects.length;
    if (!delta && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    setActive(to);
    tabs.current[to]?.focus();
  };

  return (
    <section id="work" aria-labelledby="work-title" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="work-title" title={dict.work.title} intro={dict.work.intro} />

        {/* Project tabs */}
        <Reveal className="mt-12">
          <div
            role="tablist"
            aria-label={dict.work.projectsLabel}
            onKeyDown={onKey}
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {projects.map((p, i) => {
              const on = i === active;
              return (
                <button
                  key={p.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`${uid}-tab-${i}`}
                  aria-selected={on}
                  aria-controls={`${uid}-panel`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={cn(
                    "flex min-h-11 shrink-0 items-center gap-3 rounded-full border px-4 py-2 text-left transition-colors duration-300",
                    on ? "border-signal/60 bg-signal/10 text-snow" : "border-line text-mist hover:border-line-strong hover:text-snow",
                  )}
                >
                  <span className={cn("font-mono text-[0.75rem]", on ? "text-signal" : "text-mist/60")}>{pad(i + 1)}</span>
                  <span className="text-[0.95rem] font-medium">{p.name}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Viewer + details */}
        <div
          role="tabpanel"
          id={`${uid}-panel`}
          aria-labelledby={`${uid}-tab-${active}`}
          className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.75fr)] lg:items-start lg:gap-12"
        >
          <Reveal>
            <CompareSlider
              sweepKey={project.id}
              width={MOCK_W}
              height={MOCK_H}
              label={`${dict.work.compareLabel}: ${project.name}`}
              hint={dict.work.compareHint}
              beforeLabel={dict.work.before}
              afterLabel={dict.work.after}
              before={mock ? <BeforeMock data={mock.before} /> : null}
              after={
                project.image ? (
                  <Image src={project.image} alt="" width={MOCK_W} height={MOCK_H} className="absolute inset-0 size-full object-cover" />
                ) : mock ? (
                  <AfterMock data={pick(mock.after, locale)} newLabel={dict.work.newLabel} />
                ) : null
              }
            />
            <p className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[0.8rem] text-mist/75">
              <span>{dict.work.illustrationNote}</span>
              <span aria-hidden="true">↔ {dict.work.compareHint}</span>
            </p>
          </Reveal>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={project.id}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <Details project={project} dict={dict} locale={locale} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
