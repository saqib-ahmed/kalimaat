// ================= QURAN WORDS: activities from the parent's book (2 Dec) =================
// The parent sent Volume 1 of a book: "Don't add these as book. I want this add activities. Kid solve these". The app never shows
// the book's name or its lesson numbers (the parent, 2 Dec, asked not to mention the book name).
// Four picture ideas were shown (shots/book_ideas.jpg); the parent chose all four, on the Games page and in the journey (since 2 Dec
// evening its own section, 💡 Understand the Quran · قرآن سمجھو, on the Let's learn page),
// and "Leave them out" for words that are not right for a 6-year-old (the list is in the build tool words.py, and was sent to the parent):
//   A  ✂️ take off اَلْ: without it the word is an Urdu word he already knows; pick it (6 words a round). The word without اَلْ
//      has tanween (حَرَامٌ، كَعْبَةٌ، حَقٌّ; هَادٍ; none on تَقْوٰی، دُنْيَا، اَكْثَرُ، رَحْمٰنُ): the parent, 2 Dec: "Can you add تنوین when remove ال";
//   B  🔎 find the word in a real ayah (Tanzil Indo-Pak text), like marking it in the book;
//   C  ✏️ marks (زبر زیر پیش جزم), the missing letter, make the word from its letters;
//   D  🔑 the keys of lessons 10 to 19: a rule card, then 6 questions (and all keys mixed).
// Words and keys: js/qwdata.js (QWDATA, made by the build tool gen.py). Progress: D.qw = { a: { set: { word: 1 } }, ap: { set: next round },
// b: { set: stars }, c: { set: stars }, d: { key: stars } }.
const QWords = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const Q = typeof QWDATA !== 'undefined' ? QWDATA : { sets: [], sim: [], keys: [] };
  const SB = {}, KB = {}; Q.sets.forEach(s => SB[s.id] = s); Q.keys.forEach(k => KB[k.id] = k);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ax = s => esc(s).replace(/⟨([^⟩]*)⟩/g, '<span class="ar tar">$1</span>');   // ⟨Arabic⟩ inside English or Urdu: the Al Qalam font
  const sh = a => App.shuffle(a);
  // a: words done in A; ap: next review round; bw / cw: words done in B / C; dq: the key's questions done in this pass;
  // ja: words done in a journey A round that is not finished yet; b, c, d: best stars
  const QD = () => { const D = App.D, d = (D.qw = D.qw || {}); ['a', 'ap', 'b', 'c', 'd', 'bw', 'cw', 'dq', 'ja'].forEach(k => d[k] = d[k] || {}); return d; };
  const cnt = o => Object.keys(o || {}).length;
  const wd = (s, i) => { const w = s.w[i]; return { i, a: w[0], b: w[1], u: w[2], e: w[3], q: w[4] || null }; };
  const ROUND = 6;
  const nRounds = s => Math.max(1, Math.floor(s.w.length / ROUND));
  const take = todo => todo.slice(0, todo.length - ROUND < 3 ? todo.length : ROUND);   // the next 6 (all of them when 7 or 8 are left)
  const roundOf = (s, r) => { const R = nRounds(s), n = s.w.length, a = Math.round(r * n / R), b = Math.round((r + 1) * n / R); return Array.from({ length: b - a }, (_, j) => a + j); };
  const ACTS = [
    { id: 'qa', em: '✂️', en: 'Take off ⟨اَلْ⟩', ur: '⟨اَلْ⟩ ہٹاؤ', sub: 'Which Urdu word is it?', c: ['#FFEEDD', '#E8772E', '#4A2205'] },
    { id: 'qb', em: '🔎', en: 'Find it in the ayah', ur: 'آیت میں تلاش کرو', sub: 'Real ayahs of the Quran', c: ['#E3F0FC', '#1E78C8', '#0A2F57'] },
    { id: 'qc', em: '✏️', en: 'Marks and letters', ur: 'حرکتیں اور حروف', sub: 'Marks · missing letter · make it', c: ['#EFEBFD', '#7E57C2', '#2B1A5C'] },
    { id: 'qd', em: '🔑', en: 'The keys', ur: 'قاعدے', sub: 'and · is · this · surely · most', c: ['#FFF4D6', '#E0A100', '#4A3500'] }];
  const AB = {}; ACTS.forEach(a => AB[a.id] = a);
  const SETC = [['#1E9E7A', '#E2F6EF', '#0B5440'], ['#3F7FD8', '#E6F0FC', '#163E75'], ['#E8743B', '#FFF1E8', '#8A3A12'], ['#8E5CC9', '#F2EAFC', '#46207A'], ['#D84E8A', '#FDEBF3', '#7E1E4A'],
    ['#3FA34D', '#EAF8EC', '#1F5A28'], ['#C99A00', '#FFF8DC', '#5E4600'], ['#0097A7', '#DDF3F6', '#00454D'], ['#B8860B', '#FFF5D6', '#5C4300']];
  const bg = () => { SC.garden(App.learnedIds(), { soft: true }); App.highView(); };
  const cheer = () => ['Well done!', 'Super!', 'Great job!', 'MashaAllah!', 'Excellent!'][Math.floor(Math.random() * 5)] + ' 🎉';
  const wig = x => { x.classList.remove('wrong'); void x.offsetWidth; x.classList.add('wrong'); };
  const say = (o, fn) => setTimeout(() => { if (!document.getElementById('gw')) return; Speak.say(o, () => document.getElementById('gw') && fn()); }, 1300);

  // ---------------- letters and marks ----------------
  const isMark = c => /[ً-ٰٟۖ-ۭ]/.test(c);
  const clusters = s => { const out = []; for (const c of s) { if (isMark(c) && out.length) out[out.length - 1].m += c; else out.push({ l: c, m: '' }); } return out; };
  const MK = [['َ', 'زبر'], ['ِ', 'زیر'], ['ُ', 'پیش'], ['ْ', 'جزم']];
  const askable = c => c.m.length === 1 && MK.some(x => x[0] === c.m);
  const letters = s => clusters(s).map(c => c.l);
  // look-alike letters, so a missing-letter choice teaches the dots and the shapes
  const LOOK = { 'ب': 'تثن', 'ت': 'بثن', 'ث': 'بتن', 'ن': 'بتث', 'ج': 'حخ', 'ح': 'جخ', 'خ': 'جح', 'د': 'ذر', 'ذ': 'دز', 'ر': 'زد', 'ز': 'رذ', 'س': 'شص', 'ش': 'سص',
    'ص': 'ضس', 'ض': 'صط', 'ط': 'ظص', 'ظ': 'طض', 'ع': 'غف', 'غ': 'عف', 'ف': 'قغ', 'ق': 'فك', 'ك': 'لق', 'ل': 'كن', 'م': 'هن', 'ه': 'ةم', 'ة': 'هت', 'و': 'رف', 'ي': 'بن' };
  const POOL = 'بتجحخدذرزسشصضطعغفقكلمنهوي';
  const okFor = (m, b) => { const c = clusters(b), n = c.length;
    if (m === 'mk') return n <= 7 && c.filter(askable).length >= 2;
    if (m === 'ms') return n >= 3 && c.some(x => LOOK[x.l]);
    return n >= 3 && n <= 6; };
  const ROT = ['mk', 'ms', 'mw'];
  const bPool = s => s.w.map((x, i) => i).filter(i => s.w[i][4]);                              // words with a Quran place
  const cPool = s => s.w.map((x, i) => i).filter(i => ROT.some(m => okFor(m, s.w[i][1])));     // words C can ask
  const pool = (id, s) => id === 'qa' ? s.w.map((x, i) => i) : id === 'qb' ? bPool(s) : cPool(s);
  const doneOf = (id, s) => { const d = QD(), o = (id === 'qa' ? d.a : id === 'qb' ? d.bw : d.cw)[s.id] || {}; return pool(id, s).filter(i => o[i]).length; };

  // ---------------- the Games page: four cards, then a page of sets (or keys) ----------------
  function badge(id) { const d = QD();
    if (id === 'qd') { const n = Q.keys.filter(k => d.d[k.id]).length; return n ? `${n}/${Q.keys.length} ✓` : ''; }
    const n = Q.sets.reduce((t, s) => t + doneOf(id, s), 0); return n ? `${n}/${Q.sets.reduce((t, s) => t + pool(id, s).length, 0)}` : ''; }
  const cards = () => ACTS.map(a => { const b = badge(a.id);
    return `<div class="sc qwc" data-id="${a.id}" style="background:${a.c[0]};border-color:${a.c[1]};color:${a.c[2]}">${b ? `<span class="seen">${b}</span>` : ''}<div class="em">${a.em}</div><div class="nm">${ax(a.en)}</div><div class="ur">${ax(a.ur)}</div><div class="tln">${a.sub}</div></div>`; }).join('');
  const bindGames = root => $$('.sc.qwc', root).forEach(c => App.tap(c, () => { const id = c.dataset.id; App.Nav.go(() => picker(id), 'qwpick'); }));
  // 💡 Understand the Quran · قرآن سمجھو (2 Dec): its own section on the Let's learn page (it was on the Games page before).
  // The parent chose the name; "Not the name of book".
  function page() {
    bg();
    const el = App.screen(`<div class="top">${App.backBtn()}<div class="chip title-chip">💡 Understand the Quran<span class="urx"> · <span class="ur">قرآن سمجھو</span></span></div><div class="grow"></div>${App.starChip()}</div>
      <div class="cards qwhub">${cards()}</div>`, 'wide');
    App.tap($('#back', el), () => App.Nav.back()); bindGames(el);
  }
  const starTxt = n => n ? '⭐'.repeat(n) : '';
  function picker(id) {
    bg(); const a = AB[id], d = QD();
    const setTile = (s, i) => { const c = SETC[i % SETC.length], done = doneOf(id, s), all = pool(id, s).length;
      const sample = s.w.slice(0, 3).map(w => id === 'qa' ? w[0] : w[1]).join(' · ');
      return `<div class="world qwt" data-k="${s.id}" style="--c:${c[0]};--l:${c[1]};--d:${c[2]}"><div class="ic">${s.em}</div><div class="wt"><div class="nm">${esc(s.en)}</div><div class="ur">${esc(s.ur)}</div>
        <div class="ar qwt-ar">${sample}</div><div class="bar"><i style="width:${done / all * 100}%"></i></div></div>
        <div class="cnt">${done >= all ? `<b class="qw-ok">✓</b>` : ''}${done}<span>/${all}</span></div></div>`; };
    const keyTile = (k, i) => { const c = SETC[(i + 3) % SETC.length];
      return `<div class="world qwt qwk" data-k="${k.id}" style="--c:${c[0]};--l:${c[1]};--d:${c[2]}"><div class="ic">${k.em}</div><div class="wt"><div class="nm">${ax(k.en)}</div><div class="ur">${ax(k.ur)}</div><div class="qwt-n">Key ${i + 1}</div></div><div class="cnt">${d.d[k.id] ? `<b class="qw-ok">✓</b><small>${starTxt(d.d[k.id])}</small>` : cnt(d.dq[k.id]) ? `${cnt(d.dq[k.id])}<span>/${k.qs.length}</span>` : ''}</div></div>`; };
    const tiles = id === 'qd' ? Q.keys.map(keyTile).join('') + `<div class="world qwt qwk" data-k="mix" style="--c:#5F6B76;--l:#F1F4F7;--d:#26323D"><div class="ic">🎲</div><div class="wt"><div class="nm">All keys mixed</div><div class="ur">سب ملا کر</div><div class="qwt-n">8 questions</div></div><div class="cnt"><small>${starTxt(d.d.mix)}</small></div></div>`
      : Q.sets.map(setTile).join('');
    const el = App.screen(`<div class="top">${App.backBtn()}<div class="chip title-chip">${a.em} ${ax(a.en)}</div><div class="grow"></div>${App.starChip()}</div>
      <div class="list snlist elist qwlist"><div class="wgrid">${tiles}</div></div>`, 'wide');
    App.tap($('#back', el), () => App.Nav.back());
    $$('.qwt', el).forEach(t => App.tap(t, () => { const k = t.dataset.k; App.Nav.go(() => play(id, k), 'qwgame'); }));
  }

  // ---------------- one activity: a top bar with dots, a card at the bottom ----------------
  function shell(n) {
    bg();
    const el = App.screen(`<div class="top">${App.backBtn()}<div class="qw-dots" id="qdots">${'<i></i>'.repeat(n)}</div>${App.starChip()}</div><div class="gwrap qw" id="gw"></div>`, 'qw-scr');
    App.tap($('#back', el), () => App.Nav.back());
    const dots = k => $$('#qdots i', el).forEach((x, i) => x.className = i < k ? 'd' : i === k ? 'o' : '');
    return { el, area: $('#gw', el), dots };
  }
  const tag = (s, k, n) => `<span class="sp-tag qw-tag">${s.em} ${esc(s.en)} · ${k + 1} of ${n}</span>`;
  const wordTag = (s, k, n) => `<span class="sp-tag qw-tag">${s.em} ${esc(s.en)} · word ${Math.min(k + 1, n)} of ${n}</span>`;
  // A finished set or key stays finished (the parent, 2 Dec: "When I complete one section words and get stars. And then I reopen
  // that section the stars remove and start from the start. It is not good. If I complete one word section. It should be completed,
  // either I open it again."): opening it shows its ✓ card with its stars; Practice again plays it without changing anything kept.
  const isDone = (kind, id) => kind === 'qd' ? id !== 'mix' && !!QD().d[id] : !id.includes('.') && !!SB[id] && doneOf(kind, SB[id]) >= pool(kind, SB[id]).length;
  function play(kind, id, practice) {
    id = String(id);
    const jr = typeof Journey !== 'undefined' && Journey.isAct && Journey.isAct(kind, id);
    if (!practice && !jr && isDone(kind, id)) return doneCard(kind, id);
    if (kind === 'qa') { const [sid, r] = id.split('.'); return playA(SB[sid], r == null ? null : +r); }
    if (kind === 'qb') return playB(SB[id]);
    if (kind === 'qc') return playC(SB[id]);
    return playD(id, practice);
  }
  function doneCard(kind, id) {
    const { area } = shell(0), d = QD(), a = AB[kind];
    let title, line, nx;
    if (kind === 'qd') { const k = KB[id], i = Q.keys.indexOf(k); title = `${k.em} ${ax(k.en)}`; line = App.starsRow(d.d[id]); nx = Q.keys[i + 1]; }
    else { const st = SB[id], n = pool(kind, st).length; title = `${st.em} ${esc(st.en)}<span class="ur">${esc(st.ur)}</span>`;
      line = `<div class="qw-dn">${n} of ${n} words ✓</div>`; nx = Q.sets[Q.sets.indexOf(st) + 1]; }
    area.innerHTML = `<div class="gpanel qw-p qw-done"><span class="sp-tag qw-tag">${a.em} ${ax(a.en)}</span>
      <div class="qw-big">✅</div><div class="qd-kt">${title}</div>${line}
      <div class="sub qw-sub">Done! It stays done.<span class="ur">مکمل ہو گیا! یہ مکمل ہی رہے گا۔</span></div>
      <div class="go-col">${nx ? `<button class="btn green" id="nx"><span class="bl"><b>${kind === 'qd' ? 'Next key' : 'Next set'}</b><small class="ur">${kind === 'qd' ? 'اگلا قاعدہ' : 'اگلا حصہ'}</small></span><span class="ni">${App.ICON.next}</span></button>` : ''}
      <div class="row"><button class="btn white" id="pr"><span class="bi">🔁</span>${App.twoLine('Practice', 'دوبارہ مشق')}</button><button class="btn orange" id="bk"><span class="bi">💡</span>${App.twoLine('Quran', 'قرآن سمجھو')}</button></div></div></div>`;
    App.tap($('#pr', area), () => App.Nav.swap(() => play(kind, id, true), 'qwgame'));
    App.tap($('#bk', area), () => App.Nav.back());
    if (nx) App.tap($('#nx', area), () => App.Nav.swap(() => play(kind, nx.id), 'qwgame'));
  }

  // ---------------- A: take off اَلْ, pick the Urdu word ----------------
  function distract(s, i, n) {
    const w = s.w[i], sim = new Set(Q.sim.filter(p => p.includes(w[0])).flat());
    const c = s.w.map((x, j) => j).filter(j => j !== i && s.w[j][2] !== w[2] && !sim.has(s.w[j][0]));
    const near = sh(c.filter(j => s.w[j][2][0] === w[2][0])), far = sh(c.filter(j => s.w[j][2][0] !== w[2][0]));
    return near.slice(0, 1).concat(far).slice(0, n);   // at most one that starts with the same letter
  }
  function tipA(w) {
    const t = w.u.slice(-1);
    if (/ة[\u064B-\u0652]*$/.test(w.b) && (t === 'ت' || t === 'ہ')) return `💡 At the end ${ax('⟨ة⟩')}: Urdu writes <span class="ur ui">${t}</span> (<span class="ur ui">${esc(w.u)}</span>).<span class="ur">آخر میں ${ax('⟨ة⟩')} ہے، اردو میں ${t} لکھتے ہیں۔</span>`;
    return `💡 Without ${ax('⟨اَلْ⟩')} it is an Urdu word you already know!<span class="ur">یہ وہی اردو لفظ ہے جو آپ پہلے سے جانتے ہو!</span>`;
  }
  // Free play goes on from where he stopped (the parent, 2 Dec: "I covered 4 words in اسلام کے الفاظ. When I goes back, it start
  // from 1st word. This is not good"): a round is the next 6 words of the set he hasn't done yet, in the book's order; a word
  // counts as done as soon as he gets it, so leaving in the middle loses nothing. Once every word is done, rounds go round the set again.
  // A journey round is fixed (round r of the set), and it too goes on from the word he stopped at (D.qw.ja) until it is finished.
  // "It should be word for every section": B, C and the keys go on the same way. `only`: play exactly these words again (Again).
  function playA(s, r, only) {
    const d = QD(), free = r == null, got = d.a[s.id] || {}, jk = s.id + '.' + r;
    let list, fresh = false, total, off = 0;
    if (only) list = only.slice();
    else if (!free) { const jd = d.ja[jk] || {}, all = roundOf(s, r); list = all.filter(i => !jd[i]); if (!list.length) { delete d.ja[jk]; list = all; } total = all.length; off = total - list.length; }
    else { const todo = s.w.map((x, i) => i).filter(i => !got[i]);
      if (todo.length) { list = todo.slice(0, todo.length - ROUND < 3 ? todo.length : ROUND); fresh = true; }   // no round of 1 or 2 at the end
      else { r = (d.ap[s.id] || 0) % nRounds(s); list = roundOf(s, r); } }
    const before = cnt(got), N = list.length, id = free ? s.id + '.free' : s.id + '.' + r; let k = 0, miss = 0;
    if (total == null) total = N;
    const order = sh(list.slice());
    const { area, dots } = shell(total);
    const tagA = k => fresh ? wordTag(s, before + k, s.w.length) : tag(s, k + off, total);
    function next() {
      if (!area.isConnected) return;
      if (k >= N) { if (free && !fresh && !only) d.ap[s.id] = (r + 1) % nRounds(s);
        if (!free && !only) { delete d.ja[jk]; App.save(); }
        const left = s.w.filter((x, i) => !(d.a[s.id] || {})[i]).length;
        const nx = Q.sets[Q.sets.indexOf(s) + 1];
        return over('qa', id, miss, `You read ${N} Quran words!` + (left ? ` ${left} more to go.` : fresh ? ' All words done ✅' : ''),
          left || !nx ? ['Next words', 'اگلے الفاظ'] : [nx.em + ' ' + nx.en, nx.ur], () => play('qa', left || !nx ? s.id : nx.id, !left),
          free ? () => playA(s, null, list) : null); }
      dots(k + off); const w = wd(s, order[k]), opts = sh([w.i].concat(distract(s, w.i, 2))); let first = true, busy = false;
      area.innerHTML = `<div class="gpanel qw-p">${tagA(k)}
        <div class="qprompt">✂️ Take off ${ax('⟨اَلْ⟩')} · which Urdu word is it?<span class="ur">یہ اردو کا کون سا لفظ ہے؟</span></div>
        <div class="qa-big" dir="rtl"><span class="ar qa-full">${w.a}</span><span class="qa-arr">←</span><span class="ar qa-bare">${w.b}</span><span class="ar qa-al">اَلْ</span></div>
        <div class="qa-opts">${opts.map(j => `<div class="qa-o" data-j="${j}"><span class="ur">${esc(s.w[j][2])}</span><small>${esc(s.w[j][3])}</small></div>`).join('')}</div>
        <div class="qw-tip">${tipA(w)}</div></div>`;
      const big = $('.qa-big', area); setTimeout(() => big.isConnected && big.classList.add('cut'), 450);
      $$('.qa-o', area).forEach(o => App.tap(o, () => {
        if (busy) return;
        if (+o.dataset.j !== w.i) { if (first) miss++; first = false; Sound.soft(); Speak.no(); App.vib([10, 40, 10]); wig(o); return; }
        busy = true; o.classList.add('right'); $('small', o).insertAdjacentText('beforeend', ' ✓'); big.classList.add('cut');
        (d.a[s.id] = d.a[s.id] || {})[w.i] = 1; if (!free && !only) (d.ja[jk] = d.ja[jk] || {})[w.i] = 1; App.save();
        Sound.good(); Speak.yes(); App.vib(20); W.celebrate(undefined, 50);
        if (first) { const rc = o.getBoundingClientRect(); App.flyStar(rc.left + rc.width / 2, rc.top); }
        k++; say({ lang: 'ar', ar: w.a, ur: w.u, en: w.e }, next);
      }));
    }
    next();
  }

  // ---------------- B: find the word in a real ayah ----------------
  // the next words of the set he hasn't found yet, in the book's order (each saved when found); then 6 at random for practice
  function playB(s, only) {
    const d = QD(), got = d.bw[s.id] || {}, all = bPool(s), todo = all.filter(i => !got[i]), fresh = !only && todo.length > 0;
    const list = only ? only.slice() : fresh ? take(todo) : sh(all).slice(0, ROUND), before = all.length - todo.length;
    const order = sh(list.slice()), N = list.length; let k = 0, miss = 0;
    const { area, dots } = shell(N);
    function next() {
      if (!area.isConnected) return;
      if (k >= N) { const left = all.filter(i => !(d.bw[s.id] || {})[i]).length, nx = Q.sets[Q.sets.indexOf(s) + 1];
        return over('qb', String(s.id), miss, `You found ${N} words in the Quran!` + (left ? ` ${left} more to go.` : fresh ? ' All words done ✅' : ''),
          left ? ['Next words', 'اگلے الفاظ'] : nx ? [nx.em + ' ' + nx.en, nx.ur] : null, left ? () => play('qb', s.id) : nx && (() => play('qb', nx.id)), () => playB(s, list)); }
      dots(k); const w = wd(s, order[k]), [ref, toks, h, al, pw] = w.q; let first = true, busy = false;
      const hint = pw ? `💡 Here it has ${ax('⟨' + pw + '⟩')} in front.<span class="ur">یہاں اس کے شروع میں ${ax('⟨' + pw + '⟩')} ہے۔</span>`
        : !al ? `💡 Here it has no ${ax('⟨اَلْ⟩')}.<span class="ur">یہاں اس کے ساتھ ${ax('⟨اَلْ⟩')} نہیں ہے۔</span>`
        : `💡 Tap the word, like marking it in the book.<span class="ur">کتاب کی طرح لفظ پر نشان لگاؤ۔</span>`;
      area.innerHTML = `<div class="gpanel qw-p">${fresh ? wordTag(s, before + k, all.length) : tag(s, k, N)}
        <div class="qprompt">🔎 Find the word in the ayah<span class="ur">آیت میں یہ لفظ تلاش کرو</span></div>
        <div class="qb-want"><span class="ar">${al ? w.a : w.b}</span><span class="ur">${esc(w.u)}</span><b>${esc(w.e)}</b></div>
        <div class="qb-ay${toks.join(' ').length > 44 ? ' long' : ''}" dir="rtl">${toks.map((t, i) => `<span class="ar qb-t" data-i="${i}">${t}</span>`).join(' ')}</div>
        <div class="qw-ref ar">${refAr(ref)}</div>
        <div class="qw-tip" id="tip">${hint}</div></div>`;
      $$('.qb-t', area).forEach(t => App.tap(t, () => {
        if (busy) return;
        if (!h.includes(+t.dataset.i)) { if (first) miss++; first = false; Sound.soft(); Speak.no(); App.vib([10, 40, 10]); wig(t); return; }
        busy = true; $$('.qb-t', area).forEach(x => h.includes(+x.dataset.i) && x.classList.add('f')); (d.bw[s.id] = d.bw[s.id] || {})[w.i] = 1; App.save();
        $('#tip', area).innerHTML = `✅ Found it! <b>${esc(w.e)}</b><span class="ur">مل گیا! ${esc(w.u)}</span>`; $('#tip', area).classList.add('ok');
        Sound.good(); Speak.yes(); App.vib(20); W.celebrate(undefined, 50);
        if (first) { const rc = t.getBoundingClientRect(); App.flyStar(rc.left + rc.width / 2, rc.top); }
        k++; setTimeout(() => area.isConnected && next(), 1700);
      }));
    }
    next();
  }

  // ---------------- C: marks, the missing letter, make the word ----------------
  // each word gets marks, missing letter or make the word in turn, as far as the word allows
  function cItems(s, words) { let r = 0;
    return words.map(i => { for (let t = 0; t < 3; t++) { const m = ROT[(r + t) % 3]; if (okFor(m, s.w[i][1])) { r = (r + t + 1) % 3; return { m, i }; } } }).filter(Boolean); }
  const TABS = [['mk', 'Marks'], ['ms', 'Missing letter'], ['mw', 'Make the word']];
  function playC(s, only) {   // the next words of the set not done yet, like A and B
    const d = QD(), got = d.cw[s.id] || {}, all = cPool(s), todo = all.filter(i => !got[i]), fresh = !only && todo.length > 0;
    const items = only ? only.slice() : cItems(s, sh(fresh ? take(todo) : sh(all).slice(0, ROUND))), before = all.length - todo.length, N = items.length; let k = 0, miss = 0;
    const { area, dots } = shell(N);
    function next() {
      if (!area.isConnected) return;
      if (k >= N) { const left = all.filter(i => !(d.cw[s.id] || {})[i]).length, nx = Q.sets[Q.sets.indexOf(s) + 1];
        return over('qc', String(s.id), miss, 'Marks and letters: done!' + (left ? ` ${left} more to go.` : fresh ? ' All words done ✅' : ''),
          left ? ['Next words', 'اگلے الفاظ'] : nx ? [nx.em + ' ' + nx.en, nx.ur] : null, left ? () => play('qc', s.id) : nx && (() => play('qc', nx.id)), () => playC(s, items)); }
      dots(k); const it = items[k], w = wd(s, it.i), cl = clusters(w.b), L = cl.map(c => c.l);
      const head = `<div class="gpanel qw-p qc-p">${fresh ? wordTag(s, before + k, all.length) : tag(s, k, N)}<div class="qc-tabs">${TABS.map(([m, t]) => `<span class="${m === it.m ? 'on' : ''}">${t}</span>`).join('')}</div>`;
      const mean = (inner) => `<div class="qc-mean"><span class="ar" id="jn">${inner}</span><span class="ur">${esc(w.u)}</span><b>${esc(w.e)}</b></div>`;
      let boxMiss = false;
      const bad = el => { if (!boxMiss) { boxMiss = true; miss++; } Sound.soft(); Speak.no(); App.vib([10, 40, 10]); wig(el); };
      const win = () => { (d.cw[s.id] = d.cw[s.id] || {})[w.i] = 1; App.save(); $$('.sp-bx', area).forEach(b => b.classList.add('win')); const jn = $('#jn', area); jn.innerHTML = w.b; jn.classList.add('full');
        Sound.good(); Speak.yes(); W.celebrate(undefined, 50); const r = $('.sp-boxes', area).getBoundingClientRect(); App.flyStar(r.left + r.width / 2, r.top);
        const tl = $('.sp-tiles', area) || $('.qc-mk', area); if (tl) tl.classList.add('gone'); k++; say({ lang: 'ar', ar: w.b, ur: w.u, en: w.e }, next); };
      if (it.m === 'mk') {   // put the marks: only letters with one زبر، زیر، پیش or جزم are asked; the rest are shown
        const ask = cl.map((c, j) => askable(c) ? j : -1).filter(j => j >= 0); let at = 0; const got = {};
        const part = () => cl.map((c, j) => c.l + (ask.includes(j) && !got[j] ? '' : c.m)).join('');
        area.innerHTML = `${head}<div class="qprompt">Put the right mark on each letter<span class="ur">ہر حرف پر صحیح حرکت لگاؤ</span></div>
          <div class="sp-boxes qc-boxes" dir="rtl">${cl.map((c, j) => ask.includes(j) ? `<div class="sp-bx ar qc-l${j === ask[0] ? ' now' : ''}" data-j="${j}">${c.l}</div>` : `<div class="sp-bx ar ok">${c.l + c.m}</div>`).join('')}</div>
          <div class="qc-mk">${MK.map(([m, u]) => `<button class="qc-m" data-m="${m}"><span class="ar m">ـ${m}</span><span class="ur">${u}</span></button>`).join('')}</div>${mean(part())}</div>`;
        $$('.qc-m', area).forEach(b => App.tap(b, () => {
          if (at >= ask.length) return; const j = ask[at];
          if (b.dataset.m !== cl[j].m) return bad(b);
          boxMiss = false; got[j] = 1; const bx = $(`.sp-bx[data-j="${j}"]`, area); bx.textContent = cl[j].l + cl[j].m; bx.classList.remove('now'); bx.classList.add('ok', 'pop');
          Sound.pop(); App.vib(10); $('#jn', area).innerHTML = part(); at++;
          if (at < ask.length) $(`.sp-bx[data-j="${ask[at]}"]`, area).classList.add('now'); else win();
        }));
      } else if (it.m === 'ms') {   // the missing letter: pick it from three look-alikes
        const gap = sh(L.map((l, j) => j).filter(j => LOOK[L[j]]))[0], tiles = sh([L[gap]].concat(sh([...LOOK[L[gap]]]).slice(0, 2)));
        area.innerHTML = `${head}<div class="qprompt">Which letter is missing?<span class="ur">کون سا حرف غائب ہے؟</span></div>
          <div class="sp-boxes qc-boxes" dir="rtl">${L.map((l, j) => j === gap ? `<div class="sp-bx ar now" data-j="${j}">?</div>` : `<div class="sp-bx ar ok">${l}</div>`).join('')}</div>
          <div class="sp-tiles" dir="rtl">${tiles.map(t => `<button class="sp-tl ar" data-t="${t}">${t}</button>`).join('')}</div>${mean('')}
          <div class="qw-tip">💡 Look at the dots and the shape!<span class="ur">نقطے اور شکل دیکھو!</span></div></div>`;
        $$('.sp-tl', area).forEach(t => App.tap(t, () => {
          if (t.classList.contains('used') || $('.sp-tiles.gone', area)) return;
          if (t.dataset.t !== L[gap]) return bad(t);
          const bx = $('.sp-bx.now', area); bx.textContent = L[gap]; bx.classList.remove('now'); bx.classList.add('ok', 'pop'); t.classList.add('used'); win();
        }));
      } else {   // make the word: tap its letters in order; they join as they come
        const ex = sh([...POOL].filter(c => !L.includes(c))).slice(0, L.length <= 3 ? 2 : 3);
        if (L[L.length - 1] === 'ة' && !L.includes('ت')) ex[0] = 'ت';
        const tiles = sh(L.concat(ex)); let at = 0;
        const tip = L[L.length - 1] === 'ة' ? `💡 Urdu writes <span class="ur ui">ت</span> or <span class="ur ui">ہ</span> here; Arabic writes ${ax('⟨ة⟩')}.<span class="ur">اردو میں یہاں ت یا ہ لکھتے ہیں، عربی میں ${ax('⟨ة⟩')}۔</span>`
          : `💡 The Urdu word has the same letters!<span class="ur">اردو لفظ میں بھی یہی حروف ہیں!</span>`;
        area.innerHTML = `${head}<div class="qprompt">Make the word<span class="ur">حروف جوڑ کر لفظ بناؤ</span></div>
          <div class="sp-boxes qc-boxes" dir="rtl">${L.map((l, j) => `<div class="sp-bx ar${j === 0 ? ' now' : ''}" data-j="${j}">?</div>`).join('')}</div>
          <div class="sp-tiles${tiles.length > 7 ? ' many' : ''}" dir="rtl">${tiles.map((t, j) => `<button class="sp-tl ar" data-j="${j}">${t}</button>`).join('')}</div>${mean('')}
          <div class="qw-tip">${tip}</div></div>`;
        const tl = $$('.sp-tl', area);
        tl.forEach(t => App.tap(t, () => {
          if (t.classList.contains('used') || at >= L.length) return;
          if (tiles[+t.dataset.j] !== L[at]) { bad(t); return; }
          boxMiss = false; t.classList.add('used'); const bx = $(`.sp-bx[data-j="${at}"]`, area); bx.textContent = L[at]; bx.classList.remove('now'); bx.classList.add('ok', 'pop');
          Sound.pop(); App.vib(10); at++; $('#jn', area).textContent = L.slice(0, at).join('');
          if (at < L.length) $(`.sp-bx[data-j="${at}"]`, area).classList.add('now'); else win();
        }));
      }
    }
    next();
  }

  // ---------------- D: the keys ----------------
  const hlk = s => s.replace(/\[([^\]]+)\]/g, '<span class="qd-k">$1</span>');
  // A key goes on from the question he stopped at (D.qw.dq, cleared when the key is finished); then it starts again with the rule card.
  function playD(id, practice) {
    const mix = id === 'mix', key = KB[id], d = QD(), keep = !mix && !practice; let dq = keep ? (d.dq[id] = d.dq[id] || {}) : {};
    let qs = mix ? sh(Q.keys.flatMap(k => k.qs.map((q, i) => ({ q, k, i })))).slice(0, 8) : key.qs.map((q, i) => ({ q, k: key, i })).filter(x => !dq[x.i]);
    if (!mix && !qs.length) { dq = keep ? (d.dq[id] = {}) : {}; qs = key.qs.map((q, i) => ({ q, k: key, i })); }
    const total = mix ? qs.length : key.qs.length, off = total - qs.length, N = qs.length; let n = 0, miss = 0;
    const { area, dots } = shell(total);
    const tipOf = k => `🔑 ${ax(k.tip[0])}<span class="ur">${ax(k.tip[1])}</span>`;
    function rule() {
      const ki = Q.keys.indexOf(key);
      area.innerHTML = `<div class="gpanel qw-p qd-card"><span class="sp-tag qw-tag">🔑 Key ${ki + 1} of ${Q.keys.length}</span>
        <div class="qd-kt">${key.em} ${ax(key.en)}</div>
        <div class="qd-rule">${ax(key.rule[0])}<span class="ur">${ax(key.rule[1])}</span></div>
        <div class="qd-ex">${key.ex.map(([a, u, e]) => `<div class="qd-exr"><span class="ar">${a}</span><span class="qd-em"><span class="ur">${esc(u)}</span><small>${esc(e)}</small></span></div>`).join('')}</div>
        <button class="btn green qd-go" id="go"><span class="bi">▶</span>${App.twoLine("Let's go", 'شروع کرو')}</button></div>`;
      App.tap($('#go', area), () => { Sound.pop(); next(); });
    }
    function next() {
      if (!area.isConnected) return;
      if (n >= N) { const ni = Q.keys.indexOf(key) + 1, nx = !mix && Q.keys[ni]; if (keep) { d.dq[id] = {}; App.save(); }
        return over('qd', id, miss, mix ? 'You know the keys!' : 'You know this key!', nx ? ['Next key', 'اگلا قاعدہ'] : null, nx && (() => play('qd', nx.id))); }
      dots(n + off); const { q, k, i: qi } = qs[n]; let first = true, busy = false;
      const ask = q.ask || { m: ['🔑 What does it mean?', 'اس کا مطلب کیا ہے؟'], p: ['Which one is it?', 'کون سا ہے؟'], g: ['Which word goes in the gap?', 'خالی جگہ میں کون سا لفظ آئے گا؟'], f: ['Find it in the ayah', 'آیت میں تلاش کرو'] }[q.t];
      const ref = q.r ? `<div class="qw-ref ar">${refAr(q.r)}</div>` : '';
      const meanH = q.m ? `<div class="qd-mean"><span class="ur">${esc(q.m[0])}</span><small>${esc(q.m[1])}</small></div>` : '';
      let body = '', right = 0, opts = [];
      if (q.t === 'm') { opts = sh(q.o.map((o, j) => j)); body = `<div class="qd-ph ar">${hlk(q.ar)}</div>${ref}<div class="qd-ol">${opts.map(j => `<div class="qd-o" data-j="${j}"><span class="ur">${esc(q.o[j][0])}</span><small>${esc(q.o[j][1])}</small></div>`).join('')}</div>`; }
      else if (q.t === 'p' || q.t === 'g') {
        let ch = q.o.slice(), phr = '';
        if (q.t === 'g') { const ws = q.ar.split(' '), gi = ws.findIndex(x => x.includes('[')); ch = [ws[gi].replace(/[\[\]]/g, '')].concat(q.o); phr = ws.map((x, i) => i === gi ? '<span class="qd-gap" id="gap">؟</span>' : x).join(' '); }
        opts = sh(ch.map((o, j) => j)); q._ch = ch;
        body = `${q.t === 'g' ? `<div class="qd-ph ar">${phr}</div>${ref}` : q.ar ? `<div class="qd-ph ar sm">${q.ar}</div>` : ''}${meanH}
          <div class="opts qd-po${ch.length === 2 ? ' g2' : ''}">${opts.map(j => `<div class="opt" data-j="${j}"><span class="ar">${ch[j]}</span></div>`).join('')}</div>`;
      } else { const ws = q.ar.split(' '); body = `${meanH}<div class="qb-ay" dir="rtl">${ws.map((t, i) => `<span class="ar qb-t" data-i="${i}">${t}</span>`).join(' ')}</div>${ref}`; }
      area.innerHTML = `<div class="gpanel qw-p qd-p"><span class="sp-tag qw-tag">${k.em} ${ax(k.en)} · ${n + off + 1} of ${total}</span>
        <div class="qprompt">${ax(ask[0])}<span class="ur">${ax(ask[1])}</span></div>${body}<div class="qw-tip" id="tip">${tipOf(k)}</div></div>`;
      if (q.t === 'p' || q.t === 'g') App.fitIn(area, '.qd-po .opt .ar', 20);
      const good = (el, sayO) => {
        busy = true; Sound.good(); Speak.yes(); App.vib(20); W.celebrate(undefined, 50); if (keep) { dq[qi] = 1; App.save(); }
        if (first) { const rc = el.getBoundingClientRect(); App.flyStar(rc.left + rc.width / 2, rc.top); }
        if (q.ok) { const t = $('#tip', area); t.innerHTML = `✅ <span class="ar tar">${q._ch ? q._ch[0] : ''}</span> = ${esc(q.ok[1])}<span class="ur">${esc(q.ok[0])}</span>`; t.classList.add('ok'); }
        n++; if (sayO) say(sayO, next); else setTimeout(() => area.isConnected && next(), 1700);
      };
      const bad = el => { if (busy) return; if (first) miss++; first = false; Sound.soft(); Speak.no(); App.vib([10, 40, 10]); wig(el); };
      if (q.t === 'm') $$('.qd-o', area).forEach(o => App.tap(o, () => { if (busy) return; if (+o.dataset.j !== right) return bad(o);
        o.classList.add('right'); $('small', o).insertAdjacentText('beforeend', ' ✓'); good(o, { lang: 'ar', ar: q.ar.replace(/[\[\]]/g, ''), ur: q.o[0][0], en: q.o[0][1] }); }));
      else if (q.t === 'p' || q.t === 'g') $$('.qd-po .opt', area).forEach(o => App.tap(o, () => { if (busy) return; if (+o.dataset.j !== right) return bad(o);
        o.classList.add('right'); const gp = $('#gap', area); if (gp) { gp.textContent = q._ch[0]; gp.classList.add('ok'); }
        good(o, { lang: 'ar', ar: q.t === 'g' ? q.ar.replace(/[\[\]]/g, '') : q._ch[0], ur: (q.ok || q.m)[0], en: (q.ok || q.m)[1] }); }));
      else $$('.qb-t', area).forEach(t => App.tap(t, () => { if (busy) return; if (!q.h.includes(+t.dataset.i)) return bad(t);
        $$('.qb-t', area).forEach(x => q.h.includes(+x.dataset.i) && x.classList.add('f')); good(t, null); }));
    }
    if (mix || off) next(); else rule();   // going on in the middle of a key: straight to the next question
  }

  // ---------------- well done ----------------
  function over(kind, id, miss, msg, nextLbl, nextFn, again) {
    if (!document.getElementById('gw')) return;   // the child already left
    const d = QD(), stars = miss <= 1 ? 3 : miss <= 3 ? 2 : 1;
    if (kind !== 'qa') { const o = d[kind[1]]; if (stars > (o[id] || 0)) o[id] = stars; }
    App.addStars(stars); App.save(); Sound.win(); W.celebrate(undefined, 120);
    const m = App.modal(`<div class="big-praise"><div class="e mxcheer">${cheer()}</div>${App.starsRow(stars)}<div class="sub" style="color:#2E7D32;font-weight:700">${msg}</div></div>
      <div class="go-col">${nextFn ? `<button class="btn green" id="nx"><span class="bl"><b>${esc(nextLbl[0])}</b><small class="ur">${esc(nextLbl[1])}</small></span><span class="ni">${App.ICON.next}</span></button>` : ''}
      <div class="row"><button class="btn white" id="ag"><span class="bi">🔁</span>${App.twoLine('Again', 'دوبارہ')}</button><button class="btn orange" id="bk"><span class="bi">💡</span>${App.twoLine('Quran', 'قرآن سمجھو')}</button></div></div>`);
    App.tap($('#ag', m), () => { App.closeModal(); App.Nav.swap(again || (() => play(kind, id, true)), 'qwgame'); });
    App.tap($('#bk', m), () => { App.closeModal(); App.Nav.back(); });
    if (nextFn) App.tap($('#nx', m), () => { App.closeModal(); App.Nav.swap(nextFn, 'qwgame'); });
    App.jrEnd(kind, id, m);   // 🗺️ the journey
  }

  // ---------------- the journey: every set's rounds, its ayah finds and its marks; then the keys ----------------
  const KEYPLAIN = { many: 'one and many', aat: 'many with -aat', and: 'and', a: 'a (one)', is: 'is', hadha: 'this', dhalika: 'that', hadhihi: 'this and that (2)', la: 'surely', most: 'the most' };
  function track() {
    const out = [];
    Q.sets.forEach(s => { for (let r = 0; r < nRounds(s); r++) out.push({ k: 'qa', id: s.id + '.' + r }); out.push({ k: 'qb', id: String(s.id) }, { k: 'qc', id: String(s.id) }); });
    Q.keys.forEach(k => out.push({ k: 'qd', id: k.id }));
    return out;
  }
  function info(s) {
    const base = { v: 'Understand the Quran', vu: 'قرآن سمجھو', kind: 'qw' };
    if (s.k === 'qd') { const k = KB[s.id], m = /⟨([^⟩]*)⟩/.exec(k.chip); return Object.assign(base, { em: '🔑', en: 'Key: ' + (KEYPLAIN[k.id] || k.id), ar: m ? m[1] : '', ur: 'قاعدہ' }); }
    const [sid, r] = String(s.id).split('.'), st = SB[sid] || { en: '', ur: '' };
    if (s.k === 'qa') return Object.assign(base, { em: '✂️', en: `Take off al · ${st.en} ${+r + 1}`, ur: st.ur });
    if (s.k === 'qb') return Object.assign(base, { em: '🔎', en: `Find it in the ayah · ${st.en}`, ur: st.ur });
    return Object.assign(base, { em: '✏️', en: `Marks and letters · ${st.en}`, ur: st.ur });
  }
  return { page, cards, bindGames, picker, play, track, info, Q };
})();
