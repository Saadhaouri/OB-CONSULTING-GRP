"use client";

import { useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { TiltCard } from "@/components/ui/tilt-card";
import { pick, type Dictionary, type Locale } from "@/content/i18n";
import { services } from "@/content/services";
import { serviceIcons as icons } from "@/components/services/icons";
import { ServicesTrack } from "@/components/services/services-track";
import { useMediaQuery } from "@/hooks/use-media";
import { cn } from "@/lib/utils";

/*
 * Bento layout with a clear hierarchy: the two core offers are large,
 * the supporting ones smaller, and training runs as a wide strip.
 */
const layout = [
  "lg:col-span-4 lg:row-span-2", // web apps
  "lg:col-span-2 lg:row-span-2", // ERP
  "lg:col-span-2", // migration
  "lg:col-span-2", // business software
  "lg:col-span-2", // websites
  "lg:col-span-6", // training
];

/**
 * Wide screens: pinned horizontal scroll scene. Phones and reduced motion:
 * the bento grid below.
 */
export function Services({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const wide = useMediaQuery("(min-width: 1024px)", false);
  const reduced = useReducedMotion();
  return wide && !reduced ? <ServicesTrack dict={dict} locale={locale} /> : <ServicesGrid dict={dict} locale={locale} />;
}

function ServicesGrid({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return (
    <section id="services" aria-labelledby="services-title" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="services-title" title={dict.services.title} intro={dict.services.intro} />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:auto-rows-[minmax(150px,auto)]">
          {services.map((service, i) => {
            const Icon = icons[service.icon];
            const big = i < 2;
            const strip = i === services.length - 1;
            return (
              <Reveal
                as="li"
                key={service.id}
                delay={(i % 3) * 0.06}
                className={cn(layout[i], (big || strip) && "sm:col-span-2")}
              >
                <TiltCard
                  max={big ? 3 : 5}
                  className={cn(
                    "glass group flex h-full flex-col rounded-2xl p-6 transition-colors duration-300 hover:bg-panel-2/60 sm:p-7",
                    strip && "lg:flex-row lg:items-center lg:gap-10",
                  )}
                >
                  <div className={cn("flex items-start justify-between gap-4", strip && "lg:shrink-0")}>
                    <span
                      className={cn(
                        "inline-flex items-center justify-center rounded-xl border border-line-strong bg-ink/60 text-signal transition-colors group-hover:border-signal/50",
                        big ? "size-14" : "size-11",
                      )}
                    >
                      <Icon className={big ? "size-6" : "size-5"} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                  </div>
                  <div className={cn("mt-6 flex flex-1 flex-col", strip && "lg:mt-0")}>
                    <h3
                      className={cn(
                        "font-medium tracking-[-0.02em] text-snow",
                        big ? "text-[clamp(1.35rem,1rem+1.2vw,1.9rem)] leading-[1.15]" : "text-[1.15rem] leading-snug",
                      )}
                    >
                      {pick(service.title, locale)}
                    </h3>
                    <p className={cn("mt-3 leading-relaxed text-mist", big ? "max-w-[52ch] text-[1.02rem]" : "text-[0.95rem]")}>
                      {pick(service.description, locale)}
                    </p>
                    <ul className={cn("flex flex-wrap gap-1.5", big ? "mt-auto pt-8" : "mt-5")} aria-label={dict.services.tagsLabel}>
                      {pick(service.tags, locale).map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 text-[0.8rem] text-snow/80"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
