/**
 * Contact details, social links and company identity.
 * TODO: replace every placeholder (example.com, null) with the real values
 * before going live. They are used by the header, contact section, footer,
 * metadata, JSON-LD and the legal pages.
 */

/** null = not provided yet. The legal pages show it as a visible "To complete" marker. */
type Field = string | null;

const legal: {
  companyName: Field;
  legalForm: Field;
  capital: Field;
  address: Field;
  registration: Field;
  vat: Field;
  phone: Field;
  director: Field;
  host: Field;
  /** ISO date of the last change to the legal pages. */
  updated: string;
} = {
  companyName: null, // TODO: registered company name (raison sociale)
  legalForm: null, // TODO: e.g. SAS, SARL, SASU
  capital: null, // TODO: share capital, e.g. "1 000 €"
  address: null, // TODO: registered office address
  registration: null, // TODO: RCS city + SIREN number
  vat: null, // TODO: EU VAT number
  phone: "+33 6 16 63 83 97",
  director: null, // TODO: publication director (directeur de la publication)
  host: null, // TODO: host name, address and phone, e.g. Vercel Inc. if deployed on Vercel
  updated: "2026-12-08",
};

export const site = {
  url: "https://www.example.com", // TODO: production domain (used for metadata)
  email: "contact@example.com", // TODO: real contact email
  linkedin: "https://www.linkedin.com/company/your-company", // TODO: real LinkedIn page
  /** WhatsApp numbers, in international format. An empty list hides WhatsApp in production. */
  whatsapp: [
    { country: "fr", number: "+33 6 16 63 83 97" },
    { country: "ma", number: "+212 7 66 44 42 05" },
  ] as { country: "fr" | "ma"; number: string }[],
  /** Public booking page (Cal.com, Calendly…). null = hidden in production. */
  bookingUrl: null as string | null, // TODO: e.g. https://cal.com/your-name/30min
  locations: ["France", "Morocco"],
  legal,
} as const;

export type LegalField = Exclude<keyof typeof legal, "updated">;
