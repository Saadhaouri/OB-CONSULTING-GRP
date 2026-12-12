import type { Localized } from "./i18n/config";

export type ServiceIcon =
  | "code"
  | "erp"
  | "migration"
  | "software"
  | "website"
  | "support";

export type Service = {
  id: string;
  icon: ServiceIcon;
  title: Localized;
  /** One or two words, set very large in the scroll scene. */
  short: Localized;
  description: Localized;
  /** Short technology or scope tags shown on the card. */
  tags: Localized<string[]>;
};

export const services: Service[] = [
  {
    id: "web-apps",
    icon: "code",
    title: { en: "Custom web apps and APIs", fr: "Applications web et API sur mesure" },
    short: { en: "Web apps", fr: "Apps web" },
    description: {
      en: "Full-stack applications in C#/.NET, ASP.NET Core, React and Next.js. We take them from the first requirements workshop to deployment and keep them running after.", fr: "Des applications full-stack en C#/.NET, ASP.NET Core, React et Next.js. Nous les menons du premier atelier de cadrage jusqu'au déploiement, puis nous assurons leur bon fonctionnement.",
    },
    tags: { en: ["C# / .NET", "ASP.NET Core", "React", "Next.js", "REST APIs"], fr: ["C# / .NET", "ASP.NET Core", "React", "Next.js", "API REST"] },
  },
  {
    id: "erp-odoo",
    icon: "erp",
    title: { en: "ERP implementation and Odoo", fr: "Intégration ERP et Odoo" },
    short: { en: "Odoo ERP", fr: "ERP Odoo" },
    description: {
      en: "Odoo 16 and 17, Enterprise or Community: installed, configured and customized around how your company actually runs.", fr: "Odoo 16 et 17, Enterprise ou Community : installé, configuré et adapté au fonctionnement réel de votre entreprise.",
    },
    tags: { en: ["Odoo 16", "Odoo 17", "Enterprise", "Community"] },
  },
  {
    id: "data-migration",
    icon: "migration",
    title: { en: "Data migration", fr: "Migration de données" },
    short: { en: "Migration", fr: "Migration" },
    description: {
      en: "Moves from Cegid to Odoo Enterprise with data that is reconciled and validated before go-live, not fixed after it.", fr: "Passage de Cegid à Odoo Enterprise avec des données rapprochées et validées avant la mise en production, pas corrigées après.",
    },
    tags: { en: ["Cegid → Odoo", "XML-RPC", "SQL"] },
  },
  {
    id: "business-software",
    icon: "software",
    title: { en: "Business software", fr: "Logiciels métier" },
    short: { en: "Business tools", fr: "Outils métier" },
    description: {
      en: "Excel workflows replaced by custom tools for stock, sales, invoicing and reporting, with one source of truth instead of five versions of a file.", fr: "Des processus Excel remplacés par des outils sur mesure pour le stock, les ventes, la facturation et le reporting, avec une seule source de vérité au lieu de cinq versions d'un fichier.",
    },
    tags: { en: ["Stock", "Sales", "Invoicing", "Reporting"], fr: ["Stock", "Ventes", "Facturation", "Reporting"] },
  },
  {
    id: "websites",
    icon: "website",
    title: { en: "Corporate websites and landing pages", fr: "Sites vitrines et landing pages" },
    short: { en: "Websites", fr: "Sites web" },
    description: {
      en: "Fast, modern sites that search engines can read and visitors can use on any phone.", fr: "Des sites rapides et modernes, lisibles par les moteurs de recherche et agréables sur tous les téléphones.",
    },
    tags: { en: ["Next.js", "SEO", "Performance"] },
  },
  {
    id: "training-support",
    icon: "support",
    title: { en: "Training and support", fr: "Formation et support" },
    short: { en: "Training", fr: "Formation" },
    description: {
      en: "Hands-on training for the people who will use the tool, and support after launch so small issues never become blockers.", fr: "Une formation pratique pour les personnes qui utiliseront l'outil, et un support après le lancement pour que les petits problèmes ne deviennent jamais bloquants.",
    },
    tags: { en: ["User training", "Post-launch support"], fr: ["Formation des utilisateurs", "Support après lancement"] },
  },
];

/** Screens shown on the 3D monitor while scrolling through the hero, in order. */
export const showcase: { id: string; title: Localized; line: Localized }[] = [
  {
    id: "web-app",
    title: { en: "Web apps", fr: "Apps web" },
    line: {
      en: "Full-stack apps in .NET and React, from the first workshop to production.", fr: "Des applications full-stack en .NET et React, du premier atelier à la production.",
    },
  },
  {
    id: "erp",
    title: { en: "ERP dashboards", fr: "Tableaux de bord ERP" },
    line: { en: "Odoo 16 and 17 set up around how your team already works.", fr: "Odoo 16 et 17 configurés autour de la façon dont votre équipe travaille déjà." },
  },
  {
    id: "migration",
    title: { en: "Data migration", fr: "Migration de données" },
    line: { en: "Cegid to Odoo, reconciled line by line before go-live.", fr: "De Cegid à Odoo, rapproché ligne par ligne avant la mise en production." },
  },
  {
    id: "api",
    title: { en: "APIs and integrations", fr: "API et intégrations" },
    line: {
      en: "Your systems talking to each other through clean, documented APIs.", fr: "Vos systèmes qui communiquent via des API propres et documentées.",
    },
  },
];
