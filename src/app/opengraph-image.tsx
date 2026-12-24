import { renderShareImage } from '@/lib/render-share-image';
import { shareImages, shareSize } from '@/lib/share-image';

export const alt = shareImages[0].alt;
export const size = shareSize;
export const contentType = 'image/png';

export default function Image() {
  return renderShareImage('I lead the platform and still build the hard parts');
}
