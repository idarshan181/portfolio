import { notFound } from 'next/navigation';
import { caseStudies } from '@/resources/profile';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

const getStudy = async (params: Props['params']) => {
  const { slug } = await params;
  return caseStudies.find(study => study.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props) {
  const study = await getStudy(params);
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const study = await getStudy(params);
  return (
    <div className="shell py-16 md:py-24">
      <h1 className="max-w-[20ch] text-4xl font-medium tracking-[-0.02em] md:text-5xl">{study.title}</h1>
      <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">{study.summary}</p>
    </div>
  );
}
