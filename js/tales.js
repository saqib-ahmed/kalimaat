// ================= LITTLE STORIES (17 Nov) =================
// The parent: "Can we add small stories of English and Arabic? Should not be included Urdu translation."
// and "Add also some 4-5 sentence stories about animals. Same stories both in English and arabic."
// Story data is TALES (js/talesdata.js, made by tools/make_tales.py). Three kinds:
//   lang 'ar'   – Arabic stories: the Arabic sentence in the Quran font, an English line under it, tap a word to see its meaning;
//   lang 'en'   – English stories: English only;
//   lang 'both' – animal stories: the same story in the Arabic tab and in the English tab.
// No Urdu anywhere. Pictures are the parent's (the action pictures without their arrow, img/tales/). They never grow or shrink.
const Tales = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const TB = {}; TALES.forEach(t => TB[t.id] = t);
  const src = p => `img/${p}.webp`; let uid = 0;
  const TD = () => (App.D.tales = App.D.tales || {});
  const key = (t, lang) => t.id + (t.lang === 'both' ? '_' + lang : '');
  const inTab = lang => TALES.filter(t => t.lang === 'both' || t.lang === lang);
  const missing = t => (t.need || []).filter(id => WORD[id] && !App.D.learned[id]);
  // an Arabic story opens once its words are learned (or with the grown-up "Open all words" setting); English stories are always open.
  // 18 Nov, the parent: "Please open all stories English and Arabic. I want to test it. Later will be lock" – TALES_LOCK = false opens
  // every story in the Arabic and English tabs for now; set it back to true when the parent asks to lock them again.
  const TALES_LOCK = false;
  const isOpen = (t, lang) => !TALES_LOCK || lang === 'en' || App.unlocked() || !!TD()[key(t, lang)] || missing(t).length === 0;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const enHL = s => esc(s).replace(/\[([^\]]+)\]/g, '<b class="tk">$1</b>');
  const saw = h => String(h).replace(/ﷺ/g, '<span class="saw">ﷺ</span>');   // 10 Dec: the Prophet's ﷺ stories
  const enPlain = s => s.replace(/[[\]]/g, '');

  // a picture (one image, or a few images placed on a stage); its size is known before it loads, so nothing jumps
  // full scenes (the parent's river scenes for the bird and the ant): shown big, with no frame and soft edges (23 Nov, the parent
  // chose IDEA A: "Idea A for All scene"). The number is where the story is across the picture (%), kept in the middle on a phone.
  const TALE_SCENE = { 'tales/bird_walk': 39, 'tales/bird_fell': 51, 'tales/bird_look': 46, 'tales/bird_drop': 45, 'tales/bird_climb': 46, 'tales/bird_safe': 49, 'tales/bird_thanks': 50 };
  function pic(p, cls = '', big) {
    if (big && typeof p === 'string' && TALE_SCENE[p] != null) return `<div class="tl-scn" style="--fx:${TALE_SCENE[p]}%"><img src="${src(p)}" alt=""></div>`;
    if (typeof p === 'string') { const sz = TALE_SIZES[p] || [4, 3]; return `<img class="tl-img ${cls}" src="${src(p)}" alt="" style="aspect-ratio:${sz[0]}/${sz[1]}">`; }
    // a few pictures placed together (the cat under the table…): an SVG, so the whole scene keeps its shape at any size.
    // Each item is [picture, left %, bottom %, width %, options]: fx flips it sideways, rot turns it, under puts it in the water
    // (water drawn over it), refl draws its reflection in the water. p.water is the height of a strip of water at the bottom.
    const Wd = Math.round(100 * p.r), id = 'tw' + (++uid), wy = 100 - (p.water || 0), f = n => n.toFixed(1);
    const one = ([q, x, y, w, o = {}], refl) => { const sz = TALE_SIZES[q] || [1, 1], iw = w * Wd / 100, ih = iw * sz[1] / sz[0], X = x * Wd / 100, Y = 100 - y - ih;
      let tf = ''; if (o.fx) tf += `translate(${f(2 * X + iw)} 0) scale(-1 1) `; if (o.rot) tf += `rotate(${o.rot} ${f(X + iw / 2)} ${f(Y + ih / 2)}) `;
      // flap: [x %, y %] of the shoulder: the picture is drawn as three layers (far wing, body, near wing) and the wings
      // turn about the shoulder, the body rising a little on each down-stroke (11 Dec, the mother bird). Rotation only: it never grows.
      if (o.flap && !refl) { const L = (s, c) => `<image${c ? ` class="${c}"` : ''} href="${src(q + s)}" x="${f(X)}" y="${f(Y)}" width="${f(iw)}" height="${f(ih)}"${c ? ` style="transform-origin:${o.flap[0]}% ${o.flap[1]}%"` : ''}/>`;
        return `<g${tf ? ` transform="${tf}"` : ''}><g class="tl-bob">${L('_w2', 'tl-wing')}${L('_b')}${L('_w1', 'tl-wing')}</g></g>`; }
      const im = `<image href="${src(q)}" x="${f(X)}" y="${f(Y)}" width="${f(iw)}" height="${f(ih)}"${tf ? ` transform="${tf}"` : ''}/>`;
      return refl ? `<g transform="translate(0 ${f(2 * wy)}) scale(1 -1)">${im}</g>` : im; };
    const items = p.s.map(it => [it, it[4] || {}]);
    let body = '';
    if (p.water) body += `<defs><clipPath id="${id}c"><rect x="0" y="${f(wy)}" width="${Wd}" height="${p.water}"/></clipPath><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9BDAF7"/><stop offset="1" stop-color="#3C93D4"/></linearGradient></defs>`
      + `<rect x="0" y="${f(wy)}" width="${Wd}" height="${p.water}" rx="5" fill="url(#${id}g)"/><path d="M6 ${f(wy + 6)} q8 -3 16 0 t16 0 M${Wd - 46} ${f(wy + 14)} q8 -3 16 0 t16 0" stroke="#fff" stroke-opacity=".55" stroke-width="1.4" fill="none"/>`;
    const refl = items.filter(([, o]) => o.refl);
    if (refl.length) body += `<g clip-path="url(#${id}c)" opacity=".42">${refl.map(([it]) => one(it, true)).join('')}</g>`;
    const under = items.filter(([, o]) => o.under);
    if (under.length) body += under.map(([it]) => one(it)).join('') + `<rect x="0" y="${f(wy)}" width="${Wd}" height="${p.water}" rx="5" fill="#3C93D4" opacity=".55"/>`;
    body += items.filter(([, o]) => !o.under).map(([it]) => one(it)).join('');
    return `<svg class="tl-img tl-svg ${cls}" viewBox="0 0 ${Wd} 100" preserveAspectRatio="xMidYMax meet">${body}</svg>`;
  }

  // ---------- the cards on the Stories page ----------
  function card(t, lang) {
    const open = isOpen(t, lang), done = TD()[key(t, lang)];
    return `<div class="sc tl${open ? '' : ' lock'}" data-id="${t.id}" style="border-color:${t.col}">
      ${done ? `<span class="seen">${'⭐'.repeat(done)}</span>` : open ? '' : `<span class="lkb">${App.ICON.lock}</span>`}
      <div class="tlc">${pic(t.cover)}</div>
      ${lang === 'ar' ? `<div class="tla ar">${t.title.ar}</div>` : ''}<div class="nm">${t.title.en}</div>
      <div class="tln">${open ? `${t.pages.length} pages` : 'Learn its words to open'}</div></div>`;
  }
  const secOf = t => t.sec || (t.lang === 'both' ? 'animal' : 'own');
  function cards(lang) {
    const sub = `<span class="tsub">${lang === 'ar' ? 'Arabic · English' : 'English'}</span>`, of = k => inTab(lang).filter(t => secOf(t) === k).map(t => card(t, lang)).join('');
    return `<div class="sech"><b>${lang === 'ar' ? '📗 Arabic stories' : '🔤 English stories'}</b>${sub}</div>${of('own')}
      <div class="sech"><b>🌙 Prophet ﷺ &amp; Sahabah</b>${sub}</div>${of('islam')}
      <div class="sech"><b>🐾 Animal stories</b>${sub}</div>${of('animal')}
      <div class="sech"><b>📚 School stories</b>${sub}</div>${of('school')}`;
  }
  function bind(root, lang) {
    $$('.sc.tl', root).forEach(c => App.tap(c, () => { const t = TB[c.dataset.id];
      if (!isOpen(t, lang)) { Sound.soft(); App.vib(10); c.classList.remove('wig'); void c.offsetWidth; c.classList.add('wig');
        App.toast(`Learn ${missing(t).slice(0, 3).map(id => `<span class="ar tlw">${WORD[id].ar}</span>`).join(' · ')} to open this story 🔒`, 2800); return; }
      App.Nav.go(() => play(t.id, lang), 'tale'); }));
  }

  // ---------- reading a story ----------
  function play(id, lang) {
    const t = TB[id], ar = lang === 'ar', n = t.pages.length; let i = 0;
    SC.garden(App.learnedIds(), { soft: true }); App.highView();   // the flowers go soft behind the story pictures (the parent, 18 Nov)
    const el = App.screen(`<div class="top">${App.backBtn()}<div class="chip title-chip">${t.em} ${ar && t.title.ar ? `<span class="ar tlt">${t.title.ar}</span>` : t.title.en}</div><div class="grow"></div>${App.starChip()}</div>
      <div class="tl-pic" id="pic"></div>
      <div class="bottom"><div class="cap tl-cap${ar ? '' : ' en-only'}" id="cap"></div><div class="dots" id="dots"></div>
      <div class="ctrl"><button class="btn white sq" id="pv" aria-label="Back a page"><span class="ni">${App.ICON.back}</span></button><button class="btn green" id="nx"></button></div></div>`);
    App.tap($('#back', el), () => App.Nav.back());
    const fade = e => e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' });
    function render(first) {
      const p = t.pages[i];
      $('#pic', el).innerHTML = pic(p.pic, '', true); if (!first) fade($('#pic', el));
      $('#cap', el).innerHTML = `<div class="tl-tag">Page ${i + 1} of ${n}</div>` + (ar
        ? `<div class="tl-ar ar">${p.ar.split(' ').map((w, k) => `<span class="tw" data-k="${k}">${saw(w)}</span>`).join(' ')}</div><div class="tl-en">${saw(esc(p.en))}</div>`
        : `<div class="tl-big">${saw(enHL(p.en))}</div>`);
      if (!first) fade($('#cap', el));
      $('#dots', el).innerHTML = t.pages.map((_, k) => `<span class="${k === i ? 'on' : ''}"></span>`).join('');
      $('#nx', el).innerHTML = i === n - 1 ? '<span class="bl"><b>The end</b></span><span class="ni">✓</span>' : `<span class="bl"><b>Next</b></span><span class="ni">${App.ICON.next}</span>`;
      $('#pv', el).style.visibility = i ? 'visible' : 'hidden';
      // tap an Arabic word: its English meaning shows above it
      $$('.tw', el).forEach(w => App.tap(w, () => {
        $$('.tw.on', el).forEach(x => { x.classList.remove('on'); const b = $('.tl-bub', x); if (b) b.remove(); });
        w.classList.add('on'); w.insertAdjacentHTML('beforeend', `<span class="tl-bub">${esc(p.g[+w.dataset.k])}</span>`); Sound.pop();
      }));
    }
    // 🗣️ Say it (25 Nov) removed 5 Dec: Speak.mode() is always off, so Next turns the page
    const said = new Set();
    const advance = () => { if (!el.isConnected) return; if (i < n - 1) { i++; render(); Sound.whoosh(); } else ask(el, t, lang, 0, { miss: 0 }); };
    App.tap($('#nx', el), () => { const p = t.pages[i], clean = x => (x || '').replace(/[\[\]]/g, '');
      if (typeof Speak !== 'undefined' && Speak.mode() !== 'off' && !said.has(i)) { said.add(i); Speak.say({ lang, ar: clean(p.ar), en: clean(p.en), tag: 'Read it out loud!' }, advance); }
      else advance(); });
    App.tap($('#pv', el), () => { if (i > 0) { i--; render(); Sound.whoosh(); } });
    render(true);
  }

  // ---------- 1 or 2 quick questions at the end ----------
  function ask(el, t, lang, k, st) {
    if (k >= t.qs.length) return finish(el, t, lang, st);
    const q = t.qs[k], ar = lang === 'ar', opts = App.shuffle(q.o.map((o, j) => Object.assign({ ok: j === 0 }, o)));
    $('#pic', el).innerHTML = q.pic ? pic(q.pic, '', true) : `<div class="tl-end">🎉</div>`;
    $('#dots', el).innerHTML = ''; $('.ctrl', el).style.display = 'none';
    $('#cap', el).innerHTML = `<div class="tl-tag q">${k === 0 ? 'The end! ' : ''}Quick question${t.qs.length > 1 ? ` ${k + 1} of ${t.qs.length}` : ''}</div>
      ${ar ? `<div class="tl-ar ar">${saw(q.ar)}</div><div class="tl-en">${saw(esc(q.en))}</div>` : `<div class="tl-big sm">${saw(esc(q.en))}</div>`}
      <div class="tl-opts${opts[0].p ? ' pics' : opts.length === 2 ? '' : ' one'}">${opts.map((o, j) => `<div class="tl-o" data-j="${j}">${o.p ? pic(o.p) : ar && o.ar ? `<span class="ar">${o.ar}</span><small>${esc(o.en)}</small>` : `<b>${esc(o.en)}</b>`}</div>`).join('')}</div>`;
    $('#cap', el).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
    let first = true;
    $$('.tl-o', el).forEach(o => App.tap(o, () => {
      if (o.classList.contains('right')) return;
      if (opts[+o.dataset.j].ok) {
        o.classList.add('right'); Sound.good(); Speak.yes(); App.vib(20); const r = o.getBoundingClientRect(); if (first) App.flyStar(r.left + r.width / 2, r.top); W.celebrate(undefined, 40);
        $$('.tl-o', el).forEach(x => x.style.pointerEvents = 'none'); setTimeout(() => el.isConnected && ask(el, t, lang, k + 1, st), 1200);
      } else { first = false; st.miss++; o.classList.remove('wrong'); void o.offsetWidth; o.classList.add('wrong', 'no'); Sound.soft(); Speak.no(); App.vib([10, 40, 10]); App.toast(ar ? 'Look at the story again 🌼' : 'Try again 🌼'); }
    }));
  }
  function finish(el, t, lang, st) {
    const stars = st.miss === 0 ? 3 : st.miss === 1 ? 2 : 1, d = TD(), kk = key(t, lang), first = !d[kk];
    d[kk] = Math.max(d[kk] || 0, stars); App.addStars(first ? stars : 1); App.save(); Sound.win(); W.celebrate(undefined, 110);
    const list = inTab(lang).filter(x => secOf(x) === secOf(t)), at = list.indexOf(t);
    const nx = list.slice(at + 1).concat(list.slice(0, at)).find(x => isOpen(x, lang) && !TD()[key(x, lang)]) || null;
    const m = App.modal(`<div class="big-praise"><div class="e" style="font-size:28px;font-weight:800">${['Well done!', 'Super!', 'Great reading!', 'Excellent!'][Math.floor(Math.random() * 4)]} 🎉</div>${App.starsRow(stars)}
      <div class="learned">You read<div class="tl-done">${lang === 'ar' && t.title.ar ? `<span class="ar">${t.title.ar}</span>` : ''}<b>${t.title.en}</b></div></div></div>
      <div class="go-col">${nx ? `<button class="btn green" id="nx2"><span class="bl"><b>Next story</b></span><span class="ni">${App.ICON.next}</span></button>` : ''}
      <div class="row"><button class="btn white" id="ag"><span class="bi">🔁</span><span class="bl"><b>Again</b></span></button><button class="btn purple" id="bk"><span class="bi">🌙</span><span class="bl"><b>Stories</b></span></button></div></div>`);
    App.tap($('#nx2', m), () => { App.closeModal(); App.Nav.swap(() => play(nx.id, lang), 'tale'); });
    App.tap($('#ag', m), () => { App.closeModal(); App.Nav.swap(() => play(t.id, lang), 'tale'); });
    App.tap($('#bk', m), () => { App.closeModal(); App.Nav.back(); });
    App.jrEnd('t', t.id, m, lang);   // 🗺️ the journey (2 Dec)
  }
  return { cards, bind, play, TB, isOpen, pic };
})();
