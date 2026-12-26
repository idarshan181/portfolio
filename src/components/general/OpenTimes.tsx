'use client';

import { useEffect, useRef, useState } from 'react';
import { narrow } from '@/components/scene/plans';
import { Button } from '@/components/ui/button';
import { useNear } from '@/lib/use-near';
import { cn } from '@/lib/utils';
import { profile } from '@/resources/profile';

/** Phones show fewer, so that the times do not fill two screens. */
const wanted = (isNarrow: boolean) => isNarrow ? 6 : 12;
const DAYS = 14;

type State = { status: 'loading' | 'failed' } | { status: 'ready'; slots: string[] };

/** Real openings from the next two weeks, spread over the days and in full rows. */
async function loadSlots(): Promise<string[]> {
  const start = new Date();
  const end = new Date(start.getTime() + DAYS * 86_400_000);
  const query = new URLSearchParams({ eventTypeSlug: '30min', username: 'idarshan18', start: start.toISOString(), end: end.toISOString() });
  const response = await fetch(`https://api.cal.com/v2/slots?${query}`, { headers: { 'cal-api-version': '2024-09-04' }, signal: AbortSignal.timeout(12_000) });
  if (!response.ok) {
    throw new Error(`Cal.com answered ${response.status}`);
  }
  const { data } = await response.json() as { data: Record<string, { start: string }[]> };
  const days = Object.values(data).filter(day => day.length);
  const most = wanted(narrow());
  const perDay = Math.max(2, Math.ceil(most / days.length));
  const picked = days.flatMap((day) => {
    const n = Math.min(perDay, day.length);
    return Array.from({ length: n }, (_, i) => day[Math.floor((i + 0.5) * day.length / n)].start);
  }).slice(0, most);
  const full = picked.length - picked.length % (narrow() ? 2 : 3);
  return full ? picked.slice(0, full) : picked;
}

/** Cal.com opens on the confirm step for this time. */
function bookingLink(slot: string) {
  const t = new Date(slot);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${profile.calendar}?date=${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}&slot=${encodeURIComponent(slot)}`;
}

const zoneName = () => new Intl.DateTimeFormat('en-CA', { timeZoneName: 'long' }).formatToParts(new Date()).find(p => p.type === 'timeZoneName')?.value;

const card = 'grid min-h-[92px] content-center gap-1 rounded-lg px-5';

/** Real open times as buttons. It asks Cal.com when it is near, and falls back to a plain link. */
export default function OpenTimes({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useNear(ref);
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    if (!near) {
      return;
    }
    let active = true;
    loadSlots().then(
      slots => active && setState(slots.length ? { status: 'ready', slots } : { status: 'failed' }),
      () => active && setState({ status: 'failed' }),
    );
    return () => {
      active = false;
    };
  }, [near]);

  if (state.status === 'failed') {
    return (
      <div ref={ref} className={className}>
        <p role="status" className="text-lead">My open times are on Cal.com.</p>
        <Button asChild className="mt-5"><a href={profile.calendar} target="_blank" rel="noopener noreferrer">See open times on Cal.com</a></Button>
      </div>
    );
  }
  return (
    <div ref={ref} className={className}>
      <ul aria-label="Open times" className="grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-3">
        {state.status === 'ready'
          ? state.slots.map((slot) => {
              const t = new Date(slot);
              return (
                <li key={slot}>
                  <a href={bookingLink(slot)} target="_blank" rel="noopener noreferrer" className={cn(card, 'bg-white transition-colors hover:bg-yellow')}>
                    <span>{t.toLocaleDateString('en-CA', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                    {' '}
                    <b className="font-display text-[1.375rem] font-black leading-none tracking-[-.02em] md:text-[1.625rem]">{t.toLocaleTimeString('en-CA', { hour: 'numeric', minute: '2-digit' })}</b>
                  </a>
                </li>
              );
            })
          // The same room as the times, so nothing moves when they arrive.
          : Array.from({ length: 12 }, (_, i) => <li key={i} aria-hidden className={cn(card, 'bg-white/50', i > 5 && 'max-md:hidden')} />)}
      </ul>
      <p role="status" className="mt-5">
        {state.status === 'loading' ? 'Loading my open times.' : `These are open in my calendar now, shown in your time zone, ${zoneName()}.`}
      </p>
      <a href={profile.calendar} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">See every open time on Cal.com</a>
    </div>
  );
}
