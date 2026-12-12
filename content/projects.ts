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
    sector: { en: "Optical retail", fr: "Optique" },
    stack: [".NET 7", "React", "TypeScript"],
    // TODO: confirm problem / solution / result wording with the client.
    problem: {
      en: "An optical shop handling customers, prescriptions, frames and orders across separate tools and paper.", fr: "Un magasin d'optique qui gérait clients, ordonnances, montures et commandes entre plusieurs outils et du papier.",
    },
    solution: {
      en: "A shop management system covering customer files, prescriptions, stock and sales in one web app.", fr: "Un logiciel de gestion de magasin qui réunit fiches clients, ordonnances, stock et ventes dans une seule application web.",
    },
    result: {
      en: "PLACEHOLDER: add the confirmed outcome for the shop.", fr: "PLACEHOLDER: ajouter le résultat confirmé pour le magasin.",
    },
  },
  {
    id: "betypara",
    name: "BetyPara",
    sector: { en: "Parapharmacy", fr: "Parapharmacie" },
    stack: [".NET 7", "React", "SQL Server"],
    // TODO: confirm problem / solution / result wording with the client.
    problem: {
      en: "A parapharmacy with a large product catalogue, expiry dates and supplier orders to follow by hand.", fr: "Une parapharmacie avec un large catalogue, des dates de péremption et des commandes fournisseurs suivies à la main.",
    },
    solution: {
      en: "A management app for products, stock levels, purchasing and sales backed by SQL Server.", fr: "Une application de gestion des produits, du stock, des achats et des ventes, sur SQL Server.",
    },
    result: {
      en: "PLACEHOLDER: add the confirmed outcome for the parapharmacy.", fr: "PLACEHOLDER: ajouter le résultat confirmé pour la parapharmacie.",
    },
  },
  {
    id: "emeuble",
    name: "Emeuble",
    sector: { en: "Furniture", fr: "Ameublement" },
    stack: [".NET 7", "React"],
    // TODO: confirm problem / solution / result wording with the client.
    problem: {
      en: "A furniture business running orders, stock and invoices from a set of Excel workbooks.", fr: "Une entreprise d'ameublement qui gérait commandes, stock et factures dans plusieurs classeurs Excel.",
    },
    solution: {
      en: "A business app that replaced the workbooks with shared, validated data for orders, stock and invoicing.", fr: "Une application métier qui a remplacé les classeurs par des données partagées et contrôlées pour les commandes, le stock et la facturation.",
    },
    result: {
      en: "PLACEHOLDER: add the confirmed outcome after replacing Excel.", fr: "PLACEHOLDER: ajouter le résultat confirmé après le remplacement d'Excel.",
    },
  },
  {
    id: "odoo-migration",
    name: "Odoo ERP migration",
    sector: { en: "ERP", fr: "ERP" },
    stack: ["Odoo 16 / 17", "XML-RPC", "SQL"],
    // TODO: confirm problem / solution / result wording with the client.
    problem: {
      en: "Years of accounting and commercial data in Cegid that had to move to Odoo without losing history.", fr: "Des années de données comptables et commerciales dans Cegid à migrer vers Odoo sans perdre l'historique.",
    },
    solution: {
      en: "A scripted migration over XML-RPC and SQL with reconciliation checks run before each import.", fr: "Une migration scriptée en XML-RPC et SQL, avec des contrôles de rapprochement avant chaque import.",
    },
    result: {
      en: "PLACEHOLDER: add the confirmed migration outcome.", fr: "PLACEHOLDER: ajouter le résultat confirmé de la migration.",
    },
  },
];
