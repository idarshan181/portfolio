import Image from 'next/image';
import Link from 'next/link';
import Brand from '@/components/general/Brand';
import { Button } from '@/components/ui/button';
import { profile, scale } from '@/resources/profile';

/** Who I am, next to the rack that Rack.tsx draws. */
export default function Hero() {
  return (
    <section className="relative h-[var(--hero)] overflow-clip">
      <Brand />
      <div className="absolute inset-x-[var(--gutter)] top-[80px] md:right-auto md:top-1/2 md:w-[33vw] md:-translate-y-[46%]">
        <p className="text-lead font-bold">{profile.title}</p>
        <h1 className="mt-1.5 text-[min(9.3vw,3.5rem)] leading-[1] tracking-[-.022em] md:mt-3 md:text-[clamp(2.125rem,3.45vw,4.75rem)]">I design systems that perform at scale.</h1>
        <p className="mt-3 leading-[1.4] md:mt-6 md:max-w-[27em] md:text-[clamp(1.0625rem,1.3vw,1.375rem)] md:leading-[1.45]">
          I lead engineers across multiple projects in finance, health and safety, and oil and gas.
          {/* On phones the next section says it, one short scroll away. */}
          <span className="max-md:hidden">{` More than ${Number.parseInt(scale.organizations)} organizations have used a platform I built or led.`}</span>
        </p>
        <p className="mt-4 flex flex-wrap gap-2.5 max-md:[&>a]:min-h-12 max-md:[&>a]:px-4 max-md:[&>a]:text-base md:mt-8 md:gap-3">
          <Button asChild><Link href="#contact">Pick a time to talk</Link></Button>
          <Button asChild variant="ink"><Link href="/work">See my work</Link></Button>
        </p>
      </div>
      <Image
        src={profile.photo}
        alt={`${profile.name}, smiling, in glasses and a blue suit`}
        width={580}
        height={580}
        priority
        sizes="(min-width: 1000px) 29vw, 66vw"
        className="pointer-events-none absolute bottom-0 right-[-8vw] w-[min(66vw,calc(var(--hero)-340px))] max-w-[560px] md:right-[-1.5vw] md:w-[min(29vw,52svh)]"
      />
    </section>
  );
}
