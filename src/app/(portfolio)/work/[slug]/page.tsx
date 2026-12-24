import type { Metadata } from 'next';
import type { CaseStudy } from '@/resources/profile';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Rows } from '@/components/work/Bits';
import RelatedWork from '@/components/work/RelatedWork';
import { caseRecords } from '@/resources/caseStudies';
import { caseStudies, profile } from '@/resources/profile';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

const getStudy = async (params: Props['params']) => {
  const { slug } = await params;
  return caseStudies.find(study => study.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = await getStudy(params);
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    // The image comes from opengraph-image.tsx in this folder.
    openGraph: { title: study.title, description: study.summary, type: 'website', url: `/work/${study.slug}`, siteName: profile.name },
  };
}

const splitClass = 'grid gap-4 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-8';
const quietLinkClass = 'rounded-sm text-muted-foreground transition-colors hover:text-foreground';

export default async function CaseStudyPage({ params }: Props) {
  const study = await getStudy(params);
  const record = caseRecords[study.slug];
  const index = caseStudies.indexOf(study);
  const previous = caseStudies.at(index - 1)!;
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <article className="shell pb-24 pt-8 md:pb-32 md:pt-12">
      <Link href="/work" className={`${quietLinkClass} inline-flex h-11 items-center gap-2 text-sm`}>
        <ArrowLeft aria-hidden strokeWidth={1.5} className="size-4" />
        All work
      </Link>

      <header className="mt-4 grid gap-10 md:mt-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-end md:gap-8">
        <div>
          <p className="text-sm text-faint">{study.meta}</p>
          <h1 className="mt-3 max-w-[16ch] text-balance text-4xl font-medium leading-tight tracking-[-0.02em] md:text-5xl">{study.title}</h1>
          <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-muted-foreground">{study.summary}</p>
        </div>
        <div>
          <Rows rows={record.facts} className="border-b" />
          {record.factsNote && <p className="mt-3 text-sm text-faint">{record.factsNote}</p>}
        </div>
      </header>

      <div className="mt-12 md:mt-16">{record.diagram}</div>

      <div className="mt-12 divide-y border-t md:mt-20">
        {record.sections.map(section => (
          <section key={section.title} className={`${splitClass} py-8`}>
            <h2 className="text-xl font-medium">{section.title}</h2>
            <div className="max-w-[65ch] leading-relaxed">{section.body}</div>
          </section>
        ))}
      </div>

      {study.slug === 'applied-ai' && <RelatedWork />}

      <nav aria-label="Case studies" className="mt-8 grid overflow-hidden rounded-2xl border bg-card sm:grid-cols-2">
        <StudyLink study={previous} label="Previous" />
        <StudyLink study={next} label="Next" forward />
      </nav>

      <p className="mt-8 text-[15px] text-muted-foreground">
        Want more detail than this page has?
        {' '}
        <Link href="/contact" className="inline-flex min-h-11 items-center rounded-sm text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground">Ask me about it</Link>
      </p>
    </article>
  );
}

function StudyLink({ study, label, forward }: { study: CaseStudy; label: string; forward?: boolean }) {
  const Icon = forward ? ArrowRight : ArrowLeft;
  return (
    <Link
      href={`/work/${study.slug}`}
      className={`flex items-center gap-4 p-6 transition-colors -outline-offset-2 hover:bg-raised ${forward ? 'justify-between border-t sm:border-l sm:border-t-0 sm:text-right' : ''}`}
    >
      {!forward && <Icon aria-hidden strokeWidth={1.5} className="size-4 shrink-0 text-faint" />}
      <span className="grow">
        <span className="block text-sm text-faint">{label}</span>
        <span className="mt-1 block font-medium">{study.title}</span>
      </span>
      {forward && <Icon aria-hidden strokeWidth={1.5} className="size-4 shrink-0 text-faint" />}
    </Link>
  );
}
