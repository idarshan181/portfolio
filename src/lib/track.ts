import type { SpotifyTrack } from './spotify';

export type Track = { id: string; name: string; artists: string; cover?: string; url: string };

/** Spotify lists covers from large to small: 640, 300 and 64 pixels. */
export const toTrack = ({ id, name, artists, album, external_urls }: SpotifyTrack): Track => ({
  id,
  // Film songs often end in (From "Film") [Original Motion Picture Soundtrack]. The cover already shows the film.
  name: name.replace(/\s*[([]from ["“].*$/i, ''),
  artists: artists.map(artist => artist.name).join(', '),
  cover: album.images[0]?.url,
  url: external_urls.spotify,
});
