"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { localeHref, localeTag, routedLocales, type Dictionary, type Locale } from "@/content/i18n";
import { cn } from "@/lib/utils";

/** Link to the same page in the other language. Full page load, keeps the section hash. */
function LanguageSwitch({
  dict,
  locale,
  page,
  className,
}: {
  dict: Dictionary;
  locale: Locale;
  page: string;
  className?: string;
}) {
  const other = routedLocales.find((l) => l !== locale) ?? "en";
  const href = localeHref(other, page);
  return (
    <a
      href={href}
      hrefLang={localeTag[other]}
      lang={localeTag[other]}
      onClick={(e) => {
        // Keep the visitor on the same section.
        if (window.location.hash) {
          e.preventDefault();
          window.location.href = href + window.location.hash;
        }
      }}
      aria-label={dict.language.switchTo}
      title={dict.language.switchTo}
      className={cn(
        "inline-flex h-10 min-w-11 items-center justify-center rounded-full border border-line-strong px-3 font-mono text-[0.8rem] text-mist transition-colors hover:border-signal/60 hover:text-snow",
        className,
      )}
    >
      {dict.language.short}
    </a>
  );
}

export function Header({
  dict,
  locale,
  page = "",
  intro = true,
}: {
  dict: Dictionary;
  locale: Locale;
  /** Current page path without the locale ("/privacy"), "" for home. Section links then point back to home. */
  page?: string;
  /** Set false on pages without the opening intro so the logo is not hidden waiting for it. */
  intro?: boolean;
}) {
  const base = page ? localeHref(locale) : "";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const links = [
    { href: `${base}#process`, label: dict.nav.process },
    { href: `${base}#services`, label: dict.nav.services },
    { href: `${base}#work`, label: dict.nav.work },
    { href: `${base}#why`, label: dict.nav.why },
    { href: `${base}#contact`, label: dict.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || open
          ? "border-b border-line bg-ink/75 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href={page ? localeHref(locale) : "#top"} className="rounded-md" aria-label={dict.brand.name}>
          <Logo name={dict.brand.name} introTarget={intro} />
        </a>

        <nav aria-label={dict.a11y.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-3.5 py-2 text-[0.92rem] text-mist transition-colors hover:text-snow"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitch dict={dict} locale={locale} page={page} />
          <a
            href={`${base}#contact`}
            className={cn(
              buttonVariants({ size: "lg" }),
              "hidden h-10 rounded-full px-5 font-semibold hover:bg-signal-soft sm:inline-flex",
            )}
          >
            {dict.nav.cta}
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-snow hover:bg-white/5 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? dict.a11y.closeMenu : dict.a11y.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label={dict.a11y.mainNav}
        hidden={!open}
        className="border-t border-line px-5 pt-2 pb-6 sm:px-8 lg:hidden"
      >
        <ul className="flex flex-col">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block border-b border-line py-4 font-display text-lg text-snow"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={`${base}#contact`}
          onClick={() => setOpen(false)}
          className={cn(buttonVariants({ size: "lg" }), "mt-6 h-12 w-full rounded-full font-semibold")}
        >
          {dict.nav.cta}
        </a>
      </nav>
    </header>
  );
}
