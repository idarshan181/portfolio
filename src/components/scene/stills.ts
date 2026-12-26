import type { StaticImageData } from 'next/image';
import armPhone from '@/public/scenes/arm-phone.webp';
import armWide from '@/public/scenes/arm-wide.webp';
import counterPhone from '@/public/scenes/counter-phone.webp';
import counterWide from '@/public/scenes/counter-wide.webp';
import deck from '@/public/scenes/deck.webp';
import keysPhone from '@/public/scenes/keys-phone.webp';
import keysWide from '@/public/scenes/keys-wide.webp';
import rack from '@/public/scenes/rack.webp';
import strengthsPhone from '@/public/scenes/strengths-phone.webp';
import strengthsWide from '@/public/scenes/strengths-wide.webp';

/** The first picture whose media query matches is used. The last one has no query and is the default. */
export type Still = { src: StaticImageData; media?: string }[];

const pair = (phone: StaticImageData, wide: StaticImageData): Still => [{ src: wide, media: '(min-width: 1000px)' }, { src: phone }];

/** One picture per scene, saved from its own canvas, so the swap to the moving scene cannot be seen. */
export const stills = {
  rack: [{ src: rack }] as Still,
  strengths: pair(strengthsPhone, strengthsWide),
  keys: pair(keysPhone, keysWide),
  counter: pair(counterPhone, counterWide),
  arm: pair(armPhone, armWide),
  deck: [{ src: deck }] as Still,
};
