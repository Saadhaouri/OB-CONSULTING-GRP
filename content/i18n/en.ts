/**
 * English interface copy. Every visible string that is not a piece of
 * editable content (services, projects, stats…) lives here.
 */
export const en = {
  meta: {
    title: "OB Consulting Group: business software, web apps and ERP",
    description:
      "OB Consulting Group builds custom web apps, Odoo ERP systems and clean data migrations for companies in France and Morocco.",
  },
  a11y: {
    skipToContent: "Skip to content",
    mainNav: "Main",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    sceneLabel:
      "Illustration: a desk with a monitor and a small floating robot assistant. The monitor shows the service currently described.",
    loadingScene: "Loading 3D scene",
    showcaseProgress: "Showcase progress",
  },
  brand: {
    name: "OB Consulting Group",
    short: "OB Consulting",
    tagline: "Business software, web apps and ERP. France and Morocco.",
  },
  nav: {
    services: "Services",
    process: "How we work",
    work: "Work",
    why: "Why us",
    contact: "Contact",
    cta: "Book a consultation",
  },
  hero: {
    title: "We turn business processes into software",
    subtitle:
      "Custom web apps, Odoo ERP and clean data migrations for companies in France and Morocco. We start from how your team works today and build the tool around it.",
    primaryCta: "Book a consultation",
    secondaryCta: "See our work",
    scrollHint: "Scroll to see what we build",
    showcaseLabel: "On screen",
  },
  services: {
    title: "What we build",
    intro:
      "One team for the whole job: the ERP, the custom app next to it, the data that moves between them, and the people who use them every day.",
    tagsLabel: "Technologies and scope",
  },
  process: {
    title: "How we work",
    intro:
      "Four steps, the same on every project. You see working software early and decide with real screens, not slides.",
  },
  tech: {
    title: "Tools we use every day",
    intro: "A stack chosen for long-lived business software, not for trends.",
  },
  work: {
    title: "Selected work",
    intro:
      "Projects where a spreadsheet, an old system or a manual process became a piece of software people rely on.",
    problem: "Problem",
    solution: "What we built",
    result: "Result",
    screenshotPlaceholder: "Screenshot coming soon",
  },
  stats: {
    title: "In numbers",
    placeholderNote: "Placeholder value",
  },
  why: {
    title: "Why teams choose us",
  },
  contact: {
    title: "Tell us what slows your team down",
    intro:
      "Describe the process, the tool or the migration. We reply with questions, a first approach and a rough timeline.",
    emailLabel: "Email",
    linkedinLabel: "LinkedIn",
    form: {
      name: "Name",
      company: "Company",
      companyHint: "Optional",
      email: "Work email",
      service: "What do you need?",
      servicePlaceholder: "Choose a service",
      serviceOther: "Something else",
      message: "Message",
      messagePlaceholder:
        "For example: we track stock and invoices in three Excel files and want one tool.",
      submit: "Send message",
      submitting: "Preparing…",
      success:
        "Your email app should now be open with the message ready to send. Not opening? Write to us directly at the address on the left.",
      error:
        "The message could not be prepared. Write to us directly at the address on the left.",
      errors: {
        name: "Enter your name (at least 2 characters).",
        email: "Enter a valid email address, like name@company.com.",
        service: "Choose the service closest to your need.",
        messageShort: "Add a few more details (at least 20 characters).",
        messageLong: "Keep the message under 2,000 characters.",
        company: "Keep the company name under 120 characters.",
      },
    },
  },
  footer: {
    quickLinks: "Site",
    social: "Elsewhere",
    rights: "All rights reserved.",
    backToTop: "Back to top",
  },
} as const;

type Widen<T> = T extends string
  ? string
  : { [K in keyof T]: Widen<T[K]> };

/** Shape every other locale file must follow. */
export type Dictionary = Widen<typeof en>;
