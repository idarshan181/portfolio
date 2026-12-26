import type { StaticImageData } from 'next/image';
import armPhone from '@/public/scenes/arm-phone.webp';
import armWide from '@/public/scenes/arm-wide.webp';
import counterPhone from '@/public/scenes/counter-phone.webp';
import counterWide from '@/public/scenes/counter-wide.webp';
import deck from '@/public/scenes/deck.webp';
import jobPhone from '@/public/scenes/job-phone.webp';
import jobWide from '@/public/scenes/job-wide.webp';
import keysPhone from '@/public/scenes/keys-phone.webp';
import keysWide from '@/public/scenes/keys-wide.webp';
import rack from '@/public/scenes/rack.webp';

/** The first picture whose media query matches is used. The last one has no query and is the default. */
export type Still = { src: StaticImageData; media?: string }[];

const pair = (phone: StaticImageData, wide: StaticImageData): Still => [{ src: wide, media: '(min-width: 1000px)' }, { src: phone }];

/** One picture per scene, saved from its own canvas, so the swap to the moving scene cannot be seen. */
export const stills = {
  rack: [{ src: rack }] as Still,
  job: pair(jobPhone, jobWide),
  keys: pair(keysPhone, keysWide),
  counter: pair(counterPhone, counterWide),
  arm: pair(armPhone, armWide),
  deck: [{ src: deck }] as Still,
};
