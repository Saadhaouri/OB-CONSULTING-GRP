import { ImageResponse } from "next/og";
import { getDictionary, isRoutedLocale, routedLocales } from "@/content/i18n";

/* Share image for LinkedIn, WhatsApp, X…: one per language, built at compile time. */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "OB Consulting Group";

export function generateStaticParams() {
  return routedLocales.map((lang) => ({ lang }));
}

const INK = "#070c1a";
const SIGNAL = "#ffb224";
const TILE = "#2fc4b2";
const SNOW = "#eaf0f8";
const MIST = "#98a5bd";

/** Zellige lattice: an 8-point star (square + diamond) on every cell. */
function latticePath(cell: number, cols: number, rows: number) {
  const d: string[] = [];
  const h = cell / 2;
  const q = cell * 0.27;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * cell + h;
      const y = r * cell + h;
      d.push(`M${x - q} ${y - q}H${x + q}V${y + q}H${x - q}Z`);
      const k = q * 1.414;
      d.push(`M${x} ${y - k}L${x + k} ${y}L${x} ${y + k}L${x - k} ${y}Z`);
    }
  }
  return d.join("");
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale = isRoutedLocale(lang) ? lang : "en";
  const dict = getDictionary(locale);
  const cell = 90;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: INK,
          color: SNOW,
          fontFamily: "sans-serif",
        }}
      >
        <svg
          width={1200}
          height={630}
          viewBox="0 0 1200 630"
          style={{ position: "absolute", inset: 0 }}
        >
          <path d={latticePath(cell, 14, 8)} fill="none" stroke={SIGNAL} strokeOpacity={0.13} strokeWidth={1.5} />
        </svg>
        {/* Fade the lattice behind the text */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background: `linear-gradient(90deg, ${INK} 0%, ${INK}f0 45%, ${INK}80 75%, ${INK}40 100%)`,
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "72px 80px",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <svg width={64} height={64} viewBox="0 0 32 32" fill="none">
              <rect x="7.5" y="7.5" width="17" height="17" stroke={SNOW} strokeWidth="1.6" />
              <path d="M16 4 28 16 16 28 4 16Z" stroke={SNOW} strokeWidth="1.6" />
              <rect x="13" y="13" width="6" height="6" fill={SIGNAL} />
            </svg>
            <div style={{ display: "flex", fontSize: 34, fontWeight: 600, letterSpacing: -0.5 }}>{dict.brand.name}</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 26, maxWidth: 860 }}>
            <div style={{ display: "flex", fontSize: 68, fontWeight: 700, lineHeight: 1.04, letterSpacing: -2 }}>
              {dict.hero.title}
            </div>
            <div style={{ display: "flex", fontSize: 28, lineHeight: 1.4, color: MIST }}>{dict.brand.tagline}</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, color: MIST }}>
            <div style={{ display: "flex", width: 12, height: 12, background: TILE, borderRadius: 999 }} />
            {locale === "fr" ? "France · Maroc" : "France · Morocco"}
            <div style={{ display: "flex", width: 120, height: 4, marginLeft: 24, background: SIGNAL, borderRadius: 4 }} />
          </div>
        </div>
      </div>
    ),
    size,
  );
}
