# idarshan18.com

My portfolio. The home page is a server rack with one unit for each step of my career, drawn in the browser with three.js.

It runs on Next.js, TypeScript and Tailwind CSS, and deploys to Vercel from `master`.

## Run it

```sh
pnpm install
pnpm dev
```

The pages work without any environment variables. Music and the contact form need these in `.env.local`:

| Variable | Used for |
|---|---|
| `NEXT_PUBLIC_SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_REFRESH_TOKEN`, `NEXT_PUBLIC_SPOTIFY_REDIRECT_URI` | The record player and track list |
| `RESEND_API_KEY` | Sending messages from the contact form |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Limiting how often the form can be sent |

## Where things are

- `src/resources`: every fact on the site, including the career and the case studies. Change text here first.
- `src/components/scene`: the 3D machines. Each file in `scenes` is one of them.
- `src/components/home`: the sections of the home page, in order.
- `public/scenes`: still pictures shown before the 3D loads, or in place of it.

## Before pushing

```sh
pnpm lint
pnpm check-types
pnpm build
```
