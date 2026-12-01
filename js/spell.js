// ================= SPELLING (25 Nov) =================
// The parent: "Can we add some spelling section?" Shown 4 IDEA pictures (shots/spelling_ideas.jpg). The parent chose
// "Try all. I will choose", "English page + Arabic words" and "English + Arabic". So:
//  - English spelling is a section on the English page (word groups + two games); Arabic spelling is a card in Learn words
//    (the level picker) that opens the same section in Arabic.
//  - Spell it (IDEA A / C): tap the letters in order; in Arabic the letters join into the word as they are added.
//  - Missing letter (IDEA B): one letter is gone; pick it from three.
// The words are the app's own picture words (the parent's pictures). The Arabic letters come from the app's own spelling
// (WORD[id].ar) with the harakat taken off for the tiles; the finished word is shown with its harakat.
const Spell = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  // [word id, English spelling, picture]
  const G = [
    { id: 'animals', em: '🐾', en: 'Animals', c: ['#E8743B', '#FFF1E8', '#B4501C'], w: [['qitta', 'cat', 'animals/cat'], ['kalb', 'dog', 'animals/dog'], ['baqara', 'cow', 'animals/cow'], ['nahla', 'bee', 'animals/bee'], ['namla', 'ant', 'animals/ant'], ['difda', 'frog', 'animals/frog'], ['maaz', 'goat', 'animals/goat'], ['asad', 'lion', 'animals/lion']] },
    { id: 'fruits', em: '🍎', en: 'Fruits', c: ['#D84E8A', '#FDEBF3', '#9E2A5E'], w: [['tin', 'fig', 'fruits/fig'], ['tuffaha', 'apple', 'fruits/apple'], ['manju', 'mango', 'fruits/mango'], ['zaytun', 'olive', 'fruits/olive'], ['inab', 'grapes', 'fruits/grapes'], ['burtuqal', 'orange', 'fruits/orange'], ['mawz', 'banana', 'fruits/banana'], ['tamr', 'dates', 'fruits/dates']] },
    { id: 'things', em: '🎒', en: 'My things', c: ['#1E88E5', '#E6F2FD', '#0E4A99'], w: [['qalam', 'pen', 'things/pen'], ['kub', 'cup', 'home/cup'], ['sarir', 'bed', 'home/bed'], ['miftah', 'key', 'home/key'], ['kitab', 'book', 'things/book'], ['kura', 'ball', 'things/ball'], ['bab', 'door', 'home/door'], ['misbah', 'lamp', 'home/lamp']] },
    { id: 'sky', em: '☀️', en: 'Sky', c: ['#E0A100', '#FFF8DC', '#7A5600'], w: [['shams', 'sun', 'sky/sun'], ['qamar', 'moon', 'sky/moon'], ['najm', 'star', 'sky/star'], ['matar', 'rain', 'sky/rain'], ['sahab', 'cloud', 'sky/cloud'], ['ard', 'earth', 'sky/earth']] },
    { id: 'body', em: '✋', en: 'My body', c: ['#3FA34D', '#EAF8EC', '#1F6B2A'], w: [['udhun', 'ear', 'body/ears'], ['ayn', 'eye', 'body/eyes'], ['anf', 'nose', 'body/nose'], ['shafa', 'lip', 'body/lips'], ['yad', 'hand', 'body/hand'], ['shar', 'hair', 'body/hair'], ['ras', 'head', 'body/head'], ['wajh', 'face', 'body/face']] }];
  const SW = {}; G.forEach(g => g.w.forEach(([id, en, pic]) => SW[id] = { id, en, pic, g: g.id }));   // not W: that is the 3D world
  const GB = {}; G.forEach(g => GB[g.id] = g);
  const ALL = Object.keys(SW);
  const MARKS = /[ً-ٰٟۖ-ۭـ]/g;   // harakat, Quran marks and tatweel: off for the letter tiles
  const arOf = id => WORD[id] ? WORD[id].ar : '';
  const letters = (id, lang) => lang === 'en' ? [...SW[id].en] : [...arOf(id).replace(MARKS, '')];
  const LD = () => { const d = (App.D.spell = App.D.spell || {}); d.en = d.en || {}; d.ar = d.ar || {}; return d; };   // words spelled, by language
  const key = (mode, lang) => 'spell_' + mode + '_' + lang;
  const src = p => `img/${p}.webp`;
  const bg = soft => { SC.garden(App.learnedIds(), soft ? { soft: true } : {}); App.highView(); };
  const VOW = 'aeiou', CONS = 'bcdfghklmnprstw';
  // look-alike Arabic letters, so a missing-letter choice teaches the dots and shapes
  const FAM = [['ب', 'ت', 'ث', 'ن'], ['ج', 'ح', 'خ'], ['د', 'ذ'], ['ر', 'ز'], ['س', 'ش'], ['ص', 'ض'], ['ط', 'ظ'], ['ع', 'غ'], ['ف', 'ق'], ['ك', 'ل'], ['م', 'ه', 'ة'], ['ا', 'و', 'ي']];
  const AR_POOL = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
  function extra(L, lang, n) {   // letters not in the word, for the extra tiles
    const pool = [...(lang === 'en' ? 'abcdefghiklmnoprstuw' : AR_POOL)].filter(ch => !L.includes(ch));
    return App.shuffle(pool).slice(0, n);
  }
  function wrongFor(ch, lang, L) {   // two wrong choices for a missing letter
    let near;
    if (lang === 'en') near = (VOW.includes(ch) ? [...VOW] : [...CONS]).filter(x => x !== ch);
    else { const f = FAM.find(f => f.includes(ch)); near = (f || []).filter(x => x !== ch); }
    near = App.shuffle(near);
    const more = App.shuffle([...(lang === 'en' ? CONS + VOW : AR_POOL)].filter(x => x !== ch && !near.includes(x)));
    return near.concat(more).slice(0, 2);
  }

  // ---------------- the English page section / the Arabic spelling page: word groups, then the two games ----------------
  function section(lang, short) {
    const groups = G.map(g => { const d = g.w.filter(([id]) => LD()[lang][id]).length;
      return `<div class="world spgr" data-g="${g.id}" data-l="${lang}" style="--c:${g.c[0]};--l:${g.c[1]};--d:${g.c[2]}"><div class="ic sic"><img src="${src(g.w[0][2])}" alt=""></div><div class="wt"><div class="nm">${g.em} ${g.en}</div>
        ${lang === 'ar' ? `<div class="ar gar">${g.w.slice(0, 3).map(([id]) => arOf(id)).join(' · ')}</div>` : `<div class="spx">${g.w.slice(0, 4).map(w => w[1]).join(' · ')}</div>`}<div class="bar"><i style="width:${d / g.w.length * 100}%"></i></div></div><div class="cnt">${d}<span>/${g.w.length}</span></div></div>`; }).join('');
    const card = (mode, pic, ttl, sub) => { const best = App.D.best[key(mode, lang)] || 0;
      return `<div class="sc spg" data-m="${mode}" data-l="${lang}">${best ? `<span class="seen">${'⭐'.repeat(best)}</span>` : ''}<div class="tlc"><img class="tl-img" src="${src(pic)}" alt=""></div><div class="nm">${ttl}</div><div class="tln">${sub}</div></div>`; };
    return `<div class="sech"><b>${lang === 'ar' ? '📗' : '🔡'} ${short ? 'Spelling' : lang === 'en' ? 'English spelling' : 'Arabic spelling'}</b><span class="tsub">${ALL.length} words</span></div><div class="wgrid">${groups}</div>
      <div class="sech"><b>🎮 Spelling games</b><span class="tsub">6 mixed words</span></div>
      <div class="sngames">${card('spell', 'animals/cat', 'Spell it!', lang === 'en' ? 'Tap the letters in order' : 'Tap the letters; they join')}${card('miss', 'sky/sun', 'Missing letter', 'Pick the letter that is gone')}</div>`;
  }
  function bind(root) {
    $$('.spgr', root).forEach(c => App.tap(c, () => { const g = c.dataset.g, l = c.dataset.l; App.Nav.go(() => group(g, l), 'spgroup'); }));
    $$('.sc.spg', root).forEach(c => App.tap(c, () => { const m = c.dataset.m, l = c.dataset.l; App.Nav.go(() => game(m, l), 'spgame'); }));
  }
  function page(lang) {   // Arabic spelling (from Learn words)
    bg();
    const el = App.screen(`<div class="top">${App.backBtn()}<div class="chip title-chip" style="color:#0F5E57">📗 Arabic spelling</div><div class="grow"></div>${App.starChip()}</div>
      <div class="list snlist elist">${section(lang)}</div>`, 'wide');
    App.tap($('#back', el), () => App.Nav.back()); bind(el);
  }
  const group = (gid, lang) => play('spell', lang, GB[gid].w.map(w => w[0]), { g: gid });
  const game = (mode, lang) => play(mode, lang, App.shuffle(ALL.slice()).slice(0, 6), {});

  // ---------------- one round of words ----------------
  function play(mode, lang, list, opt) {
    const ar = lang === 'ar', g0 = opt.g && GB[opt.g];
    bg(true);
    const title = g0 ? `${g0.em} ${g0.en}` : mode === 'miss' ? '🧩 Missing letter' : '🔤 Spell it!';
    const el = App.screen(`<div class="top">${App.backBtn()}<div class="chip title-chip">${title}</div><div class="grow"></div>${App.starChip()}</div>
      <div class="tl-pic" id="pic"></div><div class="bottom"><div class="card sp-card${ar ? ' sp-ar' : ''}" id="cd"></div></div>`, 'sp-scr');
    App.tap($('#back', el), () => App.Nav.back());
    const cd = $('#cd', el), pic = $('#pic', el);
    let k = 0, miss = 0, busy = false;
    // the letter tiles keep one height for the whole round (two rows if any word needs them), so the picture never changes size
    const nTiles = id => mode === 'miss' ? 3 : letters(id, lang).length + (letters(id, lang).length <= 3 ? 2 : 3), many = Math.max(...list.map(nTiles)) > 6;
    const wig = x => { x.classList.remove('wrong'); void x.offsetWidth; x.classList.add('wrong'); };
    function word() {
      if (!cd.isConnected) return;
      if (k >= list.length) return over();
      const id = list[k], L = letters(id, lang), n = L.length; busy = false;
      pic.innerHTML = Tales.pic(SW[id].pic); cd.dataset.id = id;
      let at = 0, tries = 0, boxMiss = false, wordMiss = 0, gap = -1, tiles;
      if (mode === 'miss') {   // English: a vowel inside the word if there is one; Arabic: any letter after the first
        const cand = L.map((ch, i) => i).filter(i => i > 0 && (ar || VOW.includes(L[i])));
        gap = App.shuffle(cand.length ? cand : L.map((ch, i) => i).filter(i => i > 0 || n === 1))[0];
        tiles = App.shuffle([L[gap]].concat(wrongFor(L[gap], lang, L)));
        at = gap;
      } else tiles = App.shuffle(L.concat(extra(L, lang, n <= 3 ? 2 : 3)));
      const head = ar ? `<div class="sp-join ar" id="jn"></div>` : `<div class="sp-q">${mode === 'miss' ? 'Which letter is missing?' : 'Spell the picture 👇'}</div>`;
      cd.innerHTML = `<span class="sp-tag">Word ${k + 1} of ${list.length}${ar ? ` · ${SW[id].en}` : ''}</span>${ar && mode === 'miss' ? '<div class="sp-q">Which letter is missing?</div>' : ''}${head}
        <div class="sp-boxes" id="bx"${ar ? ' dir="rtl"' : ''} style="--n:${n}">${L.map((ch, i) => mode === 'miss' && i !== gap ? `<div class="sp-bx ok${ar ? ' ar' : ''}">${ch}</div>` : `<div class="sp-bx${i === at ? ' now' : ''}${ar ? ' ar' : ''}" data-i="${i}">?</div>`).join('')}</div>
        <div class="sp-tiles${many ? ' many' : ''}" id="tl"${ar ? ' dir="rtl"' : ''}>${tiles.map((ch, j) => `<button class="sp-tl${ar ? ' ar' : ''}" data-j="${j}">${ch}</button>`).join('')}</div>`;
      const jn = $('#jn', cd), boxes = $$('.sp-bx', cd), tl = $$('.sp-tl', cd);
      const showJoin = () => { if (jn && mode === 'spell') jn.innerHTML = at ? L.slice(0, at).join('') : '<span class="sp-hint">Tap the letters 👇</span>'; };
      showJoin();
      tl.forEach(t => App.tap(t, () => {
        if (busy || t.classList.contains('used')) return;
        const ch = tiles[+t.dataset.j], want = L[at];
        if (ch !== want) {
          Sound.soft(); Speak.no(); App.vib([10, 40, 10]); wig(t); tries++; if (!boxMiss) { boxMiss = true; miss++; wordMiss++; }
          if (tries >= 2) { const h = tl.find(x => !x.classList.contains('used') && tiles[+x.dataset.j] === want); if (h) h.classList.add('hint'); }
          App.toast(ar ? 'Look at the letters again 🙂' : 'Try again 🙂'); return;
        }
        Sound.pop(); App.vib(10); t.classList.add('used'); t.classList.remove('hint'); tl.forEach(x => x.classList.remove('hint'));
        const bx = boxes.find(b => +b.dataset.i === at); bx.textContent = ch; bx.classList.remove('now'); bx.classList.add('ok', 'pop');
        tries = 0; boxMiss = false;
        if (mode === 'spell') { at++; showJoin(); const nx = boxes.find(b => +b.dataset.i === at); if (nx) { nx.classList.add('now'); return; } }
        done(id, wordMiss);
      }));
    }
    function done(id, wordMiss) {
      busy = true; LD()[lang][id] = 1; App.save();
      Sound.good(); Speak.yes(); W.celebrate(undefined, 50);
      const r = $('#bx', cd).getBoundingClientRect(); if (!wordMiss) App.flyStar(r.left + r.width / 2, r.top);
      $$('.sp-bx', cd).forEach(b => b.classList.add('win'));
      const jn = $('#jn', cd), q = $('.sp-q', cd);
      if (ar) { jn.innerHTML = `${arOf(id)}`; jn.classList.add('full'); if (q) q.innerHTML = `<b class="sp-en">${SW[id].en}</b> ✓`; }
      else q.innerHTML = `<b class="sp-word">${SW[id].en}</b> ✓`;
      $('#tl', cd).classList.add('gone');
      // 🗣️ Say it (25 Nov, js/speak.js): he says the word he spelled, then the next word
      k++; setTimeout(() => { if (!cd.isConnected) return; Speak.say({ lang, ar: arOf(id), en: SW[id].en, pic: src(SW[id].pic) }, word); }, 1300);
    }
    function over() {
      const stars = miss <= 1 ? 3 : miss <= 3 ? 2 : 1, D = App.D, bk = g0 ? key('g_' + g0.id, lang) : key(mode, lang), best = D.best[bk] || 0;
      if (stars > best) { App.addStars(stars - best); D.best[bk] = stars; } App.save(); Sound.win(); W.celebrate(undefined, 120);
      const nextG = g0 && G[G.indexOf(g0) + 1];
      const m = App.modal(`<div class="big-praise"><div class="e" style="font-size:30px;font-weight:800">${['Well done!', 'Super!', 'Great job!', 'Excellent!'][Math.floor(Math.random() * 4)]} 🎉</div>${App.starsRow(stars)}
        <div class="sub" style="color:#2E7D32;font-weight:700">You spelled ${list.length} words!</div></div>
        <div class="go-col">${nextG ? `<button class="btn green" id="nx"><span class="bl"><b>${nextG.em} ${nextG.en}</b></span><span class="ni">${App.ICON.next}</span></button>` : ''}
        <div class="row"><button class="btn white" id="ag"><span class="bl"><b>Again</b></span></button><button class="btn orange" id="bk"><span class="bi">🔡</span><span class="bl"><b>Spelling</b></span></button></div></div>`);
      App.tap($('#ag', m), () => { App.closeModal(); App.Nav.swap(() => g0 ? group(g0.id, lang) : game(mode, lang), g0 ? 'spgroup' : 'spgame'); });
      if (nextG) App.tap($('#nx', m), () => { App.closeModal(); App.Nav.swap(() => group(nextG.id, lang), 'spgroup'); });
      App.tap($('#bk', m), () => { App.closeModal(); App.Nav.back(); });
      if (g0) App.jrEnd('p', g0.id, m, lang); else App.jrEnd('pg', mode, m, lang);   // 🗺️ the journey (2 Dec)
    }
    word();
  }
  return { section, bind, page, group, game, G, SW, letters };
})();
