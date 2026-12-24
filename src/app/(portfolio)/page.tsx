/* eslint-disable react-dom/no-dangerously-set-innerhtml */
import { SquareArrowOutUpRight } from 'lucide-react';

import Link from 'next/link';

import Hero from '@/components/landing/Hero';
import { ProjectsGrid } from '@/components/Project/ProjectGrid';
// PROTOTYPE: home redesign variants, switch with ?variant=A|B|C
import { PrototypeSwitcher } from '@/components/prototype/PrototypeSwitcher';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { about, baseURL, home, person } from '@/resources';
import { getBaseUrl } from '@/utils/Helpers';
import VariantA, { name as nameA } from './_prototype/VariantA';
import VariantB, { name as nameB } from './_prototype/VariantB';
import VariantC, { name as nameC } from './_prototype/VariantC';
import VariantD, { name as nameD } from './_prototype/VariantD';
import VariantE, { name as nameE } from './_prototype/VariantE';
import VariantF, { name as nameF } from './_prototype/VariantF';
import VariantG, { name as nameG } from './_prototype/VariantG';

export async function generateMetadata() {
  const title = home.title;
  const description = home.description;
  const ogImage = `${baseURL}/og?title=${encodeURIComponent(title)}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://${baseURL}`,
      images: [
        {
          url: ogImage,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    metadataBase: new URL(`https://${baseURL}`),
    alternates: {
      canonical: `${getBaseUrl()}/current-path`,
    },
    verification: {
      google: '2pu3aZP-s75gbnIcPzPHg69yQhWTlzppNcrGEcehsSg',
    },
  };
}

export default async function Index({ searchParams }: { searchParams: Promise<{ variant?: string }> }) {
  const { variant } = await searchParams;
  return (
    <div className="flex w-full flex-col items-center ">
      {variant === 'A' && <VariantA />}
      {variant === 'B' && <VariantB />}
      {variant === 'C' && <VariantC />}
      {variant === 'D' && <VariantD />}
      {variant === 'E' && <VariantE />}
      {variant === 'F' && <VariantF />}
      {variant === 'G' && <VariantG />}
      <PrototypeSwitcher variants={[{ key: 'current', name: 'Current site' }, { key: 'A', name: nameA }, { key: 'B', name: nameB }, { key: 'C', name: nameC }, { key: 'D', name: nameD }, { key: 'E', name: nameE }, { key: 'F', name: nameF }, { key: 'G', name: nameG }]} />
      {/* Metadata (Dynamic SEO with Hero Content) */}
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: <explanation>
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            'name': home.title,
            'jobTitle': person.role,
            'description': about.intro.description,
            'url': 'https://idarshan18.com',
            'image': '/images/avatar_main.webp',
            'sameAs': [
              'https://github.com/idarshan181',
              'https://www.linkedin.com/in/idarshan18/',
              'https://twitter.com/darshan18',
            ],
            'location': {
              '@type': 'Place',
              'name': person.location,
            },
            'knowsLanguage': person.languages,
            'alumniOf': about.studies.institutions.map(edu => ({
              '@type': 'EducationalOrganization',
              'name': edu.name,
            })),
          }),
        }}
      />

      {/* Hero Section */}
      <Hero className="relative size-full bg-background " />

      {/* Projects Section */}
      <div className="mx-auto max-w-5xl ">
        <Card className="mb-5">
          <CardHeader className="flex flex-row w-full justify-between items-center">
            <div className="space-y-1.5">
              <CardTitle>Featured Projects</CardTitle>
              <CardDescription>
                Explore some of my best work, built using modern tools and technologies.
              </CardDescription>
            </div>
            <Button asChild size="lg" className="w-1/2 md:w-auto cursor-pointer text-white">

              <Link href="/projects">
                <SquareArrowOutUpRight />
                View Projects
              </Link>
            </Button>
          </CardHeader>
        </Card>
        <ProjectsGrid featuredOnly />
      </div>
    </div>
  );
};
