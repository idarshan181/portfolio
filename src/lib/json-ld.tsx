/* eslint-disable react-dom/no-dangerously-set-innerhtml */
import { spokenLanguages } from '@/resources/about';
import { career, certifications, links, profile, publication } from '@/resources/profile';

/** The day the text of the pages last changed. Change it when you change the text. */
export const UPDATED = '2026-12-26';

const plain = (text: string) => text.replaceAll('\u00A0', ' ');
const url = (path: string) => `${profile.url}${path}`;

/** For pages with internal numbers. It names no employer: see the rule in resources/profile.ts. */
export const author = { '@type': 'Person', 'name': profile.name, 'url': profile.url };

const person = {
  ...author,
  '@id': url('/#person'),
  'jobTitle': profile.role,
  'worksFor': { '@type': 'Organization', 'name': profile.company, 'url': profile.companyUrl },
  'image': url(profile.photo),
  'email': `mailto:${profile.email}`,
  'address': {
    '@type': 'PostalAddress',
    'addressLocality': plain(profile.city),
    'addressRegion': profile.region,
    'addressCountry': 'CA',
  },
  'alumniOf': career.filter(step => step.kind === 'Study').map(({ org }) => ({ '@type': 'CollegeOrUniversity', 'name': org })),
  'hasCredential': certifications.map(name => ({ '@type': 'EducationalOccupationalCredential', name })),
  'knowsLanguage': spokenLanguages,
  'sameAs': links.map(link => link.href),
};

export const website = { '@type': 'WebSite', '@id': url('/#website'), 'url': url('/'), 'name': profile.name, 'inLanguage': 'en-CA' };

export const profilePage = (path: string) => ({
  '@type': 'ProfilePage',
  'url': url(path),
  'dateModified': UPDATED,
  'isPartOf': { '@id': website['@id'] },
  'mainEntity': person,
});

export const paper = {
  '@type': 'ScholarlyArticle',
  'headline': publication.title,
  'name': publication.title,
  'url': publication.href,
  'datePublished': publication.date,
  'author': publication.authors.map(name => name === profile.name ? { '@id': person['@id'], ...author } : { '@type': 'Person', name }),
  'isPartOf': { '@type': 'Event', 'name': publication.venue },
};

export const caseStudy = ({ slug, name, title, summary }: { slug: string; name: string; title: string; summary: string }) => [
  { '@type': 'Article', 'headline': title, 'description': summary, author, 'url': url(`/work/${slug}`), 'mainEntityOfPage': url(`/work/${slug}`), 'image': url('/opengraph-image'), 'dateModified': UPDATED, 'inLanguage': 'en-CA' },
  {
    '@type': 'BreadcrumbList',
    'itemListElement': [['Home', '/'], ['Work', '/work'], [name, `/work/${slug}`]].map(([label, path], i) => ({ '@type': 'ListItem', 'position': i + 1, 'name': label, 'item': url(path) })),
  },
];

/** Structured data for search engines. */
export default function JsonLd({ graph }: { graph: object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003C') }} />;
}
