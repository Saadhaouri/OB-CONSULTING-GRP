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
  description: Localized;
  /** Short technology or scope tags shown on the card. */
  tags: string[];
};

export const services: Service[] = [
  {
    id: "web-apps",
    icon: "code",
    title: { en: "Custom web apps and APIs" },
    description: {
      en: "Full-stack applications in C#/.NET, ASP.NET Core, React and Next.js. We take them from the first requirements workshop to deployment and keep them running after.",
    },
    tags: ["C# / .NET", "ASP.NET Core", "React", "Next.js", "REST APIs"],
  },
  {
    id: "erp-odoo",
    icon: "erp",
    title: { en: "ERP implementation and Odoo" },
    description: {
      en: "Odoo 16 and 17, Enterprise or Community: installed, configured and customized around how your company actually runs.",
    },
    tags: ["Odoo 16", "Odoo 17", "Enterprise", "Community"],
  },
  {
    id: "data-migration",
    icon: "migration",
    title: { en: "Data migration" },
    description: {
      en: "Moves from Cegid to Odoo Enterprise with data that is reconciled and validated before go-live, not fixed after it.",
    },
    tags: ["Cegid → Odoo", "XML-RPC", "SQL"],
  },
  {
    id: "business-software",
    icon: "software",
    title: { en: "Business software" },
    description: {
      en: "Excel workflows replaced by custom tools for stock, sales, invoicing and reporting, with one source of truth instead of five versions of a file.",
    },
    tags: ["Stock", "Sales", "Invoicing", "Reporting"],
  },
  {
    id: "websites",
    icon: "website",
    title: { en: "Corporate websites and landing pages" },
    description: {
      en: "Fast, modern sites that search engines can read and visitors can use on any phone.",
    },
    tags: ["Next.js", "SEO", "Performance"],
  },
  {
    id: "training-support",
    icon: "support",
    title: { en: "Training and support" },
    description: {
      en: "Hands-on training for the people who will use the tool, and support after launch so small issues never become blockers.",
    },
    tags: ["User training", "Post-launch support"],
  },
];

/** Screens shown on the 3D monitor while scrolling through the hero, in order. */
export const showcase: { id: string; title: Localized; line: Localized }[] = [
  {
    id: "web-app",
    title: { en: "Web apps" },
    line: {
      en: "Full-stack apps in .NET and React, from the first workshop to production.",
    },
  },
  {
    id: "erp",
    title: { en: "ERP dashboards" },
    line: { en: "Odoo 16 and 17 set up around how your team already works." },
  },
  {
    id: "migration",
    title: { en: "Data migration" },
    line: { en: "Cegid to Odoo, reconciled line by line before go-live." },
  },
  {
    id: "api",
    title: { en: "APIs and integrations" },
    line: {
      en: "Your systems talking to each other through clean, documented APIs.",
    },
  },
];
