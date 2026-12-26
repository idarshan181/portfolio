import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { profile } from '@/resources/profile';

/** Who I am, next to the rack that Rack.tsx draws. */
export default function Hero() {
  const [first, last] = profile.name.split(' ');
  return (
    <section className="relative h-[max(720px,100svh)] overflow-clip md:h-[max(640px,100svh)]">
      <h1 className="absolute left-[calc(var(--gutter)-.05em)] top-7 md:left-[calc(min(var(--gutter),8vw)-.05em)] text-[17vw] leading-[.95] tracking-[-.03em] md:top-[clamp(24px,4.6svh,52px)] md:text-[min(5.8vw,17svh)]">
        <span className="block">{first}</span>
        {' '}
        <span className="block">{last}</span>
      </h1>
      <div className="absolute inset-x-[var(--gutter)] top-[calc(28px+35vw)] md:left-[min(var(--gutter),8vw)] md:bottom-[clamp(28px,5svh,56px)] md:right-auto md:top-auto md:w-[min(29vw,430px)]">
        <p className="mb-2 font-display text-2xl font-black leading-[1.08] tracking-[-.02em] md:mb-3.5 md:text-[clamp(1.5rem,2.15vw,2.25rem)]">
          <span className="block">{profile.role}</span>
          {' '}
          {`at ${profile.company}`}
        </p>
        <p className="mb-4 leading-[1.4] md:mb-6 md:text-[clamp(1.0625rem,1.3vw,1.3125rem)] md:leading-[1.45]">
          I build software for mining, offshore oil and gas, utilities and emergency response. I decide how it works, lead the team behind it and still write code.
        </p>
        <Button asChild><Link href="#contact">Pick a time to talk</Link></Button>
      </div>
      <Image
        src={profile.photo}
        alt={`${profile.name}, smiling, in glasses and a blue suit`}
        width={580}
        height={580}
        priority
        sizes="(min-width: 1000px) 31vw, 72vw"
        className="pointer-events-none absolute bottom-0 right-[-12vw] w-[72vw] max-w-[560px] md:right-[-1.5vw] md:w-[min(31vw,56svh)]"
      />
    </section>
  );
}
