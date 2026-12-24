import type { MetadataRoute } from 'next';
import { caseStudies, profile } from '@/resources/profile';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Add your static routes
  const routes = [
    '',
    '/about',
    '/work',
    ...caseStudies.map(study => `/work/${study.slug}`),
    '/now',
    '/contact',
  ];

  return routes.map(route => ({
    url: `${profile.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1 : 0.8,
  }));
}
