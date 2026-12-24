import type { Metadata } from 'next';
import { unstable_cache } from 'next/cache';
import Link from 'next/link';

import NowPlaying from '@/components/spotify/NowPlaying';
import TopTracks from '@/components/spotify/TopTracks';
import { shareImages } from '@/lib/share-image';
import { getTopTracks } from '@/lib/spotify';
import { cn } from '@/lib/utils';
import { profile, roles } from '@/resources/profile';

const title = 'Now';
const description = `The two roles ${profile.name} holds now, at Focus FS and Western University, with recent and most played tracks from Spotify.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/now' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/now',
    siteName: profile.name,
    images: shareImages,
  },
};

// Only a successful response is cached, so a failed refresh keeps the last good list.
const loadTracks = unstable_cache(async () => {
  const tracks = await getTopTracks();
  if (!tracks) {
    throw new Error('Spotify is unavailable');
  }
  return tracks;
}, ['top-tracks'], { revalidate: 900 });

// Shorter than the cache above, so an empty one recovers within about a minute.
export const revalidate = 60;

const notes: Record<string, { body: string; link?: { href: string; label: string } }> = {
  'Focus FS': {
    body: 'I set the architecture, run delivery and mentor the engineers. I joined as a full stack developer in April 2025.',
  },
  'Western University': {
    body: 'Part-time, I help build a hand joint assessment platform that uses data analytics and machine learning. I also work on its clinical performance validation.',
    link: { href: '/work/applied-ai', label: 'Read the case study' },
  },
};

const columnsClass = 'shell grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-8 lg:gap-16';
const headingClass = 'text-3xl font-medium tracking-[-0.02em]';

export default async function NowPage() {
  const tracks = await loadTracks().catch(() => null);

  return (
    <>
      <section className={cn(columnsClass, 'pb-16 pt-12 md:pb-24 md:pt-24')}>
        <div>
          <h1 className="text-4xl font-medium leading-tight tracking-[-0.02em] md:text-5xl">Now</h1>
          <p className="mt-4 max-w-[32ch] text-lg leading-relaxed text-muted-foreground">
            {`I hold two roles and am based in ${profile.city}, ${profile.country}.`}
          </p>
        </div>
        <ul className="divide-y border-y">
          {roles.filter(role => role.current).map((role) => {
            const note = notes[role.org];
            return (
              <li key={role.org} className="grid grid-cols-[8px_minmax(0,1fr)] gap-x-4 py-6 md:py-8">
                <span className="mt-2.5 size-2 rounded-full bg-positive" aria-hidden />
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h2 className="text-xl font-medium">{role.title}</h2>
                    <p className="text-sm tabular-nums text-faint">{role.period}</p>
                  </div>
                  <p className="mt-1 text-[15px]">{role.org}</p>
                  {note && <p className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-muted-foreground">{note.body}</p>}
                  {note?.link && (
                    <Link href={note.link.href} className="mt-1 inline-flex h-11 items-center rounded-sm text-sm text-muted-foreground underline decoration-input underline-offset-4 transition-colors hover:text-foreground">
                      {note.link.label}
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className={cn(columnsClass, 'pb-24 pt-16 md:pb-32 md:pt-24')}>
        <div>
          <h2 className={headingClass}>Listening</h2>
          <NowPlaying large className="mt-8" />
        </div>
        <div>
          <h3 className="text-sm text-faint md:flex md:h-9 md:items-end">My top tracks over the last four weeks</h3>
          <TopTracks tracks={tracks} />
        </div>
      </section>
    </>
  );
}
