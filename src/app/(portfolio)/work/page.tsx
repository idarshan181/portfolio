import type { Metadata } from 'next';
import Link from 'next/link';
import Page from '@/components/general/Page';
import { Button } from '@/components/ui/button';
import { pieces } from '@/components/work/pieces';
import ProjectCard from '@/components/work/ProjectCard';
import { shareImages } from '@/lib/share-image';
import { cn } from '@/lib/utils';
import { caseStudies } from '@/resources/caseStudies';
import { profile } from '@/resources/profile';
import { projects } from '@/resources/projects';

const title = `Work by ${profile.name}`;
const description = 'A platform that 20+ organizations share, a pipeline I worked on that read 13 million assessments in 3 days, research on Digits Health and four side projects.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/work' },
  openGraph: { title, description, type: 'website', url: '/work', siteName: profile.name, images: shareImages },
};

export default function WorkPage() {
  return (
    <>
      <Page title="Three pieces of work, and my part in each" className="pb-14 md:pb-20" />
      {caseStudies.map(({ slug, title, summary, name }) => {
        const { ground, Picture } = pieces[slug];
        return (
          <article key={slug} className={cn('overflow-clip py-16 md:py-24', ground)}>
            <div className="shell md:grid md:grid-cols-[1.35fr_1fr] md:items-end md:gap-16">
              <h2>{title}</h2>
              <div className="mt-6 md:mt-0">
                <p className="max-w-[30em] text-lead">{summary}</p>
                <Button asChild variant={slug === 'multi-tenant-platform' ? 'default' : 'ink'} className="mt-6"><Link href={`/work/${slug}`} aria-label={`Read the case study: ${name}`}>Read the case study</Link></Button>
              </div>
            </div>
            <Picture className="mt-8 md:mt-12" />
          </article>
        );
      })}
      <section aria-labelledby="projects-title" className="shell bg-white py-20 md:py-28">
        <h2 id="projects-title">Four side projects</h2>
        <div className="mt-10 grid gap-14 md:mt-14 md:grid-cols-2 md:gap-x-12 md:gap-y-20">
          {projects.map(project => <ProjectCard key={project.id} project={project} detail />)}
        </div>
      </section>
    </>
  );
}
