import Queue from '@/components/work/Queue';
import { scale } from '@/resources/profile';

/** Why the architecture matters, as something anyone has stood in. */
export default function Story() {
  return (
    <section aria-labelledby="story-title" className="on-dark bg-ink py-20 md:py-28">
      <div className="shell md:grid md:grid-cols-[1.35fr_1fr] md:items-end md:gap-16">
        <h2 id="story-title">One big search can hold up everyone.</h2>
        <p className="mt-6 max-w-[34em] text-lead">
          {`More than ${Number.parseInt(scale.platform.organizations)} organizations share the platform I lead. When one person searches through a lot of data, the people behind them wait, even for something small. So I gave big searches a line of their own. Flip the switch to see it.`}
        </p>
      </div>
      <Queue className="mt-8 md:mt-12" />
    </section>
  );
}
