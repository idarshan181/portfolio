'use client';

import type { Track } from '@/lib/track';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import Scene from '@/components/scene/Scene';
import { stills } from '@/components/scene/stills';
import { Button } from '@/components/ui/button';
import { toTrack } from '@/lib/track';
import { useNear } from '@/lib/use-near';
import { cn } from '@/lib/utils';

type Props = {
  /** My top tracks, up to ten. */
  top: Track[];
  last: Track | null;
};

export default function RecordPlayer({ top, last }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useNear(ref);
  const [live, setLive] = useState<Track | null>(null);
  const [current, setCurrent] = useState(-1);
  const [playing, setPlaying] = useState(true);

  // The page is cached, so ask again for the song that is on at this moment. 204 means nothing is playing.
  useEffect(() => {
    if (!near) {
      return;
    }
    let active = true;
    fetch('/api/spotify/current-song')
      .then(response => response.status === 200 ? response.json() : null)
      .then(song => song && active && setLive(toTrack(song)))
      .catch(() => {}); // The last song stays on.
    return () => {
      active = false;
    };
  }, [near]);

  const song = current < 0 ? live ?? last ?? top[0] : top[current];
  const why = current >= 0 || (!live && !last)
    ? 'One of my top tracks from the last four weeks.'
    : live ? 'Playing on my Spotify right now.' : 'The last song I played on Spotify.';

  return (
    <div ref={ref} className="mt-8 md:mt-6 md:grid md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-center md:gap-x-14">
      <div className="relative max-md:-mx-2">
        <Scene name="deck" still={stills.deck} options={{ playing, cover: song?.cover }} sizes="(min-width: 1000px) 55vw, 100vw" className="aspect-[6.3/5]" />
      </div>
      <div>
        {song && (
          <>
            <div aria-live="polite" className="flex items-end gap-5">
              {song.cover && <Image src={song.cover} alt="" width={300} height={300} sizes="112px" className="hidden size-28 rounded-sm still:block" />}
              <div className="min-w-0">
                <p>{why}</p>
                <p className={cn('mt-2 line-clamp-3 pb-[.1em] font-display font-black leading-[1.04] tracking-[-.02em] [text-wrap:balance]', song.name.length > 24 ? 'text-[clamp(1.5rem,2.5vw,2.75rem)]' : 'text-[clamp(2rem,3.8vw,4rem)]')}>{song.name}</p>
                <p className="mt-1 text-lead">{song.artists}</p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Button type="button" onClick={() => setPlaying(!playing)} className="still:hidden">{playing ? 'Stop the record' : 'Start the record'}</Button>
              <a href={song.url} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">Open in Spotify</a>
            </div>
          </>
        )}
      </div>
      {top.length > 0 && (
        <div className="mt-12 md:col-span-2 md:mt-14">
          <h3>My top tracks</h3>
          <p className="mt-2">Choose one to put it on.</p>
          <ul className="mt-6 grid gap-x-4 gap-y-6 max-sm:-mx-[var(--gutter)] max-sm:mt-4 max-sm:snap-x max-sm:scroll-px-[var(--gutter)] max-sm:auto-cols-[38vw] max-sm:grid-flow-col max-sm:overflow-x-auto max-sm:px-[var(--gutter)] max-sm:py-2 max-sm:[scrollbar-width:none] sm:grid-cols-5 lg:grid-cols-10 lg:gap-x-3.5">
            {top.map((track, i) => (
              <li key={track.id} className="snap-start">
                <button
                  type="button"
                  aria-pressed={i === current}
                  aria-label={`Put on ${track.name} by ${track.artists}`}
                  onClick={() => {
                    setCurrent(i);
                    setPlaying(true);
                  }}
                  className="group block w-full text-left"
                >
                  <span className="relative block aspect-square overflow-hidden rounded-sm bg-ink-2 group-hover:outline group-hover:outline-[3px] group-hover:outline-yellow group-aria-pressed:outline group-aria-pressed:outline-[5px] group-aria-pressed:outline-yellow">
                    {track.cover && <Image src={track.cover} alt="" fill sizes="(min-width: 1200px) 9vw, (min-width: 600px) 19vw, 38vw" className="object-cover" />}
                  </span>
                  <span className="mt-2.5 line-clamp-2 text-base leading-tight group-aria-pressed:font-bold">{track.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
