import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/content/i18n";
import { techStack, type Tech } from "@/content/tech";

function Tile({ tech }: { tech: Tech }) {
  return (
    <span className="flex h-16 shrink-0 items-center gap-3 rounded-2xl border border-line bg-white/[0.025] px-6">
      {tech.logo ? (
        <Image src={tech.logo} alt="" width={28} height={28} className="size-7 object-contain" />
      ) : (
        <span aria-hidden="true" className="size-2 rotate-45 bg-signal/80" />
      )}
      <span className="font-display text-[1.05rem] tracking-[-0.01em] whitespace-nowrap text-snow/90">
        {tech.name}
      </span>
    </span>
  );
}

/**
 * Infinite marquee in pure CSS (no JS). Two copies of the list; the second
 * is aria-hidden. Pauses on hover/focus and stops with reduced motion.
 */
export function TechMarquee({ dict }: { dict: Dictionary }) {
  return (
    <section aria-labelledby="tech-title" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="tech-title" title={dict.tech.title} intro={dict.tech.intro} />
      </div>

      <div
        className="group relative mt-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"
      >
        <div
          className="flex w-max animate-marquee gap-3 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:w-auto motion-reduce:justify-center motion-reduce:px-5 rtl:[animation-direction:reverse]"
          style={{ ["--marquee-duration" as string]: "45s" }}
        >
          <ul className="flex shrink-0 gap-3 motion-reduce:flex-wrap motion-reduce:justify-center">
            {techStack.map((t) => (
              <li key={t.name}>
                <Tile tech={t} />
              </li>
            ))}
          </ul>
          <ul aria-hidden="true" className="flex shrink-0 gap-3 motion-reduce:hidden">
            {techStack.map((t) => (
              <li key={t.name}>
                <Tile tech={t} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
