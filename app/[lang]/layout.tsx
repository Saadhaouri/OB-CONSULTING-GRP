import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, JetBrains_Mono, Unbounded } from "next/font/google";
import { notFound } from "next/navigation";
import {
  defaultLocale,
  getDictionary,
  isRoutedLocale,
  localeDir,
  localePath,
  localeTag,
  ogLocale,
  routedLocales,
} from "@/content/i18n";
import { site } from "@/content/site";
import { SmoothScroll } from "@/components/ui/smooth-scroll";
import { Backdrop } from "@/components/ui/backdrop";
import { introGateScript } from "@/components/intro/intro-gate";
import "../globals.css";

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

export function generateStaticParams() {
  return routedLocales.map((lang) => ({ lang }));
}
export const dynamicParams = false;

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  const locale = isRoutedLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: localePath(locale),
      languages: {
        ...Object.fromEntries(routedLocales.map((l) => [localeTag[l], localePath(l)])),
        "x-default": localePath(defaultLocale),
      },
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      type: "website",
      siteName: dict.brand.name,
      locale: ogLocale[locale],
      alternateLocale: routedLocales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      url: localePath(locale),
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  themeColor: "#070c1a",
  colorScheme: "dark",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Params }>) {
  const { lang } = await params;
  if (!isRoutedLocale(lang)) notFound();
  const locale = lang;
  const dict = getDictionary(locale);
  return (
    <html
      // The intro gate script below may add data-intro-seen before hydration.
      suppressHydrationWarning
      lang={localeTag[locale]}
      dir={localeDir[locale]}
      className={`${display.variable} ${body.variable} ${code.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGateScript }} />
      </head>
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
