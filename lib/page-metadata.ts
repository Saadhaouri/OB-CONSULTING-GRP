import type { Metadata } from "next";
import { defaultLocale, localeHref, localeTag, ogLocale, routedLocales, type RoutedLocale } from "@/content/i18n";

/** Title, description, canonical and hreflang links for a page other than home. */
export function pageMetadata(locale: RoutedLocale, page: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: localeHref(locale, page),
      languages: {
        ...Object.fromEntries(routedLocales.map((l) => [localeTag[l], localeHref(l, page)])),
        "x-default": localeHref(defaultLocale, page),
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: ogLocale[locale],
      url: localeHref(locale, page),
    },
  };
}
