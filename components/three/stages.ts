/**
 * Scroll choreography shared by the DOM captions and the 3D scene.
 * `progress` is 0 → 1 across the pinned hero.
 */
export const STAGE_COUNT = 4;

/** Headline is visible until this progress, then the service captions take over. */
export const HEADLINE_END = 0.12;

export function stageAt(progress: number): number {
  return Math.min(STAGE_COUNT - 1, Math.max(0, Math.floor(progress * STAGE_COUNT)));
}

type Vec3 = [number, number, number];

/** Camera keyframes in scene space: [progress, position, lookAt]. */
export const cameraKeys: { at: number; pos: Vec3; look: Vec3 }[] = [
  { at: 0.0, pos: [-0.1, 1.7, 7.0], look: [0.1, 0.85, 0] },
  { at: 0.16, pos: [-0.2, 1.4, 5.6], look: [0.05, 0.95, -0.3] }, // web app
  { at: 0.4, pos: [-2.4, 1.85, 5.0], look: [0.1, 0.92, -0.3] }, // ERP, from the left
  { at: 0.63, pos: [2.1, 2.7, 5.3], look: [0.45, 0.9, -0.15] }, // migration, high right with the agent
  { at: 0.86, pos: [0.2, 1.2, 4.6], look: [0.15, 1.0, -0.35] }, // API, closer and level
  { at: 1.0, pos: [0.2, 1.3, 4.8], look: [0.15, 1.0, -0.35] },
];

const smooth = (t: number) => t * t * (3 - 2 * t);

/** Interpolated camera target for a given progress. Writes into `outPos` / `outLook`. */
export function cameraAt(progress: number, outPos: Vec3, outLook: Vec3) {
  const p = Math.min(1, Math.max(0, progress));
  let i = 0;
  while (i < cameraKeys.length - 2 && p > cameraKeys[i + 1].at) i++;
  const a = cameraKeys[i];
  const b = cameraKeys[i + 1];
  const t = smooth(Math.min(1, Math.max(0, (p - a.at) / (b.at - a.at))));
  for (let k = 0; k < 3; k++) {
    outPos[k] = a.pos[k] + (b.pos[k] - a.pos[k]) * t;
    outLook[k] = a.look[k] + (b.look[k] - a.look[k]) * t;
  }
}

/** Scene anchors (scene space). */
export const MONITOR_POS: Vec3 = [-0.3, 1.02, -0.4];
export const AGENT_POS: Vec3 = [1.45, 0.78, 0.1];
