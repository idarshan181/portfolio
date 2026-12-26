import { notFound } from 'next/navigation';
import { renderShareImage } from '@/lib/render-share-image';
import { shareSize } from '@/lib/share-image';
import { caseStudies } from '@/resources/caseStudies';
import { profile } from '@/resources/profile';

// Not `export const alt`: each case study needs its own alt text.
export function generateImageMetadata({ params }: { params: { slug: string } }) {
  return caseStudies.filter(({ slug }) => slug === params.slug).map(({ title }) => ({
    id: 'share',
    alt: `${title}, a case study by ${profile.name}, ${profile.title}`,
    size: shareSize,
    contentType: 'image/jpeg',
  }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudies.find(item => item.slug === slug) ?? notFound();
  return renderShareImage(study.title, `${profile.name}, ${profile.title}`);
}
