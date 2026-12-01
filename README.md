# Kalimaat · Quran word garden

A kids' app that teaches Arabic words with their Urdu and English meanings, and shows each word in a Quran ayah. It also has
an English corner, Maths, Science, little stories, sentences, grammar, spelling and games.

It is a plain static site: `index.html`, `css/`, `js/` and `img/`. There is no build step and no backend. Progress is saved in
the browser on each device. Three.js r128 is loaded from cdnjs.

## Hosting (Cloudflare Pages)
- Framework preset: None
- Build command: (empty)
- Build output directory: `/`

Every push to `main` deploys by itself.

## Installable app (PWA)
- `manifest.webmanifest`: name, icons (`icon-*.png`, `maskable-*.png`), screenshots (`screenshots/`), shortcuts (`/?go=learn|games|stories|sentences`).
- `sw.js`: works offline. Code and pages come from the network first (updates show at once); pictures come from the cache first. The installed app quietly caches every picture listed in `pics.json`. Bump `VERSION` in `sw.js` only when its own file lists change.
- `js/pwa.js`: the Install button (one tap in Chrome / Edge / Samsung Internet; a short guide on iPhone, iPad and Mac Safari, and inside WhatsApp or Instagram), and "Move progress" in the Parent corner.
- `_headers`: Cloudflare Pages caching rules. `og.jpg`: the share-card picture (1200 × 630).
