"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { Dictionary } from "@/content/i18n";
import { showPlaceholders, whatsappLines } from "@/lib/channels";
import { cn } from "@/lib/utils";

/**
 * Floating WhatsApp shortcut. Appears once the visitor scrolls past the hero,
 * and steps aside while the contact form is on screen so it never covers it.
 * With one number it links straight to WhatsApp; with several (France, Morocco)
 * it opens a small menu to pick one.
 */
export function WhatsAppButton({ dict }: { dict: Dictionary }) {
  const c = dict.contact;
  const lines = whatsappLines(c.whatsappText);
  const reduced = useReducedMotion();
  const menuId = useId();
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const form = document.getElementById("contact-form");
    const io = form
      ? new IntersectionObserver(([e]) => setFormVisible(e.isIntersecting), { threshold: 0.15 })
      : null;
    if (form && io) io.observe(form);
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);

  // Close the menu on Escape or a click elsewhere.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const visible = pastHero && !formVisible;
  useEffect(() => {
    if (!visible) setOpen(false);
  }, [visible]);

  if (!lines.length && !showPlaceholders) return null;

  const round =
    "relative flex size-14 items-center justify-center rounded-full border border-[#25d366]/50 bg-ink/85 text-[#25d366] shadow-[0_12px_30px_-10px_rgb(0_0_0/0.7)] backdrop-blur-md transition-colors hover:border-[#25d366] hover:bg-[#25d366] hover:text-ink";
  const icon = <MessageCircle className="size-6" strokeWidth={1.8} aria-hidden="true" />;

  let control: React.ReactNode;
  if (!lines.length) {
    // Development only: shows where the button goes until a number is set in content/site.ts.
    control = (
      <span role="img" aria-label={`${c.whatsappAction} (${c.placeholder})`} className={cn(round, "border-dashed")}>
        {icon}
        <span className="absolute -top-2 right-0 rounded-full bg-signal px-1.5 py-0.5 font-mono text-[0.6rem] leading-none text-ink">
          {c.placeholder}
        </span>
      </span>
    );
  } else if (lines.length === 1) {
    control = (
      <a
        href={lines[0].href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${c.whatsappAction} ${dict.a11y.newTab}`}
        title={c.whatsappAction}
        className={round}
      >
        {icon}
      </a>
    );
  } else {
    control = (
      <>
        <AnimatePresence>
          {open ? (
            <motion.div
              id={menuId}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 bottom-[calc(100%+0.75rem)] w-64 origin-bottom-right rounded-2xl border border-line-strong bg-panel/95 p-2 shadow-[0_18px_40px_-14px_rgb(0_0_0/0.8)] backdrop-blur-xl rtl:right-auto rtl:left-0"
            >
              <p className="px-3 pt-2 pb-1.5 text-sm text-mist">{c.whatsappChoose}</p>
              <ul>
                {lines.map((l) => (
                  <li key={l.country}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-snow transition-colors hover:bg-white/[0.06] focus-visible:bg-white/[0.06]"
                    >
                      <span className="font-medium">{c.countries[l.country]}</span>
                      <span className="font-mono text-[0.82rem] text-mist" dir="ltr">
                        {l.number}
                      </span>
                      <span className="sr-only"> {dict.a11y.newTab}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={c.whatsappAction}
          title={c.whatsappAction}
          onClick={() => setOpen((v) => !v)}
          className={round}
        >
          {open ? <X className="size-6" strokeWidth={1.8} aria-hidden="true" /> : icon}
        </button>
      </>
    );
  }

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          ref={rootRef}
          key="wa"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 rtl:right-auto rtl:left-5"
        >
          {control}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
