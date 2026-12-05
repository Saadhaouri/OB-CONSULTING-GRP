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
