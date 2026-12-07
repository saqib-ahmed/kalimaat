// ================= SOUND-ALIKE WORDS · homophones (7 Dec) =================
// The parent: "Can we add same pronounce Words in English like See and Sea". Shown 4 IDEA pictures (shots/hp/homophone_ideas.jpg);
// the parent chose B Learn a pair, C Which spelling? and D Find the twins, the English page after Spelling (IDEA A), English only
// (no Urdu, like the rest of the English page), and "Add words I will later give you pictures": 13 pairs, 7 with both pictures.
// The app never speaks (no voice), so "sound the same" is shown with 🔊 and the spelling cue in the tip.
// Words still waiting for the parent's pictures show a plain emoji (no faces) until the picture comes: put the parent's picture in
// img/hp/<word>.webp and change the emoji below to 'hp/<word>' (and add its size to SZ).
const Homo = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  // a pair: two words, each [the word with [the letters that differ], picture or emoji, a sentence with _ where the word goes]
  const P = [
    { id: 'see', tip: '<b>ee</b>: two e’s, like two eyes, to see · <b>ea</b>: the water 🌊 of the sea', w: [['s[ee]', 'tales/boy_saw', 'I _ a bird.'], ['s[ea]', 'earth/sea', 'The fish swims in the _.']] },
    { id: 'sun', tip: '<b>sun</b> ☀️ is up in the sky · <b>son</b> is a boy of his father', w: [['s[u]n', 'sky/sun', 'The _ is hot.'], ['s[o]n', 'where/maa', 'He is his father’s _.']] },
    { id: 'eye', tip: '<b>eye</b> is on your face · <b>I</b> is me! (always a big I)', w: [['[eye]', 'body/eyes', 'Close one _.'], ['[I]', 'people/ana_boy', '_ am a boy.']] },
    { id: 'eight', tip: '<b>eight</b> is the number 8 · <b>ate</b>: he ate his food 🍎', w: [['[eigh]t', 'numbers/n8', 'I have _ books.'], ['[a]t[e]', 'tales/boy_ate', 'He _ an apple.']] },
    { id: 'two', tip: '<b>two</b> is the number 2 · <b>to</b>: going to a place ➡️', w: [['t[w]o', 'numbers/n2', 'I have _ balls.'], ['to', 'where/ila', 'He goes _ the masjid.']] },
    { id: 'write', tip: '<b>write</b> has a quiet <b>w</b> ✏️ · <b>right</b>: this way ➡️', w: [['[w]rite', 'tales/boy_wrote', 'I _ with a pen.'], ['ri[gh]t', 'pairs/arrow_r', 'The arrow points to the _.']] },
    { id: 'hear', tip: '<b>hear</b> has an <b>ear</b> 👂 in it · <b>here</b>: in this place 👇', w: [['h[ear]', 'tales/boy_heard', 'I _ with my ears.'], ['h[ere]', 'this/book_near', 'The book is _.']] },
    { id: 'meet', tip: '<b>meet</b>: two friends meet · <b>meat</b> has <b>eat</b> in it: we eat meat', w: [['m[ee]t', 'phrases/salam', 'I _ my friend.'], ['m[ea]t', '🥩', 'We eat _ and rice.']] },
    { id: 'four', tip: '<b>four</b> is the number 4 · <b>for</b>: a gift for you 🎁', w: [['fo[u]r', 'numbers/n4', 'I have _ flowers.'], ['for', 'phrases/li', 'This gift is _ you.']] },
    { id: 'one', tip: '<b>one</b> is the number 1 · <b>won</b>: he won the race 🏆', w: [['[o]ne', 'numbers/n1', 'I have _ ball.'], ['[w]on', '🏆', 'He _ the race.']] },
    { id: 'flower', tip: '<b>flower</b> 🌸 grows in the garden · <b>flour</b> makes roti and bread', w: [['fl[ow]er', 'plants/flower', 'The _ is pink.'], ['fl[ou]r', '🌾', 'Ammi makes roti with _.']] },
    { id: 'pear', tip: '<b>pear</b> is a fruit (we <b>ea</b>t it) · <b>pair</b>: two that go together', w: [['p[ea]r', '🍐', 'A _ is a sweet fruit.'], ['p[ai]r', '🧦', 'I have a _ of socks.']] },
    { id: 'hair', tip: '<b>hair</b> is on your head · a <b>hare</b> is an animal like a big rabbit', w: [['h[ai]r', 'body/hair', 'I comb my _.'], ['h[a]r[e]', '🐾', 'A _ runs very fast.']] }];
  const SZ = { 'tales/boy_saw': [236, 557], 'earth/sea': [1204, 944], 'sky/sun': [516, 524], 'where/maa': [521, 603], 'body/eyes': [655, 729], 'people/ana_boy': [362, 684],
    'numbers/n8': [900, 369], 'tales/boy_ate': [164, 447], 'numbers/n2': [900, 455], 'where/ila': [977, 560], 'tales/boy_wrote': [193, 449], 'pairs/arrow_r': [360, 190],
    'tales/boy_heard': [249, 555], 'this/book_near': [668, 457], 'phrases/salam': [969, 701], 'numbers/n4': [900, 339], 'phrases/li': [944, 701], 'numbers/n1': [575, 590],
    'plants/flower': [419, 606], 'body/hair': [622, 678] };
  const C = [['#1E78C8', '#E3F0FC', '#0A2F57'], ['#E8743B', '#FFF1E8', '#8A3A12'], ['#8E5CC9', '#F2EAFC', '#46207A'], ['#1E9E7A', '#E2F6EF', '#0B5440'],
    ['#D84E8A', '#FDEBF3', '#7E1E4A'], ['#C99A00', '#FFF8DC', '#5E4600'], ['#0097A7', '#DDF3F6', '#00454D']];
  const PB = {}; P.forEach(p => PB[p.id] = p);
  const plain = w => w.replace(/[[\]]/g, '');
  const marked = w => w.replace(/\[([^\]]*)\]/g, '<b>$1</b>');
  const isPic = p => p.includes('/');
  const picH = (p, cls = '') => isPic(p) ? `<img class="tl-img ${cls}" src="img/${p}.webp" alt="" style="aspect-ratio:${(SZ[p] || [4, 3]).join('/')}">` : `<div class="hp-emo ${cls}">${p}</div>`;
  const thumb = p => isPic(p) ? `<img src="img/${p}.webp" alt="">` : `<span class="hp-em">${p}</span>`;
  const gapH = (s, fill) => s.replace('_', fill ? `<span class="hp-gap ok">${fill}</span>` : '<span class="hp-gap" id="gap">?</span>');
  const HD = () => { const d = (App.D.homo = App.D.homo || {}); d.p = d.p || {}; return d; };
  const bg = () => { SC.garden(App.learnedIds(), { soft: true }); App.highView(); };
  const stars3 = miss => miss <= 0 ? 3 : miss <= 2 ? 2 : 1;
  const starTxt = n => n ? '⭐'.repeat(n) : '';
  const wig = x => { x.classList.remove('wrong'); void x.offsetWidth; x.classList.add('wrong'); };
  const cheer = () => ['Well done!', 'Super!', 'Great job!', 'Excellent!'][Math.floor(Math.random() * 4)] + ' 🎉';

  // ---------------- the English page: the pairs, then the two games ----------------
  function section() {
    const d = HD();
    const tile = (p, i) => { const c = C[i % C.length], s = d.p[p.id];
      return `<div class="world hpt" data-id="${p.id}" style="--c:${c[0]};--l:${c[1]};--d:${c[2]}"><div class="wt"><div class="hp-t">${thumb(p.w[0][1])}${thumb(p.w[1][1])}</div>
        <div class="hp-w">${plain(p.w[0][0])}<i>🔊</i>${plain(p.w[1][0])}</div><div class="hp-st">${s ? `<b class="qw-ok">✓</b> ${starTxt(s)}` : ''}</div></div></div>`; };
    const card = (m, pic, ttl, sub) => { const best = App.D.best['homo_' + m] || 0;
      return `<div class="sc hpg" data-m="${m}">${best ? `<span class="seen">${starTxt(best)}</span>` : ''}<div class="tlc"><img class="tl-img" src="img/${pic}.webp" alt=""></div><div class="nm">${ttl}</div><div class="tln">${sub}</div></div>`; };
    return `<div class="sech"><b>🔊 Sound-alike words</b><span class="tsub">${P.length} pairs</span></div><div class="wgrid">${P.map(tile).join('')}</div>
      <div class="sech"><b>🎮 Sound-alike games</b><span class="tsub">same sound, other word</span></div>
      <div class="sngames">${card('which', 'earth/sea', 'Which spelling?', 'see or sea?')}${card('twins', 'sky/sun', 'Find the twins', 'Tap two that sound the same')}</div>`;
  }
  function bind(root) {
    $$('.hpt', root).forEach(t => App.tap(t, () => { const id = t.dataset.id; Sound.pop(); App.Nav.go(() => lesson(id), 'hplesson'); }));
    $$('.sc.hpg', root).forEach(c => App.tap(c, () => { const m = c.dataset.m; Sound.pop(); App.Nav.go(() => game(m), 'hpgame'); }));
  }

  // a screen: the top bar with 3 steps (a lesson) or a tag (a game), the picture space, the card at the bottom
  function shell(steps) {
    bg();
    const top = steps == null ? '' : `<div class="steps">${[0, 1, 2].map(k => `<span class="${k < steps ? 'done' : k === steps ? 'on' : ''}"></span>`).join('')}</div>`;
    const el = App.screen(`<div class="top">${App.backBtn()}${top || '<div class="grow"></div>'}${App.starChip()}</div>
      <div class="tl-pic" id="pic"></div><div class="bottom"><div class="card hp-card" id="cd"></div></div>`, 'sp-scr hp-scr');
    App.tap($('#back', el), () => App.Nav.back());
    return { el, pic: $('#pic', el), cd: $('#cd', el) };
  }
  // one "Which spelling?" question: the word's picture, its sentence with a gap, the two words of the pair
  function ask(S, p, j, tag, done) {
    const w = p.w[j], o = App.shuffle([0, 1]);
    S.pic.innerHTML = picH(w[1]);
    S.cd.innerHTML = `<span class="sp-tag">${tag}</span><div class="qprompt hp-qp">Which spelling?</div><div class="hp-q">${gapH(w[2])}</div>
      <div class="hp-opts">${o.map(k => `<button class="hp-o" data-k="${k}">${plain(p.w[k][0])}</button>`).join('')}</div>
      <div class="hp-tip" id="tip">💡 Look at the picture!</div>`;
    let first = true, busy = false;
    $$('.hp-o', S.cd).forEach(b => App.tap(b, () => {
      if (busy) return;
      if (+b.dataset.k !== j) { if (first) done.miss(); first = false; Sound.soft(); Speak.no(); App.vib([10, 40, 10]); wig(b); App.toast('Look at the picture again 🙂'); return; }
      busy = true; b.classList.add('right'); Sound.good(); Speak.yes(); App.vib(20); W.celebrate(undefined, 50);
      if (first) { const r = b.getBoundingClientRect(); App.flyStar(r.left + r.width / 2, r.top); }
      $('.hp-q', S.cd).innerHTML = gapH(w[2], marked(w[0]));
      const tp = $('#tip', S.cd); tp.innerHTML = `🔊 ${p.tip}`; tp.classList.add('ok');
      setTimeout(() => S.cd.isConnected && done.next(), 2200);
    }));
  }

  // ---------------- B · learn a pair: both words, then "Which spelling?" for each ----------------
  function lesson(id) {
    const p = PB[id]; let miss = 0;
    const learn = () => {
      const S = shell(0);
      const one = (w, c) => `<div class="hp-one" style="--c:${c[0]};--l:${c[1]};--d:${c[2]}">${isPic(w[1]) ? `<img src="img/${w[1]}.webp" alt="">` : `<div class="hp-emo sm">${w[1]}</div>`}
        <div class="hp-big">${marked(w[0])}</div><div class="hp-s">${gapH(w[2], plain(w[0]))}</div></div>`;
      S.cd.innerHTML = `<div class="hp-head">🔊 Same sound · different word!</div>
        <div class="hp-two">${one(p.w[0], C[0])}<div class="hp-ear">🔊<small>same<br>sound</small></div>${one(p.w[1], C[6])}</div>
        <div class="hp-tip">💡 ${p.tip}</div><div class="hp-go"><button class="btn green" id="go"><span class="bl"><b>Next</b></span><span class="ni">${App.ICON.next}</span></button></div>`;
      App.tap($('#go', S.cd), () => { Sound.pop(); step(1); });
    };
    const step = n => { const S = shell(n); ask(S, p, n - 1, `${plain(p.w[0][0])} · ${plain(p.w[1][0])}`, { miss: () => miss++, next: () => n < 2 ? step(2) : over() }); };
    const over = () => {
      if (!document.getElementById('cd')) return;
      const d = HD(), stars = stars3(miss), best = d.p[id] || 0;
      if (stars > best) { App.addStars(stars - best); d.p[id] = stars; } App.save(); Sound.win(); W.celebrate(undefined, 120);
      const nx = P[P.indexOf(p) + 1];
      const m = App.modal(`<div class="big-praise"><div class="e" style="font-size:30px;font-weight:800">${cheer()}</div>${App.starsRow(stars)}
        <div class="sub" style="color:#2E7D32;font-weight:700"><b>${plain(p.w[0][0])}</b> and <b>${plain(p.w[1][0])}</b> sound the same!</div></div>
        <div class="go-col">${nx ? `<button class="btn green" id="nx"><span class="bl"><b>${plain(nx.w[0][0])} · ${plain(nx.w[1][0])}</b></span><span class="ni">${App.ICON.next}</span></button>` : ''}
        <div class="row"><button class="btn white" id="ag"><span class="bl"><b>Again</b></span></button><button class="btn orange" id="bk"><span class="bi">🔤</span><span class="bl"><b>English</b></span></button></div></div>`);
      App.tap($('#ag', m), () => { App.closeModal(); App.Nav.swap(() => lesson(id), 'hplesson'); });
      if (nx) App.tap($('#nx', m), () => { App.closeModal(); App.Nav.swap(() => lesson(nx.id), 'hplesson'); });
      App.tap($('#bk', m), () => { App.closeModal(); App.Nav.back(); });
    };
    learn();
  }

  // ---------------- C · Which spelling? (6 sentences) and D · Find the twins (2 boards of 4 pairs) ----------------
  function game(mode) {
    let miss = 0;
    const over = (msg) => {
      if (!document.getElementById('cd')) return;
      const stars = stars3(mode === 'twins' ? Math.max(0, miss - 1) : miss), k = 'homo_' + mode, best = App.D.best[k] || 0;
      if (stars > best) { App.addStars(stars - best); App.D.best[k] = stars; } App.save(); Sound.win(); W.celebrate(undefined, 120);
      const m = App.modal(`<div class="big-praise"><div class="e" style="font-size:30px;font-weight:800">${cheer()}</div>${App.starsRow(stars)}<div class="sub" style="color:#2E7D32;font-weight:700">${msg}</div></div>
        <div class="go-col"><div class="row"><button class="btn white" id="ag"><span class="bl"><b>Again</b></span></button><button class="btn orange" id="bk"><span class="bi">🔤</span><span class="bl"><b>English</b></span></button></div></div>`);
      App.tap($('#ag', m), () => { App.closeModal(); App.Nav.swap(() => game(mode), 'hpgame'); });
      App.tap($('#bk', m), () => { App.closeModal(); App.Nav.back(); });
    };
    if (mode === 'which') {
      const list = App.shuffle(P.map(p => p.id)).slice(0, 6).map(id => [PB[id], Math.floor(Math.random() * 2)]);
      let k = 0; const S = shell(null);
      const next = () => { if (k >= list.length) return over('You picked the right spelling!'); const [p, j] = list[k]; k++; ask(S, p, j, `Which spelling? · ${k} of ${list.length}`, { miss: () => miss++, next }); };
      return next();
    }
    // Find the twins: tap one word, then the word that sounds the same
    const boards = (() => { const ids = App.shuffle(P.map(p => p.id)); return [ids.slice(0, 4), ids.slice(4, 8)]; })();
    let b = 0; const S = shell(null);
    const board = () => {
      if (b >= boards.length) return over('You found all the twins!');
      const tiles = App.shuffle(boards[b].flatMap(id => [[id, 0], [id, 1]]));
      S.pic.innerHTML = '';
      S.cd.innerHTML = `<span class="sp-tag">Find the twins · ${b + 1} of ${boards.length}</span><div class="qprompt hp-qp">Find the twins! 🔊<small>Tap two words that sound the same.</small></div>
        <div class="hp-grid">${tiles.map(([id, j], i) => `<button class="hp-tile" data-i="${i}">${thumb(PB[id].w[j][1])}<b>${plain(PB[id].w[j][0])}</b></button>`).join('')}</div>
        <div class="hp-tip" id="tip">💡 Which two sound the same?</div>`;
      const el = $$('.hp-tile', S.cd); let sel = null, found = 0, busy = false;
      el.forEach(t => App.tap(t, () => {
        if (busy || t.classList.contains('ok')) return;
        if (sel === t) { t.classList.remove('sel'); sel = null; return; }
        if (!sel) { sel = t; t.classList.add('sel'); Sound.pop(); return; }
        const a = tiles[+sel.dataset.i], c = tiles[+t.dataset.i];
        if (a[0] === c[0]) {
          const p = PB[a[0]]; [sel, t].forEach(x => { x.classList.remove('sel'); x.classList.add('ok'); }); sel = null; found++;
          Sound.good(); Speak.yes(); App.vib(20); W.celebrate(undefined, 50);
          const r = t.getBoundingClientRect(); App.flyStar(r.left + r.width / 2, r.top);
          const tp = $('#tip', S.cd); tp.innerHTML = `✅ <b>${plain(p.w[0][0])}</b> and <b>${plain(p.w[1][0])}</b> sound the same! ${p.tip}`; tp.classList.add('ok');
          if (found === 4) { busy = true; setTimeout(() => { if (!S.cd.isConnected) return; b++; board(); }, 2000); }
        } else { miss++; Sound.soft(); Speak.no(); App.vib([10, 40, 10]); wig(sel); wig(t); sel.classList.remove('sel'); sel = null; App.toast('Those two don’t sound the same 🙂'); }
      }));
    };
    board();
  }
  return { section, bind, lesson, game, P };
})();
