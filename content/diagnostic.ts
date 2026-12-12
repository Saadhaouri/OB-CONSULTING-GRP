/**
 * Cegid → Odoo migration diagnostic: 6 questions, a complexity level and the
 * steps that apply. Weights (0, 1, 2) are a simple rule of thumb to start the
 * conversation, not a quote: the page says so.
 */
import type { Localized } from "@/content/i18n";

export type DiagnosticOption = {
  id: string;
  label: Localized;
  weight: 0 | 1 | 2;
  /** Shown under "What weighs most" when this answer adds complexity. */
  why?: Localized;
  /** Extra step added to the plan when this answer is picked. */
  step?: Localized;
  /** Where the extra step goes: first, just before the switch, or (default) after the mapping. */
  stepAt?: "start" | "beforeSwitch";
};

export type DiagnosticQuestion = { id: string; title: Localized; hint?: Localized; options: DiagnosticOption[] };

export const questions: DiagnosticQuestion[] = [
  {
    id: "scope",
    title: { en: "What do you run in Cegid today?", fr: "Qu'utilisez-vous dans Cegid aujourd'hui ?" },
    options: [
      { id: "accounting", weight: 0, label: { en: "Accounting only", fr: "La comptabilité seulement" } },
      {
        id: "sales",
        weight: 1,
        label: { en: "Accounting and sales / invoicing", fr: "La comptabilité et la gestion commerciale" },
        why: {
          en: "Customers, products and open invoices move too, not just the ledger.",
          fr: "Clients, articles et factures ouvertes sont repris en plus de la comptabilité.",
        },
        step: { en: "Map customers, products and price lists to Odoo Sales.", fr: "Faire correspondre clients, articles et tarifs avec Odoo Ventes." },
      },
      {
        id: "erp",
        weight: 2,
        label: { en: "A full ERP: stock, purchasing, production…", fr: "Un ERP complet : stock, achats, production…" },
        why: {
          en: "Several modules move at once, with stock values that must match accounting.",
          fr: "Plusieurs modules migrent en même temps, avec des valeurs de stock qui doivent correspondre à la comptabilité.",
        },
        step: { en: "Migrate stock and purchasing, then check stock value against the ledger.", fr: "Migrer stock et achats, puis contrôler la valeur du stock avec la comptabilité." },
      },
    ],
  },
  {
    id: "history",
    title: { en: "How much history do you want in Odoo?", fr: "Quel historique voulez-vous dans Odoo ?" },
    options: [
      { id: "opening", weight: 0, label: { en: "Opening balances only", fr: "Les soldes d'ouverture seulement" } },
      {
        id: "two",
        weight: 1,
        label: { en: "The last 1 to 2 financial years", fr: "Les 1 à 2 derniers exercices" },
        why: { en: "Detailed entries are moved, not only balances.", fr: "Les écritures détaillées sont reprises, pas seulement les soldes." },
        step: { en: "Move detailed entries year by year and reconcile each closing.", fr: "Reprendre les écritures détaillées exercice par exercice et rapprocher chaque clôture." },
      },
      {
        id: "more",
        weight: 2,
        label: { en: "3 years or more", fr: "3 ans ou plus" },
        why: {
          en: "Long history means more volume and older data that often follows other rules.",
          fr: "Un long historique signifie plus de volume et des données anciennes qui suivent souvent d'autres règles.",
        },
        step: { en: "Move detailed entries year by year and reconcile each closing.", fr: "Reprendre les écritures détaillées exercice par exercice et rapprocher chaque clôture." },
      },
    ],
  },
  {
    id: "companies",
    title: { en: "How many companies or files?", fr: "Combien de sociétés ou de dossiers ?" },
    options: [
      { id: "one", weight: 0, label: { en: "One", fr: "Une seule" } },
      {
        id: "few",
        weight: 1,
        label: { en: "2 or 3", fr: "2 ou 3" },
        why: { en: "Each company has its own chart of accounts to align.", fr: "Chaque société a son propre plan comptable à aligner." },
        step: { en: "Align the charts of accounts across companies before migrating.", fr: "Harmoniser les plans comptables entre sociétés avant la migration." },
      },
      {
        id: "many",
        weight: 2,
        label: { en: "4 or more", fr: "4 ou plus" },
        why: {
          en: "Many companies, often with inter-company flows to keep consistent.",
          fr: "Beaucoup de sociétés, souvent avec des flux intersociétés à garder cohérents.",
        },
        step: { en: "Align the charts of accounts across companies before migrating.", fr: "Harmoniser les plans comptables entre sociétés avant la migration." },
      },
    ],
  },
  {
    id: "quality",
    title: { en: "How clean is your data?", fr: "Vos données sont-elles propres ?" },
    options: [
      { id: "clean", weight: 0, label: { en: "Clean and reconciled", fr: "Propres et lettrées" } },
      {
        id: "some",
        weight: 1,
        label: { en: "Some duplicates and accounts to review", fr: "Quelques doublons et comptes à revoir" },
        why: { en: "Duplicates and loose accounts must be fixed before moving.", fr: "Les doublons et comptes mal tenus doivent être corrigés avant la reprise." },
        step: { en: "Clean up duplicates and unreconciled accounts first.", fr: "Nettoyer d'abord les doublons et les comptes non lettrés." },
        stepAt: "start",
      },
      {
        id: "unknown",
        weight: 2,
        label: { en: "We don't really know", fr: "Nous ne savons pas vraiment" },
        why: { en: "Nobody knows the state of the data yet: that is the first thing to find out.", fr: "Personne ne connaît encore l'état des données : c'est la première chose à vérifier." },
        step: { en: "Start with a data quality audit on a copy of the Cegid file.", fr: "Commencer par un audit de qualité sur une copie du dossier Cegid." },
        stepAt: "start",
      },
    ],
  },
  {
    id: "links",
    title: { en: "What is connected to Cegid?", fr: "Qu'est-ce qui est connecté à Cegid ?" },
    hint: { en: "Bank feeds, payroll, online shop, Excel exports…", fr: "Flux bancaires, paie, boutique en ligne, exports Excel…" },
    options: [
      { id: "none", weight: 0, label: { en: "Nothing", fr: "Rien" } },
      {
        id: "some",
        weight: 1,
        label: { en: "1 or 2 tools", fr: "1 ou 2 outils" },
        why: { en: "Those tools must be reconnected to Odoo.", fr: "Ces outils doivent être reconnectés à Odoo." },
        step: { en: "Reconnect each tool to Odoo and test the flows end to end.", fr: "Reconnecter chaque outil à Odoo et tester les flux de bout en bout." },
      },
      {
        id: "many",
        weight: 2,
        label: { en: "3 or more", fr: "3 ou plus" },
        why: { en: "Many flows to rebuild and test, each with its own format.", fr: "Beaucoup de flux à refaire et à tester, chacun avec son format." },
        step: { en: "Reconnect each tool to Odoo and test the flows end to end.", fr: "Reconnecter chaque outil à Odoo et tester les flux de bout en bout." },
      },
    ],
  },
  {
    id: "deadline",
    title: { en: "When do you want to switch?", fr: "Quand voulez-vous basculer ?" },
    options: [
      { id: "open", weight: 0, label: { en: "No fixed date yet", fr: "Pas encore de date" } },
      {
        id: "six",
        weight: 1,
        label: { en: "Within 6 months", fr: "D'ici 6 mois" },
        step: { en: "Pick the switch date at a period close.", fr: "Caler la date de bascule sur une clôture de période." },
        stepAt: "beforeSwitch",
      },
      {
        id: "soon",
        weight: 2,
        label: { en: "In under 3 months", fr: "Dans moins de 3 mois" },
        why: { en: "A short deadline leaves little room for test runs.", fr: "Une échéance courte laisse peu de place aux migrations de test." },
        step: { en: "Plan the switch at a period close, with a fallback plan.", fr: "Prévoir la bascule à une clôture de période, avec un plan de repli." },
        stepAt: "beforeSwitch",
      },
    ],
  },
];

/** Steps every migration goes through, in order. Extra steps are slotted in by `stepAt`. */
export const baseSteps: { id: string; text: Localized }[] = [
  { id: "map", text: { en: "Map the Cegid chart of accounts and journals to Odoo.", fr: "Faire correspondre le plan comptable et les journaux Cegid avec Odoo." } },
  { id: "test", text: { en: "Run a test migration on a copy of your data.", fr: "Faire une migration de test sur une copie de vos données." } },
  { id: "check", text: { en: "Reconcile the trial balance account by account.", fr: "Rapprocher la balance générale compte par compte." } },
  { id: "switch", text: { en: "Switch over, then follow the first closing together.", fr: "Basculer, puis suivre ensemble la première clôture." } },
];

export type Level = "low" | "medium" | "high";
export const MAX_SCORE = questions.length * 2;
export const levelFor = (score: number): Level => (score <= 3 ? "low" : score <= 7 ? "medium" : "high");
