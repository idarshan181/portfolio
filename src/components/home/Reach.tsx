import Scene from '@/components/scene/Scene';
import { stills } from '@/components/scene/stills';
import { scale } from '@/resources/profile';

/** Seventy organizations, one key for each. */
export default function Reach() {
  const { platform, adminPlatform } = scale;
  return (
    <section aria-labelledby="reach-title" className="overflow-clip bg-white pb-14 pt-20 md:pb-20 md:pt-28">
      <div className="shell md:grid md:grid-cols-[max-content_minmax(0,1fr)] md:items-end md:gap-14">
        <h2 id="reach-title" className="md:flex md:items-end md:gap-8">
          <span className="mb-[.1em] block text-figure tracking-[-.04em] md:mb-0">{scale.organizations}</span>
          {' '}
          <span className="block max-w-[8em] md:text-[clamp(2rem,3.4vw,3.75rem)]">organizations on platforms I built or led</span>
        </h2>
        <p className="mt-6 max-w-[26em] text-lead md:mt-0">
          <b className="bg-yellow px-1">Yellow keys</b>
          {` are the ${Number.parseInt(platform.organizations)}+ that share the platform I lead today. White keys are the ${Number.parseInt(adminPlatform.organizations)}+ that used an admin platform I built in an earlier job.`}
        </p>
      </div>
      <Scene name="keys" still={stills.keys} className="mx-auto mt-6 aspect-[9.8/11.3] w-full max-w-[620px] md:mt-8 md:aspect-[16.6/6.6] md:max-w-[1800px]" />
    </section>
  );
}
