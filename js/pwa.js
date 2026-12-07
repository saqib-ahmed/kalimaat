// ================= INSTALL THE APP, WORK OFFLINE, MOVE PROGRESS (1 Dec 2026) =================
// The parent: "make it PWA installable by giving automatic install (add to home) button. It should work seamlessly on any device."
// - Chrome, Edge, Samsung Internet (Android, Windows, Mac, ChromeOS): the Install button opens the browser's own install box.
// - iPhone / iPad: Apple lets no website install itself, so the button opens a short picture guide (Share → Add to Home Screen).
// - Inside WhatsApp, Instagram or Facebook: a hint to open the link in Safari or Chrome first.
// - Already installed, or shown inside the claude.ai page: no button.
// Also here: the service worker (offline) and "Move progress" (a code to copy from one website or device to another).
const Pwa = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ua = navigator.userAgent || '';
  const inFrame = (() => { try { return window.top !== window; } catch (e) { return true; } })();
  const standalone = () => matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: minimal-ui)').matches || navigator.standalone === true;
  const ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(ua);
  const inApp = /FBAN|FBAV|Instagram|Line\/|WhatsApp|Snapchat|TikTok|; wv\)/i.test(ua);
  const macSafari = !ios && /Macintosh/.test(ua) && /Safari\//.test(ua) && !/Chrome|Chromium|Edg\//.test(ua);
  const firefoxDesk = /Firefox\//.test(ua) && !android;
  const SITE = 'https://kalimaat.pages.dev/';
  let deferred = null;                          // Chrome's saved install prompt
  const DISMISS = 'kalimaat-install-later';
  const later = () => { try { return +localStorage.getItem(DISMISS) > Date.now(); } catch (e) { return false; } };

  // what the button can do on this device: 'prompt' (one tap), 'ios', 'android' (menu guide), 'mac' (Safari: Add to Dock), 'inapp', or null
  function how() {
    if (inFrame || standalone()) return null;
    if (deferred) return 'prompt';
    if (inApp) return 'inapp';
    if (ios) return 'ios';
    if (macSafari) return 'mac';
    if (android) return 'android';
    return null;                                 // a desktop browser that has not offered installing (yet), or Firefox on a computer
  }

  // ---------------- the home page bar and the Parent corner row ----------------
  function homeHTML() {
    if (inFrame) return '';
    return `<div class="inst" id="inst" hidden><button class="inst-go" id="instgo"><span class="inst-ic"><img src="icon-192.png" alt=""></span><span class="inst-t"><b>Install Kalimaat</b><small>Like an app · works offline</small></span><span class="inst-b">Install</span></button><button class="inst-x" id="instx" aria-label="Not now">✕</button></div>`;
  }
  function bindHome(el) {
    const bar = $('#inst', el); if (!bar) return;
    const show = () => { bar.hidden = !how() || later(); };
    show(); bar._show = show; bars.add(bar);
    App.tap($('#instgo', el), install);
    App.tap($('#instx', el), () => { try { localStorage.setItem(DISMISS, Date.now() + 14 * 864e5); } catch (e) { } bar.hidden = true; App.toast('You can install it later from the Parent corner ⚙'); });
  }
  const bars = new Set();
  const refresh = () => bars.forEach(b => b.isConnected ? b._show() : bars.delete(b));
  function parentHTML() {
    if (inFrame) return `<div class="prow lrow"><div><label>📲 Install the app</label><div class="sub">Open <b>kalimaat.pages.dev</b> in Chrome or Safari to install Kalimaat on this device. Your progress here can go with you: use "Move progress" below.</div></div><a class="pbtn" href="${SITE}" target="_blank" rel="noopener">Open</a></div>${moveHTML()}`;
    const h = how(), txt = standalone() ? 'Kalimaat is installed on this device ✓' : h ? 'Opens like an app, full screen, and works without internet.' : firefoxDesk ? 'Firefox cannot install apps on a computer. Open this page in Chrome or Edge to install it.' : 'On a computer: click the install icon at the right end of the address bar, or open the browser menu and choose <b>Install Kalimaat</b>. If it is not there, it may already be installed.';
    return `<div class="prow lrow"><div><label>📲 Install the app</label><div class="sub">${txt}</div></div>${h ? '<button class="pbtn" id="pinst">Install</button>' : ''}</div>${moveHTML()}`;
  }
  function bindParent(m) {
    const b = $('#pinst', m); if (b) App.tap(b, install);
    bindMove(m);
  }

  // ---------------- installing ----------------
  async function install() {
    const h = how();
    if (h === 'prompt') {
      const p = deferred; deferred = null;
      try { p.prompt(); const r = await p.userChoice; if (r && r.outcome === 'accepted') App.toast('Installing… 🌸'); } catch (e) { }
      refresh(); return;
    }
    guide(h);
  }
  const SHARE = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#1E88E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M7.5 7.5 12 3l4.5 4.5"/><path d="M8 10H6.5A1.5 1.5 0 0 0 5 11.5v8A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-8a1.5 1.5 0 0 0-1.5-1.5H16"/></svg>`;
  const ADD = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#1E1E3F" stroke-width="2" stroke-linecap="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>`;
  const DOTS = `<svg viewBox="0 0 24 24" width="22" height="22" fill="#1E1E3F"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>`;
  function guide(h) {
    const ipad = ios && (navigator.maxTouchPoints > 1 && !/iPhone|iPod/.test(ua));
    const steps = {
      ios: [[SHARE, `Tap the <b>Share</b> button ${ipad ? 'at the top of Safari' : 'at the bottom of Safari'}`], [ADD, 'Scroll down and tap <b>Add to Home Screen</b>'], ['<b class="g-n">Add</b>', 'Tap <b>Add</b>. Kalimaat appears on your home screen 🌸']],
      android: [[DOTS, 'Tap the <b>⋮ menu</b> at the top right'], [ADD, 'Tap <b>Install app</b> or <b>Add to Home screen</b>'], ['<b class="g-n">Install</b>', 'Tap <b>Install</b>. Kalimaat appears on your home screen 🌸']],
      mac: [[SHARE, 'In Safari\'s menu bar, choose <b>File</b>'], [ADD, 'Choose <b>Add to Dock…</b>'], ['<b class="g-n">Add</b>', 'Click <b>Add</b>. Kalimaat opens from the Dock like an app']],
      inapp: [['🔗', 'This page is open inside another app'], [ios ? SHARE : DOTS, `Tap ${ios ? 'the <b>Share</b> or <b>compass</b> button' : 'the <b>⋮ menu</b>'} and choose <b>Open in ${ios ? 'Safari' : 'Chrome'}</b>`], ['📲', 'Then tap <b>Install Kalimaat</b> on the home page']] }[h] || [];
    const m = App.modal(`<div class="g-h"><img src="icon-192.png" alt=""><div><b>Install Kalimaat</b><small>${h === 'inapp' ? 'First open it in your browser' : 'Three quick taps'}</small></div></div>
      <ol class="g-steps">${steps.map(([ic, t], i) => `<li><span class="g-i">${ic}</span><span class="g-t"><i>${i + 1}</i>${t}</span></li>`).join('')}</ol>
      ${h === 'inapp' ? `<button class="btn white" id="gcopy"><span class="bl"><b>📋 Copy the link</b></span></button>` : ''}
      <button class="btn green" id="gok"><span class="bl"><b>OK</b></span></button>
      ${h === 'ios' && !ipad ? '<div class="g-arrow">⬇</div>' : ''}`);
    m.classList.add('g-modal');
    App.tap($('#gok', m), () => App.closeModal());
    const c = $('#gcopy', m); if (c) App.tap(c, () => copy(SITE, 'Link copied. Paste it in ' + (ios ? 'Safari' : 'Chrome')));
  }

  // ---------------- Move progress: a code to carry stars, words and prizes to another website or device ----------------
  const KEY = 'kalimaat-v1';
  function moveHTML() {
    return `<div class="prow lrow"><div><label>🔄 Move progress</label><div class="sub">Copy a code here, then paste it on the new device or website (for example from the claude.ai link to the installed app). It carries his words, stars, flowers and prizes.</div></div>
      <div class="mv-btns"><button class="pbtn" id="mvcopy">Copy code</button><button class="pbtn alt" id="mvpaste">Paste code</button></div></div>
      <div class="mv-box" id="mvbox" hidden><textarea id="mvta" rows="3" spellcheck="false"></textarea><div class="mv-row"><button class="pbtn" id="mvgo">Restore</button><button class="pbtn alt" id="mvshare" hidden>Share</button></div><div class="sub" id="mvmsg"></div></div>`;
  }
  async function pack() {
    const raw = localStorage.getItem(KEY) || '{}';
    try {
      if (typeof CompressionStream === 'function') {
        const s = new Blob([raw]).stream().pipeThrough(new CompressionStream('gzip')); const buf = new Uint8Array(await new Response(s).arrayBuffer());
        let bin = ''; buf.forEach(b => bin += String.fromCharCode(b)); return 'KALIMAAT-Z:' + btoa(bin);
      }
    } catch (e) { }
    return 'KALIMAAT-J:' + btoa(unescape(encodeURIComponent(raw)));
  }
  async function unpack(code) {
    code = (code || '').trim().replace(/\s+/g, '');
    if (code.startsWith('KALIMAAT-J:')) return decodeURIComponent(escape(atob(code.slice(11))));
    if (code.startsWith('KALIMAAT-Z:')) {
      const bin = atob(code.slice(11)), buf = Uint8Array.from(bin, ch => ch.charCodeAt(0));
      const s = new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip')); return await new Response(s).text();
    }
    throw new Error('not a code');
  }
  async function copy(text, msg) {
    try { await navigator.clipboard.writeText(text); App.toast(msg || 'Copied ✓'); return true; } catch (e) { return false; }
  }
  function bindMove(m) {
    const box = $('#mvbox', m); if (!box) return; const ta = $('#mvta', box), msg = $('#mvmsg', box), sh = $('#mvshare', box), go = $('#mvgo', box);
    App.tap($('#mvcopy', m), async () => {
      const code = await pack(); box.hidden = false; ta.value = code; ta.readOnly = true; go.hidden = true; ta.focus(); ta.select();
      const ok = await copy(code, 'Progress code copied ✓');
      msg.innerHTML = ok ? 'Copied. Now paste it in <b>Paste code</b> on the other device or website.' : 'Select the code above and copy it.';
      sh.hidden = !navigator.share; sh.onclick = () => navigator.share({ title: 'Kalimaat progress', text: code }).catch(() => { });
    });
    App.tap($('#mvpaste', m), async () => {
      box.hidden = false; ta.readOnly = false; ta.value = ''; go.hidden = false; sh.hidden = true; msg.textContent = 'Paste the code here, then tap Restore.';
      try { const t = await navigator.clipboard.readText(); if (t && t.startsWith('KALIMAAT-')) ta.value = t; } catch (e) { }
      ta.focus();
    });
    App.tap(go, async () => {
      try {
        const raw = await unpack(ta.value), o = JSON.parse(raw);
        if (!o || typeof o !== 'object' || !o.set) throw new Error('bad');
        window.__kalimaatRestoring = true; localStorage.setItem(KEY, raw); msg.textContent = 'Restored ✓ Opening the garden…'; App.toast('Progress restored 🌸');
        setTimeout(() => location.reload(), 900);
      } catch (e) { msg.textContent = 'That code did not work. Copy it again and paste the whole code.'; }
    });
  }

  // ---------------- offline: the service worker, and every picture for the installed app ----------------
  function register() {
    if (inFrame || !('serviceWorker' in navigator) || !/^https:|^http:\/\/(localhost|127\.0\.0\.1)/.test(location.href)) return;
    window.addEventListener('load', async () => {
      try {
        const reg = await navigator.serviceWorker.register('sw.js', { scope: './' });
        if (standalone()) {   // installed: fetch every picture once so the whole app opens without the internet
          await navigator.serviceWorker.ready;
          const urls = await fetch('pics.json', { cache: 'no-cache' }).then(r => r.json()).catch(() => []);
          if (urls.length && navigator.serviceWorker.controller) navigator.serviceWorker.controller.postMessage({ type: 'warm', urls });
        }
        reg.update().catch(() => { });
      } catch (e) { }
    });
  }
  // the home-screen shortcuts (long-press the icon): ?go=learn | games | stories | sentences
  function deepLink() {
    const go = new URLSearchParams(location.search).get('go'); if (!go) return;
    history.replaceState(null, '', location.pathname);
    const N = App.Nav, to = { learn: () => N.go(App.levels, 'levels'), games: () => App.unlocked() || App.learnedIds().length >= 2 ? N.go(() => Games.hub(), 'hub') : null, stories: () => N.go(App.stories, 'stories'), sentences: () => N.go(() => Sent.page(), 'snpage') }[go];
    if (to) setTimeout(to, 600);
  }

  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; refresh(); });
  window.addEventListener('appinstalled', () => { deferred = null; refresh(); App.toast('Installed! Kalimaat is on your home screen 🌸', 3500); });
  matchMedia('(display-mode: standalone)').addEventListener && matchMedia('(display-mode: standalone)').addEventListener('change', refresh);
  register();
  return { homeHTML, bindHome, parentHTML, bindParent, install, how, deepLink, standalone, inFrame };
})();
