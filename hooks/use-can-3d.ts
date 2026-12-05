"use client";

import { useEffect, useState } from "react";
import { useMediaQuery, usePrefersReducedMotion } from "./use-media";

type NavigatorHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

function detectLowPower(): boolean {
  const nav = navigator as NavigatorHints;
  const cores = nav.hardwareConcurrency ?? 8;
  const memory = nav.deviceMemory ?? 8;
  if (cores <= 2 || memory <= 2 || nav.connection?.saveData) return true;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    return !gl;
  } catch {
    return true;
  }
}

/**
 * Decides whether to render the live 3D hero.
 * "pending" until checked on the client, then "yes" or "no".
 * Falls back to the static poster on small screens, low-power or
 * data-saver devices, missing WebGL, and when reduced motion is requested.
 */
export function useCan3D(): "pending" | "yes" | "no" {
  const wide = useMediaQuery("(min-width: 900px)", false);
  const reduced = usePrefersReducedMotion();
  const [lowPower, setLowPower] = useState<boolean | null>(null);

  useEffect(() => {
    setLowPower(detectLowPower());
  }, []);

  if (lowPower === null) return "pending";
  return wide && !reduced && !lowPower ? "yes" : "no";
}
