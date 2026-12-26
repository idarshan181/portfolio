import { profile } from '@/resources/profile';

/** --color-steel from globals.css, for places that cannot read CSS variables. */
export const GROUND = '#dfe3e6';

export const shareSize = { width: 1200, height: 630 };

// A page that sets its own openGraph loses the image from src/app/opengraph-image.tsx, so it has to name it.
export const shareImages = [{ url: '/opengraph-image', ...shareSize, alt: `${profile.name}, ${profile.title}` }];
