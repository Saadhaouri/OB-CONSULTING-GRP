import { cn } from "@/lib/utils";

/** Mark: an 8-point zellige star (two squares) around a small square "bit". */
export function LogoMark({ className, introTarget }: { className?: string; introTarget?: boolean }) {
  return (
    <svg
      data-logo-mark={introTarget ? "" : undefined}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("size-8", className)}
    >
      <rect
        x="7.5"
        y="7.5"
        width="17"
        height="17"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M16 4 28 16 16 28 4 16Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect x="13" y="13" width="6" height="6" fill="#ffb224" />
    </svg>
  );
}

export function Logo({
  name,
  className,
  introTarget,
}: {
  name: string;
  className?: string;
  /** The opening intro flies its mark onto this one. */
  introTarget?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="text-snow" introTarget={introTarget} />
      <span className="font-display text-[0.95rem] leading-none font-medium tracking-tight">
        {name}
      </span>
    </span>
  );
}
