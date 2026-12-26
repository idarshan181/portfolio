import { Color, SRGBColorSpace } from 'three';

/* Paint comes from the CSS tokens in globals.css, so the machines and the page share one set of colours. */
const names = ['yellow', 'red', 'steel', 'white', 'ink', 'graphite', 'dark', 'chrome', 'shade'] as const;
export type PaintName = (typeof names)[number];

const rootCss = getComputedStyle(document.documentElement);

/** A token as CSS text, for 2D canvases. */
export const css = (name: PaintName) => rootCss.getPropertyValue(`--color-${name}`).trim();
/** The wide cut of the page's typeface, for 2D canvases. */
export const displayFont = (size: number, weight = 850) => `${weight} expanded ${size}px ${rootCss.getPropertyValue('--font-body')}`;

const pixel = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true })!;
const read = (name: PaintName) => {
  pixel.fillStyle = css(name);
  pixel.fillRect(0, 0, 1, 1);
  const [r, g, b] = pixel.getImageData(0, 0, 1, 1).data;
  return new Color().setRGB(r / 255, g / 255, b / 255, SRGBColorSpace);
};

/** The paints as three.js colours. Clone one before you change it. */
export const P = Object.fromEntries(names.map(name => [name, read(name)])) as Record<PaintName, Color>;

/** k above 0 mixes in white, k below 0 darkens. */
export const tint = (c: Color, k: number) => {
  const o = c.clone();
  return k >= 0 ? o.lerp(new Color(1, 1, 1), k) : o.multiplyScalar(1 + k);
};
