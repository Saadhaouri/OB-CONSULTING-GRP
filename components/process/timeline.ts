/**
 * Scroll choreography for the pinned "How we work" scene.
 * `p` is 0 → 1 across the pinned section; the four steps share it evenly.
 */
export const STEP_COUNT = 4;

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

/** Eased 0 → 1 ramp between `a` and `b`. */
export const ramp = (p: number, a: number, b: number) => smooth(clamp01((p - a) / (b - a)));

export const stepAt = (p: number) => Math.min(STEP_COUNT - 1, Math.max(0, Math.floor(p * STEP_COUNT)));

/** Transition windows (centred on the step boundaries). Each block starts a little after the previous one. */
export const STAGGER = 0.018;
export const T_WIRE: [number, number] = [0.17, 0.27]; // notes → mockups
export const T_BUILD: [number, number] = [0.42, 0.52]; // mockups → working app
export const T_LIVE: [number, number] = [0.7, 0.8]; // app → team using it

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
