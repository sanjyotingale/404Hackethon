# Mochi Post — 404 Hackathon Entry (haX.baby)

**Mochi Post** is a cozy, pastel village post office run by **Mochi**, a sleepy cloud-bunny postmaster. While valid routes welcome visitors to a sunny daytime counter (`200 · Delivered!`), every missing route becomes a lost parcel waiting at the lantern-lit dusk village (`404 · Parcel Lost`).

## Stack

- **Backend**: Node.js + Express (`server.js`)
- **Frontend**: Plain HTML, CSS (`public/css/tokens.css`, `public/css/main.css`), and vanilla JavaScript (`public/js/shared.js`, `public/js/404.js`)
- **Zero Frameworks / Zero Trackers**: No React, no Vite, no SPA router catch-all, and no third-party CDNs or analytics.

## Local Run Steps

Requires Node.js 18+.

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Use `PORT=8080 npm start` to override the port.

## How 404 Routing Works

1. `GET /`, `GET /about`, `GET /contact`, and `GET /healthz` are explicitly routed and return HTTP `200`.
2. `express.static(publicDir, { index: false })` serves static assets under `/css/*`, `/js/*`, and `/favicon.svg`. Every HTML document uses **root-relative absolute paths** (`/css/tokens.css`, `/js/404.js`) so styles and scripts still load on deeply nested 404 URLs like `/a/b/c/d`.
3. Direct requests to `/404` or `/404.html`, and all remaining unknown paths across **any HTTP method** (`GET`, `HEAD`, `POST`, etc.), hit the final Express handler returning `res.status(404).sendFile(path.join(publicDir, '404.html'))`—never `200` and never a redirect.

## `curl -I` Test Commands

```bash
# Valid daytime pages (expect HTTP 200)
curl -I http://localhost:3000/
curl -I http://localhost:3000/about
curl -I http://localhost:3000/contact
curl -I http://localhost:3000/healthz

# Shallow and nested unknown paths (expect HTTP 404)
curl -I http://localhost:3000/ghost
curl -I http://localhost:3000/a/b/c/d
curl -I -X POST http://localhost:3000/missing-endpoint
```

## Features Checklist

- Visibly distinct **Daytime Post Office** (`200 · Delivered!`) vs. **Dusk Village** (`404 · Parcel Lost`) with twinkling stars, closed shutters, and lantern glow
- Safe, XSS-free reflection of the requested broken path via `.textContent`
- Pull/drag ribbon (or click / `Enter` / `Space`) to open the lost parcel, popping Mochi out with a handwritten note, tiny star confetti, and a collector stamp
- Hidden secret: tapping Mochi’s left ear 5 times reveals a **Golden Stamp** and kind message
- Fuzzy-matched **"Did you mean"** route suggestion (`/`, `/about`, `/contact`)
- **Take me home** link + **Go back** button (both work in a fresh tab with zero history)
- **Language switcher**: English, हिन्दी (Hindi), मराठी (Marathi)
- Muted-by-default Web Audio API chimes with visible Mute/Unmute control
- Full keyboard accessibility, `:focus-visible` rings, `aria-live` updates, `prefers-reduced-motion` support, `<meta name="robots" content="noindex">`, and responsive `360px`–desktop layout
- Production `Dockerfile`, `/healthz` endpoint, and security headers

## Asset Credits

- All illustrations (Mochi the cloud-bunny, daytime counter, dusk lantern scene, parcel, and favicon) are handcrafted inline SVGs and CSS authored directly in this repository.
- Chime audio is synthesized locally with the browser Web Audio API (no external audio files).
- Rounded typography uses native system rounded font stacks with zero external font requests.

## AI Disclosure

Google AI Studio used for code generation and design.
