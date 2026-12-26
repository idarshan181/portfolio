import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Page from '@/components/general/Page';
import { Button } from '@/components/ui/button';
import { pieces } from '@/components/work/pieces';
import JsonLd, { caseStudy } from '@/lib/json-ld';
import { cn } from '@/lib/utils';
import { caseStudies } from '@/resources/caseStudies';
import { profile } from '@/resources/profile';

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
  const { slug, name, title: headline, summary } = await getStudy(params);
  // The name helps people who search. The headline is on the page.
  const title = `${name}: ${headline}`;
  return {
    title: { absolute: title },
    description: summary,
    alternates: { canonical: `/work/${slug}` },
    // The image comes from opengraph-image.tsx in this folder.
    openGraph: { title, description: summary, type: 'website', url: `/work/${slug}`, siteName: profile.name },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const study = await getStudy(params);
  const { slug, title, summary, problem, did, result: [line, more], also } = study;
  const { ground, Picture } = pieces[slug];
  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];
  return (
    <>
      <JsonLd graph={caseStudy(study)} />
      <Page title={title} lead={summary} className="pb-14 md:pb-20" />
      <div className={cn('overflow-clip py-12 md:py-16', ground)}><Picture /></div>

      <div className="shell grid gap-y-16 bg-white py-20 md:gap-y-28 md:py-28">
        <section className="grid gap-y-5 md:grid-cols-[4fr_7fr] md:gap-x-16">
          <h2>The problem</h2>
          <p className="max-w-[32em] text-lead md:text-[1.5rem] md:leading-[1.45]">{problem}</p>
        </section>
        <section className="grid gap-y-8 md:grid-cols-[4fr_7fr] md:gap-x-16">
          <h2>What I did</h2>
          <ul className="grid gap-8 md:gap-10">
            {did.map(([point, rest]) => (
              <li key={point}>
                <h3>{point}</h3>
                {rest && <p className="mt-2 max-w-[34em] text-lead">{rest}</p>}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-title">What came of it</h2>
          <p className="mt-5 max-w-[13em] text-balance font-display text-[clamp(2.5rem,6.6vw,7rem)] font-black leading-[.96] tracking-[-.03em]">{line}</p>
          <p className="mt-8 max-w-[34em] text-lead">{more}</p>
          <Button asChild className="mt-10"><Link href="/contact">Ask me about it</Link></Button>
        </section>
        {also && (
          <section className="grid gap-y-5 md:grid-cols-[4fr_7fr] md:gap-x-16">
            <h2 className="text-title">Other work from earlier roles</h2>
            <p className="max-w-[34em] text-lead">{also}</p>
          </section>
        )}
      </div>

      <Link href={`/work/${next.slug}`} className="shell group block bg-yellow py-16 focus-visible:-outline-offset-8 md:py-24">
        <span className="block text-lead">Next piece of work</span>
        <span className="mt-2 block max-w-[13em] text-balance font-display text-section font-black tracking-[-.022em] decoration-[.06em] underline-offset-[.12em] group-hover:underline">{next.title}</span>
      </Link>
    </>
  );
}
