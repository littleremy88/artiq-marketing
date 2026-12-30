# Artiq Marketing Site

Public informational website for **Artiq** — Discover & Collect Art.

This is a separate site from the mobile/web marketplace app. App sign-in lives in the mobile app, not on this site.

## Pages

- `/` — Home
- `/how-it-works` — How Artiq works
- `/download` — App Store / Play links
- `/sell-art-online`, `/sell-paintings`, `/sell-drawings`, `/sell-photography`, `/sell-digital-art`, `/sell-art-prints`, `/auction-your-art` — Selling on Artiq, by kind of work
- `/open-call-for-artists` — Standing invitation to artists
- `/certificate-of-authenticity-template` — Free printable certificate
- `/guides` and `/guides/*` — Guides for artists
- `/privacy`, `/terms` — Legal
- `/auth`, `/account` and `/waitlist` — Redirect to `/download`

## Content pages

The sell pages, guides and tools are data, not components. Each lives in
`src/content/pages/` and is rendered by `src/pages/ContentPage.tsx`.

To add one, copy an existing file, change its `path` and copy, and register it
in `src/content/index.ts`. The route, footer link, `/guides` card, sitemap entry
and prerendered HTML all follow from that.

Copy strings support `[label](/path)` links and `**emphasis**`. Anything that
states Artiq's fee should use the constants in `src/lib/fees.ts`.

Every page sets its own title, description and canonical URL with the `<Seo>`
component (`src/seo/`).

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

`npm run build` type-checks, builds the client, then prerenders every page in
`src/routes.ts` to its own HTML file (`scripts/prerender.mjs`) and writes
`sitemap.xml`. Search engines and link previews get full content and per-page
head tags without running JavaScript; the browser then hydrates it.

Paths that are not prerendered (the redirects, unknown URLs) are served
`spa.html`, an empty shell, by the rewrite in `vercel.json`. `npm run preview`
routes the same way.

## Deploy + custom domain

1. Push this repo to GitHub.
2. Deploy on [Vercel](https://vercel.com) or [Netlify](https://netlify.com) (Vite preset).
3. Buy a domain (Cloudflare, Namecheap, etc.) and connect it in the host’s Domain settings.

## App Store links

iOS uses Apple ID `6758329160` (`Artiq Gallery`). Android uses package `com.artiq.app`. Edit `src/lib/appStore.ts` if those listings change.
