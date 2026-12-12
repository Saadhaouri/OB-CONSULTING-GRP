/**
 * i18n configuration.
 * EN ships first. To add FR or AR:
 *  1. create content/i18n/fr.ts (or ar.ts) typed as `Dictionary`
 *  2. register it in `dictionaries` in content/i18n/index.ts
 *  3. fill the optional `fr` / `ar` keys in content/*.ts
 *  4. route by locale (e.g. app/[locale]/page.tsx) and pass `locale` down.
 * `localeDir` already drives <html dir>, so Arabic gets RTL automatically.
 */
export const locales = ["en", "fr", "ar"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/**
 * Locales that have a translated dictionary and a URL.
 * English lives at "/", the others at "/<locale>" (see middleware.ts).
 * Add "ar" here once content/i18n/ar.ts exists.
 */
export const routedLocales = ["en", "fr"] as const satisfies readonly Locale[];
export type RoutedLocale = (typeof routedLocales)[number];

export function isRoutedLocale(value: string): value is RoutedLocale {
  return (routedLocales as readonly string[]).includes(value);
}

/** Public path of a locale's home page. */
export const localePath = (locale: Locale) => (locale === defaultLocale ? "/" : `/${locale}`);

/** Public path of a page in a locale. `page` starts with "/" ("/privacy"), or is "" for home. */
export const localeHref = (locale: Locale, page = "") =>
  locale === defaultLocale ? page || "/" : `/${locale}${page}`;

/** BCP 47 tags for <html lang> and Open Graph. */
export const localeTag: Record<Locale, string> = { en: "en", fr: "fr", ar: "ar" };
export const ogLocale: Record<Locale, string> = { en: "en_US", fr: "fr_FR", ar: "ar_MA" };

export const localeDir: Record<Locale, "ltr" | "rtl"> = {
  en: "ltr",
  fr: "ltr",
  ar: "rtl",
};

/** A string (or any value) with an English version and optional translations. */
export type Localized<T = string> = { en: T } & Partial<
  Record<Exclude<Locale, "en">, T>
>;

/** Read a localized value, falling back to English. */
export function pick<T>(value: Localized<T>, locale: Locale = defaultLocale): T {
  return value[locale] ?? value.en;
}
