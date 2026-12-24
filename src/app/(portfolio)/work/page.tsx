import type { Metadata } from 'next';
import Link from 'next/link';

import CaseFigure from '@/components/home/CaseFigures';
import { WidePipelineFigure } from '@/components/work/Diagrams';
import { LabImage, LabLinks } from '@/components/work/LabProject';
import { shareImages } from '@/lib/share-image';
import { caseRecords, lab } from '@/resources/caseStudies';
import { caseStudies, profile } from '@/resources/profile';

const title = 'Work';
const description = 'Case studies on a document pipeline, a multi-tenant platform and applied AI research, plus four side projects.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/work' },
  openGraph: { title, description, type: 'website', url: '/work', siteName: profile.name, images: shareImages },
};

const cardClass = 'grid overflow-hidden rounded-2xl border bg-card transition-colors hover:border-input';

// On wide cards the part sits beside the summary instead of under it.
const besideClass = 'md:border-l md:border-t-0 md:pl-8 md:pt-0';

export default function WorkPage() {
  const [pipeline, platform, research] = caseStudies;

  return (
    <>
      <section className="shell pb-16 pt-12 md:pb-24 md:pt-20">
        <h1 className="max-w-[16ch] text-balance text-4xl font-medium leading-tight tracking-[-0.02em] md:text-5xl">
          The systems, and my part in each
        </h1>
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
          Three case studies, each with the situation, what made it hard, what I did and the result.
        </p>

        <h2 className="sr-only">Case studies</h2>
        <div className="mt-12 grid gap-6">
          <Link href={`/work/${pipeline.slug}`} className={cardClass}>
            <CaseFigure slug={pipeline.slug} className="lg:hidden" />
            <WidePipelineFigure className="hidden lg:block" />
            <div className="grid gap-8 p-6 md:grid-cols-[3fr_2fr] md:items-center md:p-8">
              <div>
                <p className="text-sm text-faint">{pipeline.meta}</p>
                <h3 className="mt-2 text-balance text-3xl font-medium tracking-[-0.02em] md:text-4xl">{pipeline.title}</h3>
                <p className="mt-3 max-w-[52ch] leading-relaxed text-muted-foreground">{pipeline.summary}</p>
              </div>
              <Part className={besideClass}>{caseRecords[pipeline.slug].part}</Part>
            </div>
          </Link>

          <Link href={`/work/${platform.slug}`} className={`${cardClass} md:grid-cols-[2fr_3fr]`}>
            <CaseFigure slug={platform.slug} className="md:order-2" />
            <div className="flex flex-col justify-end p-6 md:p-8">
              <p className="text-sm text-faint">{platform.meta}</p>
              <h3 className="mt-2 text-balance text-2xl font-medium tracking-[-0.01em]">{platform.title}</h3>
              <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground">{platform.summary}</p>
              <Part className="mt-6">{caseRecords[platform.slug].part}</Part>
            </div>
          </Link>

          <Link href={`/work/${research.slug}`} className={`${cardClass} sm:grid-cols-[1fr_2fr] md:grid-cols-[1fr_3fr]`}>
            <CaseFigure slug={research.slug} />
            <div className="grid gap-6 p-6 md:grid-cols-[3fr_2fr] md:items-center md:gap-8 md:p-8">
              <div>
                <p className="text-sm text-faint">{research.meta}</p>
                <h3 className="mt-2 text-balance text-xl font-medium">{research.title}</h3>
                <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground">{research.summary}</p>
              </div>
              <Part className={besideClass}>{caseRecords[research.slug].part}</Part>
            </div>
          </Link>
        </div>
      </section>

      <section id="lab" className="shell pb-24 pt-16 md:pb-32 md:pt-24">
        <h2 className="text-3xl font-medium tracking-[-0.02em]">Lab</h2>
        <p className="mt-3 text-muted-foreground">Side projects</p>
        <ul className="mt-8 divide-y border-y">
          {lab.map(project => (
            <li key={project.id} className="grid grid-cols-[96px_1fr] items-start gap-x-4 py-5 sm:grid-cols-[160px_1fr_auto] sm:items-center sm:gap-x-8">
              <LabImage project={project} sizes="160px" className="aspect-[8/5]" />
              <div>
                <h3 className="font-medium">{project.name}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{project.description}</p>
                <p className="mt-1 text-sm text-faint">{project.stack}</p>
              </div>
              <LabLinks project={project} className="col-start-2 -mb-3 sm:col-start-3 sm:mb-0 sm:[&>a]:justify-end" />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function Part({ children, className = '' }: { children: string; className?: string }) {
  return (
    <div className={`border-t pt-4 ${className}`}>
      <p className="text-sm text-faint">My part</p>
      <p className="mt-1 text-[15px]">{children}</p>
    </div>
  );
}
