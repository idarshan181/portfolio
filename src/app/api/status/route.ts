import { unstable_cache } from 'next/cache';
import { NextResponse } from 'next/server';
import { openSlots } from '@/lib/calendar';
import { getTopTracks } from '@/lib/spotify';

export type Status = { music: boolean; calendar: boolean };

/** Asks both services for real, at most once a minute however many people look. */
const check = unstable_cache(async (): Promise<Status> => {
  const [music, calendar] = await Promise.all([
    getTopTracks().then(tracks => tracks !== null),
    openSlots(14).then(() => true, () => false),
  ]);
  return { music, calendar };
}, ['status'], { revalidate: 60 });

export async function GET() {
  return NextResponse.json(await check());
}
