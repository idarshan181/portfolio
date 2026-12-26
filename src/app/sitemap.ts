import type { MetadataRoute } from 'next';
import { UPDATED } from '@/lib/json-ld';
import { caseStudies } from '@/resources/caseStudies';
import { profile } from '@/resources/profile';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/work', ...caseStudies.map(study => `/work/${study.slug}`), '/about', '/contact']
    .map(path => ({ url: `${profile.url}${path}`, lastModified: UPDATED }));
}
