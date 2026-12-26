import type { MetadataRoute } from 'next';
import { GROUND } from '@/lib/share-image';
import { profile } from '@/resources/profile';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name}, ${profile.title}`,
    short_name: profile.name,
    description: `${profile.name} ${profile.intro}.`,
    start_url: '/',
    display: 'browser',
    background_color: GROUND,
    theme_color: GROUND,
    icons: [192, 512].map(size => ({ src: `/icon-${size}.png`, sizes: `${size}x${size}`, type: 'image/png', purpose: 'any' })),
  };
}
