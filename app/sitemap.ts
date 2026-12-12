import type { MetadataRoute } from "next";
import { localeHref, localeTag, routedLocales } from "@/content/i18n";
import { site } from "@/content/site";

const pages = [
  { path: "", priority: 1, changeFrequency: "monthly" },
  { path: "/legal", priority: 0.2, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const abs = (p: string) => new URL(p, site.url).toString();
  return pages.flatMap(({ path, priority, changeFrequency }) =>
    routedLocales.map((locale) => ({
      url: abs(localeHref(locale, path)),
      lastModified: new Date(),
      changeFrequency,
      priority,
      alternates: {
        languages: Object.fromEntries(routedLocales.map((l) => [localeTag[l], abs(localeHref(l, path))])),
      },
    })),
  );
}
