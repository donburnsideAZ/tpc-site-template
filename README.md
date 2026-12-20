# Product site template

A ready-made product website (home page, docs, download page) for makers who
use TPC (Track Pack Click). Built with Astro, stored on GitHub, hosted free on
Cloudflare. Placeholder text says "Coming soon" until you replace it.

## Start a new site from this template

1. On GitHub, click **Use this template > Create a new repository**. Name it
   after your domain and keep it private if you like.
2. In TPC, use **Clone from GitHub**, pick your new repository, and choose
   **Website**. TPC's site wizard opens; enter your live address and choose
   Cloudflare as the host.
3. Follow the getting started guide you were given for Cloudflare and your domain.

## Where things are

| To change... | Edit |
|---|---|
| Product name, tagline, menu, "Coming soon" label, footer, feature cards, screenshot list | `src/site.config.ts` |
| Home page layout | `src/pages/index.astro` |
| Download page | `src/pages/download.astro` |
| A docs page | `src/pages/docs/<name>.md` |
| Colors and fonts | `src/styles/global.css` |
| Images and screenshots | `public/images/` |
| Your live address | `astro.config.mjs` |
| Cloudflare app name | `wrangler.jsonc` |
| Tab icon | `public/favicon.svg` |

To add a docs page, copy any file in `src/pages/docs/`, rename it, and change the
`title` and `order` at the top. Put the title in quotes if it has a colon. It
shows up in the docs menu by itself.

AI agents: read `AGENTS.md`.
