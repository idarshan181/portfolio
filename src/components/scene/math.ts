export type V3 = [number, number, number];

export const deg = Math.PI / 180;
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const smooth = (a: number, b: number, v: number) => {
  const k = clamp((v - a) / (b - a));
  return k * k * (3 - 2 * k);
};
/** Moves a towards b at rate r, the same on every frame rate. */
export const damp = (a: number, b: number, r: number, dt: number) =>
  lerp(a, b, 1 - Math.exp(-r * dt));

/** A repeatable random source, so the machines are the same on every visit. */
export const rng = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
