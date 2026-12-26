import type { Metadata } from 'next';
import Career from '@/components/home/Career';
import Contact from '@/components/home/Contact';
import DigitsHealth from '@/components/home/DigitsHealth';
import Hero from '@/components/home/Hero';
import Job from '@/components/home/Job';
import Listening from '@/components/home/Listening';
import Pipeline from '@/components/home/Pipeline';
import Rack from '@/components/home/Rack';
import Reach from '@/components/home/Reach';
import SideProjects from '@/components/home/SideProjects';
import Story from '@/components/home/Story';
import JsonLd, { profilePage, website } from '@/lib/json-ld';
import { shareImages } from '@/lib/share-image';
import { profile } from '@/resources/profile';

const title = `${profile.name}, ${profile.role}`;
const description = `${profile.name} is ${profile.role} at ${profile.company} in ${profile.city}, ${profile.region}. ${profile.company} ${profile.companyMakes}.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, type: 'website', url: '/', siteName: profile.name, images: shareImages },
  verification: { google: '2pu3aZP-s75gbnIcPzPHg69yQhWTlzppNcrGEcehsSg' },
};

// Shorter than the Spotify cache, so an empty one recovers within about a minute.
export const revalidate = 60;

export default function HomePage() {
  return (
    <>
      <JsonLd graph={[website, profilePage('/')]} />
      <Rack>
        <Hero />
        <Career />
      </Rack>
      <Job />
      <Story />
      <Reach />
      <Pipeline />
      <DigitsHealth />
      <SideProjects />
      <Listening />
      <Contact />
    </>
  );
}
