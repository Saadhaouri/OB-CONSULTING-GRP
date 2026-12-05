import { CheckCheck, Gauge, Languages, Layers, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { pick, type Dictionary, type Locale } from "@/content/i18n";
import { differentiators, type Differentiator } from "@/content/why";

const icons: Record<Differentiator["icon"], LucideIcon> = {
  languages: Languages,
  layers: Layers,
  check: CheckCheck,
  fast: Gauge,
};

/**
 * Not a card grid: a two-column statement list separated by hairlines,
 * with the language line set in the three scripts the team works in.
 */
export function WhyUs({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return (
    <section id="why" aria-labelledby="why-title" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="why-title" title={dict.why.title} />
          <Reveal delay={0.1} className="mt-10 hidden lg:block">
            <p aria-hidden="true" className="space-y-1 font-display text-[clamp(1.6rem,1rem+1.6vw,2.4rem)] leading-tight tracking-[-0.02em]">
              <span className="block text-snow/90">Bonjour.</span>
              <span className="block text-snow/60">Hello.</span>
              <span className="block text-signal" lang="ar" dir="rtl" style={{ textAlign: "left" }}>
                مرحبا.
              </span>
            </p>
          </Reveal>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {differentiators.map((d, i) => {
            const Icon = icons[d.icon];
            return (
              <Reveal as="li" key={d.id} delay={i * 0.06} className="grid grid-cols-[44px_1fr] gap-5 py-8 sm:gap-7 sm:py-10">
                <span className="flex size-11 items-center justify-center rounded-xl border border-line-strong text-signal">
                  <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[clamp(1.15rem,1rem+0.6vw,1.45rem)] leading-snug font-medium tracking-[-0.02em] text-snow">
                    {pick(d.title, locale)}
                  </h3>
                  <p className="mt-3 max-w-[56ch] leading-relaxed text-mist">{pick(d.description, locale)}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
