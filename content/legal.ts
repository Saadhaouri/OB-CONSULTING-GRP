/**
 * Text of the legal notice and the privacy policy.
 * Company facts come from `site.legal` (content/site.ts); missing ones show a
 * visible "To complete" marker on the page.
 *
 * TODO(legal review): this is a starting point written for a small B2B
 * marketing site with a contact form. Have it checked by a lawyer or your
 * accountant before going live, and update it if you add analytics, cookies,
 * a newsletter or another email provider.
 *
 * In text, {email} is replaced by the contact email.
 */
import type { Localized } from "@/content/i18n";
import type { LegalField } from "@/content/site";

export type LegalBlock =
  | { kind: "p"; text: Localized }
  | { kind: "list"; items: Localized[] }
  | { kind: "facts"; rows: { label: Localized; value: LegalField | "email" }[] };

export type LegalSection = { id: string; title: Localized; blocks: LegalBlock[] };

export const legalNotice: LegalSection[] = [
  {
    id: "publisher",
    title: { en: "Website publisher", fr: "Éditeur du site" },
    blocks: [
      {
        kind: "facts",
        rows: [
          { label: { en: "Company name", fr: "Raison sociale" }, value: "companyName" },
          { label: { en: "Legal form", fr: "Forme juridique" }, value: "legalForm" },
          { label: { en: "Share capital", fr: "Capital social" }, value: "capital" },
          { label: { en: "Registered office", fr: "Siège social" }, value: "address" },
          { label: { en: "Registration (RCS / SIREN)", fr: "Immatriculation (RCS / SIREN)" }, value: "registration" },
          { label: { en: "EU VAT number", fr: "N° de TVA intracommunautaire" }, value: "vat" },
          { label: { en: "Email", fr: "E-mail" }, value: "email" },
          { label: { en: "Phone", fr: "Téléphone" }, value: "phone" },
        ],
      },
    ],
  },
  {
    id: "director",
    title: { en: "Publication director", fr: "Directeur de la publication" },
    blocks: [{ kind: "facts", rows: [{ label: { en: "Name", fr: "Nom" }, value: "director" }] }],
  },
  {
    id: "hosting",
    title: { en: "Hosting", fr: "Hébergement" },
    blocks: [{ kind: "facts", rows: [{ label: { en: "Host", fr: "Hébergeur" }, value: "host" }] }],
  },
  {
    id: "ip",
    title: { en: "Intellectual property", fr: "Propriété intellectuelle" },
    blocks: [
      {
        kind: "p",
        text: {
          en: "The texts, visuals, logo and code of this website belong to the publisher unless stated otherwise. Copying or reusing them, in whole or in part, needs written permission.",
          fr: "Les textes, visuels, logo et code de ce site appartiennent à l'éditeur, sauf mention contraire. Toute reproduction, totale ou partielle, nécessite une autorisation écrite.",
        },
      },
      {
        kind: "p",
        text: {
          en: "Product names such as Odoo, Cegid, .NET or React are trademarks of their owners. Naming them describes the tools we work with and does not mean a partnership.",
          fr: "Les noms de produits comme Odoo, Cegid, .NET ou React sont des marques de leurs propriétaires. Les citer décrit les outils avec lesquels nous travaillons et ne signifie pas un partenariat.",
        },
      },
      {
        kind: "p",
        text: {
          en: "The screens shown on the site are illustrations, not screenshots of client software.",
          fr: "Les écrans présentés sur le site sont des illustrations, pas des captures de logiciels clients.",
        },
      },
    ],
  },
  {
    id: "links",
    title: { en: "Links to other websites", fr: "Liens vers d'autres sites" },
    blocks: [
      {
        kind: "p",
        text: {
          en: "This website links to other websites, such as LinkedIn. The publisher does not control their content and is not responsible for it.",
          fr: "Ce site contient des liens vers d'autres sites, comme LinkedIn. L'éditeur ne contrôle pas leur contenu et n'en est pas responsable.",
        },
      },
    ],
  },
  {
    id: "data",
    title: { en: "Personal data", fr: "Données personnelles" },
    blocks: [
      {
        kind: "p",
        text: {
          en: "How we handle the details you send through the contact form is explained in the privacy policy.",
          fr: "La façon dont nous traitons les informations envoyées via le formulaire de contact est expliquée dans la politique de confidentialité.",
        },
      },
    ],
  },
];

export const privacyPolicy: LegalSection[] = [
  {
    id: "controller",
    title: { en: "Who is responsible for your data", fr: "Responsable du traitement" },
    blocks: [
      {
        kind: "facts",
        rows: [
          { label: { en: "Company", fr: "Société" }, value: "companyName" },
          { label: { en: "Address", fr: "Adresse" }, value: "address" },
          { label: { en: "Contact", fr: "Contact" }, value: "email" },
        ],
      },
    ],
  },
  {
    id: "collected",
    title: { en: "What we collect", fr: "Données collectées" },
    blocks: [
      {
        kind: "p",
        text: {
          en: "When you use the contact form, we receive:",
          fr: "Lorsque vous utilisez le formulaire de contact, nous recevons :",
        },
      },
      {
        kind: "list",
        items: [
          { en: "your name and, if you give it, your company;", fr: "votre nom et, si vous l'indiquez, votre entreprise ;" },
          { en: "your work email address;", fr: "votre adresse e-mail professionnelle ;" },
          { en: "the service you chose and your message.", fr: "le service choisi et votre message." },
        ],
      },
      {
        kind: "p",
        text: {
          en: "To block spam, your IP address is kept in server memory for at most 10 minutes to limit the number of messages. It is not stored anywhere else. Like any website, our host also keeps technical access logs.",
          fr: "Pour bloquer le spam, votre adresse IP est gardée en mémoire sur le serveur 10 minutes au plus afin de limiter le nombre de messages. Elle n'est enregistrée nulle part ailleurs. Comme pour tout site, notre hébergeur conserve aussi des journaux techniques d'accès.",
        },
      },
    ],
  },
  {
    id: "purpose",
    title: { en: "Why we use it", fr: "Finalités et base légale" },
    blocks: [
      {
        kind: "list",
        items: [
          {
            en: "To answer your request and, if you ask, prepare a proposal. Legal basis: steps taken at your request before a contract (Art. 6(1)(b) GDPR).",
            fr: "Répondre à votre demande et, si vous le souhaitez, préparer une proposition. Base légale : mesures précontractuelles prises à votre demande (art. 6.1.b du RGPD).",
          },
          {
            en: "To protect the form against abuse. Legal basis: our legitimate interest (Art. 6(1)(f) GDPR).",
            fr: "Protéger le formulaire contre les abus. Base légale : notre intérêt légitime (art. 6.1.f du RGPD).",
          },
        ],
      },
      {
        kind: "p",
        text: {
          en: "We do not sell your data, and we do not add you to a mailing list.",
          fr: "Nous ne vendons pas vos données et ne vous inscrivons à aucune liste de diffusion.",
        },
      },
    ],
  },
  {
    id: "recipients",
    title: { en: "Who receives it", fr: "Destinataires" },
    blocks: [
      {
        kind: "p",
        text: {
          en: "Only the OB Consulting Group team reads your message. Two service providers handle it on our behalf: our website host, and Resend, Inc. (United States), which delivers the form's emails. Transfers outside the European Union rely on the safeguards set by the GDPR, such as the European Commission's standard contractual clauses.",
          fr: "Seule l'équipe d'OB Consulting Group lit votre message. Deux prestataires le traitent pour notre compte : l'hébergeur du site, et Resend, Inc. (États-Unis), qui achemine les e-mails du formulaire. Les transferts hors de l'Union européenne reposent sur les garanties prévues par le RGPD, comme les clauses contractuelles types de la Commission européenne.",
        },
      },
    ],
  },
  {
    id: "channels",
    title: { en: "WhatsApp and appointment booking", fr: "WhatsApp et prise de rendez-vous" },
    blocks: [
      {
        kind: "p",
        text: {
          en: "The WhatsApp and booking buttons open services run by other companies (WhatsApp by Meta, and our booking tool). Nothing is loaded from them until you click. What you send there is also covered by their own privacy policies.",
          fr: "Les boutons WhatsApp et de prise de rendez-vous ouvrent des services gérés par d'autres sociétés (WhatsApp, de Meta, et notre outil de réservation). Rien n'est chargé depuis ces services avant votre clic. Ce que vous y envoyez relève aussi de leurs propres politiques de confidentialité.",
        },
      },
    ],
  },
  {
    id: "retention",
    title: { en: "How long we keep it", fr: "Durée de conservation" },
    blocks: [
      {
        kind: "p",
        text: {
          en: "We keep your messages for 3 years after our last exchange, then delete them. If we work together, the data needed for the contract is kept for the time required by law.",
          fr: "Nous conservons vos messages 3 ans après notre dernier échange, puis les supprimons. Si nous travaillons ensemble, les données nécessaires au contrat sont conservées pendant la durée imposée par la loi.",
        },
      },
    ],
  },
  {
    id: "rights",
    title: { en: "Your rights", fr: "Vos droits" },
    blocks: [
      {
        kind: "p",
        text: {
          en: "You can ask to access, correct or delete your data, to limit its use, to object to it, or to receive it in a portable format. Write to {email}. We answer within one month.",
          fr: "Vous pouvez demander l'accès à vos données, leur rectification ou leur effacement, la limitation de leur utilisation, vous y opposer, ou les recevoir dans un format portable. Écrivez à {email}. Nous répondons sous un mois.",
        },
      },
      {
        kind: "p",
        text: {
          en: "If you think your rights are not respected, you can complain to the CNIL in France (www.cnil.fr) or, in Morocco, to the CNDP (www.cndp.ma) under Law 09-08.",
          fr: "Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir la CNIL en France (www.cnil.fr) ou, au Maroc, la CNDP (www.cndp.ma) au titre de la loi 09-08.",
        },
      },
    ],
  },
  {
    id: "cookies",
    title: { en: "Cookies and local storage", fr: "Cookies et stockage local" },
    blocks: [
      {
        kind: "p",
        text: {
          en: "This website sets no cookies and uses no advertising or analytics trackers. It only stores one value in your browser's session storage (ob-intro) so the opening animation plays once per visit. It is deleted when you close the tab.",
          fr: "Ce site ne dépose aucun cookie et n'utilise aucun traceur publicitaire ou de mesure d'audience. Il enregistre seulement une valeur dans le stockage de session de votre navigateur (ob-intro) pour que l'animation d'ouverture ne s'affiche qu'une fois par visite. Elle est supprimée à la fermeture de l'onglet.",
        },
      },
    ],
  },
  {
    id: "changes",
    title: { en: "Changes", fr: "Modifications" },
    blocks: [
      {
        kind: "p",
        text: {
          en: "We update this page when our practices change. The date at the top shows the last update.",
          fr: "Nous mettons cette page à jour lorsque nos pratiques changent. La date en haut indique la dernière mise à jour.",
        },
      },
    ],
  },
];
