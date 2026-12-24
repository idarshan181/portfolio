'use client';

import type { SpotifyTrack } from '@/lib/spotify';
import { Music } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';

import { fetchNowPlaying, fetchRecentlyPlayed } from '@/app/actions/actions';
import { cn } from '@/lib/utils';

type State
  = | { status: 'loading' | 'idle' | 'failed' }
    | { status: 'playing' | 'recent'; song: SpotifyTrack };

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

export default function NowPlaying({ className }: { className?: string }) {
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

  return (
    <div aria-live="polite" className={cn('rounded-2xl border bg-card p-6', className)}>
      <p className="flex items-center gap-2 text-sm text-faint">
        {state.status === 'playing' && <span className="size-2 rounded-full bg-positive" aria-hidden />}
        {headings[state.status]}
      </p>
      <div className="mt-4 flex items-center gap-4">
        <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-raised text-faint">
          {cover
            ? <Image src={cover} alt="" width={64} height={64} className="size-full object-cover" />
            : <Music size={18} strokeWidth={1.5} aria-hidden />}
        </div>
        {song
          ? (
              <div className="min-w-0">
                <a
                  href={song.external_urls.spotify}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate font-medium underline-offset-4 hover:underline"
                >
                  {song.name}
                </a>
                <p className="mt-1 truncate text-sm text-muted-foreground">
                  {song.artists.map(artist => artist.name).join(', ')}
                </p>
              </div>
            )
          : <p className="text-[15px] text-muted-foreground">{messages[state.status as keyof typeof messages]}</p>}
      </div>
    </div>
  );
}
