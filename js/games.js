// Kalimaat games: 5 tap/drag games and 3 Three.js games. Only learned words are used as targets.
const Games = (() => {
  const { T, E, P, M, B, G, mesh, V } = W;
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  // 🗣️ Say it after a right answer (25 Nov) was removed 5 Dec at the parent's request: Speak.say() now goes on at once.
  // Not in the games with several answers on one board (picture match, pairs, bloom, memory, Same in Arabic) or the moving 3D games.
  const strip2 = s => (s || '').replace(/[\[\]]/g, '');
  const sayO = w => ({ lang: 'ar', ar: w.ar, en: App.arOnly() ? '' : strip2(w.en), ur: App.arOnly() || App.noUrdu() ? '' : strip2(w.ur), pic: SC.thumb(w.id) });
  const thenSay = (o, fn) => () => { if (!document.getElementById('gw')) return; Speak.say(o, () => document.getElementById('gw') && fn()); };
  const LIST = [
    { id: 'picture', en: 'Picture match', ur: 'تصویر ملاؤ', emoji: '🖼️', min: 2, c: ['#FAEEDA', '#EF9F27', '#412402'] },
    { id: 'pairs', en: 'Join the pairs', ur: 'جوڑے ملاؤ', emoji: '🔗', min: 3, c: ['#E6F1FB', '#378ADD', '#042C53'] },
    { id: 'bloom', en: 'Make it bloom', ur: 'پھول کھلاؤ', emoji: '🌸', min: 2, c: ['#FBEAF0', '#D4537E', '#4B1528'], open: () => !App.arOnly() && pool().length >= 2 },
    { id: 'memory', en: 'Memory flowers', ur: 'یاد کے پھول', emoji: '🃏', min: 3, c: ['#EEEDFE', '#7F77DD', '#26215C'] },
    { id: 'catch', en: 'Catch the word', ur: 'لفظ پکڑو', emoji: '🧺', min: 3, c: ['#EAF3DE', '#639922', '#173404'], three: true },
    { id: 'bubbles', en: 'Bubble pop', ur: 'بلبلے پھوڑو', emoji: '🫧', min: 3, c: ['#E1F5EE', '#1D9E75', '#04342C'], three: true },
    { id: 'ayah', en: 'Complete the ayah', ur: 'آیت مکمل کرو', emoji: '📖', min: 2, c: ['#E6F1FB', '#185FA5', '#042C53'] },
    { id: 'river', en: 'River hop', ur: 'دریا پار کرو', emoji: '🪨', min: 3, c: ['#FAECE7', '#D85A30', '#4A1B0C'], three: true },
    { id: 'build', en: 'Build the sentence', ur: 'جملہ جوڑو', emoji: '🧩', min: 1, c: ['#D9F6EA', '#0F8A63', '#06402D'], sent: true },
    { id: 'fill', en: 'Complete the sentence', ur: 'جملہ مکمل کرو', emoji: '✏️', min: 2, c: ['#FFF4D6', '#E0A100', '#4A3500'], fillg: true },
    // six more games (16 Nov), chosen by the parent from picture ideas; each opens once its words are learned
    { id: 'shop', en: 'Little shop', ur: 'چھوٹی دکان', emoji: '🛒', c: ['#FFE9D6', '#E8772E', '#4A2205'], open: () => shopPool().length >= 3 },
    { id: 'place', en: 'Put it there', ur: 'وہاں رکھو', emoji: '📍', c: ['#E3F6EE', '#1D9E75', '#04342C'], open: () => placePool().length >= 2 },
    { id: 'reply', en: 'Answer back', ur: 'جواب دو', emoji: '💬', c: ['#E1EEFC', '#378ADD', '#042C53'], open: () => replyItems().length >= 2 && talkLearned().length >= 3 },
    { id: 'paint', en: 'Paint it', ur: 'رنگ بھرو', emoji: '🎨', c: ['#FCE6EE', '#D4537E', '#4B1528'], open: () => paintPool().length >= 2 },
    { id: 'count', en: 'Count with me', ur: 'گنتی کرو', emoji: '🔢', c: ['#DDF3F6', '#0097A7', '#00353B'], open: () => countNums().length >= 2 && countPics().length >= 1 },
    { id: 'odd', en: 'Which one is different?', ur: 'کون سا الگ ہے؟', emoji: '🔍', c: ['#EEF6E2', '#7CB342', '#2E4A12'], open: () => !!oddRound() },
    // English corner games (16 Nov): English only; the second joins the English words to the Arabic ones
    { id: 'enfit', en: 'This, that, these, those?', ur: '', emoji: '🔤', c: ['#FFF1E4', '#E8772E', '#4A1B04'], open: () => enLearned().length >= 2 },
    { id: 'bridge', en: 'Same in Arabic!', ur: '', emoji: '🔗', c: ['#E6F4E1', '#3E8E2F', '#173B11'], open: () => enLearned().length >= 2 && bridgeSets().length > 0 }
  ];
  const BY = {}; LIST.forEach(g => BY[g.id] = g);
  // 7 Dec, everything open for testing (App.unlocked()): a game his learned words can't fill yet is played with all the app's words
  // (useAll is set when such a game starts); a game he can already play keeps his learned words.
  let useAll = false;
  // 11 Dec: numbers 11-100 have their own games (js/num100.js), so the word games leave them out
  const noN = w => w && WORLDS[w.w].id !== 'num100';
  const LW = () => (useAll ? WORDS.slice() : App.learnedWords()).filter(noN);
  const LI = () => (useAll ? WORDS.map(w => w.id) : App.learnedIds()).filter(id => noN(WORD[id]));
  // Level 2 sentences are too long for these games. 🗺️ A word game opened by the journey (2 Dec) uses the words of its level and the one before.
  const pool = () => { const all = LW().filter(w => !w.parts), f = typeof Journey !== 'undefined' ? Journey.focus() : null;
    if (f) { const fw = all.filter(w => f.has(w.id)); if (fw.length >= 4) return fw; } return all; };
  // Sentences for Build the sentence. They don't have to be from the Quran (the parent, 16 Nov: "I only need that kid learn Arabic"):
  // Level 2 sentences, where-word sentences, Say-it sentences, everyday phrases and the everyday sentence bank (SENTS), once their words are learned
  const strip = s => String(s || '').replace(/[\[\]]/g, '');
  const words = s => strip(s).split(/\s+/).filter(Boolean);
  const learnedSet = () => { const o = {}; LI().forEach(id => o[id] = 1); return o; };
  function sentPool() {
    const L = LW(), has = learnedSet(), out = [], seen = {};
    const add = (s, kind) => { const k = s.parts.map(p => p.ar).join(' '); if (s.parts.length < 2 || seen[k]) return; seen[k] = 1; s.kind = kind; out.push(s); };
    L.forEach(w => {
      if (w.parts) add(w, 'l2');
      else if (w.sent) add({ id: w.id, parts: w.sent.parts.map(ar => ({ ar })), ur: w.sent.ur, en: w.sent.en }, 'where');
      if (w.say) add({ id: w.id, parts: words(w.say.ar).map(ar => ({ ar })), ur: w.say.ur, en: w.say.en }, 'say');
      else if (!w.parts && words(w.ar).length >= 2) add({ id: w.id, parts: words(w.ar).map(ar => ({ ar })), ur: w.ur, en: w.en }, 'phrase');
    });
    (typeof SENTS !== 'undefined' ? SENTS : []).forEach(s => { if (s.need.every(id => has[id])) add({ id: s.id, parts: s.parts.map(ar => ({ ar })), ur: s.ur, en: s.en, tip: s.tip }, 'bank'); });
    return out;
  }
  // Complete the sentence: one word is missing; the picture shows which one. Say-it sentences of picture words, where-word sentences, and the sentence bank.
  function fillPool() {
    const L = LW(), has = learnedSet(), groups = { say: [], where: [], bank: [] };
    const isCol = w => WORLDS[w.w].id === 'colors';
    const sayW = WORDS.filter(w => w.say && WORLDS[w.w].sec === 'p' && /^\[[^\]\s]+\]$/.test(w.say.ar.split(/\s+/).find(p => p.includes('[')) || ''));
    L.filter(w => sayW.includes(w)).forEach(w => {
      const ps = w.say.ar.split(/\s+/), b = ps.findIndex(p => p.includes('[')), ans = strip(ps[b]);
      const same = sayW.filter(x => x !== w && isCol(x) === isCol(w) && (isCol(w) || x.say.ar.split(/\s+/)[0] === ps[0]));
      let a = distinct(same.filter(x => has[x.id]), 4, [w]); if (a.length < 4) a = distinct(same, 4, a);
      if (a.length < 3) return;
      groups.say.push({ parts: ps.map(strip), b, ans, alt: a.slice(1).map(x => x.ar), pic: w.id, ur: w.say.ur, en: w.say.en });
    });
    const WH = WORDS.filter(x => x.sent), clash = { ala: 'fawq', fawq: 'ala' };
    L.filter(w => w.sent).forEach(w => { const s = w.sent, ans = s.parts[s.k];
      const others = WH.filter(x => x !== w && clash[w.id] !== x.id).sort((x, y) => (has[y.id] ? 1 : 0) - (has[x.id] ? 1 : 0) || Math.random() - 0.5).map(x => x.sent.parts[x.sent.k]).filter((v, i, arr) => v !== ans && arr.indexOf(v) === i);
      if (others.length >= 2) groups.where.push({ parts: s.parts, b: s.k, ans, alt: shuffle(others.slice(0, 4)).slice(0, 3), pic: w.id, ur: s.ur, en: s.en }); });
    (typeof SENTS !== 'undefined' ? SENTS : []).forEach(s => { if (s.b != null && s.need.every(id => has[id])) groups.bank.push({ parts: s.parts, b: s.b, ans: s.parts[s.b], alt: s.alt, pic: s.pic, ur: s.ur, en: s.en, tip: s.tip }); });
    return groups;
  }
  const EG = typeof ENGLISH !== 'undefined' ? ENGLISH : { lessons: [], bridge: [] };
  const enLearned = () => EG.lessons.filter(l => useAll || (App.D.eng && App.D.eng[l.id]));
  const bridgeSets = () => { const has = learnedSet(); return EG.bridge.map(s => s.filter(p => has[p[1]])).filter(s => s.length >= 3); };
  const fillCount = () => { const g = fillPool(); return g.say.length + g.where.length + g.bank.length; };
  const gameOpen0 = g => g.open ? g.open() : g.sent ? sentPool().length >= g.min : g.fillg ? fillCount() >= g.min : pool().length >= g.min;
  const gameOpen = g => { const u = useAll; useAll = false; try { return gameOpen0(g); } finally { useAll = u; } }; // with his own learned words
  // ----- pools for the six new games -----
  const GD = typeof GAMEDATA !== 'undefined' ? GAMEDATA : { shop: {}, paint: [], place: [], reply: { pairs: [], situ: {}, groups: [] } };
  const shopPool = () => LW().filter(w => GD.shop[w.id]);
  const placePool = () => { const has = learnedSet(); return GD.place.filter(p => p.need.every(id => has[id])); };
  const talkLearned = () => LW().filter(w => WORLDS[w.w].id === 'talk');
  function replyItems() { const has = learnedSet(), R = GD.reply, out = [];
    R.pairs.forEach(p => { if (has[p.a] && has[p.b]) out.push({ kind: 'pair', p, ans: p.b }); });
    Object.keys(R.situ).forEach(id => { if (has[id]) out.push({ kind: 'situ', id, ans: id }); });
    return out; }
  const grpOf = id => GD.reply.groups.find(gr => gr.includes(id)) || [id];
  const paintPool = () => { const has = learnedSet(); return GD.paint.filter(p => has[p.w] && has[p.c]); };
  const countNums = () => LW().filter(w => WORLDS[w.w].id === 'numbers');
  const NOCOUNT = { anam: 1, dabba: 1, ibil: 1, bayd: 1, tamr: 1, zaytun: 1, tin: 1, laban: 1, aqlam: 1, hut: 1 }; // pictures that already show several things
  const countPics = () => LW().filter(w => ['fruits', 'animals', 'birds', 'things', 'food', 'bugs'].includes(WORLDS[w.w].id) && !NOCOUNT[w.id] && SC.hasPhoto(w.id));
  // Which one is different: three from one world and one from a clearly different kind (fruits and food count as one kind, and so on)
  const SUP = { fruits: 'food', food: 'food', plants: 'food', animals: 'animal', birds: 'animal', bugs: 'animal', family: 'people', body: 'people', home: 'obj', things: 'obj', places: 'obj', colors: 'color', sky: 'nature', earth: 'nature' };
  function oddRound(avoid) {
    const pics = LW().filter(w => SUP[WORLDS[w.w].id] && SC.hasPhoto(w.id)); /* only the parent's real pictures, so every picture is clear */ const byW = {};
    pics.forEach(w => (byW[w.w] = byW[w.w] || []).push(w));
    const mains = shuffle(Object.keys(byW).filter(k => distinct(byW[k], 3).length >= 3 && pics.some(o => SUP[WORLDS[o.w].id] !== SUP[WORLDS[k].id])));
    if (!mains.length) return null;
    // six pictures (five of one kind and one different) when a world has five learned pictures, otherwise four
    const five = mains.filter(k => distinct(byW[k], 5).length >= 5), k = five.find(x => x !== avoid) || mains.find(x => x !== avoid) || mains[0];
    const same = distinct(byW[k], 5), odd = shuffle(pics.filter(o => SUP[WORLDS[o.w].id] !== SUP[WORLDS[k].id]))[0];
    return { wi: +k, same: same.slice(0, same.length >= 5 ? 5 : 3), odd };
  }
  const shuffle = App.shuffle, distinct = App.pickDistinct;
  const starsFor = (miss, a = 1, b = 3) => miss <= a ? 3 : miss <= b ? 2 : 1;
  const meaningHTML = w => `<span class="mean"><span class="e">${w.en}</span><span class="u">${w.ur}</span></span>`;
  const sayMeaning = () => {}, sayAr = () => {};
  const targetHTML = w => `<div class="tgt"><img src="${SC.thumb(w.id)}" alt="">${meaningHTML(w)}</div>`;
  function bg2d() { SC.garden(App.learnedIds(), {}); W.setShift(0); W.camTo(V(0, 10, 14), V(0, 0, -2), 1.2, 0.3); }

  function hub() {
    bg2d(); const n = pool().length; const D = App.D;
    const el = App.screen(`<div class="top"><button class="rbtn" id="back">${App.ICON.back}</button><div class="chip title-chip">🎮 Games<span class="urx"> · <span class="ur" style="font-size:13px">کھیل</span></span></div><div class="grow"></div>${App.starChip()}</div>
      <div class="cards">${LIST.map(g => { const open = gameOpen(g) || App.unlocked(); const best = D.best[g.id] || 0;
        return `<div class="sc ${open ? '' : 'lock'}" data-id="${g.id}" style="background:${g.c[0]};border-color:${g.c[1]};color:${g.c[2]}">${best ? `<span class="seen">${'⭐'.repeat(best)}</span>` : ''}<div class="em">${g.emoji}</div><div class="nm">${g.en}</div><div class="ur">${g.ur}</div>${open ? (g.three ? '<div class="lockmsg">✨ 3D</div>' : '') : `<div class="lockmsg">🔒 ${g.sent || g.fillg || g.open ? 'Learn more words' : `Learn ${g.min - n} more word${g.min - n > 1 ? 's' : ''}`}</div>`}</div>`; }).join('')}${typeof Maths !== 'undefined' ? `<div class="sech mxsech"><b>🧮 Maths games</b><span class="ur">ریاضی کے کھیل</span></div>${Maths.cards()}` : ''}${typeof Science !== 'undefined' ? `<div class="sech mxsech"><b>🔬 Science games</b><span class="ur">سائنس کے کھیل</span></div>${Science.cards()}` : ''}</div>`);
    App.tap($('#back', el), () => App.Nav.back());
    $$('.sc.mg', el).forEach(c => App.tap(c, () => { const id = c.dataset.id; App.Nav.go(() => Maths.game(id), 'mgame'); }));
    if (typeof Science !== 'undefined') Science.bindGames(el);
    $$('.sc:not(.mg):not(.sg):not(.qwc)', el).forEach(c => App.tap(c, () => { const g = BY[c.dataset.id]; if (gameOpen(g) || App.unlocked()) App.Nav.go(() => start(g.id), 'game'); else { Sound.soft(); App.toast(g.id === 'bloom' && App.arOnly() ? 'This game needs the meanings: Parent corner ⚙ → Languages 🌱' : 'Learn more words to open this game 🌱'); } }));
  }
  function start(id) { const g = BY[id]; useAll = false; useAll = !!g && App.unlocked() && !gameOpen(g); ({ picture, pairs, bloom, memory, catchGame, bubbles, ayah, river, build, fill, shop, place, reply, paint, count, odd, enfit, bridge })[id === 'catch' ? 'catchGame' : id](g); }

  // ---------- Build the sentence: tap the words of a learned sentence in order ----------
  function build(g) {
    bg2d(); const { area } = App.gameShell(g); let round = 0, miss = 0;
    // two longer sentences and one short one (اَلْفِيْلُ كَبِيْرٌ), then fill up with whatever is learned
    const all = shuffle(sentPool()), long = all.filter(s => s.parts.length >= 3), short = all.filter(s => s.parts.length < 3);
    const pick = long.slice(0, 3).concat(short.slice(0, 2)); const list = shuffle(pick.concat(all.filter(s => !pick.includes(s))).slice(0, 5)); const ROUNDS = list.length;
    function next() {
      if (round >= ROUNDS) return App.gameOver(g, starsFor(miss));
      const w = list[round++], parts = w.parts; let k = 0;
      let order = shuffle(parts.map((p, i) => i)); if (order.every((v, i) => v === i)) order = order.reverse();
      area.innerHTML = `<div class="gpanel scard${parts.length > 3 ? ' n4' : ''}"><div class="qprompt">Put the words in order<span class="ur">الفاظ کو صحیح ترتیب میں رکھو</span></div>
        <div class="bmean mn"><span class="ur">${App.hl(w.ur)}</span><div class="e">${App.hl(w.en)}</div></div>
        <div class="bslots">${parts.map((p, i) => `<div class="bslot" data-i="${i}"></div>`).join('')}</div>
        <div class="btiles">${order.map(i => `<div class="btile" data-i="${i}"><span class="ar">${parts[i].ar}</span></div>`).join('')}</div>
        <div class="hint">Round ${round} of ${ROUNDS}</div></div>`;
      $$('.btile', area).forEach(t => App.tap(t, () => {
        if (t.classList.contains('used') || k >= parts.length) return;
        if (parts[+t.dataset.i].ar === parts[k].ar) {
          const sl = $$('.bslot', area)[k]; sl.innerHTML = `<span class="ar">${parts[k].ar}</span>`; sl.classList.add('ok'); t.classList.add('used'); k++; Sound.good(); App.vib(15);
          if (k === parts.length) { W.celebrate(undefined, 70); const r = $('.bslots', area).getBoundingClientRect(); App.flyStar(r.left + r.width / 2, r.top, '✓'); if (w.tip) { const tp = document.createElement('div'); tp.className = 'btip'; tp.innerHTML = `${App.arw(w.tip.en)}<span class="ur">${App.arw(w.tip.ur)}</span>`; $('.bslots', area).after(tp); } Speak.yes(); setTimeout(thenSay({ lang: 'ar', ar: parts.map(p => p.ar).join(' '), en: App.arOnly() ? '' : strip2(w.en) }, next), w.tip ? 3000 : 1600); }
        } else { miss++; Sound.soft(); Speak.no(); App.vib([10, 40, 10]); t.classList.remove('wig'); void t.offsetWidth; t.classList.add('wig'); }
      }));
    }
    next();
  }

  // ---------- Complete the sentence: the picture shows the missing word ----------
  function fill(g) {
    bg2d(); const { area } = App.gameShell(g); const G0 = fillPool(); let ri = 0, miss = 0;
    const q = [shuffle(G0.bank), shuffle(G0.say), shuffle(G0.where)], list = []; // take turns between the kinds, so every round is different
    for (let k = 0; list.length < 7 && q.some(x => x.length); k++) { const x = q[k % 3]; if (x.length) list.push(x.shift()); }
    function next() {
      if (ri >= list.length) return App.gameOver(g, starsFor(miss));
      const it = list[ri++], opts = shuffle([it.ans, ...it.alt.slice(0, 3)]);
      const sent = it.parts.map((p, i) => i === it.b ? '<span class="gap" id="gap">؟</span>' : p).join(' ');
      area.innerHTML = `<div class="gpanel" style="margin-top:auto"><div class="qprompt">Which word is missing?<span class="ur">کون سا لفظ غائب ہے؟</span></div>
        <div class="fillbox"><img class="fpic" src="${SC.thumb(it.pic)}" alt=""><div class="fsent ar">${sent}</div>
        <div class="fmean mn" id="fm"><span class="ur">${App.hl(it.ur)}</span><span class="e">${App.hl(it.en)}</span>${it.tip ? `<span class="ftip">${App.arw(it.tip.en)}<span class="ur">${App.arw(it.tip.ur)}</span></span>` : ''}</div></div>
        <div class="opts${opts.length === 4 ? ' g2' : ''}" style="margin-top:12px">${opts.map(o => `<div class="opt ar" data-v="${o}">${o}</div>`).join('')}</div><div class="hint">Sentence ${ri} of ${list.length}</div></div>`;
      App.fitIn(area, '.opts .opt', 16, true);
      let first = true;
      $$('.opt', area).forEach(o => App.tap(o, () => {
        if (o.dataset.v === it.ans) { o.classList.add('right'); const gp = $('#gap', area); gp.textContent = it.ans; gp.classList.add('ok'); $('#fm', area).classList.add('on'); Sound.good(); Speak.yes(); App.vib(20); W.celebrate(undefined, 60); $$('.opt', area).forEach(x => x.style.pointerEvents = 'none'); setTimeout(thenSay({ lang: 'ar', ar: $('.fsent', area).textContent.trim(), en: App.arOnly() ? '' : strip2(it.en) }, next), it.tip ? 3200 : 2300); }
        else { if (first) miss++; first = false; o.classList.remove('wrong'); void o.offsetWidth; o.classList.add('wrong'); Sound.soft(); Speak.no(); }
      }));
    }
    next();
  }

  // ================= LITTLE SHOP: a customer asks in Arabic; give the right thing, then answer شُكْرًا =================
  function shop(g) {
    bg2d(); const { area } = App.gameShell(g); const items = shopPool(), has = learnedSet(); let round = 0, miss = 0, coins = 0;
    const list = shuffle(items).slice(0, Math.min(6, items.length)), who = shuffle(['ab', 'walad', 'umm', 'bint']);
    const thx = has.t_shukran && has.t_afwan; // the thank-you step needs both phrases learned
    function next() {
      if (round >= list.length) return App.gameOver(g, starsFor(miss), `🪙 ${coins}`);
      const w = list[round], d = GD.shop[w.id], cust = who[round % 4]; round++;
      const shelf = shuffle(distinct(items, Math.min(6, items.length), [w])), rows = shelf.length > 4 ? [shelf.slice(0, 3), shelf.slice(3)] : [shelf];
      // a little shop: striped awning, the customer behind the counter with a speech bubble, and shelves with six things
      area.innerHTML = `<div class="gpanel shopp" style="margin-top:auto"><div class="awn"></div>
        <div class="qprompt">Give the customer what they ask for<span class="ur">گاہک کو وہی دو جو وہ مانگے</span></div>
        <div class="bubrow"><div class="bub ar" id="bub"><span class="nw">${GD.shopAsk.pre} ${d.acc}</span> <span class="nw">${GD.shopAsk.post}</span></div></div>
        <div class="shopq"><img class="cust" src="${SC.thumb(cust)}" alt=""><div class="drop" id="bk"></div></div><div class="counter"></div>
        <div class="gmean mn" id="sm"><span class="ur">مہربانی کر کے مجھے ${w.ur} دیجیے</span><span class="e">Please give me ${d.en}</span></div>
        <div class="shelf" id="sh">${rows.map(r => `<div class="srow">${r.map(x => `<div class="sitem" data-id="${x.id}"><img src="${SC.thumb(x.id)}" alt=""></div>`).join('')}</div>`).join('')}</div>
        <div class="sfoot"><div class="coins" id="cn">🪙 ${coins}</div><div class="hint">Customer ${round} of ${list.length}</div></div></div>`;
      let done = false;
      $$('.sitem', area).forEach(el => App.tap(el, () => {
        if (done) return;
        if (el.dataset.id !== w.id) { miss++; Sound.soft(); Speak.no(); App.vib([10, 30, 10]); el.classList.remove('wig'); void el.offsetWidth; el.classList.add('wig'); const b = $('#bub', area); b.classList.remove('wig'); void b.offsetWidth; b.classList.add('wig'); return; }
        done = true; Sound.good(); Speak.yes(); App.vib(20); const im = $('img', el), r = im.getBoundingClientRect(), bk = $('#bk', area).getBoundingClientRect();
        const fly = im.cloneNode(); fly.className = 'flyit'; Object.assign(fly.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' }); document.body.appendChild(fly);
        el.classList.add('gone'); requestAnimationFrame(() => requestAnimationFrame(() => { fly.style.transform = `translate(${bk.left + bk.width / 2 - r.left - r.width / 2}px, ${bk.bottom - r.bottom}px)`; }));
        setTimeout(() => { fly.remove(); $('#bk', area).innerHTML = `<img src="${SC.thumb(w.id)}" alt="">`; }, 760); coins++; $('#cn', area).textContent = '🪙 ' + coins; $('#sm', area).classList.add('on'); W.celebrate(undefined, 50);
        if (!thx) return setTimeout(thenSay(sayO(w), next), 2000);
        setTimeout(() => { // the customer says شُكْرًا; the child answers
          const b = $('#bub', area); b.textContent = WORD.t_shukran.ar; b.classList.add('thx');
          $('#sm', area).innerHTML = `<span class="ur">شکریہ</span><span class="e">Thank you · What do you say back?</span>`;
          const others = distinct(talkLearned().filter(x => !grpOf('t_afwan').includes(x.id)), 3, []).concat(distinct(WORDS.filter(x => WORLDS[x.w].id === 'talk' && !grpOf('t_afwan').includes(x.id)), 3, [])).filter((x, i, a) => a.indexOf(x) === i).slice(0, 3);
          const opts = shuffle([WORD.t_afwan, ...others]);
          $('#sh', area).outerHTML = `<div class="opts col" id="sh">${opts.map(o => `<div class="opt" data-id="${o.id}"><span class="ar">${o.ar}</span></div>`).join('')}</div>`;
          let first = true;
          $$('.opt', area).forEach(o => App.tap(o, () => {
            if (o.dataset.id === 't_afwan') { o.classList.add('right'); Sound.good(); Speak.yes(); coins++; $('#cn', area).textContent = '🪙 ' + coins; $('#sm', area).innerHTML = `<span class="ur">کوئی بات نہیں</span><span class="e">You are welcome</span>`; W.celebrate(undefined, 60); $$('.opt', area).forEach(x => x.style.pointerEvents = 'none'); setTimeout(next, 1700); }
            else { if (first) miss++; first = false; o.classList.remove('wrong'); void o.offsetWidth; o.classList.add('wrong'); Sound.soft(); Speak.no(); }
          }));
        }, 1400);
      }));
    }
    next();
  }

  // ================= PUT IT THERE: read the sentence, then put the thing on / under the table or in the bag =================
  const STAGE = { w: 320, h: 300, tray: [160, 292], at: { on: [106, 137, 3], under: [96, 232, 3], in: [250, 126, 1] },
    zones: { on: [40, 58, 140, 86], under: [22, 166, 148, 76], in: [194, 64, 124, 176] },
    size: { kura: [44, 44], qitta: [44, 58], kitab: [36, 52], qalam: [60, 28] } };
  function place(g) {
    bg2d(); const { area } = App.gameShell(g); const all = placePool(); let round = 0, miss = 0;
    const list = shuffle(all).slice(0, Math.min(6, all.length));
    function next() {
      if (round >= list.length) return App.gameOver(g, starsFor(miss));
      const p = list[round++], [mw, mh] = STAGE.size[p.m];
      area.innerHTML = `<div class="gpanel" style="margin-top:auto"><div class="qprompt">Make it true!<span class="ur">ایسا کر کے دکھاؤ</span></div>
        <div class="psent ar">${p.ar}</div><div class="gmean mn" id="pm"><span class="ur">${p.ur}</span><span class="e">${p.en}</span></div>
        <div class="stagew" id="sw"><div class="stage" id="st">
          <div class="pfloor"></div><img class="ptable" src="${SC.thumb('tawila')}" alt=""><img class="pbag" src="${SC.thumb('haqiba')}" alt="">
          ${Object.keys(STAGE.zones).map(z => { const [x, y, w, h] = STAGE.zones[z]; return `<div class="pzone" data-z="${z}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></div>`; }).join('')}
          <div class="ptray"></div><img class="mover" id="mv" src="${SC.thumb(p.m)}" alt="" style="width:${mw}px;height:${mh}px">
        </div></div><div class="hint">${round} / ${list.length} · Drag it, or tap the place<span class="urx"> · <span class="ur">کھینچو یا جگہ پر ٹیپ کرو</span></span></div></div>`;
      const sw = $('#sw', area), st = $('#st', area), mv = $('#mv', area);
      const k = Math.min(1.15, sw.clientWidth / STAGE.w); st.style.transform = `scale(${k})`; sw.style.height = STAGE.h * k + 'px';
      const put = (x, y, z, anim) => { mv.style.transition = anim ? 'left .45s ease, top .45s ease' : 'none'; mv.style.left = x - mw / 2 + 'px'; mv.style.top = y - mh + 'px'; if (z) mv.style.zIndex = z; };
      put(...STAGE.tray, 6, false);
      const toStage = e => { const r = st.getBoundingClientRect(); return [(e.clientX - r.left) / k, (e.clientY - r.top) / k]; };
      const zoneAt = (x, y) => Object.keys(STAGE.zones).find(z => { const [zx, zy, w, h] = STAGE.zones[z]; return x >= zx && x <= zx + w && y >= zy && y <= zy + h; });
      let done = false;
      const choose = z => {
        if (done) return;
        if (z === p.z) { done = true; const [x, y, zi] = STAGE.at[z]; put(x, y, zi, true); Sound.good(); Speak.yes(); App.vib(20); $('#pm', area).classList.add('on'); setTimeout(() => W.celebrate(undefined, 60), 350); setTimeout(thenSay({ lang: 'ar', ar: strip2(p.ar), en: App.arOnly() ? '' : strip2(p.en) }, next), 2400); }
        else { miss++; Sound.soft(); Speak.no(); App.vib([10, 30, 10]); const zd = $(`.pzone[data-z="${z}"]`, area); if (zd) { zd.classList.remove('bad'); void zd.offsetWidth; zd.classList.add('bad'); } put(...STAGE.tray, 6, true); }
      };
      st.addEventListener('pointerdown', e => {
        if (done) return; e.preventDefault();
        if (e.target !== mv) { const [x, y] = toStage(e), z = zoneAt(x, y); if (z) choose(z); return; }
        Sound.tap(); st.classList.add('drag'); mv.style.zIndex = 6;
        const mvF = ev => { const [x, y] = toStage(ev); put(x, y + mh / 2, 0, false); };
        const up = ev => { window.removeEventListener('pointermove', mvF); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); st.classList.remove('drag');
          const [x, y] = toStage(ev), z = zoneAt(x, y); if (z) choose(z); else put(...STAGE.tray, 6, true); };
        window.addEventListener('pointermove', mvF); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      });
    }
    next();
  }

  // ================= ANSWER BACK: reply to Abbu, or say the right phrase for the moment =================
  // the moment's picture must not show the answer: the parent's "Thank you" picture for شُكْرًا; pictures whose bubble has the
  // Arabic answer (اَلسَّلَامُ عَلَيْكُمْ …) show the drawn scene until an English one comes (2 Dec)
  const BUBBLE_AR = { t_salam: 1, t_wasalam: 1, t_shukran: 1, t_afwan: 1 };
  const sitPic = id => SC.hasPhoto('sit_' + id) ? SC.thumb('sit_' + id) : SC.thumb(id, BUBBLE_AR[id] || (SC.bubble && SC.bubble(id)) ? { scene: true } : null);
  function reply(g) {
    bg2d(); const { area } = App.gameShell(g); const items = shuffle(replyItems()); let round = 0, miss = 0;
    const pairs = items.filter(i => i.kind === 'pair'), situ = items.filter(i => i.kind === 'situ');
    const list = []; while (list.length < 6 && (pairs.length || situ.length)) { const q = list.length % 2 ? situ : pairs; list.push((q.length ? q : (q === pairs ? situ : pairs)).shift()); }
    function next() {
      if (round >= list.length) return App.gameOver(g, starsFor(miss));
      const it = list[round++], ans = WORD[it.ans], ban = grpOf(it.ans).concat(it.kind === 'pair' ? [it.p.a] : []);
      let others = distinct(talkLearned().filter(x => !ban.includes(x.id)), 3, []); if (others.length < 3) others = others.concat(distinct(WORDS.filter(x => WORLDS[x.w].id === 'talk' && !ban.includes(x.id) && !others.includes(x)), 3 - others.length, []));
      const opts = shuffle([ans, ...others.slice(0, 3)]);
      const top = it.kind === 'pair'
        ? `<div class="qprompt">What do you say back?<span class="ur">تم جواب میں کیا کہو گے؟</span></div>
           <div class="talkq"><div class="tp"><div class="bub ar">${WORD[it.p.a].ar}</div><img src="${SC.thumb('ab')}" alt=""></div><div class="tp"><div class="bub ar me" id="mine">؟</div><img src="${SC.thumb('walad')}" alt=""></div></div>
           <div class="tctx mn">${it.p.en}<span class="urx"> · <span class="ur">${it.p.ur}</span></span></div>`
        : `<div class="qprompt">What do you say?<span class="ur">تم کیا کہو گے؟</span></div>
           <img class="sitp" src="${sitPic(it.id)}" alt=""><div class="tctx big mn">${GD.reply.situ[it.id][0]}<span class="ur">${GD.reply.situ[it.id][1]}</span></div>`;
      area.innerHTML = `<div class="gpanel" style="margin-top:auto">${top}<div class="opts col" style="margin-top:8px">${opts.map(o => `<div class="opt" data-id="${o.id}"><span class="ar">${o.ar}</span></div>`).join('')}</div>
        <div class="gmean mn" id="rm"><span class="ur">${ans.ur}</span><span class="e">${ans.en}</span></div><div class="hint">${round} / ${list.length}</div></div>`;
      let first = true;
      $$('.opt', area).forEach(o => App.tap(o, () => {
        if (o.dataset.id === it.ans) { o.classList.add('right'); const m = $('#mine', area); if (m) { m.textContent = ans.ar; m.classList.add('ok'); } $('#rm', area).classList.add('on'); Sound.good(); Speak.yes(); App.vib(20); W.celebrate(undefined, 60); $$('.opt', area).forEach(x => x.style.pointerEvents = 'none'); setTimeout(thenSay(sayO(ans), next), 2200); }
        else { if (first) miss++; first = false; o.classList.remove('wrong'); void o.offsetWidth; o.classList.add('wrong'); Sound.soft(); Speak.no(); }
      }));
    }
    next();
  }

  // ================= PAINT IT: read the colour sentence, tap the right paint, the grey picture fills with colour =================
  const COLCLASH = { ahmar: ['wardi', 'burtuqali'], wardi: ['ahmar'], asfar: ['burtuqali'], burtuqali: ['asfar', 'ahmar'], aswad: ['ramadi'], ramadi: ['aswad', 'abyad'], abyad: ['ramadi'] };
  function paint(g) {
    bg2d(); const { area } = App.gameShell(g); const all = paintPool(), has = learnedSet(); let round = 0, miss = 0;
    const list = shuffle(all).slice(0, Math.min(6, all.length)), cols = WORDS.filter(w => WORLDS[w.w].id === 'colors');
    function next() {
      if (round >= list.length) return App.gameOver(g, starsFor(miss));
      const p = list[round++], c = WORD[p.c], ban = [p.c].concat(COLCLASH[p.c] || []);
      const pool2 = cols.filter(x => !ban.includes(x.id)); let oth = shuffle(pool2.filter(x => has[x.id])).slice(0, 5); if (oth.length < 5) oth = oth.concat(shuffle(pool2.filter(x => !oth.includes(x))).slice(0, 5 - oth.length));
      const pots = shuffle([c, ...oth]);
      area.innerHTML = `<div class="gpanel" style="margin-top:auto"><div class="qprompt">Read and paint<span class="ur">پڑھو اور رنگ بھرو</span></div>
        <div class="psent ar">${p.ar}</div><div class="pwrap"><img class="ppic" id="pp" src="${SC.thumb(p.w)}" alt=""></div>
        <div class="gmean mn" id="cm"><span class="ur">${p.ur}</span><span class="e">${p.en}</span>${p.tip ? `<span class="ftip">${App.arw(p.tip.en)}<span class="ur">${App.arw(p.tip.ur)}</span></span>` : ''}</div>
        <div class="pots">${pots.map(x => `<div class="pot" data-id="${x.id}"><img src="${SC.thumb(x.id)}" alt=""></div>`).join('')}</div><div class="hint">Picture ${round} of ${list.length}</div></div>`;
      let first = true, done = false;
      $$('.pot', area).forEach(o => App.tap(o, () => {
        if (done) return;
        if (o.dataset.id === p.c) { done = true; o.classList.add('right'); $('#pp', area).classList.add('col'); $('#cm', area).classList.add('on'); Sound.plant(); Speak.yes(); App.vib(20); setTimeout(() => W.celebrate(undefined, 70), 500); setTimeout(thenSay({ lang: 'ar', ar: strip2(p.ar), en: App.arOnly() ? '' : strip2(p.en), pic: SC.thumb(p.w) }, next), p.tip ? 3400 : 2600); }
        else { if (first) miss++; first = false; o.classList.remove('wig'); void o.offsetWidth; o.classList.add('wig'); Sound.soft(); Speak.no(); App.vib([10, 30, 10]); }
      }));
    }
    next();
  }

  // ================= COUNT WITH ME: tap each thing to count it, then choose the Arabic number =================
  const AD = n => n === 10 ? '١٠' : '٠١٢٣٤٥٦٧٨٩'[n];
  function count(g) {
    bg2d(); const { area } = App.gameShell(g); const nums = countNums(), pics = countPics(), allN = WORDS.filter(w => WORLDS[w.w].id === 'numbers'); let round = 0, miss = 0;
    if (!nums.length || !pics.length) return App.gameOver(g, 1); const list = shuffle(nums).slice(0, 6); while (list.length < 6) list.push(shuffle(nums)[0]);
    function next() {
      if (round >= list.length) return App.gameOver(g, starsFor(miss));
      const nw = list[round++], n = +nw.id.slice(1), pw = shuffle(pics)[0];
      let oth = shuffle(nums.filter(x => x !== nw)).slice(0, 3); if (oth.length < 3) oth = oth.concat(shuffle(allN.filter(x => x !== nw && !oth.includes(x))).slice(0, 3 - oth.length));
      const opts = shuffle([nw, ...oth]), per = n > 5 ? Math.ceil(n / 2) : n;
      area.innerHTML = `<div class="gpanel" style="margin-top:auto"><div class="qprompt">How many?<span class="ur">کتنے ہیں؟</span></div><div class="psent ar">كَمْ؟</div>
        <div class="cgrid" style="grid-template-columns:repeat(${per},1fr);max-width:${per * 70}px">${Array.from({ length: n }, (_, i) => `<div class="ctile"><img src="${SC.thumb(pw.id)}" alt=""><span class="nb"></span></div>`).join('')}</div>
        <div class="gmean mn" id="nm"><span class="ur">${nw.ur}</span><span class="e">${n} · ${nw.en}</span></div>
        <div class="opts${opts.length === 4 ? ' g2' : ''}" style="margin-top:8px">${opts.map(o => `<div class="opt" data-id="${o.id}"><span class="ar">${o.ar}</span></div>`).join('')}</div><div class="hint">Tap each one to count<span class="urx"> · <span class="ur">ہر ایک کو ٹیپ کر کے گنو</span></span></div></div>`;
      App.fitIn(area, '.opts .opt .ar', 16, true);
      let c = 0, first = true;
      $$('.ctile', area).forEach(t => App.tap(t, () => { if (t.classList.contains('on')) return; c++; t.classList.add('on'); $('.nb', t).textContent = AD(c); Sound.pop(); }));
      $$('.opt', area).forEach(o => App.tap(o, () => {
        if (o.dataset.id === nw.id) { o.classList.add('right'); $$('.ctile', area).forEach((t, i) => { t.classList.add('on'); $('.nb', t).textContent = AD(i + 1); }); $('#nm', area).classList.add('on'); Sound.good(); Speak.yes(); App.vib(20); W.celebrate(undefined, 60); $$('.opt', area).forEach(x => x.style.pointerEvents = 'none'); setTimeout(thenSay(sayO(nw), next), 2300); }
        else { if (first) miss++; first = false; o.classList.remove('wrong'); void o.offsetWidth; o.classList.add('wrong'); Sound.soft(); Speak.no(); }
      }));
    }
    next();
  }

  // ================= WHICH ONE IS DIFFERENT: three of one kind and one of another; then every picture shows its Arabic name =================
  function odd(g) {
    bg2d(); const { area } = App.gameShell(g); let round = 0, miss = 0, last = null; const ROUNDS = 6;
    function next() {
      const r = round < ROUNDS && oddRound(last); if (!r) return App.gameOver(g, starsFor(miss)); round++; last = String(r.wi);
      const tiles = shuffle([...r.same, r.odd]), wd = WORLDS[r.wi];
      area.innerHTML = `<div class="gpanel" style="margin-top:auto"><div class="qprompt">Which one is different?<span class="ur">کون سا الگ ہے؟</span></div>
        <div class="oddg${tiles.length > 4 ? ' six' : ''}">${tiles.map(w => `<div class="otile" data-id="${w.id}"><img src="${SC.thumb(w.id)}" alt=""><span class="oname ar">${w.ar}</span></div>`).join('')}</div>
        <div class="gmean mn" id="om"><span class="obadge">${r.same.length} ${wd.en} · 1 ${r.odd.en}</span><span class="ur">${wd.ur}</span></div><div class="hint">${round} / ${ROUNDS}</div></div>`;
      App.fitIn(area, '.otile .oname', 14, true);
      let first = true, done = false;
      $$('.otile', area).forEach(t => App.tap(t, () => {
        if (done) return;
        if (t.dataset.id === r.odd.id) { done = true; t.classList.add('right'); $('.oddg', area).classList.add('named'); $('#om', area).classList.add('on'); Sound.good(); Speak.yes(); App.vib(20); W.celebrate(undefined, 60); setTimeout(thenSay(sayO(r.odd), next), 2600); }
        else { if (first) miss++; first = false; t.classList.remove('wig'); void t.offsetWidth; t.classList.add('wig'); Sound.soft(); Speak.no(); App.vib([10, 30, 10]); }
      }));
    }
    next();
  }

  // ================= ENGLISH: THIS, THAT, THESE, THOSE? (English only) =================
  function enfit(g) {
    bg2d(); const { area } = App.gameShell(g); const L = enLearned(); let round = 0, miss = 0;
    if (!L.length) return App.gameOver(g, 1); let list = shuffle(L).slice(0, 6); while (list.length < 6) list = list.concat(shuffle(L)).slice(0, 6);
    function next() {
      if (round >= list.length) return App.gameOver(g, starsFor(miss));
      const l = list[round++], ans = l.key + (l.many ? ' are' : ' is');
      area.innerHTML = `<div class="gpanel" style="margin-top:auto"><div class="qprompt">Which one fits the picture?</div>
        <div class="pwrap"><img class="epic" src="${SC.thumb(l.pic)}" alt=""></div>
        <div class="gmean" id="em"><div class="esent sm"><b class="ekey">${l.key}</b> ${l.rest}</div></div>
        <div class="opts g2" style="margin-top:6px">${['This is', 'That is', 'These are', 'Those are'].map(o => `<div class="opt eopt" data-v="${o}">${o}</div>`).join('')}</div><div class="hint">${round} / ${list.length}</div></div>`;
      let first = true;
      $$('.opt', area).forEach(o => App.tap(o, () => {
        if (o.dataset.v === ans) { o.classList.add('right'); $('#em', area).classList.add('on'); Sound.good(); Speak.yes(); App.vib(20); W.celebrate(undefined, 60); $$('.opt', area).forEach(x => x.style.pointerEvents = 'none'); setTimeout(thenSay({ lang: 'en', en: $('#em .esent', area).textContent.trim(), pic: SC.thumb(l.pic) }, next), 2000); }
        else { if (first) miss++; first = false; o.classList.remove('wrong'); void o.offsetWidth; o.classList.add('wrong'); Sound.soft(); Speak.no(); }
      }));
    }
    next();
  }

  // ================= SAME IN ARABIC! join This is ↔ هٰذَا, That is ↔ ذٰلِكَ … =================
  function bridge(g) {
    bg2d(); const { area } = App.gameShell(g); const sets = bridgeSets(); let round = 0, miss = 0;
    function next() {
      if (round >= sets.length) return App.gameOver(g, starsFor(miss));
      const set = sets[round++], girl = set.some(p => p[1] === 'hadhihi' || p[1] === 'tilka'), R = shuffle(set.slice());
      area.innerHTML = `<div class="gpanel" style="margin-top:auto"><div class="qprompt">Join English and Arabic</div>
        <div class="brg">${set.map((p, i) => `<div class="bl2" data-k="${i}"><img src="${SC.thumb(p[2])}" alt=""><span>${p[0]}</span></div><div class="br2 ar" data-k="${set.indexOf(R[i])}">${WORD[R[i][1]].ar}</div>`).join('')}</div>
        <div class="gmean" id="bm">${girl ? `<span class="ftip">${App.arw(WORD.hadhihi.ar + ' and ' + WORD.tilka.ar + ' are for girl words, like عَصًا (stick).')}</span>` : '<span class="e">Near · far · one · many: Arabic works the same way!</span>'}</div>
        <div class="hint">${round} / ${sets.length}</div></div>`;
      let sel = null, left = set.length, mark = 0; const em = ['🌸', '⭐', '🌼', '💚'];
      $$('.bl2, .br2', area).forEach(t => App.tap(t, () => {
        if (t.classList.contains('ok')) return;
        if (!sel || sel.classList.contains(t.classList.contains('bl2') ? 'bl2' : 'br2')) { $$('.sel', area).forEach(x => x.classList.remove('sel')); sel = t; t.classList.add('sel'); return; }
        const a = sel; sel = null; a.classList.remove('sel');
        if (a.dataset.k === t.dataset.k) { const e = em[mark++ % 4]; [a, t].forEach(x => { x.classList.add('ok'); x.setAttribute('data-em', e); }); Sound.good(); Speak.yes(); App.vib(15);
          if (--left === 0) { $('#bm', area).classList.add('on'); W.celebrate(undefined, 70); setTimeout(next, girl ? 3000 : 2200); } }
        else { miss++; Sound.soft(); Speak.no(); [a, t].forEach(x => { x.classList.remove('wig'); void x.offsetWidth; x.classList.add('wig'); }); }
      }));
    }
    next();
  }

  // ---------- drag helper ----------
  function draggable(tile, onDrop) {
    tile.addEventListener('pointerdown', e => {
      e.preventDefault(); Sound.tap(); const r = tile.getBoundingClientRect(); const ghost = tile.cloneNode(true); ghost.classList.add('drag'); ghost.style.left = r.left + 'px'; ghost.style.top = r.top + 'px'; ghost.style.width = r.width + 'px'; document.body.appendChild(ghost);
      const ox = e.clientX - r.left, oy = e.clientY - r.top; tile.classList.add('gone'); let hot = null;
      const mv = ev => { ghost.style.left = ev.clientX - ox + 'px'; ghost.style.top = ev.clientY - oy + 'px'; const t = document.elementFromPoint(ev.clientX, ev.clientY); const s = t && t.closest('.slot:not(.ok)'); if (hot !== s) { hot && hot.classList.remove('hot'); hot = s; hot && hot.classList.add('hot'); } };
      const up = ev => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); hot && hot.classList.remove('hot'); ghost.remove();
        const ok = hot ? onDrop(hot) : false; if (!ok) tile.classList.remove('gone'); };
      window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    });
  }

  // ================= 1. PICTURE MATCH =================
  function picture(g) {
    bg2d(); const { area } = App.gameShell(g); let round = 0, miss = 0; const ROUNDS = 4;
    function next() {
      if (round >= ROUNDS) return App.gameOver(g, starsFor(miss));
      round++; const ws = distinct(pool(), Math.min(4, pool().length));
      area.innerHTML = `<div class="gpanel"><div class="qprompt">Drag each word to its picture<span class="ur">ہر لفظ کو اس کی تصویر پر رکھو</span></div>
        <div class="slots${ws.length > 3 ? ' g4' : ''}">${shuffle(ws).map(w => `<div class="slotrow"><img src="${SC.thumb(w.id)}" alt=""><div class="slot" data-id="${w.id}">drop here</div></div>`).join('')}</div>
        <div class="dtiles">${shuffle(ws).map(w => `<div class="dtile" data-id="${w.id}">${w.ar}</div>`).join('')}</div>
        <div class="hint">Round ${round} of ${ROUNDS}</div></div>`;
      let left = ws.length;
      $$('.dtile', area).forEach(t => draggable(t, slot => {
        if (slot.dataset.id === t.dataset.id) { slot.classList.add('ok'); slot.textContent = WORD[t.dataset.id].ar; t.remove(); Sound.good(); Speak.yes(); App.vib(20); sayAr(WORD[t.dataset.id]); const r = slot.getBoundingClientRect(); App.flyStar(r.left + r.width / 2, r.top, '✓');
          if (--left === 0) { W.celebrate(undefined, 70); setTimeout(next, 1300); } return true; }
        miss++; Sound.soft(); Speak.no(); slot.animate([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], { duration: 300 }); return false;
      }));
    }
    next();
  }

  // ================= 2. JOIN THE PAIRS =================
  function pairs(g) {
    bg2d(); const { area } = App.gameShell(g); let round = 0, miss = 0; const ROUNDS = 3;
    function next() {
      if (round >= ROUNDS) return App.gameOver(g, starsFor(miss));
      round++; const ws = distinct(pool(), Math.min(5, pool().length)); const L = shuffle(ws), Rr = shuffle(ws);
      area.innerHTML = `<div class="gpanel"><div class="qprompt">Tap a word, then its meaning<span class="ur">لفظ اور اس کا مطلب ملاؤ</span></div>
        <div class="pairs" id="pz"><svg id="ln"></svg>${L.map((w, i) => `<div class="pt a" data-id="${w.id}" style="grid-column:1;grid-row:${i + 1}">${w.ar}</div><div class="pt m${App.arOnly() ? ' pic' : ''}" data-id="${Rr[i].id}" style="grid-column:2;grid-row:${i + 1}">${App.arOnly() ? `<img src="${SC.thumb(Rr[i].id)}" alt="">` : `${Rr[i].en}<span class="ur">${Rr[i].ur}</span>`}</div>`).join('')}</div>
        <div class="hint">Round ${round} of ${ROUNDS}</div></div>`;
      App.fitIn(area, '.pairs .pt.a', 16, true);
      const pz = $('#pz', area), svg = $('#ln', area); let sel = null, left = ws.length;
      const line = (a, b, col, dash) => { const R0 = pz.getBoundingClientRect(), ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); const x1 = ra.right - R0.left, y1 = ra.top + ra.height / 2 - R0.top, x2 = rb.left - R0.left, y2 = rb.top + rb.height / 2 - R0.top;
        const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', `M${x1} ${y1} C ${x1 + 30} ${y1}, ${x2 - 30} ${y2}, ${x2} ${y2}`); p.setAttribute('stroke', col); p.setAttribute('stroke-width', '5'); p.setAttribute('fill', 'none'); p.setAttribute('stroke-linecap', 'round'); if (dash) p.setAttribute('stroke-dasharray', '6 6'); svg.appendChild(p);
        if (!dash) { const t = document.createElementNS('http://www.w3.org/2000/svg', 'text'); t.setAttribute('x', (x1 + x2) / 2); t.setAttribute('y', (y1 + y2) / 2 + 7); t.setAttribute('text-anchor', 'middle'); t.setAttribute('font-size', '20'); t.textContent = '🌸'; svg.appendChild(t); } return p; };
      $$('.pt', pz).forEach(t => App.tap(t, () => {
        if (t.classList.contains('ok')) return;
        if (!sel || sel.classList.contains(t.classList.contains('a') ? 'a' : 'm')) { $$('.pt.sel', pz).forEach(x => x.classList.remove('sel')); sel = t; t.classList.add('sel'); if (t.classList.contains('a')) sayAr(WORD[t.dataset.id]); return; }
        const a = sel.classList.contains('a') ? sel : t, m = a === sel ? t : sel; sel.classList.remove('sel'); sel = null;
        if (a.dataset.id === m.dataset.id) { a.classList.add('ok'); m.classList.add('ok'); line(a, m, '#3B6D11'); Sound.good(); Speak.yes(); App.vib(15); if (--left === 0) { W.celebrate(undefined, 70); setTimeout(next, 1200); } }
        else { miss++; Sound.soft(); Speak.no(); const p = line(a, m, '#E24B4A', true); [a, m].forEach(x => x.animate([{ transform: 'rotate(-4deg)' }, { transform: 'rotate(4deg)' }, { transform: 'none' }], { duration: 300 })); setTimeout(() => p.remove(), 500); }
      }));
    }
    next();
  }

  // ================= 3. MAKE IT BLOOM =================
  // The word in the middle of the flower sits inside its circle: two words go on two lines, and the size steps down until it fits
  // (7 Dec: the parent's screen showed جُمَادَى الْأُولَى spilling out of the circle).
  function fitCe(ce) { ce.style.fontSize = ''; ce.classList.toggle('two', /\s/.test(ce.textContent.trim())); const D = ce.clientWidth, r = document.createRange(); r.selectNodeContents(ce);
    let f = parseFloat(getComputedStyle(ce).fontSize), n = 0; while (n++ < 30 && f > 14) { const q = r.getBoundingClientRect(); if (q.width <= D * 0.86 && q.height <= D * 0.9 && Math.hypot(q.width, q.height * 0.7) <= D) break; ce.style.fontSize = (f -= 1) + 'px'; } }
  function bloom(g) {
    bg2d(); const { area } = App.gameShell(g); const targets = shuffle(pool()).slice(0, Math.min(6, pool().length)); let ri = 0, miss = 0;
    const onRs = () => { const c = $('#ce', area); c && fitCe(c); }; window.addEventListener('resize', onRs); App.onLeave(() => window.removeEventListener('resize', onRs));
    function next() {
      if (ri >= targets.length) return App.gameOver(g, starsFor(miss, 1, 4));
      const w = targets[ri++]; const others = distinct(WORDS.filter(x => x.id !== w.id && !x.parts), 4, [w]).slice(1);
      const urs = shuffle([w, ...others.slice(0, 3)]), ens = shuffle([w, ...distinct(WORDS.filter(x => x.id !== w.id && !x.parts), 4, [w]).slice(1, 4)]);
      const petals = []; if (App.noUrdu()) { const e8 = shuffle([w, ...distinct(WORDS.filter(x => x.id !== w.id && !x.parts), 8, [w]).slice(1, 8)]); e8.forEach(x => petals.push({ t: 'e', w: x })); }
      else for (let k = 0; k < urs.length; k++) { petals.push({ t: 'u', w: urs[k] }); if (ens[k]) petals.push({ t: 'e', w: ens[k] }); }
      area.innerHTML = `<div class="gpanel" style="margin-top:auto"><div class="qprompt">${App.noUrdu() ? 'Find its English petal' : 'Find its Urdu and English petals'}<span class="ur">اردو اور انگریزی پنکھڑی تلاش کرو</span></div>
        <div class="bloom${petals.length > 6 ? ' b8' : ''}" id="bl">${petals.map((p, k) => { const a = k / petals.length * Math.PI * 2 - Math.PI / 2, rr = petals.length > 6 ? 37.5 : 35; const tx = p.t === 'u' ? p.w.ur : p.w.en, long = tx.length > (p.t === 'u' ? 7 : 7); return `<div class="pe${long ? ' long' : ''}" data-k="${k}" style="left:${50 + Math.cos(a) * rr}%;top:${50 + Math.sin(a) * rr}%">${p.t === 'u' ? `<span class="ur">${p.w.ur}</span>` : p.w.en}</div>`; }).join('')}<div class="ce" id="ce">${w.ar}</div></div>
        <div class="hint">Flower ${ri} of ${targets.length}</div></div>`;
      fitCe($('#ce', area)); let gotU = App.noUrdu(), gotE = false; App.tap($('#ce', area), () => sayAr(w)); setTimeout(() => sayAr(w), 400);
      $$('.pe', area).forEach(el => App.tap(el, () => {
        const p = petals[+el.dataset.k]; if (el.classList.contains('u') || el.classList.contains('e') || el.classList.contains('no')) return;
        if (p.w.id === w.id || (p.t === 'u' ? p.w.ur === w.ur : p.w.en === w.en)) { el.classList.add(p.t); Sound.good(); Speak.yes(); if (p.t === 'u') gotU = true; else gotE = true; 
          if (gotU && gotE) { $('#bl', area).classList.add('done'); $$('.pe', area).forEach((x, k) => { if (!x.classList.contains('u') && !x.classList.contains('e')) { x.classList.remove('no'); x.classList.add(k % 2 ? 'e' : 'u'); x.style.opacity = .55; } }); Sound.plant(); W.celebrate(undefined, 70); setTimeout(next, 1700); } }
        else { miss++; el.classList.add('no'); Sound.soft(); Speak.no(); App.vib([10, 30, 10]); }
      }));
    }
    next();
  }

  // ================= 4. MEMORY FLOWERS =================
  function memory(g) {
    bg2d(); const { area } = App.gameShell(g); const ws = distinct(pool(), Math.min(4, pool().length)); const n = ws.length;
    const cards = shuffle(ws.flatMap(w => [{ w, t: 'a' }, { w, t: 'm' }])); let open = [], moves = 0, found = 0, lock = false;
    area.innerHTML = `<div class="gpanel" style="margin-top:auto"><div class="qprompt">Flip two cards. Find the same word!<span class="ur">ایک جیسے لفظ کی جوڑی تلاش کرو</span></div>
      <div class="mem${n > 3 ? ' m4' : ''}">${cards.map((c, i) => `<div class="mc" data-i="${i}"><div class="in"><div class="ba"><span style="font-size:34px">🌸</span></div><div class="fa ${c.t}${c.t !== 'a' && App.arOnly() ? ' pic' : ''}">${c.t === 'a' ? c.w.ar : App.arOnly() ? `<img src="${SC.thumb(c.w.id)}" alt="">` : `${c.w.en}<span class="ur">${c.w.ur}</span>`}</div></div></div>`).join('')}</div>
      <div class="hint" id="mv">Moves: 0</div></div>`;
    App.fitIn(area, '.mem .fa.a', 16, true);
    $$('.mc', area).forEach(el => el.addEventListener('click', () => {
      if (lock || el.classList.contains('f')) return; const c = cards[+el.dataset.i]; el.classList.add('f'); Sound.flip(); open.push([el, c]);
      if (c.t === 'a') sayAr(c.w);
      if (open.length === 2) { moves++; $('#mv', area).textContent = 'Moves: ' + moves; const [[e1, c1], [e2, c2]] = open; open = [];
        if (c1.w.id === c2.w.id && c1.t !== c2.t) { setTimeout(() => { e1.classList.add('ok'); e2.classList.add('ok'); Sound.good(); App.vib(15); sayMeaning(c1.w); if (++found === n) { W.celebrate(undefined, 90); setTimeout(() => App.gameOver(g, moves <= n + 2 ? 3 : moves <= n * 2 + 2 ? 2 : 1, `${moves} moves`), 1100); } }, 350); }
        else { lock = true; setTimeout(() => { e1.classList.remove('f'); e2.classList.remove('f'); lock = false; Sound.soft(); }, 950); } }
    }));
  }

  // ================= 7. COMPLETE THE AYAH =================
  function ayah(g) {
    bg2d(); const { area } = App.gameShell(g); const ws = shuffle(pool().filter(w => w.ayah)).slice(0, 6); let ri = 0, miss = 0;
    // the blank always covers a whole Quran word, so no word is ever split (بِعِجْلٍ, مِنْهُ)
    const wordRe = /[^\s\[\]]*\[[^\]]+\][^\s\[\]]*/;
    const hlOf = w => { const m = w.ayah.ar.match(wordRe); return m ? m[0].replace(/[\[\]]/g, '') : w.ar; };
    if (!ws.length) { area.innerHTML = '<div class="gpanel center-msg">Learn a word with an ayah first 🌱</div>'; return; }
    function next() {
      if (ri >= ws.length) return App.gameOver(g, starsFor(miss));
      const w = ws[ri++]; const ans = hlOf(w); const short = ans.length <= 3;
      const all2 = WORDS.filter(x => x.ayah && x.id !== w.id).map(x => hlOf(x)).filter((s, i, a) => a.indexOf(s) === i && s !== ans);
      const pool2 = shuffle(all2.filter(s => (s.length <= 3) === short)).concat(shuffle(all2.filter(s => (s.length <= 3) !== short))); // same length first, so the answer can't be spotted by its size
      const opts = shuffle([ans, ...pool2.slice(0, 3)]);
      const ar = w.ayah.ar.replace(wordRe, '<span class="gap" id="gap">؟</span>').replace(/[\[\]]/g, '');
      area.innerHTML = `<div class="gpanel" style="margin-top:auto"><div class="qprompt">Which word is missing?<span class="ur">کون سا لفظ غائب ہے؟</span></div>
        <div class="ayahbox"><div class="ayah ar">${ar}</div><div class="en mn" id="en" style="opacity:.0">${App.hl(w.ayah.en)}</div><div class="ref ar">${refAr(w.ayah.ref)}</div></div>
        <div class="opts${opts.length === 4 ? ' g2' : ''}" style="margin-top:12px">${opts.map(o => `<div class="opt ar" data-v="${o}">${o.replace(/[\u0613-\u0617\u06D6-\u06DC]/g, '').trim()}</div>`).join('')}</div><div class="hint">Ayah ${ri} of ${ws.length}</div></div>`;
      App.fitIn(area, '.opts .opt', 16, true);
      let first = true;
      $$('.opt', area).forEach(o => App.tap(o, () => {
        if (o.dataset.v === ans) { o.classList.add('right'); const gp = $('#gap', area); gp.textContent = ans; gp.classList.add('ok'); $('#en', area).style.opacity = 1; Sound.good(); Speak.yes(); App.vib(20); W.celebrate(undefined, 60); $$('.opt', area).forEach(x => x.style.pointerEvents = 'none'); setTimeout(thenSay({ lang: 'ar', ar: ans, en: App.arOnly() ? '' : strip2(w.en), pic: SC.thumb(w.id) }, next), 2200); }
        else { if (first) miss++; first = false; o.classList.remove('wrong'); void o.offsetWidth; o.classList.add('wrong'); Sound.soft(); Speak.no(); }
      }));
    }
    next();
  }

  // ================= 3D helpers =================
  function bubble(w, color) {
    const g = G(); const sph = mesh(new T.SphereGeometry(0.62, 24, 18), new T.MeshStandardMaterial({ color, transparent: true, opacity: 0.38, roughness: 0.05, metalness: 0.2, emissive: color, emissiveIntensity: 0.15, depthWrite: false }), 0, 0, 0, false);
    const shine = W.glow(0xFFFFFF, 0.35, 0.8); shine.position.set(-0.25, 0.3, 0.68); shine.renderOrder = 4;
    g.add(sph, shine); g.userData.pick = { word: w.id }; return g;   // the word itself is HTML (htmlLabels), so it is always sharp
  }
  // 30 Nov, the parent: "the words in this game is look blur". The word on a bubble was drawn inside the 3D picture, which old
  // computers draw at low resolution (Saver). Now each word is an HTML label on top, moved with its bubble every frame:
  // as sharp as the rest of the page, the same size all the time. Used by Bubble pop and Catch the word.
  function htmlLabels(r = 0.62) {
    const lay = document.createElement('div'); lay.className = 'bb-lay'; document.getElementById('bg').after(lay);
    const tmp = V(0, 0, 0), map = new Map();
    const size = () => { const a = W.project(V(0, 3.2, 0)), b = W.project(V(r, 3.2, 0)); lay.style.setProperty('--fs', Math.max(22, Math.min(54, Math.abs(b.x - a.x) * 0.7)).toFixed(1) + 'px'); };   // 30 Nov: bigger ("the font size is small")
    size(); const st = setTimeout(size, 400); addEventListener('resize', size);
    App.onLeave(() => { clearTimeout(st); removeEventListener('resize', size); lay.remove(); });
    return {
      add(o, text) { const el = document.createElement('b'); el.className = 'bb-l ar'; el.textContent = text; lay.appendChild(el); map.set(o, el); },
      del(o) { const el = map.get(o); if (el) el.remove(); map.delete(o); },
      wob(o) { const el = map.get(o); if (el) { el.classList.remove('wob'); void el.offsetWidth; el.classList.add('wob'); } },
      tick() { map.forEach((el, o) => { o.getWorldPosition(tmp); const p = W.project(tmp); el.style.transform = `translate3d(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px,0) translate(-50%,-50%)`; }); }
    };
  }
  // 30 Nov, the parent ("can you suggest some background for this game?", shown 4 IDEA pictures): "i like B and D"; then
  // "change the background of catch the words". So Bubble pop and Catch the word draw no 3D meadow: their bubbles float over a
  // flat picture, and the two take turns, one each game: B the rainbow sky, D the app's soft meadow with his flowers (blurred).
  function flatBg() { App.D.bubBg = (App.D.bubBg || 0) + 1; App.save();
    if (App.D.bubBg % 2) BG.show('rainbow', { mode: 'home' }); else BG.show('meadow', { mode: 'home', flowers: App.learnedIds(), soft: true }); }
  function planeHit(cx, cy, z = 0) { const rc = new T.Raycaster(); rc.setFromCamera(new T.Vector2(cx / innerWidth * 2 - 1, -(cy / innerHeight) * 2 + 1), W.camera); const p = new T.Vector3(); rc.ray.intersectPlane(new T.Plane(new T.Vector3(0, 0, 1), -z), p); return p; }
  function meadow(gr, sky = 'day') { const g = W.begin(sky, 0.8, 'meadow'); W.awake(true); return { g, cl: dt => SC.ENV.tick(dt) }; }
  function hud3d(area, html) { area.style.pointerEvents = 'none'; area.innerHTML = html; $$('.gpanel', area).forEach(x => x.classList.add('h3')); const sc = area.closest('.scr'); sc && sc.classList.add('g3'); $$('.gpanel, .target, button', area).forEach(x => x.style.pointerEvents = 'auto'); }
  function canvasInput(handlers) { const cv = document.getElementById('bg'); const ev = Object.entries(handlers); ev.forEach(([k, f]) => cv.addEventListener(k, f)); App.onLeave(() => ev.forEach(([k, f]) => cv.removeEventListener(k, f))); }

  // ================= 5. CATCH THE WORD =================
  function catchGame(g) {
    const { area } = App.gameShell(g); W.setShift(0); const sg = W.begin('day', 0.8, 'flat'); W.awake(true); const cl = dt => SC.ENV.tick(dt); flatBg(); const anim = SC.animator(sg); const lbs = htmlLabels();
    const GOAL = 8; let caught = 0, miss = 0, target = null, items = [], spawnT = 0.5, alive = true, speed = 1.25, tgtCount = 0;
    const basket = G(mesh(new T.CylinderGeometry(0.85, 0.6, 0.65, 18, 1, true), M(0xBA7517, { side: T.DoubleSide }), 0, 0.33, 0), mesh(new T.TorusGeometry(0.85, 0.08, 8, 24), M(0x854F0B), 0, 0.66, 0), mesh(new T.CircleGeometry(0.6, 18).rotateX(-Math.PI / 2), M(0x854F0B), 0, 0.02, 0));
    basket.children[1].rotation.x = Math.PI / 2; for (let i = 0; i < 4; i++) basket.add(mesh(new T.TorusGeometry(0.72 - i * 0.03, 0.025, 6, 24), M(0x9C6B3A), 0, 0.12 + i * 0.14, 0)).children.slice(-1)[0].rotation.x = Math.PI / 2;
    const inB = G(); basket.add(inB); sg.add(basket); let bx = 0, tx = 0;
    W.camTo(V(0, 3.6, 9), V(0, 3.0, 0), 0, 0);
    hud3d(area, `<div class="gpanel" style="text-align:center"><div class="hud"><div class="hl2">Catch the word for</div><div id="pr" class="prog">0 / ${GOAL} 🌸</div></div><div id="tg"></div></div><div class="hint" style="margin-top:auto;background:rgba(255,255,255,.85);border-radius:999px;padding:4px 10px;align-self:center">Drag to move the basket 🧺</div>`);
    const newTarget = () => { target = App.shuffle(pool())[0]; if (items.length && Math.random() < 0.5) { const ex = items.find(i => !i.done); if (ex) target = WORD[ex.id]; } $('#tg', area).innerHTML = targetHTML(target); tgtCount = 0; };
    function spawn() {
      const choices = App.pickDistinct(pool(), Math.min(4, pool().length), [target]); const w = tgtCount >= 1 && Math.random() < 0.55 ? choices[1 + Math.floor(Math.random() * (choices.length - 1))] || target : target; if (w.id === target.id) tgtCount = 0; else tgtCount++;
      const b = bubble(w, [0xFFB3C7, 0xFFE08A, 0xB9E6FF, 0xC8B9FF][Math.floor(Math.random() * 4)]); b.position.set(W.rr(-1.8, 1.8), 7.8, 0); b.scale.setScalar(0.9); sg.add(b); lbs.add(b, w.ar); items.push({ o: b, id: w.id, vy: speed * W.rr(0.85, 1.15), done: false });
    }
    newTarget();
    canvasInput({ pointerdown: e => { tx = Math.max(-2.1, Math.min(2.1, planeHit(e.clientX, e.clientY).x)); }, pointermove: e => { if (e.buttons || e.pointerType === 'touch') tx = Math.max(-2.1, Math.min(2.1, planeHit(e.clientX, e.clientY).x)); } });
    App.onLeave(() => { alive = false; });
    W.onUpdate((dt, t) => {
      anim(dt, t); cl(dt); if (!alive) return; bx += (tx - bx) * Math.min(1, dt * 10); basket.position.x = bx; basket.rotation.z = (tx - bx) * -0.15;
      spawnT -= dt; if (spawnT <= 0 && items.filter(i => !i.done).length < 3) { spawn(); spawnT = W.rr(1.1, 1.6); }
      items.forEach(it => { if (it.done) return; it.o.position.y -= it.vy * dt; it.o.position.x += Math.sin(t * 2 + it.vy * 5) * dt * 0.25; it.o.rotation.z = Math.sin(t * 2 + it.vy) * 0.15;
        if (it.o.position.y < 1.3 && it.o.position.y > 0.4 && Math.abs(it.o.position.x - bx) < 0.95) { it.done = true; lbs.del(it.o);
          if (it.id === target.id) { caught++; Sound.good(); Speak.yes(); App.vib(20); W.to(it.o.scale, { x: 0.01, y: 0.01, z: 0.01 }, 0.3); const f = P.flower([0xED93B1, 0xFAC775, 0xAFA9EC][caught % 3], 0.4); f.position.set(W.rr(-0.4, 0.4), 0.2, W.rr(-0.3, 0.3)); inB.add(f); SC.pop(f, 0.5, 0); W.celebrate(V(bx, 1.5, 0), 40); $('#pr', area).textContent = `${caught} / ${GOAL} 🌸`; speed += 0.08;
            if (caught >= GOAL) { alive = false; setTimeout(() => App.gameOver(g, starsFor(miss, 1, 3)), 900); } else setTimeout(newTarget, 500); }
          else { miss++; Sound.soft(); Speak.no(); App.vib([10, 30, 10]); W.to(it.o.position, { x: it.o.position.x + (it.o.position.x > bx ? 3 : -3), y: 3 }, 0.6, E.out); W.to(it.o.scale, { x: 0.01, y: 0.01, z: 0.01 }, 0.6, E.in); } }
        if (it.o.position.y < -0.8) { it.done = true; lbs.del(it.o); } });
      lbs.tick();
      items = items.filter(it => { if (it.done && it.o.scale.x < 0.02) { sg.remove(it.o); W.dispose(it.o); return false; } if (it.done && it.o.position.y < -0.8) { sg.remove(it.o); W.dispose(it.o); return false; } return true; });
    });
  }

  // ================= 6. BUBBLE POP =================
  function bubbles(g) {
    const { area } = App.gameShell(g); W.setShift(0); const gg = W.begin('day', 0.8, 'flat'); W.awake(true); const cl = dt => SC.ENV.tick(dt);
    flatBg(); const anim = SC.animator(gg); const fi = { position: { y: 0 } };
    W.camTo(V(0, 3.4, 8.5), V(0, 3.2, 0), 0, 0.15);
    const GOAL = 10; let popped = 0, miss = 0, target = null, bs = [], alive = true; const lbs = htmlLabels();
    hud3d(area, `<div class="gpanel" style="text-align:center"><div class="hud"><div class="hl2">Pop the bubble for</div><div id="pr" class="prog">0 / ${GOAL} 🫧</div></div><div id="tg"></div></div>`);
    const cols = [0xFFB3C7, 0xFFE08A, 0xB9E6FF, 0xC8B9FF, 0xB8F0D4];
    function addBubble(w, y) { const b = bubble(w, cols[Math.floor(Math.random() * cols.length)]); b.position.set(W.rr(-1.9, 1.9), y ?? W.rr(-1.5, -0.5), W.rr(-0.6, 0.6)); gg.add(b); lbs.add(b, w.ar); bs.push({ o: b, id: w.id, vy: W.rr(0.45, 0.75), ph: Math.random() * 6 }); }
    function newTarget() { const live = bs.map(b => b.id); target = WORD[App.shuffle(live.length ? live : pool().map(w => w.id))[0]]; if (Math.random() < 0.3) target = App.shuffle(pool())[0]; $('#tg', area).innerHTML = targetHTML(target); if (!bs.some(b => b.id === target.id)) addBubble(target, -0.6); }
    const start = App.pickDistinct(pool(), Math.min(6, pool().length)); start.forEach((w, i) => addBubble(w, i * 1.3 - 0.5)); newTarget();
    function burst(p, color) { const n = 26, pos = new Float32Array(n * 3), vel = []; for (let i = 0; i < n; i++) { pos.set([p.x, p.y, p.z], i * 3); vel.push(V(W.rr(-1, 1), W.rr(-1, 1), W.rr(-1, 1)).normalize().multiplyScalar(W.rr(2, 4))); }
      const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3)); const pts = new T.Points(geo, new T.PointsMaterial({ size: 0.22, map: W.glowTex, color, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); gg.add(pts); let life = 0;
      return dt => { life += dt; const a = geo.attributes.position.array; vel.forEach((v, i) => { a[i * 3] += v.x * dt; a[i * 3 + 1] += v.y * dt; a[i * 3 + 2] += v.z * dt; v.multiplyScalar(0.94); }); geo.attributes.position.needsUpdate = true; pts.material.opacity = Math.max(0, 1 - life / 0.7); if (life > 0.7) { gg.remove(pts); geo.dispose(); pts.material.dispose(); return false; } return true; }; }
    let fx = [];
    canvasInput({ pointerup: e => { if (!alive) return; const hit = W.pick(e.clientX, e.clientY); if (!hit || !hit.data.word) return; const b = bs.find(x => x.o === hit.obj); if (!b) return;
      if (b.id === target.id) { popped++; Sound.pop(); Speak.yes(); App.vib(20); fx.push(burst(b.o.position.clone(), 0xFFFFFF)); lbs.del(b.o); gg.remove(b.o); W.dispose(b.o); bs = bs.filter(x => x !== b); $('#pr', area).textContent = `${popped} / ${GOAL} 🫧`; App.flyStar(e.clientX, e.clientY, '✓');
        if (popped >= GOAL) { alive = false; W.celebrate(V(0, 3, 0), 120); setTimeout(() => App.gameOver(g, starsFor(miss, 1, 3)), 900); } else { const others = App.pickDistinct(pool(), 2); others.forEach(w => { if (bs.length < 7) addBubble(w); }); setTimeout(newTarget, 450); } }
      else { miss++; Sound.soft(); Speak.no(); App.vib([10, 30, 10]); lbs.wob(b.o); const o = b.o; W.to(o.scale, { x: 1.25, y: 0.8, z: 1.25 }, 0.12, E.out, 0, () => W.to(o.scale, { x: 1, y: 1, z: 1 }, 0.4, E.back)); } } });
    App.onLeave(() => { alive = false; });
    W.onUpdate((dt, t) => { anim(dt, t); cl(dt); fx = fx.filter(f => f(dt)); fi.position.y = 2 + Math.sin(t * 0.6) * 0.2;
      bs.forEach(b => { b.o.position.y += b.vy * dt; b.o.position.x += Math.sin(t * 1.2 + b.ph) * dt * 0.3; const s = 1 + Math.sin(t * 3 + b.ph) * 0.03; if (b.o.scale.x > 0.9 && b.o.scale.x < 1.1) b.o.scale.set(s, 1 / s, s); if (b.o.position.y > 7.2) { b.o.position.y = -1.4; b.o.position.x = W.rr(-1.9, 1.9); } }); lbs.tick(); });
  }

  // ================= 8. RIVER HOP: a painted river seen from above; hop the football from stone to stone =================
  // The picture is made of flat painted layers (water, the two banks, stones, lily pads), so it costs almost nothing to draw.
  // Each row has four stones; the child taps the stone with the right word, the ball hops onto it and the river moves on.
  const RV_THEME = 'oasis';                        // the parent chose the desert oasis (16 Nov) from stream | lotus | oasis
  const RV = { far: 300, shore: 260, gap: 150, near: 230, stoneW: 104, stoneH: 86, faceY: 37, ball: 44 };
  const RVDECO = { stream: { pads: [0, 1, 2], n: 7 }, lotus: { pads: [0, 1, 2, 3], n: 15 }, oasis: { pads: [1, 0, 2, 0, 1, 2], n: 9 } };
  const flowerSVG = c => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -20 40 40">${[0, 72, 144, 216, 288].map(a => `<circle cx="${(Math.cos(a * Math.PI / 180) * 8).toFixed(2)}" cy="${(Math.sin(a * Math.PI / 180) * 8).toFixed(2)}" r="7.4" fill="${c}"/>`).join('')}<circle r="5.4" fill="#FFD36B"/></svg>`);
  function river(g) {
    const th = window.RV_THEME || RV_THEME, D0 = RVDECO[th], src = n => `img/river/${th}_${n}.webp`;
    const { area } = App.gameShell(g); W.begin('day', 0.3, 'flat'); BG.show(null); W.setShift(0); W.camTo(V(0, 10, 14), V(0, 0, -2), 0, 0.3);
    const words1 = pool().filter(w => !/\s/.test(w.ar.trim())); // one word fits on a stone
    const ROWS = Math.min(7, Math.max(3, words1.length + 1)), PER = Math.min(4, words1.length);
    const rowY = k => nearY - 105 - k * RV.gap, nearY = RV.shore + 220 + (ROWS - 1) * RV.gap, worldH = nearY - 40 + RV.near;
    const startY = nearY + 78, goalY = RV.shore - 78;
    const rv = document.createElement('div'); rv.id = 'rv'; rv.className = 'th-' + th; document.body.insertBefore(rv, document.getElementById('bg'));
    const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
    // lily pads (and rocks for the oasis) between the rows of stones, so they never sit under a stone
    let deco = '';
    for (let i = 0; i < D0.n; i++) { const k = i % (ROWS + 1), y = (k === ROWS ? RV.shore + 40 : rowY(k) + RV.gap / 2) + (rnd() - 0.5) * 34, x = (rnd() - 0.5) * 100, pad = D0.pads[i % D0.pads.length];
      deco += `<img class="rv-pad" onload="this.style.width=this.naturalWidth/3+'px'" src="${src('pad' + pad)}" style="left:${(50 + x).toFixed(1)}%;top:${y.toFixed(0)}px;animation-delay:-${(rnd() * 6).toFixed(1)}s" alt="">`; }
    for (let i = 0; i < (D0.nr || 0); i++) { const k = i % ROWS, y = rowY(k) + RV.gap / 2 + (rnd() - 0.5) * 30, x = (rnd() - 0.5) * 100;
      deco += `<img class="rv-rock" onload="this.style.width=this.naturalWidth/3+'px'" src="${src('rock' + D0.rocks[i % D0.rocks.length])}" style="left:${(50 + x).toFixed(1)}%;top:${y.toFixed(0)}px" alt="">`; }
    let glints = ''; for (let i = 0; i < 12; i++) glints += `<i class="rv-gl" style="left:${(rnd() * 100).toFixed(1)}%;top:${(RV.shore + 20 + rnd() * (nearY - RV.shore - 40)).toFixed(0)}px;animation-delay:-${(rnd() * 4).toFixed(1)}s"></i>`;
    rv.innerHTML = `<div class="rv-world" id="rw" style="height:${worldH}px"><div class="rv-ground" style="top:-1600px;height:${worldH + 3200}px;background-image:url(${src('ground')})"></div>
      <div class="rv-water" style="top:${RV.shore - 40}px;height:${nearY - RV.shore + 80}px;background-image:url(${src('water')})"><div class="rv-flow"></div>${glints}</div>
      <div class="rv-deco">${deco}</div>
      <div class="rv-bank" style="top:0;height:${RV.far}px;background-image:url(${src('far')})"></div>
      <div class="rv-bank" style="top:${nearY - 40}px;height:${RV.near}px;background-image:url(${src('near')});background-size:420px ${RV.near}px"></div>
      <div class="rv-stones" id="rs"></div>
      <div class="rv-goal" id="rg" style="top:${goalY}px"></div>
      <i class="rv-shadow" id="rsh"></i><img class="rv-ball" id="rb" src="img/things/ball.webp" alt="">
    </div>`;
    App.onLeave(() => rv.remove());
    const rw = $('#rw', rv), rs = $('#rs', rv), ballEl = $('#rb', rv), shEl = $('#rsh', rv);
    let row = 0, miss = 0, alive = true, busy = false, stones = [], target = null, ball = { x: 0, y: startY, r: 0 };
    const drawBall = (lift = 0) => { ballEl.style.transform = `translate(${ball.x - RV.ball / 2}px,${ball.y - RV.ball - lift}px) rotate(${ball.r}deg)`; const k = 1 - Math.min(0.45, lift / 160);
      shEl.style.transform = `translate(${ball.x - RV.ball * 0.42}px,${ball.y - 7}px) scale(${k})`; shEl.style.opacity = (0.5 * k).toFixed(2); };
    // the river moves so the row to choose from sits in the middle of the free space under the panel;
    // on a short screen (a phone turned sideways, 7 Dec) it moves up just enough to keep the ball, below the row, in sight too
    const camY = y => { const top = ($('.gpanel', area) || area).getBoundingClientRect().bottom + 10, vh = window.innerHeight;
      const s = Math.max(top + 40, Math.min(top + (vh - top) * 0.36, vh - 8 - Math.max(0, ball.y - y))); return Math.round(s - y); };
    let focus = rowY(0); const cam = (y, inst) => { focus = y; rw.style.transition = inst ? 'none' : ''; rw.style.transform = `translate3d(0,${camY(y)}px,0)`; };
    const onRs = () => cam(focus, true); window.addEventListener('resize', onRs); App.onLeave(() => window.removeEventListener('resize', onRs));
    function buildRow(k) {
      const ws = App.pickDistinct(words1, PER); target = ws[0]; const order = App.shuffle(ws), n = order.length;
      const step = Math.min(440 / n, (window.innerWidth - 8 - RV.stoneW) / Math.max(1, n - 1)); // the end stones stay fully on a narrow screen
      order.forEach((w, i) => {
        const dx = (i - (n - 1) / 2) * step, y = rowY(k) + (i % 2 ? 12 : -10), el = document.createElement('div');
        el.className = 'rv-st pop'; el.style.left = `calc(50% + ${(dx - RV.stoneW / 2).toFixed(1)}px)`; el.style.top = (y - RV.faceY) + 'px'; el.style.animationDelay = (i * 0.09) + 's';
        el.innerHTML = `<img src="${src('stone' + ((i + k) % 4))}" alt=""><span class="ar">${w.ar}</span>`; rs.appendChild(el);
        stones.push({ el, id: w.id, row: k, dx, y });
      });
      App.fitIn(rs, '.rv-st:not(.fit) .ar', 18); $$('.rv-st', rs).forEach(e => e.classList.add('fit'));
      $('#tg', area).innerHTML = targetHTML(target);
    }
    hud3d(area, `<div class="gpanel" style="text-align:center"><div class="hud"><div class="hl2">Hop on the stone for</div><div id="pr" class="prog">1 / ${ROWS}</div></div><div id="tg"></div></div>`);
    function hop(x, y, then) {
      busy = true; Sound.hop(); const fx = ball.x, fy = ball.y, t0 = performance.now(), dur = 650, spin = (x - fx) * 1.2 + 200;
      const r0 = ball.r;
      const f = now => { if (!alive) return; const t = Math.min(1, (now - t0) / dur), e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        ball.x = fx + (x - fx) * e; ball.y = fy + (y - fy) * e; ball.r = r0 + spin * e; drawBall(Math.sin(t * Math.PI) * 70);
        if (t < 1) requestAnimationFrame(f); else { busy = false; then && then(); } };
      requestAnimationFrame(f);
    }
    const ring = (dx, y) => { const r = document.createElement('i'); r.className = 'rv-ring'; r.style.left = `calc(50% + ${dx - 40}px)`; r.style.top = (y - 20) + 'px'; rs.appendChild(r); setTimeout(() => r.remove(), 900); };
    canvasInput({ pointerup: e => {
      if (!alive || busy || document.body.classList.contains('thinking') || document.querySelector('.sy-ov')) return; const s = stones.find(x => { if (x.row !== row) return false; const r = x.el.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom - 8; }); if (!s) return;
      if (s.id === target.id) {
        App.vib(20); hop(s.dx, s.y - 2, () => { Sound.good(); Speak.yes(); s.el.classList.add('bob'); ring(s.dx, s.y + 6); const r = s.el.getBoundingClientRect(); App.flyStar(r.left + r.width / 2, r.top, '✓');
          stones.filter(x => x.row === row && x !== s).forEach((x, i) => { setTimeout(() => { x.el.classList.add('sink'); ring(x.dx, x.y + 6); }, i * 90); setTimeout(() => x.el.remove(), 1100); });
          const go = () => { if (!alive) return; row++; if (row >= ROWS) { cam(goalY + (window.innerHeight < 520 ? 10 : 60)); setTimeout(() => hop(0, goalY, finish), 350); } else { $('#pr', area).textContent = `${row + 1} / ${ROWS}`; buildRow(row); cam(rowY(row)); } }; setTimeout(() => alive && Speak.say(sayO(target), go), 700); });
      } else { miss++; Sound.splash(); Speak.no(); App.vib([10, 30, 10]); s.el.classList.remove('dip'); void s.el.offsetWidth; s.el.classList.add('dip'); ring(s.dx, s.y + 6); }
    } });
    function finish() { alive = false; Sound.plant(); const gl = $('#rg', rv), cols = ['#F48FB1', '#FFB74D', '#9FA8DA', '#F06292', '#81D4FA', '#CE93D8', '#FFF59D', '#A5D6A7'];
      gl.innerHTML = cols.map((c, i) => { const a = i / cols.length * Math.PI * 2; return `<img src="${flowerSVG(c)}" style="left:calc(50% + ${(Math.cos(a) * 62 - 15).toFixed(0)}px);top:${(Math.sin(a) * 34 - 15).toFixed(0)}px;animation-delay:${(i * 0.08).toFixed(2)}s" alt="">`; }).join('');
      W.celebrate(undefined, 110); setTimeout(() => App.gameOver(g, starsFor(miss, 0, 2), 'You crossed the river!'), 1700); }
    App.onLeave(() => { alive = false; });
    cam(rowY(0), true); drawBall(); buildRow(0); requestAnimationFrame(() => cam(rowY(0), true));
  }

  return { hub, start, LIST, sentPool, fillPool, isOpen: id => !!BY[id] && gameOpen(BY[id]) };
})();
