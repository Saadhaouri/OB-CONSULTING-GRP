import type { Localized } from "./i18n/config";

export type ProcessStep = {
  id: string;
  title: Localized;
  description: Localized;
  deliverable: Localized;
};

export const processSteps: ProcessStep[] = [
  {
    id: "discover",
    title: { en: "Discover", fr: "Découverte" },
    description: {
      en: "We sit with the people who do the work, map the current process and find where time and data get lost.", fr: "Nous rencontrons les personnes qui font le travail, cartographions le processus actuel et repérons où se perdent le temps et les données.",
    },
    deliverable: { en: "A written scope and priorities", fr: "Un périmètre écrit et des priorités" },
  },
  {
    id: "design",
    title: { en: "Design", fr: "Conception" },
    description: {
      en: "Screens, data model and integrations designed together and validated with you before any build starts.", fr: "Écrans, modèle de données et intégrations conçus ensemble et validés avec vous avant le début du développement.",
    },
    deliverable: { en: "Clickable mockups and a plan", fr: "Des maquettes cliquables et un planning" },
  },
  {
    id: "build",
    title: { en: "Build", fr: "Développement" },
    description: {
      en: "Short cycles with a working version to try at each step. Data is migrated and checked alongside the build.", fr: "Des cycles courts avec une version fonctionnelle à tester à chaque étape. Les données sont migrées et contrôlées en parallèle.",
    },
    deliverable: { en: "Working software, deployed", fr: "Un logiciel fonctionnel, déployé" },
  },
  {
    id: "train-support",
    title: { en: "Train and support", fr: "Formation et support" },
    description: {
      en: "Training for each team, documentation in their language, and support once the tool is in daily use.", fr: "Une formation pour chaque équipe, une documentation dans sa langue et un support une fois l'outil utilisé au quotidien.",
    },
    deliverable: { en: "A team that uses the tool", fr: "Une équipe qui utilise l'outil" },
  },
];
