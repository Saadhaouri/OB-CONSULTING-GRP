import type { Localized } from "./i18n/config";

export type Stat = {
  id: string;
  value: number;
  suffix?: string;
  label: Localized;
  /** true = not a real figure yet. Shown with a visible "placeholder" marker. */
  placeholder: boolean;
};

export const stats: Stat[] = [
  {
    id: "projects",
    value: 25, // TODO: PLACEHOLDER, replace with the real number of delivered projects
    suffix: "+",
    label: { en: "Projects delivered", fr: "Projets livrés" },
    placeholder: true,
  },
  {
    id: "years",
    value: 8, // TODO: PLACEHOLDER, replace with real years of experience
    suffix: "+",
    label: { en: "Years of experience", fr: "Années d'expérience" },
    placeholder: true,
  },
  {
    id: "migrations",
    value: 10, // TODO: PLACEHOLDER, replace with the real number of ERP migrations
    label: { en: "ERP migrations", fr: "Migrations ERP" },
    placeholder: true,
  },
  {
    id: "countries",
    value: 2,
    label: { en: "Countries: France and Morocco", fr: "Pays : France et Maroc" },
    placeholder: false,
  },
];
