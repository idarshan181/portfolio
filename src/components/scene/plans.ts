/* Shared by the page and the scenes, so it must stay free of three.js. */

/** The scenes change their plan at these widths. They match the sm, md and lg screens in tailwind.config.ts. */
export const NARROW = 1000;
export const narrow = () => innerWidth < NARROW;
export const planKey = () =>
  [600, NARROW, 1200].filter(w => innerWidth >= w).length;
