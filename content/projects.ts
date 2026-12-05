import type { Localized } from "./i18n/config";

export type Project = {
  id: string;
  name: string;
  sector: Localized;
  stack: string[];
  problem: Localized;
  solution: Localized;
  /**
   * Keep results factual. Add measured outcomes (time saved, errors avoided…)
   * only once the client has confirmed them.
   */
  result: Localized;
  /** Path to a real screenshot in /public, e.g. "/work/optique.webp". */
  image?: string;
};

export const projects: Project[] = [
  {
    id: "optique-management",
    name: "Optique Management",
    sector: { en: "Optical retail" },
    stack: [".NET 7", "React", "TypeScript"],
    // TODO: confirm problem / solution / result wording with the client.
    problem: {
      en: "An optical shop handling customers, prescriptions, frames and orders across separate tools and paper.",
    },
    solution: {
      en: "A shop management system covering customer files, prescriptions, stock and sales in one web app.",
    },
    result: {
      en: "PLACEHOLDER: add the confirmed outcome for the shop.",
    },
  },
  {
    id: "betypara",
    name: "BetyPara",
    sector: { en: "Parapharmacy" },
    stack: [".NET 7", "React", "SQL Server"],
    // TODO: confirm problem / solution / result wording with the client.
    problem: {
      en: "A parapharmacy with a large product catalogue, expiry dates and supplier orders to follow by hand.",
    },
    solution: {
      en: "A management app for products, stock levels, purchasing and sales backed by SQL Server.",
    },
    result: {
      en: "PLACEHOLDER: add the confirmed outcome for the parapharmacy.",
    },
  },
  {
    id: "emeuble",
    name: "Emeuble",
    sector: { en: "Furniture" },
    stack: [".NET 7", "React"],
    // TODO: confirm problem / solution / result wording with the client.
    problem: {
      en: "A furniture business running orders, stock and invoices from a set of Excel workbooks.",
    },
    solution: {
      en: "A business app that replaced the workbooks with shared, validated data for orders, stock and invoicing.",
    },
    result: {
      en: "PLACEHOLDER: add the confirmed outcome after replacing Excel.",
    },
  },
  {
    id: "odoo-migration",
    name: "Odoo ERP migration",
    sector: { en: "ERP" },
    stack: ["Odoo 16 / 17", "XML-RPC", "SQL"],
    // TODO: confirm problem / solution / result wording with the client.
    problem: {
      en: "Years of accounting and commercial data in Cegid that had to move to Odoo without losing history.",
    },
    solution: {
      en: "A scripted migration over XML-RPC and SQL with reconciliation checks run before each import.",
    },
    result: {
      en: "PLACEHOLDER: add the confirmed migration outcome.",
    },
  },
];
