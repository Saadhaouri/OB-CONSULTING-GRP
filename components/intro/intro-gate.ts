/* Shared by the server layout (inline script) and the client intro. No "use client" here. */

/** Set before first paint by the inline script in the root layout. */
export const INTRO_SEEN_ATTR = "data-intro-seen";
export const INTRO_STORAGE_KEY = "ob-intro";

/**
 * Inline, runs before paint: skips the intro on repeat visits in the same
 * tab session, on deep links (#section) and with reduced motion.
 */
export const introGateScript = `try{if(sessionStorage.getItem("${INTRO_STORAGE_KEY}")||location.hash||matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.setAttribute("${INTRO_SEEN_ATTR}","")}}catch(e){document.documentElement.setAttribute("${INTRO_SEEN_ATTR}","")}`;
