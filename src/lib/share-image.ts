import { profile } from '@/resources/profile';

export const shareSize = { width: 1200, height: 630 };

// A page that sets its own openGraph loses the image from src/app/opengraph-image.tsx, so it has to name it.
export const shareImages = [{ url: '/opengraph-image', ...shareSize, alt: `${profile.name}, ${profile.role}` }];
