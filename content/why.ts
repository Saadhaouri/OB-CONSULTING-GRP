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
    title: { en: "French, English and Arabic", fr: "Français, anglais et arabe" },
    description: {
      en: "Workshops, documentation and training in the language your team works in, across France and Morocco.", fr: "Ateliers, documentation et formation dans la langue de votre équipe, en France comme au Maroc.",
    },
  },
  {
    id: "one-roof",
    icon: "layers",
    title: { en: "ERP and custom development in one team", fr: "ERP et développement sur mesure dans une seule équipe" },
    description: {
      en: "When Odoo covers the need we configure it. When it doesn't, we build the missing piece and connect it. No hand-offs between vendors.", fr: "Quand Odoo couvre le besoin, nous le configurons. Sinon, nous développons la pièce manquante et la connectons. Pas d'aller-retour entre prestataires.",
    },
  },
  {
    id: "clean-data",
    icon: "check",
    title: { en: "Migrations you can trust", fr: "Des migrations fiables" },
    description: {
      en: "Every migrated balance and record is reconciled against the source before go-live, and you sign off on the checks.", fr: "Chaque solde et chaque enregistrement migré est rapproché de la source avant la mise en production, et vous validez les contrôles.",
    },
  },
  {
    id: "fast",
    icon: "fast",
    title: { en: "Fast, visible delivery", fr: "Des livraisons rapides et visibles" },
    description: {
      en: "Short build cycles with a version you can click through at each step, so decisions are made on real screens.", fr: "Des cycles courts avec une version testable à chaque étape, pour décider sur de vrais écrans.",
    },
  },
];
