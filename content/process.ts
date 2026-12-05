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
    title: { en: "Discover" },
    description: {
      en: "We sit with the people who do the work, map the current process and find where time and data get lost.",
    },
    deliverable: { en: "A written scope and priorities" },
  },
  {
    id: "design",
    title: { en: "Design" },
    description: {
      en: "Screens, data model and integrations designed together and validated with you before any build starts.",
    },
    deliverable: { en: "Clickable mockups and a plan" },
  },
  {
    id: "build",
    title: { en: "Build" },
    description: {
      en: "Short cycles with a working version to try at each step. Data is migrated and checked alongside the build.",
    },
    deliverable: { en: "Working software, deployed" },
  },
  {
    id: "train-support",
    title: { en: "Train and support" },
    description: {
      en: "Training for each team, documentation in their language, and support once the tool is in daily use.",
    },
    deliverable: { en: "A team that uses the tool" },
  },
];
