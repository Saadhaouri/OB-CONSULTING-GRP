"use client";

import dynamic from "next/dynamic";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useIntroDone } from "@/components/intro/intro-store";
import { HeroPoster } from "@/components/three/hero-poster";
import { HEADLINE_END, stageAt } from "@/components/three/stages";
import { buttonVariants } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { pick, type Dictionary, type Locale } from "@/content/i18n";
import { showcase } from "@/content/services";
import { useCan3D } from "@/hooks/use-can-3d";
import { cn } from "@/lib/utils";

const HeroCanvas = dynamic(() => import("@/components/three/hero-canvas"), {
  ssr: false,
  loading: () => null,
});

function StaggeredTitle({ text, play }: { text: string; play: boolean }) {
  const reduced = useReducedMotion();
  const words = text.split(" ");
  return (
    <h1
      id="hero-title"
      className="text-[clamp(2.3rem,1.3rem+4.4vw,4.6rem)] leading-[1.02] font-medium tracking-[-0.035em] text-snow"
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className="inline-block"
              initial={reduced ? false : { y: "105%" }}
              animate={play || reduced ? { y: 0 } : { y: "105%" }}
              transition={{ duration: 0.9, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        ))}
      </span>
    </h1>
  );
}

function Ctas({ dict }: { dict: Dictionary }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Magnetic>
        <a
          href="#contact"
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-12 rounded-full px-6 text-[0.95rem] font-semibold shadow-[0_0_0_1px_rgba(255,178,36,0.4),0_10px_40px_-10px_rgba(255,178,36,0.6)] hover:bg-signal-soft",
          )}
        >
          {dict.hero.primaryCta}
        </a>
      </Magnetic>
      <Magnetic>
        <a
          href="#work"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-12 rounded-full border-line-strong bg-white/[0.03] px-6 text-[0.95rem] text-snow hover:border-signal/60 hover:bg-white/[0.06]",
          )}
        >
          {dict.hero.secondaryCta}
        </a>
      </Magnetic>
    </div>
  );
}

export function Hero({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  // The headline waits for the opening logo intro to hand over.
  const introDone = useIntroDone();
  const can3D = useCan3D();
  const live = can3D === "yes";
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);
  const [stage, setStage] = useState(0);
  const [captionsOn, setCaptionsOn] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const headlineOpacity = useTransform(scrollYProgress, [0, HEADLINE_END * 0.55, HEADLINE_END], [1, 1, 0]);
  const headlineY = useTransform(scrollYProgress, [0, HEADLINE_END], [0, -40]);
  const captionsOpacity = useTransform(scrollYProgress, [HEADLINE_END * 0.8, HEADLINE_END * 1.25], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setStage(stageAt(v));
    setCaptionsOn(v > HEADLINE_END * 0.8);
  });

  // Pause rendering when the hero is off screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "100px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Compact layout: phones always, and desktops without live 3D.
  const pinned = can3D !== "no";

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-title"
      className={cn("relative", pinned && "min-[900px]:h-[340vh]")}
    >
      <div
        ref={stageRef}
        className={cn(
          "relative overflow-hidden",
          pinned && "min-[900px]:sticky min-[900px]:top-0 min-[900px]:h-svh",
        )}
      >
        {/* Scene layer (desktop) */}
        <div className="pointer-events-none absolute inset-0 hidden min-[900px]:block" aria-hidden={!live}>
          <div
            className={cn(
              "absolute top-1/2 right-[2%] w-[56%] max-w-[860px] -translate-y-1/2 transition-opacity duration-700",
              live && ready ? "opacity-0" : "opacity-100",
            )}
          >
            <HeroPoster label={dict.a11y.sceneLabel} />
            {live && !ready ? (
              <p role="status" className="mt-2 text-center text-sm text-mist">
                {dict.a11y.loadingScene}…
              </p>
            ) : null}
          </div>
          {live ? (
            <div
              className={cn(
                "pointer-events-auto absolute inset-0 isolate z-0 transition-opacity duration-1000",
                ready ? "opacity-100" : "opacity-0",
              )}
            >
              <HeroCanvas
                progress={scrollYProgress}
                eventSource={stageRef}
                running={inView}
                onReady={() => setReady(true)}
                locale={locale}
              />
              <span className="sr-only">{dict.a11y.sceneLabel}</span>
            </div>
          ) : null}
          {/* Left scrim keeps the copy readable over the scene */}
          <div className="absolute inset-y-0 left-0 z-[1] w-[55%] bg-[linear-gradient(90deg,#070c1a_15%,rgba(7,12,26,0.75)_55%,transparent)]" />
          <div className="absolute inset-x-0 bottom-0 z-[1] h-40 bg-[linear-gradient(0deg,#070c1a,transparent)]" />
        </div>

        {/* Copy */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col px-5 pt-28 pb-14 sm:px-8 min-[900px]:h-svh min-[900px]:justify-center min-[900px]:pt-20 min-[900px]:pb-0">
          <motion.div
            style={pinned ? { opacity: headlineOpacity, y: headlineY } : undefined}
            className={cn("max-w-[34rem] lg:max-w-[38rem]", captionsOn && pinned && "min-[900px]:pointer-events-none")}
            aria-hidden={captionsOn && pinned ? true : undefined}
          >
            <StaggeredTitle text={dict.hero.title} play={introDone} />
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.8, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-[46ch] text-[1.0625rem] leading-relaxed text-mist sm:text-lg"
            >
              {dict.hero.subtitle}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9"
            >
              <Ctas dict={dict} />
            </motion.div>
          </motion.div>

          {/* Mobile / compact: static illustration under the copy */}
          <div className={cn("mt-12", pinned ? "min-[900px]:hidden" : "min-[900px]:mt-0 min-[900px]:absolute min-[900px]:top-1/2 min-[900px]:right-[3%] min-[900px]:w-[50%] min-[900px]:-translate-y-1/2")}>
            <HeroPoster label={dict.a11y.sceneLabel} className="mx-auto max-w-[560px]" />
          </div>

          {/* Scroll-linked captions: which service is on the monitor */}
          {live ? (
            <motion.div
              style={{ opacity: captionsOpacity }}
              className={cn(
                "absolute top-1/2 left-5 hidden w-[min(26rem,38vw)] -translate-y-1/2 sm:left-8 min-[900px]:block",
                "xl:left-[max(2rem,calc((100vw-80rem)/2+2rem))]",
                !captionsOn && "pointer-events-none",
              )}
            >
              <p className="mb-5 text-sm text-mist">{dict.hero.showcaseLabel}</p>
              <ol aria-label={dict.a11y.showcaseProgress} className="space-y-1">
                {showcase.map((item, i) => {
                  const active = i === stage;
                  return (
                    <li
                      key={item.id}
                      aria-current={active ? "step" : undefined}
                      className="grid grid-cols-[3px_1fr] gap-5"
                    >
                      <span
                        className={cn(
                          "rounded-full transition-colors duration-500",
                          active ? "bg-signal" : "bg-line-strong",
                        )}
                      />
                      <div className="py-2.5">
                        <p
                          className={cn(
                            "font-display text-[clamp(1.1rem,0.6rem+1.2vw,1.6rem)] leading-tight tracking-[-0.02em] transition-colors duration-500",
                            active ? "text-snow" : "text-mist/60",
                          )}
                        >
                          {pick(item.title, locale)}
                        </p>
                        <div
                          className={cn(
                            "grid transition-[grid-template-rows,opacity] duration-500",
                            active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                          )}
                        >
                          <p className="overflow-hidden pt-2 text-[0.98rem] leading-relaxed text-mist">
                            {pick(item.line, locale)}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </motion.div>
          ) : null}

          {/* Scroll hint */}
          {pinned ? (
            <motion.a
              href="#problem"
              style={{ opacity: headlineOpacity }}
              className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full px-3 py-2 text-sm text-mist transition-colors hover:text-snow min-[900px]:flex"
            >
              <ArrowDown className="size-4 animate-bounce" aria-hidden="true" />
              {dict.hero.scrollHint}
            </motion.a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
