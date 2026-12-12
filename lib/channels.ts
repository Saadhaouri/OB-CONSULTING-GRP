import { site } from "@/content/site";

/**
 * Contact channels that need a value from content/site.ts.
 * While a value is missing, development shows a marked placeholder and
 * production hides the channel, so no broken link ever ships.
 */
export const showPlaceholders = process.env.NODE_ENV !== "production";

export type WhatsAppLine = { country: "fr" | "ma"; number: string; href: string };

/** One entry per WhatsApp number, with its wa.me link (message prefilled when `text` is given). */
export function whatsappLines(text?: string): WhatsAppLine[] {
  return site.whatsapp.map(({ country, number }) => ({
    country,
    number,
    href: `https://wa.me/${number.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`,
  }));
}

export const bookingHref = () => site.bookingUrl;
