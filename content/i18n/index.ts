import { defaultLocale, type Locale } from "./config";
import { en, type Dictionary } from "./en";

// TODO(i18n): add `fr` and `ar` dictionaries here once translated.
const dictionaries: Partial<Record<Locale, Dictionary>> = { en };

export function getDictionary(locale: Locale = defaultLocale): Dictionary {
  return dictionaries[locale] ?? en;
}

export * from "./config";
export type { Dictionary } from "./en";
