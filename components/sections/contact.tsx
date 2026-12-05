"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, Loader2, Mail } from "lucide-react";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { LinkedInIcon } from "@/components/ui/icons";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Reveal } from "@/components/ui/reveal";
import { Textarea } from "@/components/ui/textarea";
import { pick, type Dictionary, type Locale } from "@/content/i18n";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const serviceIds: [string, ...string[]] = ["other", ...services.map((s) => s.id)];

function makeSchema(e: Dictionary["contact"]["form"]["errors"]) {
  return z.object({
    name: z.string().trim().min(2, { error: e.name }).max(100, { error: e.name }),
    company: z.string().trim().max(120, { error: e.company }),
    email: z.email({ error: e.email }),
    service: z.enum(serviceIds, { error: e.service }),
    message: z
      .string()
      .trim()
      .min(20, { error: e.messageShort })
      .max(2000, { error: e.messageLong }),
  });
}

type FormValues = z.infer<ReturnType<typeof makeSchema>>;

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

export function Contact({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const f = dict.contact.form;
  const uid = useId();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(makeSchema(f.errors)),
    defaultValues: { name: "", company: "", email: "", service: "", message: "" },
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  const onSubmit = async (values: FormValues) => {
    setStatus("idle");
    try {
      /*
       * TODO(backend): replace this mailto hand-off with a real request, e.g.
       *   await fetch("/api/contact", { method: "POST", body: JSON.stringify(values) })
       * and create app/api/contact/route.ts that sends the message with Resend
       * (https://resend.com/docs/send-with-nextjs). Validate again on the server
       * with the same zod schema and add basic rate limiting / a honeypot field.
       */
      const serviceLabel =
        values.service === "other"
          ? f.serviceOther
          : pick(services.find((s) => s.id === values.service)!.title, locale);
      const subject = `${serviceLabel}: ${values.name}${values.company ? ` (${values.company})` : ""}`;
      const body = `${values.message}\n\n${values.name}\n${values.company}\n${values.email}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("success");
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
    <section id="contact" aria-labelledby="contact-title" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <h2
            id="contact-title"
            className="text-[clamp(1.9rem,1.2rem+2.6vw,3.2rem)] leading-[1.06] font-medium tracking-[-0.03em] text-snow"
          >
            {dict.contact.title}
          </h2>
          <p className="mt-5 max-w-[46ch] text-[1.0625rem] leading-relaxed text-mist">{dict.contact.intro}</p>

          <ul className="mt-10 space-y-3">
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
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </span>
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="glass grid gap-5 rounded-3xl p-5 sm:grid-cols-2 sm:p-8"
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
            </div>

            <div id={`${uid}-status`} role="status" aria-live="polite" className="sm:col-span-2 empty:hidden">
              {status === "success" ? (
                <p className="flex items-start gap-2 rounded-xl border border-tile/30 bg-tile/10 px-4 py-3 text-[0.95rem] text-[#9ff0e5]">
                  <CircleCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  {f.success}
                </p>
              ) : status === "error" ? (
                <p className="flex items-start gap-2 rounded-xl border border-ember/40 bg-ember/10 px-4 py-3 text-[0.95rem] text-ember">
                  <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  {f.error}
                </p>
              ) : null}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
