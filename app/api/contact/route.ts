/**
 * POST /api/contact: validates the contact form and emails it with Resend.
 *
 * Environment (see .env.example):
 *   RESEND_API_KEY      API key from https://resend.com
 *   CONTACT_TO_EMAIL    inbox that receives the messages
 *   CONTACT_FROM_EMAIL  sender on a domain verified in Resend, e.g. "OB Consulting <site@your-domain.com>"
 *
 * Without these, development logs the message and answers OK; production answers 503.
 */
import { NextResponse } from "next/server";
import { isRoutedLocale, pick } from "@/content/i18n";
import { services } from "@/content/services";
import { HONEYPOT, makeContactSchema, MIN_FILL_MS, type ContactResponse } from "@/lib/contact";

export const runtime = "nodejs";

/* Basic per-IP rate limit. Memory only: it resets on restart and is per server
 * instance, which is enough to stop casual abuse on a small site. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
  }
  return false;
}

const reply = (body: ContactResponse, status = 200) => NextResponse.json(body, { status });

/** No line breaks in a subject line. */
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

export async function POST(req: Request) {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return reply({ ok: false, error: "invalid" }, 400);
  }
  if (!raw || typeof raw !== "object") return reply({ ok: false, error: "invalid" }, 400);
  const { [HONEYPOT]: trap, startedAt, locale: rawLocale, ...fields } = raw as Record<string, unknown>;

  // Bots: answer OK so they do not retry, but send nothing.
  if (typeof trap === "string" && trap.trim() !== "") return reply({ ok: true });
  if (typeof startedAt !== "number" || Date.now() - startedAt < MIN_FILL_MS) return reply({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  if (isLimited(ip)) return reply({ ok: false, error: "rate_limited" }, 429);

  const parsed = makeContactSchema().safeParse(fields);
  if (!parsed.success) return reply({ ok: false, error: "invalid" }, 400);
  const v = parsed.data;
  const locale = typeof rawLocale === "string" && isRoutedLocale(rawLocale) ? rawLocale : "en";

  const service = services.find((s) => s.id === v.service);
  const serviceLabel = service ? pick(service.title, locale) : locale === "fr" ? "Autre" : "Other";
  const subject = oneLine(`[Site] ${serviceLabel}: ${v.name}${v.company ? ` (${v.company})` : ""}`).slice(0, 200);
  const text = [
    `Name: ${v.name}`,
    `Company: ${v.company || "-"}`,
    `Email: ${v.email}`,
    `Service: ${serviceLabel}`,
    `Language: ${locale}`,
    "",
    v.message,
  ].join("\n");

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[contact] Resend is not configured, message not sent.\nSubject: ${subject}\n${text}`);
      return reply({ ok: true });
    }
    console.error("[contact] RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL is missing.");
    return reply({ ok: false, error: "not_configured" }, 503);
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: v.email, subject, text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error(`[contact] Resend answered ${res.status}: ${await res.text()}`);
      return reply({ ok: false, error: "send_failed" }, 502);
    }
  } catch (err) {
    console.error("[contact] Resend request failed:", err);
    return reply({ ok: false, error: "send_failed" }, 502);
  }
  return reply({ ok: true });
}
