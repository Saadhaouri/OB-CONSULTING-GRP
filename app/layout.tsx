import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, JetBrains_Mono, Unbounded } from "next/font/google";
import { defaultLocale, getDictionary, localeDir } from "@/content/i18n";
import { site } from "@/content/site";
import { SmoothScroll } from "@/components/ui/smooth-scroll";
import { Backdrop } from "@/components/ui/backdrop";
import "./globals.css";

const display = Unbounded({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const body = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const code = JetBrains_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
});

const dict = getDictionary(defaultLocale);

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: dict.meta.title,
  description: dict.meta.description,
  openGraph: {
    title: dict.meta.title,
    description: dict.meta.description,
    type: "website",
    siteName: dict.brand.name,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#070c1a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = defaultLocale;
  return (
    <html
      lang={locale}
      dir={localeDir[locale]}
      className={`${display.variable} ${body.variable} ${code.variable}`}
    >
      <body>
        <a
          href="#main"
          className="sr-only z-[100] rounded-md bg-signal px-4 py-2 font-medium text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {dict.a11y.skipToContent}
        </a>
        <Backdrop />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
