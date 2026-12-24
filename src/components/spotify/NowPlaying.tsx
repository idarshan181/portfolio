'use client';

import type { SpotifyTrack } from '@/lib/spotify';
import { Music } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';

import { fetchNowPlaying, fetchRecentlyPlayed } from '@/app/actions/actions';
import { cn } from '@/lib/utils';

type State
  = | { status: 'loading' | 'idle' | 'failed' }
    | { status: 'playing' | 'recent'; song: SpotifyTrack & { explicit?: boolean } };

const headings: Record<State['status'], string> = {
  loading: 'Spotify',
  idle: 'Spotify',
  failed: 'Spotify',
  playing: 'Playing on Spotify now',
  recent: 'Last played on Spotify',
};

const messages = {
  loading: 'Checking Spotify…',
  idle: 'Nothing playing right now',
  failed: 'Could not reach Spotify right now',
};

async function loadSong(): Promise<State> {
  try {
    const current = await fetchNowPlaying();
    if (current) {
      return { status: 'playing', song: current };
    }
    const recent = await fetchRecentlyPlayed();
    if (!recent) {
      return { status: 'failed' };
    }
    const song = recent.items[0]?.track;
    return song ? { status: 'recent', song } : { status: 'idle' };
  } catch {
    return { status: 'failed' };
  }
}

type NowPlayingProps = {
  className?: string;
  /** Full-width album art above the title, for the Now page. */
  large?: boolean;
};

export default function NowPlaying({ className, large = false }: NowPlayingProps) {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    let active = true;
    loadSong().then(next => active && setState(next));
    return () => {
      active = false;
    };
  }, []);

  const song = 'song' in state ? state.song : null;
  const cover = song?.album.images[0]?.url;
  // Without a song there is no art to show large.
  const bigArt = large && (song !== null || state.status === 'loading');

  return (
    <div aria-live="polite" className={cn('relative min-w-0 rounded-2xl border bg-card p-6', className)}>
      <p className="flex items-center gap-2 text-sm text-faint">
        {state.status === 'playing' && <span className="size-2 rounded-full bg-positive" aria-hidden />}
        {headings[state.status]}
      </p>
      <div className={cn('mt-4 flex gap-4', bigArt ? 'flex-col' : 'items-center')}>
        <div className={cn('flex shrink-0 items-center justify-center overflow-hidden rounded-lg bg-raised text-faint', bigArt ? 'aspect-square w-full' : 'size-16')}>
          {cover
            ? <Image src={cover} alt="" width={large ? 480 : 64} height={large ? 480 : 64} className="size-full object-cover" />
            : <Music size={18} strokeWidth={1.5} aria-hidden />}
        </div>
        {song
          ? (
              <div className="min-w-0">
                <a
                  href={song.external_urls.spotify}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group font-medium after:absolute after:inset-0 after:rounded-2xl after:content-['']"
                >
                  <span className={cn('underline-offset-4 group-hover:underline', large ? 'line-clamp-2 text-xl' : 'block truncate')}>{song.name}</span>
                  <span className="sr-only"> (opens Spotify in a new tab)</span>
                </a>
                <p className="mt-1 truncate text-sm text-muted-foreground">
                  {song.explicit && 'Explicit · '}
                  {song.artists.map(artist => artist.name).join(', ')}
                </p>
              </div>
            )
          : <p className="text-[15px] text-muted-foreground">{messages[state.status as keyof typeof messages]}</p>}
      </div>
    </div>
  );
}
