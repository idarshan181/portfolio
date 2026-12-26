import { renderShareImage } from '@/lib/render-share-image';
import { shareImages, shareSize } from '@/lib/share-image';
import { profile } from '@/resources/profile';

export const alt = shareImages[0].alt;
export const size = shareSize;
export const contentType = 'image/jpeg';

export default function Image() {
  return renderShareImage('I design systems\nthat perform\nat scale.', `${profile.name}, ${profile.title}`);
}
