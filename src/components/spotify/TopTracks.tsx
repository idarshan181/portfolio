import type { SpotifyTrack } from '@/lib/spotify';
import { Music } from 'lucide-react';
import Image from 'next/image';

type TopTracksProps = {
  /** Null when Spotify is unavailable. */
  tracks: (SpotifyTrack & { explicit?: boolean })[] | null;
};

export default function TopTracks({ tracks }: TopTracksProps) {
  if (!tracks?.length) {
    return (
      <p className="mt-4 md:mt-8 border-y py-6 text-[15px] text-muted-foreground">
        {tracks ? 'No top tracks for the last four weeks yet' : 'Could not load my top tracks from Spotify'}
      </p>
    );
  }

  return (
    <ol className="mt-4 md:mt-8 divide-y border-y">
      {tracks.map((track, i) => {
        const cover = track.album.images[0]?.url;
        return (
          <li key={track.id}>
            <a
              href={track.external_urls.spotify}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-[20px_48px_minmax(0,1fr)] items-center gap-4 rounded-sm py-3 lg:grid-cols-[20px_48px_minmax(0,3fr)_minmax(0,2fr)]"
            >
              <span aria-hidden className="text-right font-mono text-sm tabular-nums text-faint">{i + 1}</span>
              <span className="flex size-12 items-center justify-center overflow-hidden rounded-md bg-raised text-faint">
                {cover
                  ? <Image src={cover} alt="" width={48} height={48} className="size-full object-cover" />
                  : <Music size={18} strokeWidth={1.5} aria-hidden />}
              </span>
              <span className="min-w-0">
                <span className="line-clamp-2 font-medium underline-offset-4 group-hover:underline">{track.name}</span>
                <span className="mt-1 block truncate text-sm text-muted-foreground">
                  {track.explicit && 'Explicit · '}
                  {track.artists.map(artist => artist.name).join(', ')}
                </span>
              </span>
              <span className="hidden truncate text-sm text-faint lg:block">{track.album.name}</span>
              <span className="sr-only">Opens Spotify in a new tab</span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}
