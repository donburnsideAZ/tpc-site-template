# Instructions for AI agents

This file is for any AI coding agent (Claude Code, Codex, Cursor, Copilot, etc.)
working on this site. People should read README.md instead.

## What this is

A static product site (landing page + docs) built with Astro 5, managed by
TPC (Track Pack Click), stored on GitHub, and hosted on Cloudflare Workers.
Pushing to the default branch on GitHub deploys the live site automatically.

## Rules

- **Do not push, publish, or deploy.** The owner publishes from TPC
  ("Publish to site"). Make changes in the working folder and stop.
- Do not edit or delete `tpc-site.json` or any `.tpc-*` folder. TPC owns them.
- Never create or commit `.env` files or put API keys in any file.
- Do not add an Astro adapter, server code, or a database. This is a static site.
- Keep placeholder wording ("Coming soon") unless asked to write real copy.
- Run `npx astro build` after changes and fix any errors before you finish.

## Where things are

| Task | File |
|---|---|
| Product name, tagline, menu, status label, footer, feature cards, screenshot list | `src/site.config.ts` |
| Home page | `src/pages/index.astro` |
| Download page | `src/pages/download.astro` |
| Docs pages | `src/pages/docs/*.md` |
| Shared header/footer | `src/layouts/Base.astro` |
| Docs layout and side menu | `src/layouts/Doc.astro` |
| Colors and fonts | `src/styles/global.css` |
| Images (served from site root: `public/images/x.png` is `/images/x.png`) | `public/images/` |
| Home page screenshots + lightbox (each shown only if its file exists) | `screenshots` list in `src/site.config.ts`; component `src/components/Screenshots.astro` |
| Cloudflare settings | `wrangler.jsonc` |
| Live address | `astro.config.mjs` (`site`) |

## Adding a docs page

Create `src/pages/docs/<slug>.md` with this front matter. Quote any value
that contains a colon. The docs menu and docs home list it automatically,
sorted by `order`.

```
---
layout: ../../layouts/Doc.astro
title: "Page title"
description: "One line for the docs home"
order: 8
---
```

## Reusing this site for a new product

1. Update `src/site.config.ts` (name, longName, tagline, url, footer, features, screenshots).
2. Set `site` in `astro.config.mjs` to the new domain.
3. Set `name` in `wrangler.jsonc` to a short lowercase name for the product.
4. Replace `public/favicon.svg`.
5. Rewrite the placeholder docs in `src/pages/docs/`.
6. Update the title and intro in `README.md`.
7. Run `npx astro build`.

## Steps only a person can do

These need the owner's accounts and clicks. List them for the owner rather
than attempting them:

- Create a repository from this template on GitHub (Use this template), then
  clone it in TPC (Clone from GitHub > Website) and finish TPC's site wizard.
- Give Cloudflare's GitHub app access to the repo (GitHub > Settings >
  Applications > Installed GitHub Apps > Cloudflare Workers and Pages >
  Configure).
- In Cloudflare: Workers & Pages > Create application > Import a repository.
  Build command `npx astro build`, deploy command `npx wrangler deploy`.
- Add the custom domain on the Cloudflare app's Domains tab.
- Publish from TPC.
