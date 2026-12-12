"use client";

import { useSyncExternalStore } from "react";

export { INTRO_SEEN_ATTR, INTRO_STORAGE_KEY } from "./intro-gate";

/**
 * Tiny shared flag: has the opening logo intro finished (or been skipped)?
 * The hero waits for it before playing its own entrance.
 */
let done = false;
const listeners = new Set<() => void>();

export function markIntroDone() {
  if (done) return;
  done = true;
  listeners.forEach((l) => l());
}

export function useIntroDone() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => done,
    () => false,
  );
}
