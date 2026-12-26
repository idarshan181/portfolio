'use client';

import type { Status } from '@/app/api/status/route';
import { useEffect, useRef, useState } from 'react';
import { useNear } from '@/lib/use-near';
import { cn } from '@/lib/utils';

type Lamp = 'checking' | 'unknown' | 'on' | 'off';
const lampText = { checking: 'Checking', unknown: 'Not known', on: 'Working', off: 'Not answering' };

function Readout({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-md bg-ink px-4 py-3 text-white">
      <dt className="text-base text-white/75">{label}</dt>
      <dd className="mt-0.5 flex min-h-[1.5em] items-center gap-2.5 text-lead font-bold">{children}</dd>
    </div>
  );
}

function Service({ label, state }: { label: string; state: Lamp }) {
  return (
    <Readout label={label}>
      <span aria-hidden className={cn('size-3 rounded-full', { checking: 'bg-white/30', unknown: 'bg-white/30', on: 'bg-go', off: 'bg-red' }[state])} />
      {lampText[state]}
    </Readout>
  );
}

/** This website as a unit of the rack: when it last changed, how fast it was for this visitor, and whether its services answer. */
export default function SiteUnit({ updated }: { updated: string }) {
  const ref = useRef<HTMLElement>(null);
  const near = useNear(ref);
  const [status, setStatus] = useState<Status | 'failed'>();
  const [seconds, setSeconds] = useState<number>();

  useEffect(() => {
    if (!near) {
      return;
    }
    const paint = performance.getEntriesByName('first-contentful-paint')[0];
    if (paint) {
      setSeconds(paint.startTime / 1000);
    }
    let active = true;
    fetch('/api/status')
      .then(response => response.ok ? response.json() : Promise.reject(new Error(`Status ${response.status}`)))
      .then((next: Status) => active && setStatus(next))
      .catch(() => active && setStatus('failed'));
    return () => {
      active = false;
    };
  }, [near]);

  // When the check itself fails, nothing is known about the services, so their lamps stay out.
  const lamp = (service: keyof Status): Lamp => !status ? 'checking' : status === 'failed' ? 'unknown' : status[service] ? 'on' : 'off';

  return (
    <section ref={ref} aria-labelledby="site-title" className="mt-16 rounded-lg bg-white p-5 text-ink md:mt-20 md:grid md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:items-center md:gap-8 md:p-7">
      <div>
        <h3 id="site-title">This site</h3>
        <p className="mt-1.5">Built with Next.js, TypeScript and three.js.</p>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-2.5 md:mt-0 lg:grid-cols-4">
        <Readout label="Last updated">{updated}</Readout>
        <Readout label="Reached your screen in">{seconds === undefined ? '…' : `${seconds.toFixed(1)} seconds`}</Readout>
        <Service label="Music" state={lamp('music')} />
        <Service label="Calendar" state={lamp('calendar')} />
      </dl>
    </section>
  );
}
