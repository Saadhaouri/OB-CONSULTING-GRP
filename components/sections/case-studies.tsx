"use client";

import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { TiltCard } from "@/components/ui/tilt-card";
import { pick, type Dictionary, type Locale } from "@/content/i18n";
import { projects, type Project } from "@/content/projects";
import { cn } from "@/lib/utils";

/** Stand-in for a real screenshot: a wireframe of an app window. */
function ScreenshotPlaceholder({ label, variant }: { label: string; variant: number }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-ink-2">
      <div className="flex h-6 items-center gap-1.5 border-b border-line px-3">
        <span className="size-1.5 rounded-full bg-white/20" />
        <span className="size-1.5 rounded-full bg-white/20" />
        <span className="size-1.5 rounded-full bg-white/20" />
      </div>
      <div className="grid h-[calc(100%-1.5rem)] grid-cols-[22%_1fr] gap-3 p-3 opacity-60">
        <div className="space-y-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={cn("h-2 rounded bg-white/10", i === variant % 4 && "bg-signal/40")} />
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-8 rounded border border-line bg-white/[0.03]" />
            ))}
          </div>
          <div className="flex-1 rounded border border-line bg-white/[0.02]" />
        </div>
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-line-strong bg-ink/80 px-3 py-1.5 text-[0.8rem] text-mist">
          <ImageIcon className="size-3.5" aria-hidden="true" />
          {label}
        </span>
      </div>
    </div>
  );
}

function ProjectCard({ project, dict, locale, index }: { project: Project; dict: Dictionary; locale: Locale; index: number }) {
  const result = pick(project.result, locale);
  const isPlaceholder = result.startsWith("PLACEHOLDER");
  const rows: [string, string, boolean][] = [
    [dict.work.problem, pick(project.problem, locale), false],
    [dict.work.solution, pick(project.solution, locale), false],
    [dict.work.result, isPlaceholder ? result.replace(/^PLACEHOLDER:/, "Placeholder:") : result, isPlaceholder],
  ];

  return (
    <TiltCard max={3} className="glass flex h-full flex-col rounded-2xl p-4 sm:p-5">
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.name} screenshot`}
          width={1280}
          height={800}
          className="aspect-[16/10] rounded-xl border border-line object-cover"
        />
      ) : (
        <ScreenshotPlaceholder label={dict.work.screenshotPlaceholder} variant={index} />
      )}
      <div className="flex flex-1 flex-col px-1 pt-6 pb-1 sm:px-2">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-[1.4rem] font-medium tracking-[-0.02em] text-snow">{project.name}</h3>
          <p className="text-sm text-mist">{pick(project.sector, locale)}</p>
        </div>
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={dict.services.tagsLabel}>
          {project.stack.map((s) => (
            <li key={s} className="rounded-full border border-line px-2.5 py-0.5 text-[0.78rem] text-snow/80">
              {s}
            </li>
          ))}
        </ul>
        <dl className="mt-6 grid gap-4 border-t border-line pt-5">
          {rows.map(([term, text, placeholder]) => (
            <div key={term} className="grid gap-1 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
              <dt className={cn("text-sm font-semibold", term === dict.work.result ? "text-tile" : "text-snow/70")}>
                {term}
              </dt>
              <dd
                className={cn(
                  "text-[0.95rem] leading-relaxed text-mist",
                  placeholder && "rounded-md border border-dashed border-signal/40 px-2.5 py-1.5 text-signal-soft/90",
                )}
              >
                {text}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </TiltCard>
  );
}

export function CaseStudies({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return (
    <section id="work" aria-labelledby="work-title" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="work-title" title={dict.work.title} intro={dict.work.intro} />
        <ul className="mt-14 grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal as="li" key={project.id} delay={(i % 2) * 0.08} className={cn(i % 2 === 1 && "md:mt-16")}>
              <ProjectCard project={project} dict={dict} locale={locale} index={i} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
