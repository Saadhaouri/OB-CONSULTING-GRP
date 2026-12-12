import { defaultLocale, type Locale } from "./config";
import { en, type Dictionary } from "./en";
import { fr } from "./fr";

// TODO(i18n): add the `ar` dictionary here once translated.
const dictionaries: Partial<Record<Locale, Dictionary>> = { en, fr };

export function getDictionary(locale: Locale = defaultLocale): Dictionary {
  return dictionaries[locale] ?? en;
}

export * from "./config";
export type { Dictionary } from "./en";
