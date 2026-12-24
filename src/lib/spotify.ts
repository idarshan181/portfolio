import { Buffer } from 'node:buffer';

import axios from 'axios';

import * as qs from 'qs';
// Spotify API Endpoints
const GET_ACCESS_TOKEN = 'https://accounts.spotify.com/api/token';
const GET_CURRENT_SONG_ACTIVITY = 'https://api.spotify.com/v1/me/player/currently-playing';
const GET_TOP_TRACKS = 'https://api.spotify.com/v1/me/top/tracks';
const GET_RECENTLY_PLAYED_TRACKS = 'https://api.spotify.com/v1/me/player/recently-played';

// Load environment variables
const client_id = process.env.NEXT_PUBLIC_SPOTIFY_CLIENT_ID as string;
const client_secret = process.env.SPOTIFY_CLIENT_SECRET as string;
const refresh_token = process.env.SPOTIFY_REFRESH_TOKEN as string;

const TIMEOUT_MS = 5000;

const getAccessToken = async (): Promise<string | null> => {
  if (!client_id || !client_secret || !refresh_token) {
    console.error('[Spotify] Missing NEXT_PUBLIC_SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET or SPOTIFY_REFRESH_TOKEN.');
    return null;
  }

  try {
    const authHeader = Buffer.from(`${client_id}:${client_secret}`).toString('base64');

    const response = await axios.post(
      GET_ACCESS_TOKEN,
      qs.stringify({
        grant_type: 'refresh_token',
        refresh_token,
      }),
      {
        headers: {
          'Authorization': `Basic ${authHeader}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        timeout: TIMEOUT_MS,
      },
    );

    return response.data.access_token;
  } catch (error: any) {
    const code = error.response?.data?.error;
    const hint = code === 'invalid_grant'
      ? 'SPOTIFY_REFRESH_TOKEN is expired or revoked (tokens expire after 6 months): re-authorize and update it'
      : code === 'invalid_client'
        ? 'client ID or secret is wrong'
        : error.message;
    console.error(`[Spotify] Token refresh failed (${code ?? 'no error code'}): ${hint}`);
    return null;
  }
};

// Returns null on any failure. A 204 (nothing playing) comes back as an empty string.
const spotifyGet = async <T>(url: string, params?: Record<string, string | number>): Promise<T | null> => {
  const access_token = await getAccessToken();
  if (!access_token) {
    return null;
  }

  try {
    const response = await axios.get<T>(url, {
      headers: { Authorization: `Bearer ${access_token}` },
      params,
      timeout: TIMEOUT_MS,
    });
    return response.data;
  } catch (error: any) {
    console.error(`[Spotify] ${new URL(url).pathname} failed (${error.response?.status ?? 'no response'}):`, error.response?.data?.error?.message ?? error.message);
    return null;
  }
};

// Define response interfaces
export interface SpotifyTrack {
  id: string;
  name: string;
  artists: { name: string }[];
  album: { name: string; images: { url: string }[] };
  external_urls: { spotify: string };
}

export interface SpotifyRecentlyPlayedResponse {
  items: { track: SpotifyTrack }[];
}

// Null when idle, paused, playing a non-track (podcast/ad) or unavailable.
export const getCurrentSong = async (): Promise<SpotifyTrack | null> => {
  const data = await spotifyGet<{ is_playing: boolean; item: SpotifyTrack | null }>(GET_CURRENT_SONG_ACTIVITY);
  return data?.is_playing && data.item?.album ? data.item : null;
};

// Null means Spotify is unavailable; an empty array means there is no data.
export const getTopTracks = async (): Promise<SpotifyTrack[] | null> => {
  const data = await spotifyGet<{ items: SpotifyTrack[] }>(GET_TOP_TRACKS, { time_range: 'short_term', limit: 10 });
  return data?.items ?? null;
};

export const getRecentlyPlayedTracks = async (): Promise<SpotifyRecentlyPlayedResponse | null> => {
  const data = await spotifyGet<SpotifyRecentlyPlayedResponse>(GET_RECENTLY_PLAYED_TRACKS, { limit: 1 });
  return data?.items ? data : null;
};
