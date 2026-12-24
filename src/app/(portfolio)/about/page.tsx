import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import CareerTimeline from '@/components/about/CareerTimeline';
import { Button } from '@/components/ui/button';
import { shareImages } from '@/lib/share-image';
import { cn } from '@/lib/utils';
import { careerNote, community, leadership, skills, spokenLanguages, story } from '@/resources/about';
import { certifications, education, profile, publications, research } from '@/resources/profile';

const title = 'About';
const description = `${profile.name} is ${profile.role} at ${profile.company} in ${profile.city}, Canada. Leadership approach, career, research, skills and education.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/about' },
  openGraph: { title, description, type: 'profile', url: '/about', siteName: profile.name, images: shareImages },
};

// The career chart ends at the current month, so render it again every day.
export const revalidate = 86400;

const sectionClass = 'shell py-16 md:py-24';
const splitClass = 'grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]';
const headingClass = 'text-3xl font-medium tracking-[-0.02em]';
const quietLinkClass = 'inline-flex h-11 items-center rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground';
const bodyClass = 'text-[15px] leading-relaxed text-muted-foreground';

type Entry = { title: string; place?: string; period?: string };

const studies: Entry[] = [
  ...education.map(({ degree, school, period }) => ({ title: degree, place: school, period })),
  ...certifications.map(certification => ({ title: certification })),
];

function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <ul className="mt-8 divide-y border-y">
      {entries.map(({ title, place, period }) => (
        <li key={title} className="flex items-baseline justify-between gap-4 py-4">
          <div>
            <h3 className="font-medium">{title}</h3>
            {place && <p className="mt-1 text-sm text-muted-foreground">{place}</p>}
          </div>
          {period && <p className="shrink-0 text-sm tabular-nums text-faint">{period}</p>}
        </li>
      ))}
    </ul>
  );
}

export default function AboutPage() {
  const [lead, ...rest] = story;

  return (
    <>
      <section className="shell grid gap-8 pb-16 pt-12 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:grid-rows-[auto_1fr] md:pb-24 md:pt-20">
        <h1 className="max-w-[16ch] text-balance text-[40px] font-medium leading-[1.05] tracking-[-0.02em] lg:text-[64px] lg:tracking-[-0.03em]">
          I joined as a developer and now lead technology
        </h1>
        <div className="flex items-end justify-center overflow-hidden rounded-2xl bg-raised md:row-span-2 md:self-start">
          <Image
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width={580}
            height={580}
            sizes="(min-width: 768px) 40vw, 100vw"
            priority
            className="aspect-[6/5] w-full object-cover object-bottom md:aspect-square"
          />
        </div>
        <div className="max-w-[56ch] space-y-4">
          <p className="text-lg leading-relaxed text-foreground">{lead}</p>
          {rest.map(paragraph => <p key={paragraph} className={bodyClass}>{paragraph}</p>)}
          <p className="text-sm text-faint">{spokenLanguages}</p>
        </div>
      </section>

      <section className={sectionClass}>
        <h2 id="leadership" className={headingClass}>How I lead</h2>
        <ul className="mt-8 grid gap-x-8 gap-y-10 md:grid-cols-2">
          {leadership.map(item => (
            <li key={item.title} className="border-t pt-6">
              <h3 className="text-xl font-medium">{item.title}</h3>
              <p className={cn(bodyClass, 'mt-3 max-w-[52ch]')}>{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={sectionClass}>
        <h2 className={headingClass}>Career</h2>
        <p className={cn(bodyClass, 'mb-8 mt-3')}>{careerNote}</p>
        <CareerTimeline />
      </section>

      <section className={cn(sectionClass, splitClass)}>
        <h2 className={cn(headingClass, 'text-balance')}>Research and publication</h2>
        <div className="divide-y border-y">
          <div className="pb-3 pt-6">
            <h3 className="text-xl font-medium">Hand joint assessment platform</h3>
            <p className={cn(bodyClass, 'mt-3 max-w-[56ch]')}>
              {`At ${research.org} I work on a research platform that assesses hand joints. It uses data analytics and machine learning, and the work includes validating its clinical performance.`}
            </p>
            <Link href="/work/applied-ai" className={cn(quietLinkClass, 'mt-1')}>Read the case study</Link>
          </div>
          {publications.map(publication => (
            <div key={publication} className="py-6">
              <h3 className="text-balance text-xl font-medium">{publication}</h3>
              <p className="mt-3 text-sm text-faint">Published paper</p>
            </div>
          ))}
        </div>
      </section>

      <section className={cn(sectionClass, splitClass)}>
        <h2 className={headingClass}>Skills</h2>
        <dl className="divide-y border-y">
          {skills.map(({ group, items }) => (
            <div key={group} className="grid gap-1 py-4 lg:grid-cols-[2fr_5fr] lg:gap-8">
              <dt className="font-medium">{group}</dt>
              <dd className={bodyClass}>{items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className={cn(sectionClass, 'grid gap-x-8 gap-y-16 md:grid-cols-2')}>
        <section>
          <h2 className={headingClass}>Education and certification</h2>
          <EntryList entries={studies} />
        </section>
        <section>
          <h2 className={headingClass}>Community</h2>
          <EntryList entries={community} />
        </section>
      </div>

      <section className="shell pb-24 pt-16 md:pb-32 md:pt-24">
        <h2 id="resume" className="text-4xl font-medium leading-tight tracking-[-0.02em] md:text-5xl">Resume</h2>
        <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">Ask me for a current copy. The career section on this page is up to date.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Button asChild size="lg"><Link href="/contact">Book a call</Link></Button>
          <a href={`mailto:${profile.email}`} className={cn(quietLinkClass, 'text-[15px]')}>{profile.email}</a>
        </div>
      </section>
    </>
  );
}
