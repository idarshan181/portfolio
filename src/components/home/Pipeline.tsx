import Link from 'next/link';
import Counter from '@/components/work/Counter';
import { scale } from '@/resources/profile';

export default function Pipeline() {
  const { assessments, days, perSecond, scans } = scale.pipeline;
  return (
    <section aria-labelledby="pipeline-title" className="overflow-clip bg-steel pb-16 pt-20 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:py-20">
      <div className="shell md:pr-0">
        <h2 id="pipeline-title">
          <span className="mb-[.06em] block text-[17vw] leading-[.88] tracking-[-.04em] md:text-[clamp(3.4rem,8vw,9rem)]">{assessments}</span>
          {' '}
          {`assessments in ${days} days`}
        </h2>
        <p className="mt-6 max-w-[26em] text-lead">
          {`They went through a pipeline I worked on in an earlier job. It handled ${scans} scans at once and averaged about ${perSecond} assessments every second, day and night.`}
        </p>
        <p className="mt-2"><Link href="/work/document-pipeline" className="link inline-flex min-h-11 items-center text-lead font-bold">Read about the pipeline</Link></p>
      </div>
      <Counter className="mt-6 md:mt-0" />
    </section>
  );
}
