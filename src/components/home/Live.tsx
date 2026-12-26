import { unstable_cache } from 'next/cache';
import { getRecentlyPlayedTracks, getTopTracks } from '@/lib/spotify';
import { toTrack } from '@/lib/track';
import RecordPlayer from './RecordPlayer';
import SiteUnit from './SiteUnit';

// Only a full answer is cached, so a failed refresh keeps the last good one.
const loadListening = unstable_cache(async () => {
  const [top, recent] = await Promise.all([getTopTracks(), getRecentlyPlayedTracks()]);
  if (!top || !recent) {
    throw new Error('Spotify is unavailable');
  }
  return { top: top.map(toTrack), last: recent.items[0] ? toTrack(recent.items[0].track) : null };
}, ['listening'], { revalidate: 900 });

const updated = new Date(process.env.BUILT_AT!).toLocaleDateString('en-CA', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'America/St_Johns' });

/** What is on right now: a record player with real Spotify data, and this website itself. */
export default async function Live() {
  const { top, last } = await loadListening().catch(() => ({ top: [], last: null }));
  return (
    <section id="live" data-nav="live" aria-labelledby="live-title" className="shell on-dark overflow-clip bg-ink py-20 md:py-28">
      <h2 id="live-title">Live right now</h2>
      {top.length || last
        ? <RecordPlayer top={top} last={last} />
        : <p className="mt-6 text-lead">Spotify is not answering right now, so there is no song to show.</p>}
      <SiteUnit updated={updated} />
    </section>
  );
}
