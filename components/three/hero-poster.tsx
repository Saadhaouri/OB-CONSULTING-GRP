import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Static illustration of the hero scene (inline SVG, ~4 KB).
 * Used on phones, low-power devices, with reduced motion, and as the
 * loading state while the 3D scene downloads.
 */
export function HeroPoster({ className, label }: { className?: string; label: string }) {
  // Unique ids: the poster can appear twice on a page (desktop + mobile).
  const uid = useId().replace(/[^a-zA-Z0-9-]/g, "");
  const id = (name: string) => `${name}-${uid}`;
  return (
    <svg
      viewBox="0 0 720 540"
      role="img"
      aria-label={label}
      className={cn("h-auto w-full", className)}
    >
      <defs>
        <pattern id={id("pz")} width="44" height="44" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#6b80b8" strokeWidth="0.8">
            <rect x="14" y="14" width="16" height="16" />
            <path d="M22 10.7 33.3 22 22 33.3 10.7 22Z" />
            <path d="M33.3 22H44M0 22h10.7M22 0v10.7M22 33.3V44" />
          </g>
        </pattern>
        <radialGradient id={id("pfade")} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff" stopOpacity="0.7" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id={id("pmask")}>
          <ellipse cx="360" cy="440" rx="340" ry="90" fill={`url(#${id("pfade")})`} />
        </mask>
        <radialGradient id={id("pglow")} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffb224" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffb224" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("pshell")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2f5fb" />
          <stop offset="1" stopColor="#b9c3d6" />
        </linearGradient>
      </defs>

      {/* Floor lattice + glow */}
      <rect x="0" y="330" width="720" height="210" fill={`url(#${id("pz")})`} mask={`url(#${id("pmask")})`} />
      <ellipse cx="330" cy="440" rx="230" ry="46" fill={`url(#${id("pglow")})`} />

      {/* Desk */}
      <path d="M90 330 L600 330 L650 362 L40 362 Z" fill="#141d34" />
      <rect x="40" y="362" width="610" height="10" fill="#0e1528" />
      <rect x="44" y="371" width="602" height="1.5" fill="#ffb224" />
      <rect x="70" y="372" width="8" height="96" fill="#1a2238" />
      <rect x="612" y="372" width="8" height="96" fill="#1a2238" />

      {/* Monitor */}
      <rect x="214" y="318" width="96" height="8" rx="3" fill="#1a2238" />
      <rect x="254" y="284" width="16" height="36" fill="#1a2238" />
      <rect x="120" y="120" width="284" height="172" rx="8" fill="#0b111f" />
      <rect x="130" y="130" width="264" height="152" rx="4" fill="#081022" />
      <g>
        <rect x="142" y="146" width="70" height="6" rx="2" fill="#98a5bd" opacity="0.6" />
        <rect x="142" y="162" width="40" height="6" rx="2" fill="#ffb224" />
        <rect x="186" y="162" width="64" height="6" rx="2" fill="#2fc4b2" />
        <rect x="156" y="178" width="96" height="6" rx="2" fill="#eaf0f8" opacity="0.8" />
        <rect x="170" y="194" width="74" height="6" rx="2" fill="#eaf0f8" opacity="0.6" />
        <rect x="170" y="210" width="88" height="6" rx="2" fill="#eaf0f8" opacity="0.6" />
        <rect x="156" y="226" width="34" height="6" rx="2" fill="#ffb224" />
        <rect x="194" y="226" width="50" height="6" rx="2" fill="#eaf0f8" opacity="0.8" />
        <rect x="142" y="242" width="8" height="12" fill="#ffb224" />
      </g>
      <g opacity="0.9">
        <rect x="282" y="146" width="98" height="120" rx="3" fill="#0a1430" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="290" y={156 + i * 27} width="14" height="14" rx="2" fill="#2fc4b2" opacity="0.35" />
            <rect x="310" y={158 + i * 27} width="50" height="4" rx="2" fill="#eaf0f8" opacity="0.6" />
            <rect x="310" y={165 + i * 27} width="30" height="4" rx="2" fill="#eaf0f8" opacity="0.25" />
          </g>
        ))}
      </g>

      {/* Keyboard + mug */}
      <path d="M180 338 L350 338 L360 350 L170 350 Z" fill="#232d47" />
      <rect x="80" y="304" width="26" height="30" rx="4" fill="#e7ebf3" />

      {/* Agent */}
      <g transform="translate(520 170)">
        <ellipse cx="0" cy="180" rx="44" ry="8" fill="#2fc4b2" opacity="0.3" />
        <ellipse cx="0" cy="96" rx="76" ry="22" fill="none" stroke="#ffb224" strokeWidth="1.5" opacity="0.6" />
        <rect x="-34" y="70" width="68" height="92" rx="34" fill={`url(#${id("pshell")})`} />
        <circle cx="0" cy="104" r="7" fill="#ffb224" />
        <circle cx="0" cy="104" r="12" fill="none" stroke="#2fc4b2" strokeWidth="2" />
        <rect x="-50" y="84" width="14" height="44" rx="7" fill={`url(#${id("pshell")})`} transform="rotate(12 -43 86)" />
        <rect x="38" y="40" width="14" height="44" rx="7" fill={`url(#${id("pshell")})`} transform="rotate(-25 45 82)" />
        <rect x="-44" y="0" width="88" height="64" rx="22" fill={`url(#${id("pshell")})`} />
        <rect x="-36" y="12" width="72" height="38" rx="14" fill="#070c1a" />
        <rect x="-22" y="22" width="9" height="16" rx="4.5" fill="#ffb224" />
        <rect x="13" y="22" width="9" height="16" rx="4.5" fill="#ffb224" />
        <rect x="-1.5" y="-16" width="3" height="16" fill="#9aa6bf" />
        <circle cx="0" cy="-18" r="5" fill="#2fc4b2" />
      </g>
    </svg>
  );
}
