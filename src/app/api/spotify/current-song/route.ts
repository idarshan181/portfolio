import { getCurrentSong, SpotifyTrack } from '@/lib/spotify';

export async function GET() {
  const song: SpotifyTrack | null = await getCurrentSong();

  if (!song) {
    // 204 must not carry a body: the Response constructor throws.
    return new Response(null, { status: 204 });
  }

  return new Response(JSON.stringify(song), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}
