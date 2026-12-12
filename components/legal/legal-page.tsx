import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { localeHref, localeTag, pick, type Dictionary, type RoutedLocale } from "@/content/i18n";
import type { LegalBlock, LegalSection } from "@/content/legal";
import { site, type LegalField } from "@/content/site";

/** Splits text on {email} and links the address. */
function Text({ text }: { text: string }) {
  const parts = text.split("{email}");
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 ? (
            <a href={`mailto:${site.email}`} className="text-snow underline underline-offset-4 hover:text-signal">
              {site.email}
            </a>
          ) : null}
        </span>
      ))}
    </>
  );
}

function FactValue({ field, dict }: { field: LegalField | "email"; dict: Dictionary }) {
  if (field === "email") {
    return (
      <a href={`mailto:${site.email}`} className="break-all text-snow underline underline-offset-4 hover:text-signal">
        {site.email}
      </a>
    );
  }
  const value = site.legal[field];
  if (value) return <span className="text-snow">{value}</span>;
  // Visible marker so a missing legal fact cannot go live unnoticed.
  return (
    <span className="rounded-md border border-dashed border-signal/50 bg-signal/10 px-2 py-0.5 font-mono text-[0.8rem] text-signal">
      {dict.legal.toComplete}
    </span>
  );
}

function Block({ block, dict, locale }: { block: LegalBlock; dict: Dictionary; locale: RoutedLocale }) {
  if (block.kind === "p") {
    return (
      <p className="leading-relaxed text-mist">
        <Text text={pick(block.text, locale)} />
      </p>
    );
  }
  if (block.kind === "list") {
    return (
      <ul className="list-disc space-y-2 pl-5 leading-relaxed text-mist marker:text-signal/70">
        {block.items.map((item, i) => (
          <li key={i}>
            <Text text={pick(item, locale)} />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white/[0.02]">
      {block.rows.map((row) => (
        <div key={row.value} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[14rem_1fr] sm:gap-6">
          <dt className="text-sm text-mist">{pick(row.label, locale)}</dt>
          <dd>
            <FactValue field={row.value} dict={dict} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function LegalPage({
  dict,
  locale,
  page,
  title,
  sections,
}: {
  dict: Dictionary;
  locale: RoutedLocale;
  page: "/legal" | "/privacy";
  title: string;
  sections: LegalSection[];
}) {
  const updated = new Intl.DateTimeFormat(localeTag[locale], { dateStyle: "long" }).format(new Date(site.legal.updated));
  return (
    <>
      <Header dict={dict} locale={locale} page={page} intro={false} />
      <main id="main" className="relative pt-32 pb-24 sm:pt-40 sm:pb-32">
        <div id="top" className="mx-auto max-w-3xl px-5 sm:px-8">
          <a
            href={localeHref(locale)}
            className="inline-flex items-center gap-2 py-1 text-sm text-mist transition-colors hover:text-snow"
          >
            <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
            {dict.legal.backHome}
          </a>
          <h1 className="mt-6 font-display text-[clamp(2.2rem,1.4rem+3vw,3.6rem)] leading-[1.05] font-medium tracking-tight text-snow">
            {title}
          </h1>
          <p className="mt-4 text-sm text-mist">
            {dict.legal.updated} <time dateTime={site.legal.updated}>{updated}</time>
          </p>

          <nav aria-labelledby="toc-title" className="mt-10 rounded-2xl border border-line p-5">
            <h2 id="toc-title" className="font-sans text-sm font-semibold text-snow">
              {dict.legal.onThisPage}
            </h2>
            <ol className="mt-3 grid gap-1 sm:grid-cols-2">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="inline-flex gap-2 py-1 text-mist transition-colors hover:text-snow">
                    <span className="font-mono text-[0.8rem] text-signal/80">{String(i + 1).padStart(2, "0")}</span>
                    {pick(s.title, locale)}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-14 space-y-14">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-28">
                <h2 id={`${s.id}-title`} className="flex items-baseline gap-3 font-display text-xl font-medium text-snow sm:text-2xl">
                  <span className="font-mono text-sm text-signal/80">{String(i + 1).padStart(2, "0")}</span>
                  {pick(s.title, locale)}
                </h2>
                <div className="mt-5 space-y-4">
                  {s.blocks.map((b, j) => (
                    <Block key={j} block={b} dict={dict} locale={locale} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer dict={dict} locale={locale} page={page} />
    </>
  );
}
