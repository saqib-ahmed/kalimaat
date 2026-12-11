// Kalimaat app: screens, lessons, stories, rewards, parent corner, saving. No voice.
const App = (() => {
  const ui = document.getElementById('ui');
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  // [x] highlights. A highlight inside a word (بِ[عِجْلٍ], [مِنْ]هُ) keeps the letters joined exactly as written in the Quran:
  // a zero-width joiner on both sides of the cut tells the font to use the connected letter shapes.
  const ZWJ = '\u200D', NJ = 'اأإآٱءدذرزوؤةۃۀےڈڑژ';
  const isL = c => /[\u0621-\u064A\u066E-\u06D3]/.test(c || ''), isM = c => /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/.test(c || '');
  const lastBase = t => { for (let k = t.length - 1; k >= 0; k--) if (!isM(t[k])) return t[k]; return ''; };
  const firstBase = t => { for (const c of t) if (!isM(c)) return c; return ''; };
  const joins = (a, b) => isL(a) && isL(b) && !NJ.includes(a) && b !== 'ء';
  // Arabic words that carry harakat (كِتَابُهٗ، حِيْتَان …) inside English/Urdu tips: show them in the Quran font
  // Arabic words inside tips use the Quran font; Arabic words next to each other stay in one piece, so a phrase like كَيْفَ حَالُكِ؟ keeps its order inside an English line
  const arw = s => String(s || '').replace(/[\u0621-\u065F\u0670-\u06D3\u06D6-\u06ED\u200D]+\u061F?/g, m => /[\u064B-\u065F\u0670]/.test(m) && !/^(ا|و|ا?ل)?لّٰه$/.test(m) ? '<span class="ar tar">' + m + '</span>' : m).replace(/<\/span>( +)<span class="ar tar">/g, '$1');
  const hl = s => { const parts = String(s || '').split(/(\[[^\]]+\])/);
    for (let k = 1; k < parts.length; k += 2) {
      let t = parts[k].slice(1, -1); const before = parts[k - 1] || '', after = parts[k + 1] || '';
      const mid = isL(before.slice(-1)) || isM(before.slice(-1)) || isL(after[0]) || isM(after[0]);
      if (joins(lastBase(before), firstBase(t))) { parts[k - 1] = before + ZWJ; t = ZWJ + t; }
      if (joins(lastBase(t), firstBase(after))) { t = t + ZWJ; parts[k + 1] = ZWJ + after; }
      parts[k] = '<span class="hl' + (mid ? ' part' : '') + '">' + t + '</span>';
    }
    return parts.join('').replace(/(ان شاء |سبحان )?اللہ/g, '<span class="alw">$&</span>').replace(/ﷺ/g, '<span class="saw">ﷺ</span>'); };
  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const ICON = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11l8-7 8 7v9h-5v-6h-6v6H4z"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 2.2l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" fill="#FFC93C" stroke="#BA7517" stroke-width="1.3" stroke-linejoin="round"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="#EF9F27"/><g stroke="#EF9F27" stroke-width="2.4" stroke-linecap="round"><path d="M12 1.8v2.6M12 19.6v2.6M1.8 12h2.6M19.6 12h2.6M4.8 4.8l1.8 1.8M17.4 17.4l1.8 1.8M4.8 19.2l1.8-1.8M17.4 6.6l1.8-1.8"/></g></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>'
  };
  const STORY_EMOJI = { bismillah: '🍽️', ark: '⛵', cave: '⛰️', rock: '💧', isra: '🌙', staff: '🔥', kaaba: '🕋', mihrab: '🍇', names: '📖', tree: '🌳', jannah: '🌷', sky: '☀️', ant: '🐜', hoopoe: '🐦', camel: '🐪', whale: '🐋', bees: '🐝', elephant: '🐘', manna: '🌤️', spider: '🕸️' };
  const STORY_COL = { bismillah: ['#FFF3DC', '#EF9F27', '#5A3200'], ark: ['#E0EFFD', '#1E88E5', '#0B3A6E'], cave: ['#ECEAFD', '#7F77DD', '#26215C'], rock: ['#DDF5EC', '#1D9E75', '#04342C'], isra: ['#E0EFFD', '#185FA5', '#042C53'], staff: ['#FCE7DF', '#D85A30', '#4A1B0C'], kaaba: ['#EFEDE8', '#5F5E5A', '#2C2C2A'], mihrab: ['#FCE6EE', '#D4537E', '#4B1528'], names: ['#E3F4E3', '#43A047', '#173B19'], tree: ['#E3F4E3', '#2E7D32', '#173B19'], jannah: ['#FCE6EE', '#EC407A', '#5A0F2E'], sky: ['#FFF3DC', '#BA7517', '#412402'], ant: ['#F2E9E5', '#8D6E63', '#3A2620'], hoopoe: ['#FFF0DC', '#E07B39', '#5A2E10'], camel: ['#FBEBD2', '#BA7517', '#412402'], whale: ['#E1EEFC', '#378ADD', '#042C53'], bees: ['#FFF6D6', '#E39A00', '#5A3A00'], elephant: ['#EFEDE8', '#78909C', '#263238'], manna: ['#FDF3E1', '#C98E3E', '#4A3010'], spider: ['#ECEAFD', '#5E5A8C', '#22204A'] };
  const twoLine = (en, ur) => `<span class="bl"><b>${en}</b><small class="ur">${ur}</small></span>`;

  // ---------- saved progress ----------
  const KEY = 'kalimaat-v1';
  const def = () => ({ learned: {}, eng: {}, stars: 0, seen: {}, best: {}, streak: { last: '', n: 0 }, time: { day: '', ms: 0 }, set: { lang: 'ur', langs: 'all', sfx: true, q: 'auto', limit: 0, unlock: false, name: '', think: true } });   // think: 25 Nov (js/speak.js); 'say' (Say it) removed 5 Dec
  let D = def();
  function load() { try { const s = localStorage.getItem(KEY); if (s) { const o = JSON.parse(s); D = Object.assign(def(), o); D.set = Object.assign(def().set, o.set || {}); if (!D.set.qv) { if (D.set.q === 'high') D.set.q = 'auto'; D.set.qv = 2; } Object.keys(D.learned).forEach(k => { if (!WORD[k]) delete D.learned[k]; }); } } catch (e) {} }
  function save() { if (window.__kalimaatRestoring) return; try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) {} }   // no saving while a progress code is being restored (pwa.js)
  const today = () => new Date().toISOString().slice(0, 10);
  function touchStreak() { const t = today(); if (D.streak.last === t) return; const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10); D.streak.n = D.streak.last === y ? D.streak.n + 1 : 1; D.streak.last = t; save(); }
  // 7 Dec, the parent: "Unlock all things for me now" (testing). OPEN_ALL opens every word, Level 2, English lesson, Quran story,
  // little story, sentence, maths trick, game and journey step and level, like "Open all words" in the Parent corner, plus the
  // Quran stories and the games. Set it to false to lock them again (the parent will say when), like L2_LOCK and the others.
  const OPEN_ALL = true;
  const unlocked = () => OPEN_ALL || !!D.set.unlock;
  const learnedIds = () => WORDS.filter(w => D.learned[w.id]).map(w => w.id);
  const learnedWords = () => WORDS.filter(w => D.learned[w.id]);
  // opposite pairs (opp) are learned together in one lesson (the parent's request, 16 Nov): the first word of the pair leads it
  const pairHead = w => { if (!w || !w.opp || !WORD[w.opp]) return null; const o = WORD[w.opp]; return WORDS.indexOf(w) < WORDS.indexOf(o) ? w : o; };
  const isTail = w => !!pairHead(w) && pairHead(w) !== w;
  const unbr = x => x.replace(/[\[\]]/g, '');
  // one ayah with both words of a pair highlighted (18:49, 9:41, 25:53, 18:18, 49:13)
  function mergeHL(x, y) { const t = unbr(x); if (t !== unbr(y)) return x; const f = new Array(t.length).fill(false);
    for (const z of [x, y]) { let i = 0, on = false; for (const ch of z) { if (ch === '[') on = true; else if (ch === ']') on = false; else { if (on) f[i] = true; i++; } } }
    let out = '', on = false; for (let i = 0; i < t.length; i++) { if (f[i] !== on) { out += on ? ']' : '['; on = f[i]; } out += t[i]; } return out + (on ? ']' : ''); }
  function wordOpen(w) { if (unlocked() || D.learned[w.id]) return true; const f = WORDS.find(x => x.w === w.w && !D.learned[x.id]); return f && f.id === w.id; }
  const nextIn = wi => WORDS.find(w => w.w === wi && !D.learned[w.id]);
  function addStars(n) { D.stars += n; save(); $$('.chip.star b').forEach(b => b.textContent = D.stars); }

  // ---------- small UI helpers ----------
  let cleanups = [];
  function screen(html, cls = '') { cleanups.forEach(f => { try { f(); } catch (e) {} }); cleanups = []; closeModal(); if (typeof Speak !== 'undefined') { Speak.unthink(); Speak.micOff(); $$('.sy-ov:not(.pz)').forEach(x => x.remove()); } ui.innerHTML = ''; const el = document.createElement('div'); el.className = 'scr ' + cls + (Nav.dir ? ' nv-' + Nav.dir : ''); el.innerHTML = sawFix(html); ui.appendChild(el); return el; }
  // ================= NAVIGATION (17 Nov) =================
  // The parent: "If I open a page like games, scroll down to the last game, open it and tap back, it goes back to the top...
  // It should feel and behave like a mobile app." Every page is now an entry on a stack (home → levels → worlds → path → lesson…).
  // Opening a page adds a browser history entry, so the on-screen back button, the phone's back button or back swipe, and the
  // browser's back all do the same thing: show the page you came from, scrolled exactly where you left it. Steps inside a lesson,
  // story or game are not entries: back closes the lesson or game, like an app. On the home page, back once says
  // "Press back again to leave", so a stray swipe doesn't close the app (a second back leaves). Pages slide in from the right and back in from the left.
  const Nav = (() => {
    const SID = Math.random().toString(36).slice(2, 10);
    let st = [], i = 0, useH = true, busy = 0, dir = '', rest = false, armed = false, exitAt = 0, ovClose = null, at = 0, onGuard = false;
    try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
    const put = (how, d, extra) => { if (!useH) return; try { history[how](Object.assign({ kal: SID, d }, extra || {}), ''); } catch (e) { useH = false; } };
    const pathOf = (root, e) => { const p = []; while (e && e !== root) { p.unshift(Array.prototype.indexOf.call(e.parentNode.children, e)); e = e.parentNode; } return p.join('.'); };
    const find = (root, k) => { let e = root; if (k) for (const n of k.split('.')) e = e && e.children[+n]; return e; };
    // remember how far every scrolled area of the current page was scrolled
    function snap() { const e = st[i], root = ui.querySelector('.scr'); if (!e || !root) return; const s = {};
      [root, ...root.querySelectorAll('*')].forEach(x => { if (x.scrollTop > 0) s[pathOf(root, x)] = x.scrollTop; }); e.scroll = s; }
    function restore(s) { const root = ui.querySelector('.scr'); if (!root) return; Object.keys(s).forEach(k => { const x = find(root, k); if (x) x.scrollTop = s[k]; }); }
    function show(k, how) { const e = st[k]; if (!e) return; i = k; ovClose = null; busy = 0; at = Date.now(); dir = how || ''; rest = !!e.scroll;
      try { e.fn(); } finally { rest = false; dir = ''; }
      if (e.scroll) { const s = e.scroll; restore(s); requestAnimationFrame(() => restore(s)); setTimeout(() => restore(s), 90); }
      if (e.after) { const f = e.after; e.after = null; setTimeout(f, 120); } }
    // go back k entries through the browser history (so the phone's back stays in step); if no history event comes, go anyway
    function travel(k) { if (k === i) return show(k, 'b'); if (!useH) return show(k, k < i ? 'b' : 'f');
      busy = 1; const from = i; history.go(k - i); setTimeout(() => { if (busy && i === from) show(k, 'b'); }, 650); }
    window.addEventListener('popstate', ev => {
      const s = ev.state; busy = 0; if (!s) return;
      if (onBreak) { put('pushState', i); return; }                   // break time: back can't skip the break
      // back on the home page lands on the guard entry (or on entries left from before a reload): say so; the next back leaves
      if (s.guard === SID || s.kal !== SID) { onGuard = true; if (ovClose) { const f = ovClose; ovClose = null; f(); } if (i !== 0) show(0, 'b');
        if (Date.now() - exitAt > 2500) { exitAt = Date.now(); toast('Press back again to leave 👋', 2400); } return; }
      onGuard = false;
      if (ovClose && s.d === i && !s.ov) { const f = ovClose; ovClose = null; f(); return; }   // back closes an open panel
      if (s.d === i) return;
      if (!st[s.d]) { history.go(i - s.d); return; }
      snap(); show(s.d, s.d < i ? 'b' : 'f');
    });
    // on the first tap, put a guard entry under home (made during a tap, so the browser keeps it)
    document.addEventListener('click', () => { if (armed || !useH || i !== 0) return; armed = true;
      try { history.replaceState({ guard: SID }, ''); history.pushState({ kal: SID, d: 0 }, ''); } catch (e) { useH = false; } }, true);
    return {
      root(fn) { st = [{ fn, tag: 'home' }]; i = 0; put('replaceState', 0); show(0); },
      go(fn, tag) { if (busy || onBreak) return; snap(); if (onGuard) { put('pushState', 0); onGuard = false; } st.length = i + 1; st.push({ fn, tag }); put('pushState', i + 1); show(i + 1, 'f'); },
      swap(fn, tag) { st[i] = { fn, tag: tag || st[i].tag }; st.length = i + 1; show(i, 'f'); },          // replace this page (Again, Next word)
      back() { if (busy || Date.now() - at < 350) return; if (i === 0) return show(0, 'b'); travel(i - 1); },   // a quick double tap on back counts once
      home() { if (busy) return; travel(0); },
      backTo(tag, after) { if (busy) return; let j = i - 1; while (j > 0 && st[j].tag !== tag) j--; if (st[j].tag !== tag) j = Math.max(0, i - 1); st[j].after = after; travel(j); },
      prevTag: () => (i > 0 ? st[i - 1].tag : ''),
      overlay(close) { ovClose = close; if (onGuard) { put('pushState', 0); onGuard = false; } put('pushState', i, { ov: 1 }); },                                 // a panel that back should close
      closeOverlay() { if (!ovClose) return; ovClose = null; if (useH) history.back(); },
      get restoring() { return rest; }, get dir() { return dir; },
    };
  })();
  // ﷺ written in any meaning gets the compact glyph (hl() already does this inside highlighted text)
  function sawFix(h) { return String(h).replace(/(<span class="saw">)?ﷺ(<\/span>)?/g, '<span class="saw">ﷺ</span>'); }
  const onLeave = f => cleanups.push(f);
  // 🗺️ the journey (js/journey.js, 2 Dec): a finished step tells the journey, which adds Next step / My path to the Well done box
  const jrEnd = (k, id, m, lang) => typeof Journey !== 'undefined' && Journey.end(k, id, m, lang);
  let fitEl = null;
  // long words (عَنْكَبُوْتٌ) step their font down until they fit inside their box
  function fitIn(root, sel, min = 16, own = false, edge) { $$(sel, root).forEach(t => { const box = own ? t : t.parentElement, cs = getComputedStyle(box);
    const avail = edge != null ? box.clientWidth - edge : box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 8, r = document.createRange(); r.selectNodeContents(t);
    const availH = own ? box.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - 4 : 1e9;
    const over = () => { const q = r.getBoundingClientRect(); return q.width > avail || q.height > availH; };
    let f = parseFloat(getComputedStyle(t).fontSize), n = 0; while (over() && f > min && n++ < 40) t.style.fontSize = (f -= 2) + 'px'; }); }
  // short screens: step the lesson card down (sq1..sq3) until the word's picture has room above it
  function squeeze(el) { const t = $('.top', el), b = $('.bottom', el); if (!t || !b) return; el.classList.remove('sq1', 'sq2', 'sq3');
    const need = Math.max(150, window.innerHeight * 0.4), free = () => b.getBoundingClientRect().top - t.getBoundingClientRect().bottom;
    for (const c of ['sq1', 'sq2', 'sq3']) { if (free() >= need) break; el.classList.add(c); } centerAr(el); }
  // The Quran font sits low in its line, so marks under a word (kasra, dots) could touch the tile's bottom edge.
  // Centre the word's ink between the "Arabic" label and the tile's bottom edge, and add room underneath when it doesn't fit.
  const arCtx = document.createElement('canvas').getContext('2d');
  function centerAr(el) { $$('.t-ar:not(.sn)', el).forEach(t => { const w = $('.w', t), lab = $('.lang', t); if (!w || !lab) return;
    t.style.paddingBottom = ''; w.style.transform = '';
    const cs = getComputedStyle(w), fs = parseFloat(cs.fontSize), lh = parseFloat(cs.lineHeight) || fs * 1.5;
    arCtx.font = cs.fontSize + ' ' + cs.fontFamily; const m = arCtx.measureText(w.textContent); if (!m.fontBoundingBoxAscent) return;
    const ink = () => { const r = w.getBoundingClientRect(), lines = Math.max(1, Math.round(r.height / lh));
      const base = r.top + (lh - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent;
      return [base - m.actualBoundingBoxAscent, base + (lines - 1) * lh + m.actualBoundingBoxDescent]; };
    // 17 Nov (the parent: "why the top one اکل is not vertically centered"): centre the word in the whole tile, as the eye sees it.
    // The label sits in the top-left corner, so a word that is narrow enough to clear it is centred top to bottom;
    // a long word that would run under the label is centred in the space below the label, as before.
    const tcs = getComputedStyle(t), lr = lab.getBoundingClientRect(), wr = w.getBoundingClientRect();
    const clash = wr.left < lr.right + 8 && wr.right > lr.left - 8;
    const room = () => { const tr = t.getBoundingClientRect(), bot = tr.bottom - parseFloat(tcs.borderBottomWidth) - 4;
      return [clash ? lab.getBoundingClientRect().bottom + 2 : tr.top + parseFloat(tcs.borderTopWidth) + 4, bot]; };
    let [i0, i1] = ink(), [a0, a1] = room(); const short = (i1 - i0) - (a1 - a0);
    if (short > 0) { t.style.paddingBottom = (parseFloat(tcs.paddingBottom) + short) + 'px'; [i0, i1] = ink(); [a0, a1] = room(); }
    w.style.transform = `translateY(${((a0 + a1) / 2 - (i0 + i1) / 2).toFixed(1)}px)`; }); }
  // 1 Dec, the parent (laptop): "can we show this info in side place (there is enough space). so the circle become some big size".
  // On a wide screen the lesson card's tip boxes move out of the card into a panel beside the picture; the card gets shorter,
  // so the picture gets more room. Narrow screens (phones, tablets, small laptops) keep them in the card.
  function sideTips(el) {
    const card = $('.bottom .card', el); if (!card) return; let side = $('.side-tips', el);
    const cw = card.getBoundingClientRect().width, room = (innerWidth - cw) / 2 - 40, wide = innerWidth >= 1100 && room >= 200;
    if (!wide) { if (side) { $$('.tip', side).forEach(t => t._ph && t._ph.isConnected ? t._ph.replaceWith(t) : card.appendChild(t)); side.remove(); } return; }
    const tips = $$('.tip', card); if (!tips.length && !side) return;
    if (!side) { side = document.createElement('div'); side.className = 'side-tips'; el.appendChild(side); }
    tips.forEach(t => { const ph = document.createComment('tip'); t.before(ph); t._ph = ph; side.appendChild(t); });
    const w = Math.min(340, room); side.style.width = w + 'px'; side.style.left = Math.max(16, ((innerWidth - cw) / 2 - w) / 2) + 'px';
  }
  function placeSide(el) { const side = $('.side-tips', el), b = $('.bottom', el); if (!side || !b) return; const t = $('.top', el);
    const y0 = t ? t.getBoundingClientRect().bottom : 70, y1 = b.getBoundingClientRect().top; side.style.top = ((y0 + y1) / 2) + 'px'; side.style.maxHeight = Math.max(120, y1 - y0 - 16) + 'px'; }
  function fitUI(el, sq) {
    fitEl = el; if (sq) el.dataset.sq = 1; sideTips(el); if (el.dataset.sq) squeeze(el); placeSide(el);
    const go = () => { if (fitEl !== el || !el.isConnected) return; sideTips(el); if (el.dataset.sq) squeeze(el); placeSide(el); const H = window.innerHeight; const t = $('.top', el), b = $('.bottom', el);
      const top = t ? t.getBoundingClientRect().bottom / H + 0.015 : 0.08, bot = b ? b.getBoundingClientRect().top / H - 0.015 : 0.6; W.setRegion(top, bot); };
    requestAnimationFrame(() => requestAnimationFrame(go)); setTimeout(go, 450);
  }
  window.addEventListener('resize', () => { if (fitEl && fitEl.isConnected) fitUI(fitEl); });
  function toast(msg, ms = 2200) { const t = $('#toast'); t.innerHTML = msg; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), ms); }
  let modalEl = null;
  function modal(html) { closeModal(); modalEl = document.createElement('div'); modalEl.className = 'modal'; modalEl.innerHTML = `<div class="card">${sawFix(html)}</div>`; document.body.appendChild(modalEl); return modalEl; }
  function closeModal() { if (modalEl) { modalEl.remove(); modalEl = null; } }
  // 11 Dec, the parent: "you are giving reward frequently. not do that". A right answer now shows a flying ✓; only places
  // that really add a star (try at home, writing a sentence) still fly '+1 ⭐'.
  function flyStar(x, y, txt = '✓') { const f = document.createElement('div'); f.className = 'fly'; f.style.left = x + 'px'; f.style.top = y + 'px'; f.textContent = txt; document.body.appendChild(f); setTimeout(() => f.remove(), 950); }
  const starChip = () => `<div class="chip star">${ICON.star}<b>${D.stars}</b></div>`;
  const backBtn = (id = 'back', ic = ICON.back) => `<button class="rbtn" id="${id}" aria-label="Back">${ic}</button>`;
  function tap(el, fn) { if (!el) return; el.addEventListener('click', e => { Sound.tap(); fn(e); }); }
  const vib = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };
  const praise = () => PRAISE[Math.floor(Math.random() * PRAISE.length)];
  function starsRow(n, of = 3) { let s = ''; for (let i = 0; i < of; i++) s += ICON.star.replace('<svg', `<svg class="${i < n ? 'on' : 'off'}${i === 1 && of === 3 ? ' mid' : ''}" style="animation-delay:${0.15 + i * 0.2}s"`); return `<div class="stars">${s}</div>`; }
  const meaning = w => `<span class="mean"><span class="e">${w.en}</span><span class="u">${w.ur}</span></span>`;
  const pgs = w => [w.id].concat(w.pg ? w.pg.split(',') : [], w.look ? [w.look] : []); const picClash = (a, b) => { const x = pgs(a); return pgs(b).some(t => x.includes(t)); };
  function pickDistinct(pool, n, must = []) { const out = must.slice(); for (const w of shuffle(pool)) { if (out.length >= n) break; if (out.some(o => o.id === w.id || o.en === w.en || o.ur === w.ur || o.ar === w.ar || picClash(o, w))) continue; out.push(w); } return out; }
  const langs = (ur, en) => D.set.lang === 'en' ? en + ur : ur + en;

  function holdButton(btn, fn, ms = 1300) {
    let t = null, st = 0, raf = 0; const ring = document.createElement('span'); ring.className = 'hold'; btn.appendChild(ring);
    const draw = () => { const k = Math.min(1, (performance.now() - st) / ms); ring.style.background = `conic-gradient(#EF9F27 ${k * 360}deg, transparent 0)`; ring.style.webkitMask = ring.style.mask = 'radial-gradient(circle, transparent 58%, #000 60%)'; if (k < 1) raf = requestAnimationFrame(draw); };
    const end = () => { clearTimeout(t); cancelAnimationFrame(raf); ring.style.background = 'none'; };
    btn.addEventListener('pointerdown', e => { e.preventDefault(); st = performance.now(); draw(); t = setTimeout(() => { end(); vib(30); fn(); }, ms); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => btn.addEventListener(ev, () => { if (t && performance.now() - st < ms) { end(); if (performance.now() - st < 400) toast('Grown-ups: press and hold ⚙'); } }));
  }

  // ================= HOME =================
  let onCanvasTap = null;
  function home(opts = {}) {
    touchStreak(); W.setShift(0.06); SC.garden(learnedIds(), opts);
    const n = learnedIds().length, canPlay = !GAMES_LOCK || n >= 2;
    const el = screen(`
      ${Speak.gardenHTML()}<div class="top"><div class="logo"><b>Kalimaat</b><span class="ar">كَلِمَات</span></div><div class="grow"></div>
        <div class="chip sun">${ICON.sun}<b>${D.streak.n}</b></div>${starChip()}<button class="rbtn" id="gear" aria-label="Parent corner">${ICON.gear}</button></div>
      <div class="bottom pass">
        <div class="greet"><div class="bubble"><div class="hello">${D.set.name ? `<span class="nm">${esc(D.set.name)}</span>` : ''}<span class="ar">اَلسَّلَامُ عَلَيْكُمْ</span></div><div class="sub">${n ? `Your garden has <b>${n}</b> word flower${n > 1 ? 's' : ''}` : 'Learn a word to plant your first flower!'}</div></div></div>
        <div class="card">
          ${typeof Pwa !== 'undefined' ? Pwa.homeHTML() : ''}${typeof Journey !== 'undefined' ? Journey.homeHTML() : ''}
          <button class="btn big allbtn" id="all"><span class="bi">🧩</span>${twoLine("Let's learn", 'چلو سیکھیں')}<span class="ni">${ICON.next}</span></button>
        </div>
      </div>`, 'home');
    tap($('#all', el), () => Nav.go(sections, 'sections'));   // 🧩 Let's learn: every section on one page (2 Dec)
    holdButton($('#gear', el), parent); if (typeof Pwa !== 'undefined') Pwa.bindHome(el);   // 📲 Install (1 Dec)
    if (typeof Journey !== 'undefined') Journey.bindHome(el);   // 🗺️ My journey: the Continue card (2 Dec)
    onCanvasTap = (x, y) => {
      const fl = BG.pick(x, y);
      if (fl && WORD[fl.id]) { const w = WORD[fl.id]; $$('.fbub').forEach(b => b.remove()); const b = document.createElement('div'); b.className = 'fbub'; b.style.left = fl.x + 'px'; b.style.top = fl.y + 'px';
        b.innerHTML = `<div class="ar">${w.ar}</div><div class="s">${w.en}<span class="urx"> · <span class="ur">${w.ur}</span></span></div>`; document.body.appendChild(b); setTimeout(() => b.remove(), 2600); Sound.pop(); BG.bounce(fl.el); return; }
      const hit = W.pick(x, y); if (!hit || !hit.data.word) return; const w = WORD[hit.data.word];
      const p = W.project(hit.obj.getWorldPosition(new W.T.Vector3()).add(new W.T.Vector3(0, 1.0, 0)));
      $$('.fbub').forEach(b => b.remove()); const b = document.createElement('div'); b.className = 'fbub'; b.style.left = p.x + 'px'; b.style.top = p.y + 'px';
      b.innerHTML = `<div class="ar">${w.ar}</div><div class="s">${w.en}<span class="urx"> · <span class="ur">${w.ur}</span></span></div>`; document.body.appendChild(b); setTimeout(() => b.remove(), 2600);
      Sound.pop(); const h = hit.obj.userData.head; if (h) W.to(h.scale, { x: 1.35, y: 1.35, z: 1.35 }, 0.2, W.E.out, 0, () => W.to(h.scale, { x: 1, y: 1, z: 1 }, 0.4, W.E.back));
    };
    onLeave(() => { onCanvasTap = null; $$('.fbub').forEach(b => b.remove()); });
  }
  const highView = () => { W.setShift(0); W.camTo(new W.T.Vector3(0, 9, 13), new W.T.Vector3(0, 0, -2), 1.4, 0.3); };

  // ================= WORLDS =================
  function worldCard(wd, i) { const ws = WORDS.filter(w => w.w === i), done = ws.filter(w => D.learned[w.id]).length;
    return `<div class="world" data-i="${i}" style="--c:${wd.color};--l:${wd.light};--d:${wd.dark}"><div class="ic">${wd.em}</div><div class="wt"><div class="nm">${wd.en}</div><div class="ur">${wd.ur}</div>
      <div class="bar"><i style="width:${done / ws.length * 100}%"></i></div></div><div class="cnt">${done}<span>/${ws.length}</span></div></div>`; }
  // Level 2 opens after 60 Level 1 words (or with the grown-up "open all words" setting)
  const L2_NEED = 60;
  const l1Count = () => WORDS.filter(w => WORLDS[w.w].sec !== 'l2' && D.learned[w.id]).length;
  const GAMES_LOCK = false; // testing (2 Dec, the parent: "Open for me. It's lock"): the Games page opens with no words learned; set true to need 2 words again
  const L2_LOCK = false; // testing: Level 2 open for everyone; set true to lock it again until 60 words
  const l2Open = () => !L2_LOCK || unlocked() || l1Count() >= L2_NEED;
  // ================= LEVEL PICKER =================
  // "Learn words" first asks the child to choose a level; each level then shows only its own worlds
  const levelOf = wi => WORLDS[wi].sec === 'l2' ? 2 : 1;
  const lvWords = n => WORDS.filter(w => levelOf(w.w) === n);
  // ================= 🧩 LET'S LEARN: every section on one page (2 Dec) =================
  // The parent: "The home page menu is going large and the rewards of kid is hidden by these menu. Can we give one section in which
  // all sections should be." Shown IDEA pictures (shots/all_sections_ideas.jpg); the parent chose IDEA A, "write let's learn".
  // Home keeps the journey card and one button; this page has the 8 sections (💡 Understand the Quran is the new one).
  const SECTIONS = [
    ['learn', '📖', 'Learn words', 'الفاظ سیکھو', '#8BC34A', '#163A08', '#4C8A1E', () => Nav.go(levels, 'levels')],
    ['quran', '💡', 'Understand the Quran', 'قرآن سمجھو', '#26A69A', '#06332E', '#0F7A6F', () => Nav.go(() => QWords.page(), 'qwpage')],
    ['stories', '🌙', 'Stories', 'کہانیاں', '#B39DDB', '#25145A', '#6A4FB8', () => Nav.go(stories, 'stories')],
    ['games', '🎮', 'Games', 'کھیل', '#FFA65C', '#4A1B04', '#C45E1A', () => Nav.go(() => Games.hub(), 'hub')],
    ['sent', '✏️', 'Sentences', 'جملے', '#FFC7A6', '#6B2A0A', '#DB7642', () => Nav.go(() => Sent.page(), 'snpage')],
    ['eng', '🔤', 'English', 'انگریزی', '#90CAF9', '#0B3A6E', '#3C83C9', () => Nav.go(engPath, 'eng')],
    ['maths', '🧮', 'Maths', 'ریاضی', '#7ED9C4', '#0B4A3D', '#2E9C84', () => Nav.go(() => Maths.page(), 'mpage')],
    ['sci', '🔬', 'Science', 'سائنس', '#F8B4D0', '#5C0F33', '#C94F86', () => Nav.go(() => Science.page(), 'spage')]];
  function sections() {
    SC.garden(learnedIds(), {}); highView();
    const canPlay = !GAMES_LOCK || learnedIds().length >= 2;
    const el = screen(`<div class="top">${backBtn()}<div class="chip title-chip">🧩 Let's learn<span class="urx"> · <span class="ur">چلو سیکھیں</span></span></div><div class="grow"></div>${starChip()}</div>
      <div class="cards secs">${SECTIONS.map(([id, em, en, ur, bg, fg, bd]) => { const lock = id === 'games' && !canPlay;
        return `<div class="sc sec${lock ? ' lock' : ''}" data-id="${id}" style="background:${bg};border-color:${bd};color:${fg}"><div class="em">${lock ? '🔒' : em}</div><div class="nm">${en}</div><div class="ur">${ur}</div></div>`; }).join('')}</div>`, 'wide');
    tap($('#back', el), () => Nav.back());
    $$('.sc.sec', el).forEach(c => tap(c, () => { const s = SECTIONS.find(x => x[0] === c.dataset.id);
      if (s[0] === 'games' && !canPlay) { Sound.soft(); return toast('Learn 2 words to open the games 🌱'); } s[7](); }));
  }
  function levels() {
    SC.garden(learnedIds(), {}); highView();
    const l2 = l2Open(), n1 = l1Count(), t1 = lvWords(1).length, w2 = lvWords(2), d2 = w2.filter(w => D.learned[w.id]).length;
    const ex = ids => ids.map(id => WORD[id] ? `<span class="ar">${WORD[id].ar}</span>` : '').join('<i>·</i>');
    const el = screen(`<div class="top">${backBtn()}<div class="chip title-chip">Learn<span class="urx"> · <span class="ur">سیکھو</span></span></div><div class="grow"></div>${starChip()}</div>
      <div class="lvpick"><div class="lvq">Choose your level<span class="ur">اپنا درجہ چنو</span></div>
      <div class="lv lv1" data-l="1"><div class="lvbadge">1</div><div class="lvem">🌱</div><div class="lvt"><b>Level 1</b><span class="ur">پہلا درجہ</span></div>
        <div class="lvs">First words<span class="urx"> · <span class="ur">پہلے الفاظ</span></span></div><div class="lvx">${ex(['shams', 'fil', 'tuffaha', 'bi'])}</div>
        <div class="lvbar"><i style="width:${n1 / t1 * 100}%"></i></div><div class="lvn">${n1} / ${t1}</div></div>
      <div class="lv lv2${l2 ? '' : ' lock'}" data-l="2"><div class="lvbadge">2</div><div class="lvem">${l2 ? '🌳' : '🔒'}</div><div class="lvt"><b>Level 2</b><span class="ur">دوسرا درجہ</span></div>
        <div class="lvs">Sentences and more<span class="urx"> · <span class="ur">جملے اور مزید</span></span></div><div class="lvx">${ex(['s_kitab', 'akala', 'kutub', 'kabir'])}</div>
        ${l2 ? `<div class="lvbar"><i style="width:${d2 / w2.length * 100}%"></i></div><div class="lvn">${d2} / ${w2.length}</div>`
             : `<div class="lvbar"><i style="width:${Math.min(100, n1 / L2_NEED * 100)}%"></i></div><div class="lvn">🔒 Opens at ${L2_NEED} words · ${Math.min(n1, L2_NEED)} / ${L2_NEED}<span class="ur">${urDigits(L2_NEED)} الفاظ سیکھنے پر کھلے گا</span></div>`}</div>
      <div class="lv lv3" id="lvsp"><div class="lvem lvar"><span class="ar">اب</span></div><div class="lvt"><b>Arabic spelling</b><span class="ur">ہجے</span></div>
        <div class="lvs">Spell the words<span class="urx"> · <span class="ur">الفاظ کے ہجے</span></span></div><div class="lvx"><span class="ar">ق</span><i>+</i><span class="ar">ط</span><i>+</i><span class="ar">ة</span><i>=</i><span class="ar">قِطَّةٌ</span></div></div>
</div>`);
    tap($('#back', el), () => Nav.back());
    tap($('#lvsp', el), () => Nav.go(() => Spell.page('ar'), 'sppage'));   // 🔡 Arabic spelling (25 Nov, the parent chose "English page + Arabic words")
    $$('.lv[data-l]', el).forEach(c => tap(c, () => { const n = +c.dataset.l;
      if (n === 2 && !l2Open()) { Sound.soft(); vib(10); c.classList.remove('wig'); void c.offsetWidth; c.classList.add('wig'); toast(`Learn ${L2_NEED - l1Count()} more words to open Level 2 🔒`, 2600); return; }
      Nav.go(() => worlds(n), 'worlds'); }));
  }
  function worlds(lv = 1) {
    SC.garden(learnedIds(), {}); highView();
    const sec = s => WORLDS.map((wd, i) => wd.sec === s ? worldCard(wd, i) : '').join('');
    const body = lv === 2 ? `<div class="wgrid">${sec('l2')}</div>`
      : `<div class="sech"><b>📚 Picture book</b><span class="ur">تصویری کتاب</span></div><div class="wgrid">${sec('p')}</div>
         <div class="sech"><b>✨ Basic words</b><span class="ur">بنیادی الفاظ</span></div><div class="wgrid">${sec('q')}</div>`;
    const el = screen(`<div class="top">${backBtn()}<div class="chip title-chip">${lv === 2 ? '🌳 Level 2<span class="urx"> · <span class="ur">دوسرا درجہ</span></span>' : '🌱 Level 1<span class="urx"> · <span class="ur">پہلا درجہ</span></span>'}</div><div class="grow"></div>${starChip()}</div>
      <div class="list">${body}</div>`);
    tap($('#back', el), () => Nav.back());
    $$('.world', el).forEach(c => tap(c, () => { const wi = +c.dataset.i; Nav.go(() => world(wi), 'world'); }));
  }

  // ================= ENGLISH CORNER (16 Nov): This is / That is / These are / Those are, English only (no Urdu) =================
  const EN = typeof ENGLISH !== 'undefined' ? ENGLISH : { lessons: [], tips: {} };
  const enDone = () => EN.lessons.filter(l => D.eng && D.eng[l.id]).length;
  const enOpen = l => !!(unlocked() || D.eng[l.id] || EN.lessons.find(x => !D.eng[x.id]) === l);
  const enSent = l => `<b class="ekey">${l.key}</b> ${l.rest}`;
  const enAns = l => l.key + (l.many ? ' are' : ' is');
  const enBtn = (id, label) => `<button class="btn green" id="${id}"><span class="bl"><b>${label}</b></span><span class="ni">${ICON.next}</span></button>`;
  function engPath() {
    D.eng = D.eng || {}; SC.garden(learnedIds(), {}); highView();
    const el = screen(`<div class="top">${backBtn()}<div class="chip title-chip" style="color:#7A3A00">🔤 English</div><div class="grow"></div>${starChip()}</div>
      <div class="list elist"><div class="sech"><b>👉 This and that</b><span class="tsub">${EN.lessons.length} lessons</span></div>${EN.lessons.map(l => { const done = D.eng[l.id], open = enOpen(l); return `<div class="enode ${done ? 'done' : open ? 'cur' : 'lock'}" data-id="${l.id}">${done ? '<span class="badge">✓</span>' : ''}<img src="${SC.thumb(l.pic)}" alt=""><div class="es">${enSent(l)}</div>${open ? '' : `<div class="lkb">${ICON.lock}</div>`}</div>`; }).join('')}${Spell.section('en', true)}${typeof Homo !== 'undefined' ? Homo.section() : ''}${Sent.section('en', true)}${Gram.section()}</div>`);
    tap($('#back', el), () => Nav.back()); Gram.bind(el); Sent.bind(el); Spell.bind(el); if (typeof Homo !== 'undefined') Homo.bind(el);   // 🔊 Sound-alike words (7 Dec)   // 🔡 English spelling (25 Nov)   // ✏️ the English sentences too (23 Nov)   // 📏 Grammar rules and their 2 games (23 Nov)
    $$('.enode:not(.gnode)', el).forEach(n => tap(n, () => { const l = EN.lessons.find(x => x.id === n.dataset.id); if (enOpen(l)) Nav.go(() => engLesson(l), 'elesson'); else { Sound.soft(); toast('Learn the glowing one first ✨'); } }));
  }
  function engLesson(l) { D.eng = D.eng || {}; SC.word(l.pic); engStep({ l, stars: 1 }, 0); }
  const engTop = i => { let s = ''; for (let k = 0; k < 3; k++) s += `<span class="${k < i ? 'done' : k === i ? 'on' : ''}"></span>`; return `<div class="top">${backBtn('x', ICON.home)}<div class="steps">${s}</div>${starChip()}</div>`; };
  function engChoice(st, i, html, check) {
    const el = screen(`${engTop(i)}<div class="bottom"><div class="card">${html}</div></div>`); tap($('#x', el), () => Nav.back()); fitUI(el); let first = true;
    $$('.opt', el).forEach(o => tap(o, () => {
      if (o.classList.contains('right')) return;
      if (check(o.dataset.v)) { o.classList.add('right'); Sound.good(); Speak.yes(); vib(20); if (first) { st.stars++; const r = o.getBoundingClientRect(); flyStar(r.left + r.width / 2, r.top); } W.celebrate(undefined, 50); $$('.opt', el).forEach(x => x.style.pointerEvents = 'none'); setTimeout(() => el.isConnected && engStep(st, i + 1), 1300); }
      else { first = false; o.classList.remove('wrong'); void o.offsetWidth; o.classList.add('wrong'); Sound.soft(); Speak.no(); vib([10, 40, 10]); toast('Try again 🌼'); }
    }));
  }
  function engStep(st, i) {
    const l = st.l;
    if (i === 0) { W.setShift(0.2);
      const el = screen(`${engTop(0)}<div class="bottom"><div class="card ecard"><div class="etag">🔤 English</div><div class="esent">${enSent(l)}</div>
        <div class="echips"><span class="echip">${l.far ? '👉 far away' : '👇 near'}</span><span class="echip y">${l.many ? '👦👧 many' : '☝️ one'}</span></div>
        <div class="etip">${EN.tips[l.key]}</div><div style="margin-top:12px">${enBtn('go', 'Next')}</div></div></div>`);
      tap($('#x', el), () => Nav.back()); fitUI(el, 1); tap($('#go', el), () => engStep(st, 1)); return; }
    if (i === 1) { W.setShift(0.22);
      return engChoice(st, 1, `<div class="qprompt">Which one fits the picture?</div><div class="opts g2">${['This is', 'That is', 'These are', 'Those are'].map(o => `<div class="opt eopt" data-v="${o}">${o}</div>`).join('')}</div>`, v => v === enAns(l)); }
    if (i === 2) { W.setShift(0.22);
      const others = shuffle(EN.lessons.filter(x => x.key !== l.key && x.pic !== l.pic)).slice(0, 2), opts = shuffle([l, ...others]);
      return engChoice(st, 2, `<div class="qprompt">Find the picture<div class="esent sm">${enSent(l)}</div></div><div class="opts">${opts.map(o => `<div class="opt pic" data-v="${o.id}"><img src="${SC.thumb(o.pic)}" alt=""></div>`).join('')}</div>`, v => v === l.id); }
    // reward: stars and the next sentence (no flowers: the garden is for Arabic words)
    const first = !D.eng[l.id], stars = Math.min(3, st.stars); if (first) { D.eng[l.id] = { t: Date.now(), s: stars }; addStars(stars); } else D.eng[l.id].s = Math.max(D.eng[l.id].s || 0, stars);
    save(); W.setShift(0); screen(`<div class="top"><div class="grow"></div>${starChip()}</div>`); Sound.win();
    const nx = EN.lessons.find(x => !D.eng[x.id]) || null, cheer = ['Well done!', 'Super!', 'Great job!', 'Excellent!'][Math.floor(Math.random() * 4)];
    const m = modal(`<div class="big-praise"><div class="e" style="font-size:30px;font-weight:800">${cheer} 🎉</div>${starsRow(stars)}<div class="learned">You learned<div class="esent sm">${enSent(l)}</div></div></div>
      <div class="go-col">${nx ? `<button class="btn green" id="nx"><span class="bl"><b>Next sentence</b></span><span class="ni">${ICON.next}</span></button>` : ''}
      <div class="row"><button class="btn orange" id="pl"><span class="bi">🎮</span><span class="bl"><b>Play</b></span></button><button class="btn white" id="bk"><span class="bi">🔤</span><span class="bl"><b>English</b></span></button></div></div>`);
    tap($('#nx', m), () => { closeModal(); Nav.swap(() => engLesson(nx), 'elesson'); }); tap($('#pl', m), () => { closeModal(); Nav.swap(() => Games.hub(), 'hub'); }); tap($('#bk', m), () => { closeModal(); Nav.back(); });
    jrEnd('e', l.id, m);
  }

  // ================= WORLD PATH =================
  function world(wi) {
    const wd = WORLDS[wi], ws = WORDS.filter(w => w.w === wi && !isTail(w)), pic = wd.sec !== 'q', sn = wd.id === 'sent', ph = wd.id === 'talk' || wd.id === 'months'; SC.garden(learnedIds(), {}); highView();
    const el = screen(`<div class="top">${backBtn()}<div class="chip title-chip" style="color:${wd.dark}">${wd.em} ${wd.en}</div><div class="grow"></div>${starChip()}</div><div class="path" id="path"></div>`);
    tap($('#back', el), () => Nav.back());
    const pathEl = $('#path', el); const W0 = pathEl.clientWidth || 360; const step = sn ? 172 : pic ? 150 : 128; let H = 110 + ws.length * step;
    // 18 Nov (the parent: "please make all pages extended for desktop only"): on a desktop-wide page the path winds across
    // the screen like a snake, left to right then right to left, so more words show without scrolling. Phones keep the zigzag.
    const cols = W0 >= 760 ? Math.max(2, Math.min(6, Math.floor((W0 - 20) / (ph ? 230 : sn ? 210 : 190)))) : 1, rowStep = step + 36;
    const pts = cols === 1 ? ws.map((w, i) => ({ x: W0 * (i % 2 ? 0.7 : 0.3), y: 80 + i * step }))
      : ws.map((w, i) => { const r = Math.floor(i / cols), c0 = i % cols, c = r % 2 ? cols - 1 - c0 : c0; return { x: W0 * (c + 0.5) / cols, y: 80 + r * rowStep, r }; });
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i];
      if (cols === 1) { d += ` C ${a.x} ${a.y + 75}, ${b.x} ${b.y - 75}, ${b.x} ${b.y}`; continue; }
      if (a.r === b.r) { const dx = b.x - a.x, wv = i % 2 ? 22 : -22; d += ` C ${a.x + dx / 3} ${a.y - wv}, ${a.x + 2 * dx / 3} ${b.y + wv}, ${b.x} ${b.y}`; }
      else { const s = a.x > W0 / 2 ? 1 : -1, k = W0 / cols * 0.62; d += ` C ${a.x + s * k} ${a.y}, ${b.x + s * k} ${b.y}, ${b.x} ${b.y}`; } }
    if (cols > 1) H = 110 + Math.ceil(ws.length / cols) * rowStep;
    let html = `<svg class="pathsvg" width="${W0}" height="${H}"><path d="${d}" stroke="#FFF6E0" stroke-width="24" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${wd.color}" stroke-width="5" fill="none" stroke-dasharray="2 14" stroke-linecap="round"/></svg>`;
    ws.forEach((w0, i) => { const t2 = pairHead(w0) === w0 ? WORD[w0.opp] : null; const w = t2 ? Object.assign({}, w0, { ar: w0.ar + ' ↔ ' + t2.ar, en: w0.en + ' ↔ ' + t2.en, id: w0.id, pr: 'pr_' + w0.id }) : w0;
      const done = !!D.learned[w0.id] && (!t2 || !!D.learned[t2.id]), open = wordOpen(w0) || (t2 && wordOpen(t2)), cls = done ? 'done' : open ? 'cur' : 'lock';
      html += `<div class="node ${cls} ${pic ? 'pic' : ''}${sn ? ' sn' : ''}${ph ? ' ph' : ''}${t2 ? ' opair' : ''}" data-id="${w.id}" style="left:${pts[i].x}px;top:${pts[i].y}px">${done ? '<span class="badge">✓</span>' : ''}
        ${open ? (pic ? `<img src="${SC.thumb(w.pr || w.id)}" alt="">` : '') + `<div class="ar">${w.ar}</div><div class="m">${w.en}</div>` : pic ? `<img src="${SC.thumb(w.pr || w.id)}" alt=""><div class="m">${w.en}</div><div class="lkb">${ICON.lock}</div>` : `<div class="ar">${w.ar}</div><div class="m">${w.en}</div><div class="lkb">${ICON.lock}</div>`}</div>`; });
    pathEl.innerHTML = sawFix(`<div style="position:relative;height:${H}px">${html}</div>`)
      + (wd.id === 'num100' && typeof Num100 !== 'undefined' ? Num100.moreHTML() : '');   // 11 Dec: Make 21-99, the chart and the number games under the path
    if (wd.id === 'num100' && typeof Num100 !== 'undefined') Num100.bind(pathEl);
    const fitTxt = (sel, f, min) => $$(sel, el).forEach(m => { while (m.scrollWidth > m.clientWidth + 1 && f > min) m.style.fontSize = (f -= 0.5) + 'px'; });
    fitTxt('.node.pic:not(.sn) .m', 14, 10); fitTxt('.node:not(.pic) .m', 13, 9); $$('.node:not(.pic) .ar', el).forEach(a => { let f = parseFloat(getComputedStyle(a).fontSize) || 30; while (a.scrollWidth > a.clientWidth + 1 && f > 14) a.style.fontSize = (f -= 1) + 'px'; }); $$('.node.pic:not(.sn) .ar', el).forEach(a => { let f = 27; while (a.scrollWidth > a.clientWidth + 1 && f > 15) a.style.fontSize = (f -= 1) + 'px'; }); // long names (crescent moon) stay on one line inside the box
    $$('.node', el).forEach(n => tap(n, () => { const w = WORD[n.dataset.id]; if (wordOpen(w) || (pairHead(w) === w && wordOpen(WORD[w.opp]))) Nav.go(() => lesson(w.id), 'lesson'); else { Sound.soft(); toast('Learn the glowing word first ✨'); } }));
    const cur = $('.node.cur', el); if (cur && !Nav.restoring) setTimeout(() => cur.isConnected && cur.scrollIntoView({ block: 'center', behavior: 'smooth' }), 300); // not when coming back: the path stays where it was
  }

  // ================= LESSON =================
  function lesson(id, o = {}) { const h = pairHead(WORD[id]);
    if (h) { const t2 = WORD[h.opp], same = !!(h.ayah && t2.ayah && h.ayah.ref === t2.ayah.ref);
      const st = { w: h, w2: t2, pair: true, stars: 1, steps: ['learn'].concat(same ? ['quran'] : ['quran', 'quran2']), i: 0 }; st.steps.push('q1', 'q2b', 'reward');
      SC.word('pr_' + h.id); return stepTo(st, 0); }
    const w = WORD[id]; const st = { w, stars: 1, steps: (w.sent ? ['learn', 'sent'] : ['learn']).concat(['quran']), i: 0 }; if (w.story && !D.seen[w.story] && !o.jr) st.steps.push('story'); /* in the journey the story is its own step */ st.steps.push('q1', 'q2', 'reward'); SC.word(w.sing && WORD[w.sing] ? 'sp_' + id : id); stepTo(st, 0); }
  function lessonTop(st) { const n = st.steps.length - 1; let s = ''; for (let i = 0; i < n; i++) s += `<span class="${i < st.i ? 'done' : i === st.i ? 'on' : ''}"></span>`; return `<div class="top">${backBtn('x', ICON.home)}<div class="steps">${s}</div>${starChip()}</div>`; }
  // 🗣️ Say it (25 Nov) was a step after Learn: he said the word out loud. 5 Dec: removed at the parent's request (js/speak.js).
  function stepTo(st, i) { st.i = i; ({ learn: stepLearn, sent: stepSent, quran: stepQuran, quran2: s => stepQuran(s, s.w2), story: stepStory, q1: stepQ1, q2: stepQ2, q2b: s => stepQ2(s, s.w2), reward: stepReward })[st.steps[i]](st); }
  const nextStep = st => stepTo(st, st.i + 1);
  function bindTop(el, st) { tap($('#x', el), () => Nav.back()); }
  const nextBtn = (id = 'go', label = 'Next', ur = 'آگے') => `<button class="btn green" id="${id}">${twoLine(label, ur)}<span class="ni">${ICON.next}</span></button>`;
  // Level 2 extras under the tiles: verb forms or one/two/many, and the opposite word
  function extras(w) { let h = '';
    if (w.forms) h += `<div class="forms">${w.forms.map(f => `<div class="fm${f.ar === w.ar ? ' on' : ''}">${f.n ? `<span class="fn">${f.n === 'boy' ? '👦' : f.n === 'girl' ? '👧' : f.n}</span>` : ''}<div class="ar">${f.ar}</div><div class="m mn">${f.en}<span class="ur">${f.ur}</span></div></div>`).join('')}</div>`;
    if (w.opp && WORD[w.opp]) { const o = WORD[w.opp]; h += `<div class="oppc"><span class="ol">↔ Opposite<span class="urx"> · <span class="ur">الٹ</span></span></span><span class="ar">${o.ar}</span><span class="om mn">${o.en}<span class="urx"> · <span class="ur">${o.ur}</span></span></span></div>`; }
    return h; }
  // both words of an opposite pair side by side: the first word on the right (as in the picture), the second on the left
  function stepPairLearn(st) { const a = st.w, b = st.w2; W.setShift(0.2);
    const col = w => `<div class="pcol"><div class="tile t-ar"><span class="w ar">${w.ar}</span></div><div class="tile t-ur mn"><span class="w ur">${w.ur}</span></div><div class="tile t-en mn"><span class="w">${w.en}</span></div></div>`;
    const el = screen(`${lessonTop(st)}<div class="bottom"><div class="card"><div class="opair">${col(a)}<div class="pmid"><span class="pa">↔</span>Opposite<span class="ur">الٹ</span></div>${col(b)}</div>
      ${a.ptip ? `<div class="tip mn"><div>${arw(hl(a.ptip.en))}</div><div class="ur">${arw(a.ptip.ur)}</div></div>` : ''}
      <div style="margin-top:12px">${nextBtn()}</div></div></div>`);
    bindTop(el, st); fitIn(el, '.opair .t-en .w', 12, false, 10); fitIn(el, '.opair .t-ur .w', 14, false, 10); fitIn(el, '.opair .t-ar .w', 22, false, 10); fitUI(el, 1);
    $$('.tile', el).forEach(t => tap(t, () => { t.classList.remove('bump'); void t.offsetWidth; t.classList.add('bump'); })); tap($('#go', el), () => nextStep(st)); }
  // singular and plural side by side, like the parent's picture (21 Nov): the singular (a Level 1 word) on the right, the plural on the left
  function stepSingLearn(st) { const b = st.w, a = WORD[b.sing]; W.setShift(0.2);
    const col = (w, cap, cls) => `<div class="pcol ${cls}"><div class="pcap">${cap}</div><div class="tile t-ar"><span class="w ar">${w.ar}</span></div><div class="tile t-ur mn"><span class="w ur">${w.ur}</span></div><div class="tile t-en mn"><span class="w">${w.en}</span></div></div>`;
    const two = (b.forms || []).find(f => f.n === '2');
    const el = screen(`${lessonTop(st)}<div class="bottom"><div class="card"><div class="opair spair">${col(a, 'One<span class="urx"> · <span class="ur">واحد</span></span>', 'one')}<div class="pmid"><span class="pa">←</span></div>${col(b, 'Many<span class="urx"> · <span class="ur">جمع</span></span>', 'many')}</div>
      ${two ? `<div class="spdual"><span class="fn">2</span><span class="ar">${two.ar}</span><span class="m mn">${two.en}<span class="urx"> · <span class="ur">${two.ur}</span></span></span></div>` : ''}
      ${b.tip ? `<div class="tip mn"><div>${arw(hl(b.tip.en))}</div><div class="ur">${arw(b.tip.ur)}</div></div>` : ''}
      <div style="margin-top:12px">${nextBtn()}</div></div></div>`);
    bindTop(el, st); fitIn(el, '.opair .t-en .w', 12, false, 10); fitIn(el, '.opair .t-ur .w', 14, false, 10); fitIn(el, '.opair .t-ar .w', 22, false, 10); fitUI(el, 1);
    $$('.tile', el).forEach(t => tap(t, () => { t.classList.remove('bump'); void t.offsetWidth; t.classList.add('bump'); })); tap($('#go', el), () => nextStep(st)); }
  function stepLearn(st) {
    if (st.pair) return stepPairLearn(st);
    if (st.w.sing && WORD[st.w.sing]) return stepSingLearn(st);
    const w = st.w; W.setShift(0.2);
    const el = screen(`${lessonTop(st)}<div class="bottom"><div class="card">
      <div class="tiles">
        <div class="tile t-ar${w.parts ? ' sn' : ''}"><span class="lang">${w.parts ? 'Arabic sentence<span class="ur"> · عربی جملہ</span>' : 'Arabic<span class="ur"> · عربی</span>'}</span><span class="w ar${w.ar.length > 16 ? ' long' : ''}">${w.ar}</span>${w.parts && w.parts.some(p => !p.k) ? `<div class="wparts mn"><span class="wnew">New<span class="urx"> · <span class="ur">نیا</span></span></span>${w.parts.filter(p => !p.k).map(p => `<div class="wpc"><div class="ar">${p.ar}</div><div class="m">${p.en}<span class="ur"> · ${p.ur}</span></div></div>`).join('')}</div>` : ''}</div>
        <div class="tile-row mn"><div class="tile t-ur"><span class="lang">Urdu · اردو</span><span class="w ur${w.ur.length > 8 ? ' long' : ''}${w.ur.length > 13 ? ' xl' : ''}">${w.ur}</span></div><div class="tile t-en"><span class="lang">English</span><span class="w${w.en.length > 13 ? ' xl' : ''}">${w.en}</span></div></div>
      </div>${extras(w)}
      ${w.tip ? `<div class="tip mn"><div>${arw(hl(w.tip.en))}</div><div class="ur">${arw(w.tip.ur)}</div></div>` : ''}
      <div style="margin-top:12px">${nextBtn()}</div></div></div>`);
    bindTop(el, st); fitIn(el, '.t-en .w', 18, false, 10); if (w.parts) fitIn(el, '.t-ar .w', 24, false, 14); fitUI(el, 1); $$('.tile', el).forEach(t => tap(t, () => { t.classList.remove('bump'); void t.offsetWidth; t.classList.add('bump'); })); tap($('#go', el), () => nextStep(st));
  }
  // where-words: the child puts a short Arabic sentence about the picture in order, before the ayah (the parent's idea, 16 Nov)
  function stepSent(st) {
    const w = st.w, s = w.sent, parts = s.parts; W.setShift(0.28); let k = 0, miss = 0;
    let order = shuffle(parts.map((p, i) => i)); if (order.every((v, i) => v === i)) order = order.reverse();
    const el = screen(`${lessonTop(st)}<div class="bottom"><div class="card scard${parts.length > 3 ? ' n4' : ''}">
      <div class="stag">🧩 Make the sentence<span class="urx"> · <span class="ur">جملہ بناؤ</span></span></div>
      <div class="bmean mn"><span class="ur">${hl(s.ur)}</span><div class="e">${hl(s.en)}</div></div>
      <div class="bslots">${parts.map((p, i) => `<div class="bslot" data-i="${i}"></div>`).join('')}</div>
      <div class="btiles">${order.map(i => `<div class="btile" data-i="${i}"><span class="ar">${parts[i]}</span></div>`).join('')}</div>
      </div><div class="sgo" style="margin-top:10px">${nextBtn()}</div></div>`);
    bindTop(el, st); fitUI(el, 1); tap($('#go', el), () => { if (k >= parts.length) nextStep(st); });
    $$('.btile', el).forEach(t => tap(t, () => {
      if (t.classList.contains('used') || k >= parts.length) return;
      $$('.btile.hint', el).forEach(x => x.classList.remove('hint'));
      if (parts[+t.dataset.i] === parts[k]) {
        const sl = $$('.bslot', el)[k]; sl.innerHTML = `<span class="ar">${parts[k]}</span>`; sl.classList.add('ok'); if (k === s.k) sl.classList.add('key'); t.classList.add('used'); k++; miss = 0; Sound.good(); vib(15);
        if (k === parts.length) { W.celebrate(undefined, 60); Speak.yes(); const r = $('.bslots', el).getBoundingClientRect(); flyStar(r.left + r.width / 2, r.top, '✓'); $('.sgo', el).classList.add('on'); }
      } else { miss++; Sound.soft(); Speak.no(); vib([10, 40, 10]); t.classList.remove('wig'); void t.offsetWidth; t.classList.add('wig');
        if (miss >= 2) { const right = $$('.btile', el).find(x => !x.classList.contains('used') && parts[+x.dataset.i] === parts[k]); right && right.classList.add('hint'); } }
    }));
  }
  function stepQuran(st, w0) {
    const w = w0 || st.w, s = w.say, both = st.pair && !w0 && st.steps.indexOf('quran2') < 0 && st.w2.ayah; W.setShift(0.32);
    const a = both ? Object.assign({}, w.ayah, { ar: mergeHL(w.ayah.ar, st.w2.ayah.ar), ur: mergeHL(w.ayah.ur, st.w2.ayah.ur), en: mergeHL(w.ayah.en, st.w2.ayah.en) }) : w.ayah;
    const body = a ? `<div class="tag">📖 In the Quran<span class="urx"> · <span class="ur">قرآن میں</span></span></div><div class="ayah ar">${hl(a.ar)}</div><div class="mn trs">${langs(`<div class="ur tr">${hl(a.ur)}</div>`, `<div class="en">${hl(a.en)}</div>`)}</div><div class="ref ar">${refAr(a.ref)}</div>`
      : `<div class="tag">💬 Say it<span class="urx"> · <span class="ur">بولو</span></span></div><div class="ayah ar">${hl(s.ar)}</div><div class="mn trs">${langs(`<div class="ur tr">${hl(s.ur)}</div>`, `<div class="en">${hl(s.en)}</div>`)}</div>`;
    const qt = w.qtip || (both && st.w2.qtip); const tip = qt ? `<div class="tip dark mn"><div>${arw(hl(qt.en))}</div><div class="ur">${arw(qt.ur)}</div></div>` : '';
    const el = screen(`${lessonTop(st)}<div class="bottom"><div class="qcard">${body}${tip}</div><div style="margin-top:10px">${nextBtn()}</div></div>`);
    bindTop(el, st); fitUI(el, 1); tap($('#go', el), () => nextStep(st));
  }
  function stepStory(st) {
    const s = STORY[st.w.story], c = STORY_COL[s.id]; W.setShift(0.2);
    const el = screen(`${lessonTop(st)}<div class="bottom"><div class="card story-inv" style="background:${c[0]};border:4px solid ${c[1]};color:${c[2]}">
      <div class="em">${STORY_EMOJI[s.id]}</div><div class="k">Story time<span class="urx"> · <span class="ur">کہانی کا وقت</span></span></div>
      <div class="t">${hl(s.en)}</div><div class="ur t2">${s.ur}</div>
      <button class="btn purple" id="watch" style="margin-top:12px"><span class="bi">▶</span>${twoLine('Watch the story', 'کہانی دیکھو')}</button>
      <button class="btn white" id="skip" style="margin-top:10px">${twoLine('Later', 'بعد میں')}</button></div></div>`);
    bindTop(el, st); fitUI(el);
    tap($('#watch', el), () => storyPlayer(s.id, { onDone: () => { SC.word(st.w.id); nextStep(st); }, onExit: () => { SC.word(st.w.id); nextStep(st); } }));
    tap($('#skip', el), () => nextStep(st));
  }
  function choiceStep(st, html, check) {
    const el = screen(`${lessonTop(st)}<div class="bottom"><div class="card">${html}</div></div>`); bindTop(el, st); fitIn(el, '.opt .ar'); fitUI(el); let first = true;
    $$('.opt', el).forEach(o => tap(o, () => {
      if (o.classList.contains('right')) return;
      if (check(o.dataset.id)) { o.classList.add('right'); Sound.good(); Speak.yes(); vib(20); if (first) { st.stars++; const r = o.getBoundingClientRect(); flyStar(r.left + r.width / 2, r.top); } W.celebrate(undefined, 50); $$('.opt', el).forEach(x => x.style.pointerEvents = 'none'); setTimeout(() => el.isConnected && nextStep(st), 1100); }
      else { first = false; o.classList.remove('wrong'); void o.offsetWidth; o.classList.add('wrong'); Sound.soft(); Speak.no(); vib([10, 40, 10]); toast('Try again 🌼'); }
    }));
  }
  // 11 Dec: a number 11-100 is asked among other numbers (1-100), so the kid counts the trays and reads the number words
  const sameWorldFirst = w => WORLDS[w.w].id === 'num100' ? WORDS.filter(x => x.id !== w.id && ['num100', 'numbers'].includes(WORLDS[x.w].id))
    : WORLDS[w.w].id === 'talk' ? WORDS.filter(x => x.id !== w.id && x.w === w.w) : w.parts ? WORDS.filter(x => x.id !== w.id && x.parts) : shuffle(WORDS.filter(x => x.id !== w.id && x.w === w.w)).concat(shuffle(WORDS.filter(x => x.w !== w.w)));
  function stepQ1(st, w0) { const w = w0 || st.w; W.setShift(0.22); const opts = shuffle(pickDistinct(sameWorldFirst(w), 3, [w]));
    const ph = WORLDS[w.w].id === 'talk';
    if (arOnly()) return choiceStep(st, `<div class="qprompt">${w.parts ? 'Which sentence fits the picture?' : ph ? 'What do we say here?' : 'Which word is this?'}<div class="qpic"><img src="${SC.thumb(w.id, ph && SC.bubble && SC.bubble(w.id) ? { scene: true } : null)}" alt=""></div></div><div class="opts${ph || w.parts ? ' col' : ''}">${opts.map(o => `<div class="opt" data-id="${o.id}"><span class="ar">${o.ar}</span></div>`).join('')}</div>`, id => id === w.id);
    choiceStep(st, `<div class="qprompt">${w.parts ? 'Which sentence means' : ph ? 'What do we say for' : 'Which word means'}<div class="qm">${meaning(w)}</div><div class="ur">${w.parts ? 'کون سا جملہ ہے؟' : ph ? 'ہم کیا کہتے ہیں؟' : 'کون سا لفظ ہے؟'}</div></div><div class="opts${ph ? ' col' : ''}">${opts.map(o => `<div class="opt" data-id="${o.id}"><span class="ar">${o.ar}</span></div>`).join('')}</div>`, id => id === w.id); }
  function stepQ2(st, w0) { const w = w0 || st.w; W.setShift(0.22); const opts = shuffle(pickDistinct(sameWorldFirst(w), 3, [w]));
    if (w.parts && !arOnly()) return choiceStep(st, `<div class="qprompt">What does it mean?<div class="qm"><span class="mean"><span class="a ar">${w.ar}</span></span></div><div class="ur">اس کا مطلب کیا ہے؟</div></div><div class="opts col">${opts.map(o => `<div class="opt mopt" data-id="${o.id}"><span class="e">${hl(o.en)}</span><span class="ur">${hl(o.ur)}</span></div>`).join('')}</div>`, id => id === w.id);
    choiceStep(st, `<div class="qprompt">Find the picture for<div class="qm"><span class="mean"><span class="a ar">${w.ar}</span></span></div><div class="ur">تصویر تلاش کرو</div></div><div class="opts">${opts.map(o => `<div class="opt pic" data-id="${o.id}"><img src="${SC.thumb(o.id)}" alt=""></div>`).join('')}</div>`, id => id === w.id); }
  function stepReward(st) {
    const w = st.w, both = st.pair ? [st.w, st.w2] : [st.w], first = both.some(x => !D.learned[x.id]), stars = Math.min(3, st.stars);
    both.forEach(x => { if (!D.learned[x.id]) { D.learned[x.id] = { t: Date.now(), s: stars }; addStars(stars); } else D.learned[x.id].s = Math.max(D.learned[x.id].s || 0, stars); }); if (!first) addStars(1);
    touchStreak(); save(); W.setShift(0); SC.garden(learnedIds(), { plant: w.id }); setTimeout(() => Sound.plant(), 1000);
    const rs = screen(`<div class="top"><div class="grow"></div>${starChip()}</div>`);
    const p = praise(); const nw = nextIn(w.w); const canPlay = learnedIds().length >= 2;
    setTimeout(() => { if (!rs.isConnected) return; Sound.win();
      const m = modal(`<div class="big-praise"><div class="ar">${p.ar}</div><div class="e">${p.en} <span class="ur">${p.ur}</span></div>${starsRow(stars)}
        <div class="learned">You learned <span class="mean"><span class="a ar">${w.ar}</span></span>${st.pair ? ` ↔ <span class="mean"><span class="a ar">${st.w2.ar}</span></span>` : ''}<span class="eq mn">${st.pair ? w.en + ' ↔ ' + st.w2.en : w.en}<span class="urx"> · <span class="ur">${st.pair ? w.ur + ' ↔ ' + st.w2.ur : w.ur}</span></span></span></div>
        <div class="sub">${first ? (st.pair ? 'Two new flowers are growing in your garden 🌸🌸' : 'A new flower is growing in your garden 🌸') : 'Your flower grew stronger 🌸'}</div></div>
        <div class="go-col">${nw ? `<button class="btn green" id="nx"><span class="bl"><b>Next word</b></span><span class="nxw ar">${nw.ar}</span></button>` : ''}
        <div class="row">${canPlay ? `<button class="btn orange" id="pl"><span class="bi">🎮</span>${twoLine('Play', 'کھیلو')}</button>` : ''}<button class="btn white" id="hm"><span class="bi">🏡</span>${twoLine('Garden', 'باغ')}</button></div></div>`);
      tap($('#nx', m), () => { closeModal(); Nav.swap(() => lesson(nw.id), 'lesson'); }); tap($('#pl', m), () => { closeModal(); Nav.swap(() => Games.hub(), 'hub'); }); tap($('#hm', m), () => { closeModal(); Nav.home(); });
      jrEnd('w', w.id, m);
    }, 3000);
  }

  // ================= STORIES =================
  // a story opens once the child has learned one of its words (its own word list, or a word that links to it); a watched story stays open
  const storyWords = s => [...new Set(s.words.concat(WORDS.filter(w => w.story === s.id).map(w => w.id)))].filter(id => WORD[id]);
  const storyOpen = s => OPEN_ALL || !!D.seen[s.id] || storyWords(s).some(id => D.learned[id]);
  // 17 Nov: the Stories page has three tabs: Quran stories, Arabic stories and English stories (Tales in tales.js). The tab is remembered,
  // so coming back from a story shows the same tab, scrolled where it was.
  let storyTab = 'q';
  function stories() {
    SC.garden(learnedIds(), {}); highView();
    const list = STORIES.filter(storyOpen).concat(STORIES.filter(s => !storyOpen(s)));
    const card = s => { const c = STORY_COL[s.id], open = storyOpen(s);
      return `<div class="sc${open ? '' : ' lock'}" data-id="${s.id}" style="background:${c[0]};border-color:${c[1]};color:${c[2]}">${D.seen[s.id] ? '<span class="seen">✓ seen</span>' : open ? '' : `<span class="lkb">${ICON.lock}</span>`}<div class="em">${STORY_EMOJI[s.id]}</div><div class="nm">${hl(s.en)}</div><div class="ur">${s.ur}</div>${open ? '' : '<div class="lockmsg">Learn a word to open<span class="urx"> · <span class="ur">لفظ سیکھو</span></span></div>'}<div class="wd ar">${s.words.map(id => WORD[id].ar).join(' · ')}</div></div>`; };
    const hasTales = typeof Tales !== 'undefined';
    const el = screen(`<div class="top">${backBtn()}<div class="chip title-chip">🌙 Stories<span class="urx"> · <span class="ur">کہانیاں</span></span></div><div class="grow"></div>${starChip()}</div>
      ${hasTales ? `<div class="stabs">${[['q', '🕌', 'Quran'], ['ar', '📗', 'Arabic'], ['en', '🔤', 'English']].map(([k, e, l]) => `<button class="stab${k === storyTab ? ' on' : ''}" data-t="${k}"><span>${e}</span>${l}</button>`).join('')}</div>` : ''}
      <div class="cards" id="sl"></div>`, 'wide');   // 18 Nov: the Stories page uses the width of a big screen
    tap($('#back', el), () => Nav.back());
    const sl = $('#sl', el);
    const fill = () => { sl.scrollTop = 0;
      if (hasTales && storyTab !== 'q') { sl.innerHTML = sawFix(Tales.cards(storyTab)); Tales.bind(sl, storyTab); return; }
      sl.innerHTML = sawFix(list.map(card).join('')); bindQ(); };
    $$('.stab', el).forEach(b => tap(b, () => { if (storyTab === b.dataset.t) return; storyTab = b.dataset.t; $$('.stab', el).forEach(x => x.classList.toggle('on', x === b)); fill(); }));
    const bindQ = () => $$('.sc', sl).forEach(c => tap(c, () => { const s = STORY[c.dataset.id];
      if (!storyOpen(s)) { Sound.soft(); vib(10); c.classList.remove('wig'); void c.offsetWidth; c.classList.add('wig'); toast(`Learn ${storyWords(s).slice(0, 2).map(id => '<span class="ar" style="font-size:1.3em;unicode-bidi:isolate;direction:rtl">' + WORD[id].ar + '</span>').join(' or ')} to open this story 🔒`, 2600); return; }
      Nav.go(() => storyPlayer(s.id), 'story'); }));
    fill();
  }
  function storyPlayer(id, o = {}) {
    const s = STORY[id]; W.setShift(0.14); const ctl = SC.story(id); let i = 0;
    const el = screen(`<div class="top">${backBtn()}<div class="chip title-chip">${STORY_EMOJI[id]} ${hl(s.en)}</div><div class="grow"></div></div>
      <div class="bottom"><div class="cap" id="cap"></div><div class="dots" id="dots"></div>
      <div class="ctrl"><button class="btn white sq" id="pv" aria-label="Back"><span class="ni">${ICON.back}</span></button><button class="btn green" id="nx">${twoLine('Next', 'آگے')}<span class="ni">${ICON.next}</span></button></div></div>`);
    const render = () => { const p = s.pages[i];
      $('#cap', el).innerHTML = (p.ar ? `<div class="ar">${hl(p.ar)}</div>` : '') + langs(`<div class="ur">${hl(p.ur)}</div>`, `<div class="en">${hl(p.en)}</div>`);
      $('#dots', el).innerHTML = s.pages.map((_, k) => `<span class="${k === i ? 'on' : ''}"></span>`).join('');
      $('#nx', el).innerHTML = i === s.pages.length - 1 ? twoLine('The end', 'ختم') + '<span class="ni">✓</span>' : twoLine('Next', 'آگے') + `<span class="ni">${ICON.next}</span>`;
      $('#pv', el).style.visibility = i ? 'visible' : 'hidden';
      $('#cap', el).animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 350 }); };
    function go(k) { if (k < 0) return; if (k >= s.pages.length) return finish(); i = k; ctl.page(i); render(); Sound.whoosh(); }
    function finish() {
      const first = !D.seen[id]; D.seen[id] = 1; if (first) addStars(1); save(); Sound.win(); W.celebrate(undefined, 120);
      const m = modal(`<div class="big-praise"><div style="font-size:54px;line-height:1.2">${STORY_EMOJI[id]}</div><div class="e">The end!</div><div class="ur" style="font-size:18px;color:#534AB7">کہانی ختم!</div>${first ? starsRow(1, 1) + '<div class="sub" style="color:#2E7D32;font-weight:700">+1 star for watching</div>' : ''}
        <div class="sub">Words in this story:</div><div class="ar story-words">${s.words.map(x => WORD[x].ar).join(' · ')}</div></div>
        <div class="row" style="margin-top:12px"><button class="btn white" id="ag">${twoLine('Again', 'دوبارہ')}</button><button class="btn green" id="ok">${twoLine('Done', 'ختم')}</button></div>`);
      tap($('#ag', m), () => { closeModal(); o.onDone ? storyPlayer(id, o) : Nav.swap(() => storyPlayer(id), 'story'); }); tap($('#ok', m), () => { closeModal(); o.onDone ? o.onDone() : Nav.back(); });
      if (!o.onDone) jrEnd('s', id, m);
    }
    tap($('#back', el), () => o.onExit ? o.onExit() : Nav.back()); tap($('#nx', el), () => go(i + 1)); tap($('#pv', el), () => go(i - 1));
    ctl.page(0); render();
  }

  // ================= PARENT CORNER =================
  function parent() {
    const seg = (k, vals) => `<div class="seg" data-k="${k}">${vals.map(v => `<button data-v="${v[0]}" class="${String(D.set[k]) === String(v[0]) ? 'on' : ''}">${v[1]}</button>`).join('')}</div>`;
    const used = Math.round((D.time.day === today() ? D.time.ms : 0) / 60000);
    const m = modal(`<div class="ph"><div style="font-size:30px">🧑‍🧒</div><div style="flex:1"><div class="pt">Parent corner</div><div class="sub">Today ${used} min · ${learnedIds().length}/${WORDS.length} words · ${D.stars} stars</div></div><button class="rbtn" id="pc" aria-label="Close">✕</button></div>
      <div class="prow"><div><label>Child's name</label><div class="sub">Shown in the garden greeting</div></div><input id="nm" maxlength="16" value="${esc(D.set.name)}" placeholder="Name"></div>
      <div class="prow lrow"><div><label>Languages in lessons</label><div class="sub">"No Urdu" hides all Urdu. "Arabic only" also hides the meaning until he taps 👁.</div></div>${seg('langs', [['all', 'All 3'], ['ae', 'No Urdu'], ['ar', 'Arabic only']])}</div>
      <div class="prow"><div><label>Meaning shown first</label><div class="sub">Urdu or English on top</div></div>${seg('lang', [['ur', 'اردو'], ['en', 'English']])}</div>
      <div class="prow"><div><label>Sound effects</label></div>${seg('sfx', [[true, 'On'], [false, 'Off']])}</div>
      <div class="prow"><div><label>Graphics</label><div class="sub">Saver is lightest for older computers</div></div>${seg('q', [['auto', 'Auto'], ['high', 'Best'], ['low', 'Saver']])}</div>
      <div class="prow"><div><label>Daily play time</label></div>${seg('limit', [[0, 'Off'], [10, '10m'], [20, '20m'], [30, '30m']])}</div>
      <div class="prow"><div><label>🤔 Think first</label><div class="sub">A wrong tap locks the answers for 3 seconds</div></div>${seg('think', [[true, 'On'], [false, 'Off']])}</div>
      ${typeof Pwa !== 'undefined' ? Pwa.parentHTML() : ''}${typeof Journey !== 'undefined' ? Journey.parentHTML() : ''}
      <div class="prow"><div><label>Open all words</label><div class="sub">Skip the order (for grown-ups)</div></div>${seg('unlock', [[false, 'Off'], [true, 'On']])}</div>
      <div class="prow" style="display:block"><label>Words learned</label>${WORLDS.map((wd, i) => `<div class="pw-h" style="color:${wd.dark}">${wd.em} ${wd.en}</div><div class="pwords">${WORDS.filter(w => w.w === i).map(w => `<span class="ar ${D.learned[w.id] ? 'y' : ''}">${w.ar}</span>`).join('')}</div>`).join('')}</div>
      <div class="prow" style="display:block;border:none"><button class="btn white danger" id="reset">${twoLine('Reset all progress', 'سب صاف کریں')}</button></div>`);
    Nav.overlay(() => { closeModal(); home({ instant: true }); });
    tap($('#pc', m), () => { Nav.closeOverlay(); closeModal(); home({ instant: true }); }); if (typeof Pwa !== 'undefined') Pwa.bindParent(m); if (typeof Journey !== 'undefined') Journey.bindParent(m);
    $$('.seg', m).forEach(sg => $$('button', sg).forEach(b => tap(b, () => { const k = sg.dataset.k; let v = b.dataset.v; v = v === 'true' ? true : v === 'false' ? false : isNaN(+v) ? v : +v; D.set[k] = v; save(); applySettings(); $$('button', sg).forEach(x => x.classList.toggle('on', x === b)); })));
    $('#nm', m).addEventListener('input', e => { D.set.name = e.target.value.trim(); save(); });
    let armed = false; tap($('#reset', m), () => { if (!armed) { armed = true; $('#reset', m).innerHTML = twoLine('Tap again to erase everything', 'دوبارہ دبائیں'); return; } const keep = D.set; D = def(); D.set = keep; save(); Nav.closeOverlay(); closeModal(); home({ instant: true }); toast('Progress reset'); });
  }
  function applySettings() { Sound.on = D.set.sfx; if (W.quality !== D.set.q) W.setQuality(D.set.q);
    const L = D.set.langs || 'all'; document.body.classList.toggle('no-ur', L !== 'all'); document.body.classList.toggle('ar-only', L === 'ar'); }
  const arOnly = () => (D.set.langs || 'all') === 'ar', noUrdu = () => (D.set.langs || 'all') !== 'all';
  // Arabic-only mode: a blurred meaning shows itself when tapped (and the tap does nothing else)
  document.addEventListener('click', e => { if (!arOnly()) return; const m = e.target.closest && e.target.closest('.mn:not(.shown)'); if (m && !m.closest('.opt')) { m.classList.add('shown'); e.stopPropagation(); e.preventDefault(); } }, true);

  // ================= TIME LIMIT =================
  let onBreak = false;
  function tick() { if (document.hidden || onBreak) return; const t = today(); if (D.time.day !== t) { D.time.day = t; D.time.ms = 0; } D.time.ms += 5000; if (D.time.ms % 30000 === 0) save(); if (D.set.limit && D.time.ms >= D.set.limit * 60000) breakTime(); }
  function breakTime() {
    onBreak = true; W.setShift(0); SC.garden(learnedIds(), {}); screen('');
    const m = modal(`<div class="breakcard"><div class="em">🌙</div><div class="pt">Time for a break!</div><div class="ur" style="font-size:18px;color:#534AB7">آرام کا وقت!</div>
      <div class="sub" style="margin:6px 0 10px">Your garden will be waiting for you tomorrow, in shaa Allah 🌸</div><div class="sub">Grown-ups: hold the button for 10 more minutes</div>
      <div style="display:flex;justify-content:center;margin-top:10px"><button class="rbtn" id="more" style="width:64px;height:64px">${ICON.gear}</button></div></div>`);
    holdButton($('#more', m), () => { D.time.ms = Math.max(0, D.set.limit * 60000 - 600000); save(); onBreak = false; closeModal(); Nav.home(); });
  }

  // ================= GAME SHELL =================
  function gameShell(g) { const el = screen(`<div class="top">${backBtn()}<div class="chip title-chip">${g.emoji} ${g.en}</div><div class="grow"></div>${starChip()}</div><div class="gwrap" id="gw"></div>`); tap($('#back', el), () => Nav.back()); return { el, area: $('#gw', el) }; }
  function gameOver(g, stars, msg = '') {
    if (!document.getElementById('gw')) return; // the child already left the game
    const prev = D.best[g.id] || 0; if (stars > prev) D.best[g.id] = stars; addStars(stars); save(); Sound.win(); W.celebrate(undefined, 120); const p = praise();
    const m = modal(`<div class="big-praise"><div class="ar">${p.ar}</div><div class="e">${p.en} <span class="ur">${p.ur}</span></div>${starsRow(stars)}${msg ? `<div class="sub" style="color:#2E7D32;font-weight:700">${msg}</div>` : ''}</div>
      <div class="row" style="margin-top:12px"><button class="btn white" id="ag">${twoLine('Again', 'دوبارہ')}</button><button class="btn orange" id="mg"><span class="bi">🎮</span>${twoLine('Games', 'کھیل')}</button></div>`);
    tap($('#ag', m), () => { closeModal(); Nav.swap(() => Games.start(g.id), 'game'); }); tap($('#mg', m), () => { closeModal(); Nav.back(); });
    jrEnd('g', g.id, m);
  }

  // ================= START =================
  function start() {
    load(); applySettings();
    try { W.setQuality(D.set.q); W.init(document.getElementById('bg')); } catch (e) { console.error('init failed', e && e.stack || e); document.getElementById('loading').innerHTML = '<div style="padding:30px;text-align:center;font-size:18px">This device could not start 3D graphics. Please open the app in Chrome or Safari.</div>'; return; }
    const canvas = document.getElementById('bg'); let down = null;
    canvas.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY }; Sound.unlock(); });
    canvas.addEventListener('pointerup', e => { if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 12 && onCanvasTap) onCanvasTap(e.clientX, e.clientY); down = null; });
    document.addEventListener('pointerdown', () => Sound.unlock(), { once: true });
    const go = () => { Nav.root(() => home({})); setTimeout(() => document.getElementById('loading').classList.add('off'), 400); setTimeout(() => { const l = document.getElementById('loading'); l && l.remove(); }, 1400); };
    const fl = f => (document.fonts && document.fonts.load ? document.fonts.load(f) : Promise.resolve());
    Promise.race([Promise.all([fl('40px AlQalam'), fl('700 40px Amiri'), fl('400 24px "Noto Nastaliq Urdu"'), fl('600 24px "Noto Nastaliq Urdu"'), fl('800 20px "Baloo 2"'), fl('600 20px "Baloo 2"')]).catch(() => {}), new Promise(r => setTimeout(r, 4000))]).then(go);
    setInterval(tick, 5000); document.addEventListener('visibilitychange', save);
  }

  return { unlocked, STORY_EMOJI, engLesson, sections, jrEnd, l2Open, levels, fitIn, start, home, worlds, world, lesson, stories, storyPlayer, gameShell, gameOver, toast, modal, closeModal, flyStar, tap, shuffle, pickDistinct, learnedWords, learnedIds, hl, arw, arOnly, noUrdu, ICON, vib, meaning, twoLine, get D() { return D; }, save, addStars, screen, onLeave, starChip, starsRow, backBtn, highView, engPath, Nav };
})();
