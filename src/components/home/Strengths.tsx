'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Scene from '@/components/scene/Scene';
import { stills } from '@/components/scene/stills';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { strengths } from '@/resources/profile';

/** Five modules, with a text for each. On wide screens the pointer picks one. On phones the scroll does, and the picture stays on top. */
export default function Strengths() {
  const ref = useRef<HTMLOListElement>(null);
  const [at, setAt] = useState(-1);

  useEffect(() => {
    const narrow = matchMedia('(max-width: 999.98px)');
    const mark = () => {
      if (narrow.matches && ref.current) {
        const tops = [...ref.current.children].map(li => li.getBoundingClientRect().top);
        setAt(Math.max(0, tops.filter(top => top < innerHeight * 0.72).length - 1));
      }
    };
    mark();
    addEventListener('scroll', mark, { passive: true });
    return () => removeEventListener('scroll', mark);
  }, []);

  return (
    <section id="work" data-nav="work" aria-labelledby="strengths-title" className="relative bg-white pt-20 md:pb-24 md:pt-24">
      <div className="shell md:flex md:items-end md:justify-between md:gap-10">
        <h2 id="strengths-title">What I bring to your team</h2>
        <Button asChild variant="ink" className="mt-6 max-md:hidden"><Link href="/work/multi-tenant-platform">Read the case study</Link></Button>
      </div>
      <Scene
        name="strengths"
        still={stills.strengths}
        options={{ at }}
        sizes="(min-width: 1000px) 90vw, 100vw"
        className="z-10 mt-6 aspect-square max-h-[52svh] w-full bg-white max-md:sticky max-md:top-0 md:mx-auto md:mt-8 md:aspect-[8.75/3.6] md:max-h-none md:w-[calc(100%-2*var(--gutter)+1vw)] flat:!relative"
      />
      <ol ref={ref} className="shell md:mt-6 md:grid md:grid-cols-5 md:gap-x-[1.8vw] md:px-[calc(var(--gutter)+2vw)]">
        {strengths.map(({ id, title, body }, i) => (
          <li
            key={id}
            onPointerEnter={() => setAt(i)}
            onPointerLeave={() => setAt(-1)}
            className={cn('min-h-[44svh] pt-4 md:min-h-0 flat:!min-h-0 flat:max-md:pb-8', i === strengths.length - 1 && 'max-md:min-h-0')}
          >
            {/* On wide screens the module right above it carries the name. */}
            <h3 className="md:sr-only flat:md:not-sr-only">{title}</h3>
            <p className="mt-2 max-md:text-lead">{body}</p>
          </li>
        ))}
      </ol>
      <p className="shell pb-20 pt-10 md:hidden"><Button asChild variant="ink"><Link href="/work/multi-tenant-platform">Read the case study</Link></Button></p>
    </section>
  );
}
