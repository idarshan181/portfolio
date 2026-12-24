/* eslint-disable react-dom/no-dangerously-set-innerhtml */
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import CaseFigure from '@/components/home/CaseFigures';
import CountUp from '@/components/home/CountUp';
import HeroScene from '@/components/home/HeroScene';
import NowPlaying from '@/components/spotify/NowPlaying';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { caseStudies, education, links, principles, profile, proof, roles } from '@/resources/profile';

export async function generateMetadata(): Promise<Metadata> {
  const title = `${profile.name}, ${profile.role}`;
  const description = `${profile.name} is ${profile.role} at ${profile.company} in ${profile.city}, Canada. Leads architecture, delivery and engineers, and still writes code.`;
  const images = [{ url: '/android-chrome-512x512.png', width: 512, height: 512, alt: profile.name }];

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: '/' },
    openGraph: { title, description, type: 'website', url: '/', siteName: profile.name, images },
    twitter: { card: 'summary', title, description, images },
    verification: {
      google: '2pu3aZP-s75gbnIcPzPHg69yQhWTlzppNcrGEcehsSg',
    },
  };
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  'name': profile.name,
  'jobTitle': profile.role,
  'worksFor': { '@type': 'Organization', 'name': profile.company },
  'url': profile.url,
  'image': `${profile.url}${profile.photo}`,
  'email': `mailto:${profile.email}`,
  'address': {
    '@type': 'PostalAddress',
    'addressLocality': profile.city,
    'addressRegion': profile.region,
    'addressCountry': 'CA',
  },
  'alumniOf': education.map(({ school }) => ({ '@type': 'CollegeOrUniversity', 'name': school })),
  'sameAs': links.map(link => link.href),
};

const sectionClass = 'shell py-16 md:py-24';
const headingClass = 'text-3xl font-medium tracking-[-0.02em]';
const quietLinkClass = 'rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground';

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <section className="shell grid items-center gap-8 pb-16 pt-12 md:min-h-[min(calc(100svh-56px),800px)] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:py-12">
        <div>
          <div className="flex items-center gap-3 sm:gap-4">
            <Image
              src={profile.photo}
              alt=""
              width={64}
              height={64}
              priority
              className="size-16 rounded-full bg-raised object-cover object-top"
            />
            <div>
              <p className="text-[15px] font-medium">{profile.name}</p>
              <p className="mt-1 text-sm text-faint">{`${profile.role}, ${profile.company} · ${profile.city}`}</p>
            </div>
          </div>
          <h1 className="mt-6 max-w-[15ch] text-balance text-[40px] font-medium leading-[1.05] tracking-[-0.02em] lg:text-[64px] lg:tracking-[-0.03em]">
            I lead the platform and still build the hard parts
          </h1>
          <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-muted-foreground">
            I set the architecture, run delivery and mentor the engineers. Earlier, I worked on a pipeline that processed 13&nbsp;million assessments in 3&nbsp;days.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/work">See the work</Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/about">About me</Link></Button>
          </div>
        </div>
        <HeroScene />
      </section>

      <section className={sectionClass}>
        <h2 className="text-sm text-faint">Measured results</h2>
        <dl className="mt-6 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {proof.map(figure => (
            <div key={figure.label} className="flex flex-col border-t pt-4">
              <dt className="order-2 mt-3 text-[15px] text-muted-foreground">{figure.label}</dt>
              <dd className="font-mono text-4xl md:text-5xl">
                <CountUp value={figure.value} prefix={figure.prefix} suffix={figure.suffix} />
              </dd>
              <dd className="order-3 mt-1 text-sm text-faint">{figure.source}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={cn(sectionClass, 'grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-8')}>
        <div>
          <h2 className={headingClass}>How I lead</h2>
          <Link href="/about#leadership" className={cn(quietLinkClass, 'mt-4 inline-block')}>More on how I lead</Link>
        </div>
        <ul className="divide-y border-y">
          {principles.map(principle => (
            <li key={principle.title} className="grid gap-2 py-6 lg:grid-cols-[2fr_3fr] lg:gap-8">
              <h3 className="font-medium">{principle.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted-foreground">{principle.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={sectionClass}>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className={headingClass}>Case studies</h2>
          <Link href="/work" className={quietLinkClass}>All work</Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {caseStudies.map((study, i) => {
            const lead = i === 0;
            return (
              <Link
                key={study.slug}
                href={`/work/${study.slug}`}
                className={cn(
                  'flex flex-col overflow-hidden rounded-2xl border bg-card transition-colors hover:border-input',
                  lead && 'md:col-span-2 md:grid md:grid-cols-[2fr_3fr]',
                )}
              >
                <CaseFigure slug={study.slug} className={cn(lead && 'md:order-2')} />
                <div className={cn('p-6', lead && 'md:self-end md:p-8')}>
                  <p className="text-sm text-faint">{study.meta}</p>
                  <h3 className={cn('mt-2 text-balance text-xl font-medium', lead && 'md:text-3xl md:tracking-[-0.02em]')}>{study.title}</h3>
                  <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground">{study.summary}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className={sectionClass}>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className={headingClass}>Now</h2>
          <Link href="/now" className={quietLinkClass}>More on now</Link>
        </div>
        <div className="mt-8 grid items-stretch gap-6 md:grid-cols-2">
          <ul className="flex flex-col divide-y border-y">
            {roles.filter(role => role.current).map(role => (
              <li key={role.org} className="grid grow grid-cols-[8px_1fr_auto] items-center gap-4 py-4">
                <span className="size-2 rounded-full bg-positive" aria-hidden />
                <div>
                  <p className="font-medium">{role.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{role.org}</p>
                </div>
                <p className="text-sm tabular-nums text-faint">{role.period}</p>
              </li>
            ))}
          </ul>
          <NowPlaying />
        </div>
      </section>

      <section className="shell pb-24 pt-16 md:pb-32 md:pt-24">
        <h2 className="max-w-[18ch] text-balance text-4xl font-medium leading-tight tracking-[-0.02em] md:text-5xl">
          Have a system that needs to hold up?
        </h2>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Button asChild size="lg"><Link href="/contact">Book a call</Link></Button>
          <a href={`mailto:${profile.email}`} className={cn(quietLinkClass, 'text-[15px]')}>{profile.email}</a>
        </div>
      </section>
    </>
  );
}
