"use client";

/**
 * "What we build" as a pinned horizontal scroll: one wide panel per service,
 * the service name set very large (outlined until it reaches the centre),
 * tags that come in when the panel is active, and a CSS 3D cube that turns
 * with the scroll. Vertical scroll distance = horizontal travel, so the
 * track moves at the same speed as the wheel.
 */
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import { pick, type Dictionary, type Locale } from "@/content/i18n";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";
import { serviceIcons } from "./icons";
import { ServiceCube } from "./service-cube";

const pad = (n: number) => String(n).padStart(2, "0");

type Layout = { vw: number; dist: number; centres: number[] };

function Panel({
  index,
  x,
  layout,
  active,
  locale,
  dict,
}: {
  index: number;
  x: MotionValue<number>;
  layout: RefObject<Layout>;
  active: boolean;
  locale: Locale;
  dict: Dictionary;
}) {
  const s = services[index];
  const Icon = serviceIcons[s.icon];
  // -1 = waiting on the right, 0 = centred, 1 = passed on the left
  const offset = useTransform(x, (xv) => {
    const l = layout.current;
    if (!l.vw) return 0;
    const c = l.centres[index] + xv - l.vw / 2;
    return Math.max(-1.5, Math.min(1.5, -c / l.vw));
  });
  const wordX = useTransform(offset, [-1, 1], [160, -160]);

  return (
    <li
      data-panel
      aria-current={active ? "true" : undefined}
      className="relative flex h-full w-[min(78vw,1180px)] shrink-0 flex-col justify-center pr-[6vw]"
    >
      <motion.p
        aria-hidden="true"
        style={{ x: wordX }}
        className={cn(
          // Long names ("Business tools") get a smaller size so they stay inside the panel.
          pick(s.short, locale).length > 10 ? "text-[clamp(3rem,0.8rem+5.4vw,6.6rem)]" : "text-[clamp(3.6rem,1rem+7vw,8.6rem)]",
          "font-display leading-[0.92] font-semibold tracking-[-0.045em] whitespace-nowrap uppercase transition-[color,-webkit-text-stroke-color] duration-700",
          active ? "text-snow [-webkit-text-stroke:1px_transparent]" : "text-transparent [-webkit-text-stroke:1px_rgba(150,172,222,0.32)]",
        )}
      >
        {pick(s.short, locale)}
      </motion.p>

      <div className="mt-[clamp(1.5rem,4vh,3rem)] grid grid-cols-[minmax(0,34rem)_auto] items-center justify-start gap-[clamp(2rem,5vw,5rem)]">
        <div>
          <p className="font-mono text-[0.85rem] text-signal">{pad(index + 1)}</p>
          <h3 className="mt-2 text-[clamp(1.3rem,1rem+0.9vw,1.8rem)] leading-tight font-medium tracking-[-0.02em] text-snow">
            {pick(s.title, locale)}
          </h3>
          <p className="mt-3 text-[1.02rem] leading-relaxed text-mist">{pick(s.description, locale)}</p>
          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={dict.services.tagsLabel}>
            {pick(s.tags, locale).map((tag, t) => (
              <li
                key={tag}
                className={cn(
                  "rounded-full border px-3 py-1 text-[0.82rem] transition-[opacity,transform,border-color] duration-500",
                  active ? "translate-y-0 border-signal/40 text-snow/90 opacity-100" : "translate-y-2 border-line text-snow/70 opacity-40",
                )}
                style={{ transitionDelay: active ? `${120 + t * 70}ms` : "0ms" }}
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
        <ServiceCube Icon={Icon} offset={offset} />
      </div>
    </li>
  );
}

export function ServicesTrack({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const layout = useRef<Layout>({ vw: 0, dist: 0, centres: [] });
  const [height, setHeight] = useState<number | null>(null);
  const [active, setActive] = useState(-1);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (p) => -p * layout.current.dist);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      const vw = window.innerWidth;
      const dist = Math.max(0, track.scrollWidth - vw);
      const centres = Array.from(track.querySelectorAll<HTMLElement>("[data-panel]")).map((el) => el.offsetLeft + el.offsetWidth / 2);
      layout.current = { vw, dist, centres };
      setHeight(dist + window.innerHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useMotionValueEvent(x, "change", (xv) => {
    const { vw, centres } = layout.current;
    let best = -1;
    let bestD = vw * 0.3; // a panel is active once its centre is near the middle
    centres.forEach((c, i) => {
      const d = Math.abs(c + xv - vw / 2);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    setActive(best);
  });

  const shown = Math.max(0, active);

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-title"
      className="relative"
      style={{ height: height ?? "500vh" }}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.ul
          ref={trackRef}
          style={{ x }}
          className="flex h-full items-stretch pt-16 pl-[max(2rem,calc((100vw-80rem)/2+2rem))] will-change-transform"
        >
          {/* Intro panel */}
          <li className="flex h-full w-[min(40vw,560px)] shrink-0 flex-col justify-center pr-[6vw]">
            <h2
              id="services-title"
              className="text-[clamp(1.75rem,1.2rem+2.2vw,2.9rem)] leading-[1.08] font-medium tracking-[-0.02em] text-snow"
            >
              {dict.services.title}
            </h2>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-mist">{dict.services.intro}</p>
            <p className="mt-8 flex items-center gap-3 text-sm text-mist" aria-hidden="true">
              <span className="h-px w-10 bg-signal" />
              {dict.services.scrollHint} →
            </p>
          </li>
          {services.map((s, i) => (
            <Panel key={s.id} index={i} x={x} layout={layout} active={i === active} locale={locale} dict={dict} />
          ))}
        </motion.ul>

        {/* Counter and progress */}
        <div className="pointer-events-none absolute inset-x-0 bottom-8 mx-auto flex max-w-7xl items-center gap-5 px-8" aria-hidden="true">
          <span className="font-mono text-sm text-snow tabular-nums">
            {pad(shown + 1)} <span className="text-mist/60">/ {pad(services.length)}</span>
          </span>
          <span className="relative h-px flex-1 bg-line-strong">
            <motion.span className="absolute inset-0 origin-left bg-signal" style={{ scaleX: bar }} />
          </span>
        </div>
      </div>
    </section>
  );
}
