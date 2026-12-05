import { ArrowUp, Mail } from "lucide-react";
import { LinkedInIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";
import type { Dictionary } from "@/content/i18n";
import { site } from "@/content/site";

export function Footer({ dict }: { dict: Dictionary }) {
  const year = new Date().getFullYear();
  const links = [
    { href: "#services", label: dict.nav.services },
    { href: "#process", label: dict.nav.process },
    { href: "#work", label: dict.nav.work },
    { href: "#why", label: dict.nav.why },
    { href: "#contact", label: dict.nav.contact },
  ];

  return (
    <footer className="relative border-t border-line bg-ink/80">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo name={dict.brand.name} />
          <p className="mt-5 max-w-[34ch] leading-relaxed text-mist">{dict.brand.tagline}</p>
        </div>

        <nav aria-labelledby="footer-site">
          <h2 id="footer-site" className="font-sans text-sm font-semibold text-snow">
            {dict.footer.quickLinks}
          </h2>
          <ul className="mt-4 space-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-block py-1.5 text-mist transition-colors hover:text-snow">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-semibold text-snow">{dict.footer.social}</h2>
          <ul className="mt-4 flex gap-2">
            <li>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${dict.contact.linkedinLabel} (opens in a new tab)`}
                className="flex size-11 items-center justify-center rounded-xl border border-line-strong text-snow transition-colors hover:border-signal/60 hover:text-signal"
              >
                <LinkedInIcon className="size-[18px]" />
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                aria-label={`${dict.contact.emailLabel}: ${site.email}`}
                className="flex size-11 items-center justify-center rounded-xl border border-line-strong text-snow transition-colors hover:border-signal/60 hover:text-signal"
              >
                <Mail className="size-[18px]" strokeWidth={1.6} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-sm text-mist sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {year} {dict.brand.name}. {dict.footer.rights}
          </p>
          <a href="#top" className="inline-flex items-center gap-2 py-1 transition-colors hover:text-snow">
            <ArrowUp className="size-4" aria-hidden="true" />
            {dict.footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
