"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarClock, CircleAlert, CircleCheck, Loader2, Mail, MessageCircle } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { ContactFinale } from "@/components/contact/finale";
import { Button } from "@/components/ui/button";
import { LinkedInIcon } from "@/components/ui/icons";
import { bookingHref, showPlaceholders, whatsappLines } from "@/lib/channels";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Reveal } from "@/components/ui/reveal";
import { Textarea } from "@/components/ui/textarea";
import { localeHref, pick, type Dictionary, type Locale } from "@/content/i18n";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { PREFILL_EVENT, type PrefillDetail } from "@/lib/contact-prefill";
import { HONEYPOT, makeContactSchema, type ContactResponse, type ContactValues as FormValues } from "@/lib/contact";
import { cn } from "@/lib/utils";

const fieldClass =
  "h-12 rounded-xl border-line-strong bg-ink-2/70 px-4 text-base text-snow placeholder:text-mist/60 focus-visible:border-signal focus-visible:ring-signal/25 aria-invalid:border-ember aria-invalid:ring-ember/20";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-sm text-ember">
      <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

function PlaceholderBadge({ label }: { label: string }) {
  return <span className="rounded-full bg-signal px-1.5 py-0.5 font-mono text-[0.65rem] leading-none text-ink">{label}</span>;
}

/** A contact row; without a link (value not set yet) it renders as a marked placeholder. Development only. */
function ChannelLink({
  href,
  label,
  value,
  placeholder,
  newTab,
  icon,
}: {
  href: string | null;
  label: string;
  value: string;
  placeholder: string;
  newTab: string;
  icon: React.ReactNode;
}) {
  const inner = (
    <>
      <span className="flex size-11 items-center justify-center rounded-xl border border-line-strong text-signal transition-colors group-hover:border-signal/60">
        {icon}
      </span>
      <span>
        <span className="block text-sm text-mist">{label}</span>
        <span className="flex items-center gap-2 underline-offset-4 group-hover:underline">
          {value}
          {href ? <span className="sr-only"> {newTab}</span> : <PlaceholderBadge label={placeholder} />}
        </span>
      </span>
    </>
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-4 rounded-xl py-1 pr-2 text-snow">
      {inner}
    </a>
  ) : (
    <span className="inline-flex items-center gap-4 rounded-xl py-1 pr-2 text-snow">{inner}</span>
  );
}

export function Contact({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const f = dict.contact.form;
  const uid = useId();
  const [status, setStatus] = useState<"idle" | "success" | "error" | "rate_limited">("idle");
  // When the form appeared: posts faster than a person can type are dropped as bots.
  const startedAt = useRef(0);
  const trapRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(makeContactSchema(f.errors)),
    defaultValues: { name: "", company: "", email: "", service: "", message: "" },
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  // The cost simulator can hand over its numbers. Never overwrite what the visitor typed.
  const lastPrefill = useRef("");
  const lastService = useRef("");
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const { message, service } = (e as CustomEvent<PrefillDetail>).detail;
      const current = getValues("message");
      if (!current || current === lastPrefill.current) {
        setValue("message", message, { shouldDirty: true });
        lastPrefill.current = message;
      }
      const currentService = getValues("service");
      if (service && (!currentService || currentService === lastService.current)) {
        setValue("service", service, { shouldDirty: true });
        lastService.current = service;
      }
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, [getValues, setValue]);

  const onSubmit = async (values: FormValues) => {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          locale,
          startedAt: startedAt.current,
          [HONEYPOT]: trapRef.current?.value ?? "",
        }),
      });
      const data = (await res.json().catch(() => null)) as ContactResponse | null;
      if (data?.ok) {
        setStatus("success");
        reset();
      } else {
        setStatus(data?.error === "rate_limited" ? "rate_limited" : "error");
      }
    } catch {
      setStatus("error");
    }
  };

  const ids = {
    name: `${uid}-name`,
    company: `${uid}-company`,
    email: `${uid}-email`,
    service: `${uid}-service`,
    message: `${uid}-message`,
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative pb-24 sm:pb-32">
      <ContactFinale dict={dict} />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <ul className="space-y-3 lg:pt-4">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex items-center gap-4 rounded-xl py-1 pr-2 text-snow"
              >
                <span className="flex size-11 items-center justify-center rounded-xl border border-line-strong text-signal transition-colors group-hover:border-signal/60">
                  <Mail className="size-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-mist">{dict.contact.emailLabel}</span>
                  <span className="block break-all underline-offset-4 group-hover:underline">{site.email}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-4 rounded-xl py-1 pr-2 text-snow"
              >
                <span className="flex size-11 items-center justify-center rounded-xl border border-line-strong text-signal transition-colors group-hover:border-signal/60">
                  <LinkedInIcon className="size-[18px]" />
                </span>
                <span>
                  <span className="block text-sm text-mist">{dict.contact.linkedinLabel}</span>
                  <span className="block underline-offset-4 group-hover:underline">
                    {dict.brand.name}
                    <span className="sr-only"> {dict.a11y.newTab}</span>
                  </span>
                </span>
              </a>
            </li>
            {whatsappLines(dict.contact.whatsappText).map((l) => (
              <li key={l.country}>
                <ChannelLink
                  href={l.href}
                  label={`${dict.contact.whatsappLabel} · ${dict.contact.countries[l.country]}`}
                  value={l.number}
                  placeholder={dict.contact.placeholder}
                  newTab={dict.a11y.newTab}
                  icon={<MessageCircle className="size-5" strokeWidth={1.6} aria-hidden="true" />}
                />
              </li>
            ))}
            {!whatsappLines().length && showPlaceholders ? (
              <li>
                <ChannelLink
                  href={null}
                  label={dict.contact.whatsappLabel}
                  value={dict.contact.whatsappAction}
                  placeholder={dict.contact.placeholder}
                  newTab={dict.a11y.newTab}
                  icon={<MessageCircle className="size-5" strokeWidth={1.6} aria-hidden="true" />}
                />
              </li>
            ) : null}
          </ul>

          {bookingHref() || showPlaceholders ? (
            <div className="mt-10 rounded-2xl border border-line-strong bg-white/[0.02] p-5">
              <div className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-signal/40 text-signal">
                  <CalendarClock className="size-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-sans text-base font-semibold text-snow">{dict.contact.bookingTitle}</h3>
                  <p className="mt-1 text-[0.95rem] leading-relaxed text-mist">{dict.contact.bookingText}</p>
                  {bookingHref() ? (
                    <a
                      href={bookingHref()!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex h-11 items-center gap-2 rounded-full border border-signal/60 px-5 text-[0.95rem] font-semibold text-signal transition-colors hover:bg-signal hover:text-ink"
                    >
                      {dict.contact.bookingAction}
                      <span className="sr-only"> {dict.a11y.newTab}</span>
                    </a>
                  ) : (
                    <span className="mt-4 inline-flex h-11 items-center gap-2 rounded-full border border-dashed border-signal/60 px-5 text-[0.95rem] text-signal">
                      {dict.contact.bookingAction}
                      <PlaceholderBadge label={dict.contact.placeholder} />
                    </span>
                  )}
                </div>
              </div>
            </div>
          ) : null}
        </Reveal>

        <Reveal delay={0.08}>
          <form
            id="contact-form"
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="glass relative grid scroll-mt-28 gap-5 rounded-3xl p-5 sm:grid-cols-2 sm:p-8"
            aria-describedby={status !== "idle" ? `${uid}-status` : undefined}
          >
            <div>
              <Label htmlFor={ids.name} className="mb-2 text-snow">
                {f.name}
              </Label>
              <Input
                id={ids.name}
                autoComplete="name"
                className={fieldClass}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? `${ids.name}-err` : undefined}
                {...register("name")}
              />
              <FieldError id={`${ids.name}-err`} message={errors.name?.message} />
            </div>

            <div>
              <Label htmlFor={ids.company} className="mb-2 text-snow">
                {f.company} <span className="font-normal text-mist">({f.companyHint})</span>
              </Label>
              <Input
                id={ids.company}
                autoComplete="organization"
                className={fieldClass}
                aria-invalid={!!errors.company}
                aria-describedby={errors.company ? `${ids.company}-err` : undefined}
                {...register("company")}
              />
              <FieldError id={`${ids.company}-err`} message={errors.company?.message} />
            </div>

            <div>
              <Label htmlFor={ids.email} className="mb-2 text-snow">
                {f.email}
              </Label>
              <Input
                id={ids.email}
                type="email"
                inputMode="email"
                autoComplete="email"
                spellCheck={false}
                className={fieldClass}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? `${ids.email}-err` : undefined}
                {...register("email")}
              />
              <FieldError id={`${ids.email}-err`} message={errors.email?.message} />
            </div>

            <div>
              <Label htmlFor={ids.service} className="mb-2 text-snow">
                {f.service}
              </Label>
              {/* Native select: best keyboard, screen reader and mobile support. */}
              <div className="relative">
                <select
                  id={ids.service}
                  className={cn(
                    fieldClass,
                    "w-full appearance-none border pr-10 outline-none focus-visible:ring-3",
                  )}
                  aria-invalid={!!errors.service}
                  aria-describedby={errors.service ? `${ids.service}-err` : undefined}
                  {...register("service")}
                >
                  <option value="" disabled>
                    {f.servicePlaceholder}
                  </option>
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {pick(s.title, locale)}
                    </option>
                  ))}
                  <option value="other">{f.serviceOther}</option>
                </select>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-mist rtl:right-auto rtl:left-4"
                >
                  <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </div>
              <FieldError id={`${ids.service}-err`} message={errors.service?.message} />
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor={ids.message} className="mb-2 text-snow">
                {f.message}
              </Label>
              <Textarea
                id={ids.message}
                rows={5}
                placeholder={f.messagePlaceholder}
                className={cn(fieldClass, "h-auto min-h-36 py-3")}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? `${ids.message}-err` : undefined}
                {...register("message")}
              />
              <FieldError id={`${ids.message}-err`} message={errors.message?.message} />
            </div>

            {/* Honeypot: hidden from people and screen readers, bots fill it in. */}
            <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
              <label htmlFor={`${uid}-${HONEYPOT}`}>{f.honeypot}</label>
              <input ref={trapRef} id={`${uid}-${HONEYPOT}`} name={HONEYPOT} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
            </div>

            <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-12 rounded-full px-7 text-[0.95rem] font-semibold hover:bg-signal-soft"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" aria-hidden="true" />
                    {f.submitting}
                  </>
                ) : (
                  f.submit
                )}
              </Button>
              <p className="text-sm text-mist">
                {f.consent}{" "}
                <a href={localeHref(locale, "/privacy")} className="text-snow underline underline-offset-4 hover:text-signal">
                  {f.consentLink}
                </a>
              </p>
            </div>

            <div id={`${uid}-status`} role="status" aria-live="polite" className="sm:col-span-2 empty:hidden">
              {status === "success" ? (
                <p className="flex items-start gap-2 rounded-xl border border-tile/30 bg-tile/10 px-4 py-3 text-[0.95rem] text-[#9ff0e5]">
                  <CircleCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  {f.success}
                </p>
              ) : status === "error" || status === "rate_limited" ? (
                <p className="flex items-start gap-2 rounded-xl border border-ember/40 bg-ember/10 px-4 py-3 text-[0.95rem] text-ember">
                  <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  {status === "rate_limited" ? f.rateLimited : f.error}
                </p>
              ) : null}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
