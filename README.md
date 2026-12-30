# Artiq Marketing Site

Public informational website for **Artiq** — Discover & Collect Art.

This is a separate site from the mobile/web marketplace app. App sign-in lives in the mobile app, not on this site.

## Pages

- `/` — Home
- `/how-it-works` — How Artiq works
- `/download` — App Store link
- `/auth` and `/account` — Redirect to `/download`

## Develop

```bash
npm install
npm run dev
```

Open the local URL (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

The build type-checks, builds the client, then prerenders each public page to its own HTML file so titles, canonical tags and body text are present before JavaScript runs.

## Deploy + custom domain

1. Push this repo to GitHub.
2. Deploy on [Vercel](https://vercel.com) or [Netlify](https://netlify.com) (Vite preset).
3. Buy a domain (Cloudflare, Namecheap, etc.) and connect it in the host’s Domain settings.

## App Store links

iOS uses Apple ID `6758329160` (`Artiq Gallery`). The Google Play button stays hidden while `ANDROID_LIVE` is `false` in `src/lib/appStore.ts`. Edit that file if the listings change.
