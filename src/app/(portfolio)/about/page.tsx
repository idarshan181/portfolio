import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CareerTable from '@/components/about/CareerTable';
import Page from '@/components/general/Page';
import { Button } from '@/components/ui/button';
import JsonLd, { paper, profilePage, website } from '@/lib/json-ld';
import { shareImages } from '@/lib/share-image';
import { community, skills, spokenLanguages, story } from '@/resources/about';
import { certifications, profile, publication } from '@/resources/profile';

const title = `About ${profile.name}`;
const description = `${profile.name} ${profile.intro}. Career, research and skills.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/about' },
  openGraph: { title, description, type: 'profile', url: '/about', siteName: profile.name, images: shareImages },
};

export default function AboutPage() {
  const [lead, ...rest] = story;
  return (
    <>
      <JsonLd graph={[website, profilePage('/about'), paper]} />
      <div className="relative flex min-h-[var(--hero)] flex-col overflow-clip bg-steel md:block md:min-h-[max(600px,86svh)]">
        <Page title="I design systems and lead the people who build them" className="bg-transparent pb-3 pt-24 md:w-[62%] md:pb-20 md:pt-40">
          <p className="mt-4 max-w-[30em] text-lead md:mt-8">{lead}</p>
        </Page>
        <Image
          src={profile.photo}
          alt={`${profile.name}, smiling, in glasses and a blue suit`}
          width={580}
          height={580}
          priority
          sizes="(min-width: 1000px) 40vw, 80vw"
          className="ml-auto mr-[-4vw] mt-auto w-[clamp(200px,calc(var(--hero)-364px),92vw)] max-w-[560px] md:absolute md:bottom-0 md:right-[2vw] md:mr-0 md:w-[min(40vw,560px)]"
        />
      </div>

      <section aria-labelledby="career-title" className="shell bg-white py-20 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16 md:py-32">
        <div className="md:sticky md:top-28 md:self-start">
          <h2 id="career-title">Where I have worked and studied</h2>
          <div className="mt-6 grid max-w-[30em] gap-5 text-pretty text-lead">{rest.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
        </div>
        <div className="mt-16 md:mt-6">
          <CareerTable labelledBy="career-title" />
        </div>
      </section>

      <section aria-labelledby="skills-title" className="shell bg-white pb-20 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16 md:pb-32">
        <h2 id="skills-title">What I work with</h2>
        <dl className="mt-8 grid gap-8 md:mt-2 md:gap-10">
          {skills.map(({ group, items }) => (
            <div key={group}>
              <dt className="text-lead">{group}</dt>
              <dd className="mt-1 text-balance font-display text-title font-black tracking-[-.02em]">{items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="publication-title" className="shell bg-steel py-20 md:py-32">
        <h2 id="publication-title" className="text-title">A paper I co-authored</h2>
        <p className="mt-5 text-balance font-display text-[clamp(1.875rem,4.6vw,5rem)] font-black leading-[1.02] tracking-[-.025em]">
          <a href={publication.href} target="_blank" rel="noopener noreferrer" className="link decoration-[.06em] underline-offset-[.12em]">{publication.title}</a>
        </p>
        <p className="mt-6 text-lead">{`Published at ${publication.venue}, ${publication.about}.`}</p>
        <dl className="mt-16 grid gap-8 text-lead md:mt-24 md:grid-cols-[1fr_1fr_1.6fr] md:gap-12">
          <div>
            <dt className="font-bold">Certification</dt>
            <dd>{certifications.join(', ')}</dd>
          </div>
          <div>
            <dt className="font-bold">Languages I speak</dt>
            <dd>{spokenLanguages.join(', ')}</dd>
          </div>
          <div>
            <dt className="font-bold">Student community</dt>
            <dd>{community}</dd>
          </div>
        </dl>
        <Button asChild className="mt-12"><Link href="/contact">Pick a time to talk</Link></Button>
      </section>
    </>
  );
}
