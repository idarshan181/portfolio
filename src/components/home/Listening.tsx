import { unstable_cache } from 'next/cache';
import { getRecentlyPlayedTracks, getTopTracks } from '@/lib/spotify';
import { toTrack } from '@/lib/track';
import RecordPlayer from './RecordPlayer';

// Only a full answer is cached, so a failed refresh keeps the last good one.
const loadListening = unstable_cache(async () => {
  const [top, recent] = await Promise.all([getTopTracks(), getRecentlyPlayedTracks()]);
  if (!top || !recent) {
    throw new Error('Spotify is unavailable');
  }
  return { top: top.map(toTrack), last: recent.items[0] ? toTrack(recent.items[0].track) : null };
}, ['listening'], { revalidate: 900 });

/** A record player with real Spotify data. */
export default async function Listening() {
  const { top, last } = await loadListening().catch(() => ({ top: [], last: null }));
  return (
    <section id="listening" data-nav="listening" aria-labelledby="listening-title" className="shell on-dark overflow-clip bg-ink py-20 md:py-28">
      <h2 id="listening-title">What I listen to</h2>
      {top.length || last
        ? <RecordPlayer top={top} last={last} />
        : <p className="mt-6 text-lead">Spotify is not answering right now, so there is no song to show.</p>}
    </section>
  );
}
