// Kalimaat service worker (1 Dec 2026): makes the app installable and lets it open without the internet.
// - The page and its code (html, js, css) come from the network first, so every update shows at once; offline they come from the cache.
// - Pictures come from the cache first (they rarely change) and are refreshed quietly in the background.
// - Bump VERSION when this file's lists change. App updates themselves need no bump.
const VERSION = 'k-2026-12-11a';
const CODE = 'kalimaat-code-' + VERSION, PICS = 'kalimaat-pics-v1';
const THREE = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'css/fonts.css', 'css/style.css',
  'js/words.js', 'js/data.js', 'js/world.js', 'js/bg.js', 'js/models.js', 'js/scenes.js', 'js/audio.js', 'js/app.js', 'js/games.js', 'js/maths.js', 'js/num100.js',
  'js/talesdata.js', 'js/tales.js', 'js/sciencedata.js', 'js/science.js', 'js/gramdata.js', 'js/grammar.js', 'js/sentdata.js', 'js/sentences.js',
  'js/spell.js', 'js/homophones.js', 'js/speak.js', 'js/qwdata.js', 'js/qwdata2.js', 'js/qwdata3.js', 'js/qwdata4.js', 'js/qwdata5.js', 'js/qwdata6.js', 'js/qwords.js', 'js/pwa.js', 'js/journey.js', THREE];
const CORE_PICS = ['icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'favicon-32.png', 'img/bg/meadow_p.webp', 'img/bg/meadow_l.webp', 'img/bg/night_p.webp', 'img/bg/night_l.webp'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CODE);
    await Promise.all(CORE.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => { })));
    const p = await caches.open(PICS);
    await Promise.all(CORE_PICS.map(u => p.add(u).catch(() => { })));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('kalimaat-code-') && k !== CODE) await caches.delete(k);
    if (self.registration.navigationPreload) await self.registration.navigationPreload.enable().catch(() => { });
    await self.clients.claim();
  })());
});

const timeout = (ms, p) => new Promise((ok, no) => { const t = setTimeout(() => no(new Error('slow')), ms); p.then(v => { clearTimeout(t); ok(v); }, err => { clearTimeout(t); no(err); }); });
async function networkFirst(req, preload) {
  const c = await caches.open(CODE);
  try {
    const res = await timeout(6000, preload || fetch(req));
    if (res && res.ok) c.put(req, res.clone());
    return res;
  } catch (err) {
    const hit = await c.match(req, { ignoreSearch: true }) || (req.mode === 'navigate' ? await c.match('index.html') || await c.match('./') : null);
    if (hit) return hit;
    throw err;
  }
}
async function picsFirst(req, e) {
  const c = await caches.open(PICS), hit = await c.match(req);
  const fresh = fetch(req).then(res => { if (res && res.ok) c.put(req, res.clone()); return res; }).catch(() => null);
  if (hit) { e.waitUntil(fresh); return hit; }
  return (await fresh) || new Response('', { status: 504 });
}
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate') { e.respondWith(networkFirst(req, e.preloadResponse && e.preloadResponse.then(r => r || fetch(req)))); return; }
  if (url.href === THREE) { e.respondWith(caches.match(THREE).then(hit => hit || fetch(req).then(res => { caches.open(CODE).then(c => c.put(THREE, res.clone())); return res; }))); return; }
  if (url.origin !== location.origin) return;
  if (/\.(js|css|html|webmanifest|json)$/.test(url.pathname) || url.pathname === '/') { e.respondWith(networkFirst(req)); return; }
  if (/\.(webp|png|jpg|jpeg|gif|svg|ico)$/.test(url.pathname)) { e.respondWith(picsFirst(req, e)); return; }
});
// the installed app asks for every picture once, quietly, so the whole app works offline
self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.type === 'warm' && Array.isArray(d.urls)) e.waitUntil((async () => {
    const c = await caches.open(PICS);
    for (let i = 0; i < d.urls.length; i += 4) {
      await Promise.all(d.urls.slice(i, i + 4).map(async u => { if (!(await c.match(u))) await c.add(u).catch(() => { }); }));
    }
  })());
});
