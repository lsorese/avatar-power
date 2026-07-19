# NAP Rituals — webapp

Minimal Vite + vanilla JS reader for the ritual cheat sheets in `../rituals/`.
The markdown is bundled at build time; no server or database.

## Run locally

```sh
npm install
npm run dev        # http://localhost:5173
```

## Deploy to Vercel

Import the repo/folder in Vercel and set **Root Directory** to `app`.
Framework preset: Vite (auto-detected). No other config needed — routing is
hash-based, so no rewrites are required.

## Audio

Drop recordings into `public/audio/<slug>.mp3` (or `.m4a`) — see
`public/audio/README.md`. The player appears automatically on that ritual's
page. The opening ritual is `nap-ritual-core.mp3`.

## Features

- Light (parchment) and dark themes — moon button, remembers your choice,
  defaults to the system setting.
- ☼ button on ritual pages keeps the phone screen awake while you follow along.
- Content updates: edit the markdown in `../rituals/`, rebuild, redeploy.
