/**
 * Contact form schema, shared by the form (client) and /api/contact (server)
 * so both validate the same way.
 */
import { z } from "zod";
import { services } from "@/content/services";

export const serviceIds: [string, ...string[]] = ["other", ...services.map((s) => s.id)];

type ErrorKey = "name" | "company" | "email" | "service" | "messageShort" | "messageLong";

/** Pass translated messages on the client; the server uses zod's defaults. */
export function makeContactSchema(e: Partial<Record<ErrorKey, string>> = {}) {
  return z.object({
    name: z.string().trim().min(2, { error: e.name }).max(100, { error: e.name }),
    company: z.string().trim().max(120, { error: e.company }),
    email: z.email({ error: e.email }),
    service: z.enum(serviceIds, { error: e.service }),
    message: z.string().trim().min(20, { error: e.messageShort }).max(2000, { error: e.messageLong }),
  });
}

export type ContactValues = z.infer<ReturnType<typeof makeContactSchema>>;

/** A person needs at least this long to fill the form. Faster posts are bots. */
export const MIN_FILL_MS = 3000;

/** Name of the hidden field that only bots fill in. */
export const HONEYPOT = "website";

export type ContactResponse = { ok: true } | { ok: false; error: "invalid" | "rate_limited" | "not_configured" | "send_failed" };
