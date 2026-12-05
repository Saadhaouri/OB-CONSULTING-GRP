import type { Localized } from "./i18n/config";

export type Differentiator = {
  id: string;
  icon: "languages" | "layers" | "check" | "fast";
  title: Localized;
  description: Localized;
};

export const differentiators: Differentiator[] = [
  {
    id: "languages",
    icon: "languages",
    title: { en: "French, English and Arabic" },
    description: {
      en: "Workshops, documentation and training in the language your team works in, across France and Morocco.",
    },
  },
  {
    id: "one-roof",
    icon: "layers",
    title: { en: "ERP and custom development in one team" },
    description: {
      en: "When Odoo covers the need we configure it. When it doesn't, we build the missing piece and connect it. No hand-offs between vendors.",
    },
  },
  {
    id: "clean-data",
    icon: "check",
    title: { en: "Migrations you can trust" },
    description: {
      en: "Every migrated balance and record is reconciled against the source before go-live, and you sign off on the checks.",
    },
  },
  {
    id: "fast",
    icon: "fast",
    title: { en: "Fast, visible delivery" },
    description: {
      en: "Short build cycles with a version you can click through at each step, so decisions are made on real screens.",
    },
  },
];
