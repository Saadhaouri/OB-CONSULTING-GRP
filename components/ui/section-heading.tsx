import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  id,
  title,
  intro,
  className,
}: {
  id: string;
  title: string;
  intro?: string;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-2xl", className)}>
      <h2
        id={id}
        className="text-[clamp(1.75rem,1.2rem+2.2vw,2.9rem)] leading-[1.08] font-medium tracking-[-0.02em] text-snow"
      >
        {title}
      </h2>
      {intro ? (
        <p className="mt-4 max-w-[60ch] text-[1.0625rem] leading-relaxed text-mist">
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
