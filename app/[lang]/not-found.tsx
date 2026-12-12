"use client";

import { useParams } from "next/navigation";
import { LogoMark } from "@/components/ui/logo";
import { isRoutedLocale, localeHref, pick, type Localized } from "@/content/i18n/config";

/* Kept here (not in the dictionary) so the 404 does not ship every translation to the browser. */
const text: Record<"title" | "body" | "home", Localized> = {
  title: { en: "Page not found", fr: "Page introuvable" },
  body: { en: "This page does not exist or has moved.", fr: "Cette page n'existe pas ou a été déplacée." },
  home: { en: "Back to the home page", fr: "Retour à l'accueil" },
};

export default function NotFound() {
  const params = useParams<{ lang?: string }>();
  const locale = params?.lang && isRoutedLocale(params.lang) ? params.lang : "en";
  return (
    <main id="main" className="relative flex min-h-svh flex-col items-center justify-center px-5 text-center">
      <LogoMark className="size-14 text-snow" />
      <p className="mt-10 font-mono text-sm tracking-[0.3em] text-signal">404</p>
      <h1 className="mt-4 font-display text-[clamp(2rem,1.4rem+3vw,3.4rem)] leading-tight font-medium tracking-tight text-snow">
        {pick(text.title, locale)}
      </h1>
      <p className="mt-4 max-w-md leading-relaxed text-mist">{pick(text.body, locale)}</p>
      <a
        href={localeHref(locale)}
        className="mt-10 inline-flex h-12 items-center rounded-full bg-signal px-7 font-semibold text-ink transition-colors hover:bg-signal-soft"
      >
        {pick(text.home, locale)}
      </a>
    </main>
  );
}
