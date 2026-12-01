// ================= SENTENCES (21 Nov) =================
// The parent sent a reel of a sentence-building sheet (WHO / IS-AM-ARE / DOING WHAT / WHAT / WHERE / WHEN under a picture):
// "Can we make some sentence making activity like this?" Shown 4 IDEA pictures; the parent chose both ways (one question at a
// time, and fill all the boxes), each section in its own language, writing on the screen, and its own home button.
// Then (21 Nov): "Can you give list of sentence? The UI like Words" and "Remove Urdu and add Arabic sentence".
// So: tabs English | Arabic; each tab lists the sentences in groups (cards like the word worlds), each group opens a path of
// its sentences like a word path, and a sentence opens a one-sentence lesson. The two mixed games stay under the groups.
// Data (English and Arabic, the parent's own pictures): js/sentdata.js, made by tools/make_sents.py.
const Sent = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const SENT_LOCK = false;   // testing: every sentence open; true = one after another, like the words
  Object.assign(TALE_SIZES, SENT_SIZES);   // the family and people pictures keep their shape
  const R = SENT_R, BY = {}; R.forEach(r => BY[r.id] = r);
  const GB = {}; SENT_GROUPS.forEach(g => GB[g.id] = g);
  const inG = gid => R.filter(r => r.g === gid);
  const ORDER = { en: ['who', 'be', 'do', 'what', 'where', 'when'], ar: ['who', 'be', 'do', 'what', 'where', 'when'] };   // Arabic 'be' = كَانَ (only in the was / were sentences)
  const LBL_EN = { who: 'WHO', be: 'IS / AM / ARE', do: 'DOING WHAT', what: 'WHAT', where: 'WHERE', when: 'WHEN' };
  const past = r => r.en.be === 'was' || r.en.be === 'were';
  const lbl = (r, k, lang) => lang === 'en' ? (k === 'be' && past(r) ? 'WAS / WERE' : LBL_EN[k]) : k === 'do' ? r.adl : SENT_LBL_AR[k];
  const COL = { who: ['#E8743B', '#FFF1E8', '#D2601F'], be: ['#8E6BD8', '#F3EEFF', '#7450C4'], do: ['#E0A100', '#FFF8DC', '#B07D00'], what: ['#3FA34D', '#EAF8EC', '#2E8A3B'], where: ['#1E88E5', '#E6F2FD', '#1670C2'], when: ['#D84E8A', '#FDEBF3', '#BE3772'] };   // part colour, light, dark (filled box)
  const val = (r, lang) => lang === 'en' ? r.en : r.ar;
  const wrong = (r, lang) => lang === 'en' ? r.ex : r.ax;
  const parts = (r, lang) => ORDER[lang].filter(k => val(r, lang)[k]);
  // the boxes of the worksheet: all six in English; in Arabic the كَانَ box only in the was / were sentences
  const boxKeys = (r, lang) => lang === 'en' ? ORDER.en : ORDER.ar.filter(k => k !== 'be' || r.ar.be);
  // who the questions are about: "What is he doing?" (you talk to the boy: still "he"; you are in the family: "you")
  const AUX = { he: 'is he', it: 'is it', she: 'is she', they: 'are they', I: 'are you', you: 'is he', we: 'are you' };
  const AUXP = { he: 'was he', it: 'was it', she: 'was she', they: 'were they', I: 'were you', you: 'was he', we: 'were you' };
  function qEn(r, k, forAr) {
    const a = (past(r) ? AUXP : AUX)[r.p], d = r.en.do, eq = r.eq || {};
    if (eq[k]) return eq[k];
    const who = r.p === 'I' ? (forAr ? 'Who are you?' : 'Which word do you use for yourself?') : r.p === 'you' ? 'You talk to the boy. Which word?' : r.p === 'we' ? 'You are in the picture. Which word?' : r.pg ? 'Which word fits the picture?' : 'Who is in the picture?';
    return { who, be: past(r) ? 'Which one: was or were?' : 'Which one: is, am or are?', do: `What ${a} doing?`, what: d ? `What ${a} ${d}?` : `What ${a}?`, where: d ? `Where ${a} ${d}?` : `Where ${a}?`, when: d ? `When ${a} ${d}?` : `When ${a} there?` }[k];
  }
  const LD = () => { const d = (App.D.sentL = App.D.sentL || {}); d.en = d.en || {}; d.ar = d.ar || {}; return d; };   // lesson stars by language
  const WD = () => (App.D.sentW = App.D.sentW || {});                                                                   // sentences written on the screen
  const key = (mode, lang) => 'sent_' + mode + '_' + lang;
  let tab = 'en';
  const bg = soft => { SC.garden(App.learnedIds(), soft ? { soft: true } : {}); App.highView(); };
  const src = p => `img/${p}.webp`;
  const sentence = (r, lang, filled, now, just) => {   // filled: parts already found (null = all); gaps for the rest, in each part's colour; now: the gap being filled
    const ws = parts(r, lang).map(k => (filled && !filled.has(k)) ? `<span class="sn-gap ${k === now ? 'now' : ''}" data-k="${k}" style="--c:${COL[k][0]};--l:${COL[k][1]}"></span>`
      : `<i class="${k === just ? 'just' : ''}" style="--c:${COL[k][0]};--l:${COL[k][1]}">${val(r, lang)[k]}</i>`);
    return ws.join(' ') + (lang === 'en' ? '.' : '');
  };
  const plain = (r, lang) => parts(r, lang).map(k => val(r, lang)[k]).join(' ') + (lang === 'en' ? '.' : '');
  const firstUndone = (gid, lang) => inG(gid).find(r => !LD()[lang][r.id]);
  const isOpen = (r, lang) => !SENT_LOCK || App.D.set.unlock || !!LD()[lang][r.id] || firstUndone(r.g, lang) === r;

  // ---------------- the sentence groups and the two sentence games (Sentences page; the English sentences also on the English page) ----------------
  function section(lang, short) {
    const ex = R[2], ex2 = R[20];
    const groups = SENT_GROUPS.map(g => { const rs = inG(g.id), d = rs.filter(r => LD()[lang][r.id]).length;
      return `<div class="world sngr" data-g="${g.id}" data-l="${lang}" style="--c:${g.c[0]};--l:${g.c[1]};--d:${g.c[2]}"><div class="ic sic"><img src="${src(rs[0].pic)}" alt=""></div><div class="wt"><div class="nm">${g.em} ${g.en}</div>
        ${lang === 'ar' ? `<div class="ar gar">${g.ar}</div>` : ''}<div class="bar"><i style="width:${d / rs.length * 100}%"></i></div></div><div class="cnt">${d}<span>/${rs.length}</span></div></div>`; }).join('');
    const card = (mode, pic, ttl, sub) => { const best = App.D.best[key(mode, lang)] || 0;
      return `<div class="sc sng" data-m="${mode}" data-l="${lang}">${best ? `<span class="seen">${'⭐'.repeat(best)}</span>` : ''}<div class="tlc"><img class="tl-img" src="${src(pic)}" alt=""></div><div class="nm">${ttl}</div><div class="tln">${sub}</div></div>`; };
    return `<div class="sech"><b>${short ? '✏️ Make sentences' : `📝 ${lang === 'en' ? 'English sentences' : 'Arabic sentences'}`}</b><span class="tsub">${R.length} sentences</span></div><div class="wgrid">${groups}</div>
      <div class="sech"><b>🎮 Sentence games</b><span class="tsub">6 mixed pictures</span></div>
      <div class="sngames">${card('step', 'tales/boy_ate', 'Step by step', 'One question at a time')}${card('box', lang === 'en' ? ex.pic : ex2.pic, 'Fill the boxes', 'Like a worksheet: all the boxes')}</div>`;
  }
  function bind(root) {
    $$('.sngr', root).forEach(c => App.tap(c, () => { const g = c.dataset.g, l = c.dataset.l; App.Nav.go(() => group(g, l), 'sngroup'); }));
    $$('.sc.sng', root).forEach(c => App.tap(c, () => { const m = c.dataset.m, l = c.dataset.l; App.Nav.go(() => game(m, l), 'sgame2'); }));
  }

  // ---------------- the Sentences page: tabs, the sentence groups (like the word worlds), then the two games ----------------
  function page() {
    bg();
    const el = App.screen(`<div class="top">${App.backBtn()}<div class="chip title-chip" style="color:#8A2B0E">✏️ Sentences</div><div class="grow"></div>${App.starChip()}</div>
      <div class="stabs"><button class="stab" data-t="en">🔤 English</button><button class="stab" data-t="ar">📗 Arabic</button></div>
      <div class="list snlist" id="snl"></div>`, 'wide');
    App.tap($('#back', el), () => App.Nav.back());
    function fill() {
      $$('.stab', el).forEach(b => b.classList.toggle('on', b.dataset.t === tab));
      $('#snl', el).innerHTML = section(tab) + Gram.section(tab);   // grammar in both tabs (23 Nov: "You added only Arabic? Add also in english")
      bind($('#snl', el), tab); Gram.bind($('#snl', el));
    }
    $$('.stab', el).forEach(b => App.tap(b, () => { if (tab === b.dataset.t) return; tab = b.dataset.t; Sound.pop(); fill(); }));
    fill();
  }

  // ---------------- a group: its sentences on a winding path, like a word path ----------------
  function group(gid, lang) {
    const g = GB[gid], rs = inG(gid); bg();
    const el = App.screen(`<div class="top">${App.backBtn()}<div class="chip title-chip" style="color:${g.c[2]}">${g.em} ${g.en}</div><div class="grow"></div>${App.starChip()}</div><div class="path" id="path"></div>`);
    App.tap($('#back', el), () => App.Nav.back());
    const pathEl = $('#path', el), W0 = pathEl.clientWidth || 360, step = 190;
    const cols = W0 >= 760 ? Math.max(2, Math.min(6, Math.floor((W0 - 20) / 220))) : 1, rowStep = step + 30;
    const pts = cols === 1 ? rs.map((r, i) => ({ x: W0 * (i % 2 ? 0.68 : 0.32), y: 100 + i * step }))
      : rs.map((r, i) => { const row = Math.floor(i / cols), c0 = i % cols, c = row % 2 ? cols - 1 - c0 : c0; return { x: W0 * (c + 0.5) / cols, y: 100 + row * rowStep, r: row }; });
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i];
      if (cols === 1) { d += ` C ${a.x} ${a.y + 85}, ${b.x} ${b.y - 85}, ${b.x} ${b.y}`; continue; }
      if (a.r === b.r) { const dx = b.x - a.x, wv = i % 2 ? 22 : -22; d += ` C ${a.x + dx / 3} ${a.y - wv}, ${a.x + 2 * dx / 3} ${b.y + wv}, ${b.x} ${b.y}`; }
      else { const s = a.x > W0 / 2 ? 1 : -1, k = W0 / cols * 0.62; d += ` C ${a.x + s * k} ${a.y}, ${b.x + s * k} ${b.y}, ${b.x} ${b.y}`; } }
    const H = cols > 1 ? 130 + Math.ceil(rs.length / cols) * rowStep : 130 + (rs.length - 1) * step + 100;
    const cur = firstUndone(gid, lang);
    let html = `<svg class="pathsvg" width="${W0}" height="${H}"><path d="${d}" stroke="#FFF6E0" stroke-width="24" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${g.c[0]}" stroke-width="5" fill="none" stroke-dasharray="2 14" stroke-linecap="round"/></svg>`;
    rs.forEach((r, i) => { const st = LD()[lang][r.id], open = isOpen(r, lang), cls = st ? 'done' : r === cur ? 'cur' : open ? 'open' : 'lock';
      html += `<div class="node pic snd ${cls}" data-id="${r.id}" style="left:${pts[i].x}px;top:${pts[i].y}px">${st ? `<span class="badge">✓</span>` : ''}<img src="${src(r.pic)}" alt="">
        <div class="snt">${lang === 'en' ? `<div class="se">${plain(r, 'en')}</div>` : `<div class="ar">${plain(r, 'ar')}</div><div class="m">${r.aen}</div>`}</div>${open ? '' : `<div class="lkb">${App.ICON.lock}</div>`}</div>`; });
    pathEl.innerHTML = `<div style="position:relative;height:${H}px">${html}</div>`;
    // a long sentence steps its words down until it fits its box (the picture keeps its size)
    $$('.node.snd .snt', el).forEach(t => { const a = t.firstElementChild; let f = parseFloat(getComputedStyle(a).fontSize), n = 0; while (t.scrollHeight > t.clientHeight + 1 && n++ < 14) a.style.fontSize = (f -= 0.5) + 'px'; });
    $$('.node.snd', el).forEach(n => App.tap(n, () => { const r = BY[n.dataset.id]; if (isOpen(r, lang)) App.Nav.go(() => lesson(r.id, lang), 'snles'); else { Sound.soft(); App.toast('Do the glowing sentence first ✨'); } }));
    const c = $('.node.cur', el); if (c && !App.Nav.restoring) setTimeout(() => c.isConnected && c.scrollIntoView({ block: 'center', behavior: 'smooth' }), 300);
  }

  // ---------------- one sentence (from the path) ----------------
  function lesson(id, lang) { const r = BY[id]; play('step', lang, [r], { lesson: true }); }
  // ---------------- a mixed game: 6 pictures, each one sentence ----------------
  function game(mode, lang) {
    const pool = App.shuffle(R.slice()), are = pool.find(r => r.p === 'they'), me = pool.find(r => r.p === 'I');
    const list = App.shuffle([are, me].concat(pool.filter(r => r !== are && r !== me && r.p !== 'I').slice(0, 4)));
    for (let i = 1; i < list.length; i++) if (list[i].pic === list[i - 1].pic) { const j = (i + 2) % list.length; [list[i], list[j]] = [list[j], list[i]]; }
    play(mode, lang, list, {});
  }

  function flyTo(btn, tgt, k, ar) {   // a copy of the chosen word moves into its box, so he sees where it goes
    if (!tgt) return; const a = btn.getBoundingClientRect(), b = tgt.getBoundingClientRect(), f = document.createElement('div');
    f.className = 'sn-fly' + (ar ? ' ar' : ''); f.textContent = btn.textContent; f.style.cssText = `--c:${COL[k][0]};--l:${COL[k][1]};left:${a.left + a.width / 2}px;top:${a.top + a.height / 2}px;font-size:${getComputedStyle(btn).fontSize}`;
    document.body.appendChild(f);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    f.animate([{ transform: 'translate(-50%,-50%)', opacity: 1 }, { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`, opacity: 1, offset: .85 }, { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`, opacity: 0 }], { duration: 560, easing: 'cubic-bezier(.4,.1,.3,1)' }).onfinish = () => f.remove();
  }
  // a long choice (The ant and the grasshopper) steps its words down to fit its button on a small phone
  const fitOpts = cd => $$('.sn-o', cd).forEach(b => { let f = parseFloat(getComputedStyle(b).fontSize), n = 0; while (b.scrollWidth > b.clientWidth + 1 && n++ < 16) b.style.fontSize = (f -= 0.5) + 'px'; });
  function play(mode, lang, list, opt) {
    const ar = lang === 'ar', A = ar ? 'ar' : '', g0 = GB[list[0].g];
    const opts = {}; list.forEach(r => { opts[r.id] = {}; parts(r, lang).forEach(k => opts[r.id][k] = App.shuffle(k === 'be' && lang === 'en' ? (r.beo || ['is', 'am', 'are']).slice() : [val(r, lang)[k]].concat(wrong(r, lang)[k] || []).slice(0, 3))); });
    let ri = 0, miss = 0;
    bg(true);
    const title = opt.lesson ? `${g0.em} ${g0.en}` : `✏️ ${mode === 'box' ? 'Fill the boxes' : 'Make a sentence'}`;
    const el = App.screen(`<div class="top">${App.backBtn()}<div class="chip title-chip">${title}</div><div class="grow"></div>${App.starChip()}</div>
      <div class="tl-pic" id="pic"></div><div class="bottom"><div class="card sn-card ${ar ? 'rtl sn-ar' : ''} snm-${mode}" id="cd"></div></div>`, 'sn-scr');
    App.tap($('#back', el), () => App.Nav.back());
    const cd = $('#cd', el);
    const jrHere = !!opt.lesson && typeof Journey !== 'undefined' && Journey.isAct('n', list[0].id, lang);   // this sentence is a step of the journey
    const nextR = opt.lesson ? (() => { const rs = inG(list[0].g); return rs[rs.indexOf(list[0]) + 1]; })() : null;
    // the card for one state of a sentence. s: { ks (questions in order), at, filled, sel (box mode), final }
    function html(r, s) {
      const k = s.final ? null : (mode === 'box' ? s.sel : s.ks[s.at]);
      const nk = s.final ? null : mode === 'box' ? s.ks.find(q => !s.filled.has(q) && q !== k) : s.ks[s.at + 1];
      const boxes = () => boxKeys(r, lang).map(b => { const has = !!val(r, lang)[b], f = s.filled.has(b), st = !has ? 'none' : f ? 'f' : b === k ? 'on' : b === nk ? 'nx' : 'up';
        const tag = st === 'f' ? '<i class="tg ck">✓</i>' : st === 'on' ? '<i class="tg now">NOW</i>' : st === 'nx' ? '<i class="tg nxt">NEXT</i>' : '';
        return `<div class="sn-box ${st} ${b === s.just ? 'just' : ''}" data-k="${b}" style="--c:${COL[b][0]};--l:${COL[b][1]};--d:${COL[b][2]}">${tag}<b class="${A}">${lbl(r, b, lang)}</b><span class="${A}">${!has ? '—' : f ? val(r, lang)[b] : '?'}</span></div>`; }).join('');
      const bx = !s.final && mode === 'box' ? 'bx' : '';   // on a small phone the boxes already show the sentence, so the line waits for the end
      const nextBtn = !opt.lesson ? `<button class="btn green" id="nx"><span class="bl"><b>Next picture</b></span><span class="ni">${App.ICON.next}</span></button>`
        : jrHere ? `<button class="btn green" id="nx"><span class="bl"><b>Next step</b><small class="ur">اگلا قدم</small></span><span class="ni">${App.ICON.next}</span></button>`
        : nextR ? `<button class="btn green" id="nx"><span class="bl"><b>Next sentence</b></span><span class="ni">${App.ICON.next}</span></button>` : `<button class="btn green" id="nx"><span class="bl"><b>Done ✓</b></span></button>`;
      return `${r.bn ? `<div class="sn-you">${r.bn}</div>` : ''}
        ${mode === 'box' ? `<div class="sn-boxes ${boxKeys(r, lang).length === 5 ? 'b5' : ''}">${boxes()}</div>` : `<div class="sn-dots">${s.ks.map((_, i) => `<span class="${s.final || i < s.at ? 'd' : i === s.at ? 'c' : ''}"></span>`).join('')}</div>`}
        ${s.final ? `<div class="sn-done">🎉 You made a sentence!</div>` : `<div class="sn-qb" style="--c:${COL[k][0]};--l:${COL[k][1]}">${ar ? (k === 'do' || k === 'be' ? '<button class="sn-rule" id="snr">💡 Rule</button>' : '') : `<span class="sn-qk">${lbl(r, k, 'en')}</span>${k === 'be' ? '<button class="sn-rule" id="snr">💡 Rule</button>' : ''}`}<div class="sn-q ${A}">${ar ? r.aq[k] : qEn(r, k)}</div>${ar ? `<div class="sn-qe">${qEn(r, k, true)}</div>` : ''}</div>
        <div class="sn-opts">${opts[r.id][k].map(o => `<button class="sn-o ${A}" style="--c:${COL[k][0]};--l:${COL[k][1]}">${o}</button>`).join('')}</div>`}
        <div class="sn-lbl ${bx}">${s.final || mode === 'box' ? 'COMPLETE SENTENCE' : 'YOUR SENTENCE'}</div><div class="sn-sent ${A} ${bx}">${sentence(r, lang, s.final ? null : s.filled, k, s.just)}</div>
        ${ar ? `<div class="sn-mean ${s.final ? '' : 'hide'}">${r.aen}</div>` : ''}
        ${s.final ? `<div class="sn-row"><button class="btn white" id="wr"><span class="bl"><b>✍️ Write it</b></span></button>${nextBtn}</div>` : ''}`;
    }
    // one card height for the whole game (every step of every picture, and the writing pad), so the pictures never grow or shrink
    function measure() {   // in a hidden copy of the card, so the card on screen is never touched
      const g = cd.cloneNode(false); g.removeAttribute('id'); g.classList.remove('writing');
      g.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;left:0;top:0;width:${cd.getBoundingClientRect().width}px;min-height:0`;
      cd.parentNode.appendChild(g); let h = 0;
      list.forEach(r => { const ks = parts(r, lang), filled = new Set();
        for (let at = 0; at <= ks.length; at++) { g.innerHTML = html(r, { ks, at, filled, sel: ks[at], final: at === ks.length }); fitOpts(g); h = Math.max(h, g.offsetHeight); if (at < ks.length) filled.add(ks[at]); }
        [0, ks.length - 1].forEach(i => { g.innerHTML = padHTML(r, lang, i).replace('id="cv"', ''); h = Math.max(h, g.offsetHeight); }); });
      g.remove(); cd.style.minHeight = Math.max(h, parseFloat(cd.style.minHeight) || 0) + 'px';
    }
    measure();
    // if a font was still loading, measure again once it is in (the words change size a little)
    if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(() => el.isConnected && measure());
    function round() {
      if (ri >= list.length) return over();
      const r = list[ri], ks = parts(r, lang), s = { ks, at: 0, filled: new Set(), sel: ks[0], final: false }; let rmiss = 0; cd.dataset.id = r.id;
      $('#pic', el).innerHTML = Tales.pic(r.pic, '', true); $('#pic', el).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
      function draw() {
        cd.innerHTML = html(r, s);
        if (s.final) {
          App.tap($('#wr', cd), () => writePad(r, lang, draw));
          const go = () => { if (!el.isConnected) return;
            if (!opt.lesson) { ri++; return round(); }
            if (jrHere) return Journey.next();   // 🗺️ the journey's next step (2 Dec)
            if (nextR) App.Nav.swap(() => lesson(nextR.id, lang), 'snles'); else App.Nav.back();
          };
          // 🗣️ Say it (25 Nov, js/speak.js): he reads the finished sentence out loud before the next one
          App.tap($('#nx', cd), () => { if (typeof Speak !== 'undefined' && Speak.mode() !== 'off' && !s.said) { s.said = true; Speak.say(ar ? { lang, ar: plain(r, 'ar'), en: r.aen, tag: 'Read it out loud!' } : { lang, en: plain(r, 'en'), tag: 'Read it out loud!' }, go); } else go(); });
          return;
        }
        fitOpts(cd); const k0 = mode === 'box' ? s.sel : ks[s.at];
        const rb = $('#snr', cd); if (rb) App.tap(rb, () => Gram.showRule(ar ? (k0 === 'be' ? 'a_kana' : 'a_pre') : past(r) ? 'was' : 'be'));   // the am / is / are rule; in Arabic the first-letter rule (23 Nov)
        const k = mode === 'box' ? s.sel : ks[s.at]; let first = true, busy = false;   // busy: one right answer is moving into its box
        if (mode === 'box') $$('.sn-box', cd).forEach(b => { const bk = b.dataset.k; if (val(r, lang)[bk] && !s.filled.has(bk) && bk !== k) App.tap(b, () => { s.sel = bk; Sound.pop(); draw(); }); });
        $$('.sn-o', cd).forEach(b => App.tap(b, () => {
          if (busy) return;
          if (b.textContent !== val(r, lang)[k]) { if (first) { miss++; rmiss++; } first = false; Sound.soft(); Speak.no(); App.vib([10, 40, 10]); b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong'); if (rb) { rb.classList.add('glow'); App.toast('Look at the rule 💡'); } else App.toast('Look at the picture again 🌼'); return; }
          busy = true; Sound.good(); Speak.yes(); App.vib(15); b.classList.add('right'); $$('.sn-o,.sn-box', cd).forEach(x => x.style.pointerEvents = 'none');
          const rr = b.getBoundingClientRect(); if (first) App.flyStar(rr.left + rr.width / 2, rr.top);
          flyTo(b, mode === 'box' ? $(`.sn-box[data-k="${k}"] span`, cd) : $(`.sn-gap[data-k="${k}"]`, cd), k, ar);
          setTimeout(() => { if (!el.isConnected) return; s.filled.add(k); s.just = k; s.at++; s.sel = ks.find(q => !s.filled.has(q));
            if (s.filled.size >= ks.length) { s.final = true; Sound.win(); W.celebrate(undefined, 70); if (opt.lesson) done(r, rmiss); }
            draw(); s.just = null; }, 560);
        }));
      }
      draw(); cd.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250 });
    }
    function done(r, m) {   // a sentence from the path: stars like the word lessons (3 with no mistakes, 2 with one or two, else 1)
      const st = m === 0 ? 3 : m <= 2 ? 2 : 1, old = LD()[lang][r.id] || 0;
      if (st > old) { LD()[lang][r.id] = st; App.addStars(st - old); }
      App.save(); App.jrEnd('n', r.id, null, lang);
    }
    function over() {
      if (!el.isConnected) return;
      const stars = miss <= 1 ? 3 : miss <= 4 ? 2 : 1, k2 = key(mode, lang); if (stars > (App.D.best[k2] || 0)) App.D.best[k2] = stars; App.addStars(stars); App.save(); Sound.win(); W.celebrate(undefined, 120);
      const m = App.modal(`<div class="big-praise"><div class="e" style="font-size:26px">Well done! You made sentences!</div>${App.starsRow(stars)}</div>
        <div class="row" style="margin-top:12px"><button class="btn white" id="ag"><b>🔁 Again</b></button><button class="btn snbtn" id="bk"><b>✏️ Sentences</b></button></div>`);
      App.tap($('#ag', m), () => { App.closeModal(); App.Nav.swap(() => game(mode, lang), 'sgame2'); });
      App.tap($('#bk', m), () => { App.closeModal(); App.Nav.back(); });
      App.jrEnd('ng', mode, m, lang);   // 🗺️ the journey (2 Dec)
    }
    round();
  }

  // ---------------- writing on the screen ----------------
  // The parent asked "Can kid write on screen?": yes. He copies the sentence one part at a time with a finger (or the mouse),
  // over a faint copy of the words on lined paper. Clear wipes it; the app does not read or mark the handwriting.
  function padHTML(r, lang, i) {
    const A = lang === 'ar' ? 'ar' : '', ks = parts(r, lang), last = i === ks.length - 1;
    return `<div class="sn-tag">✍️ Write it with your finger</div>
      <div class="sn-sent small ${A}">${ks.map((kk, j) => `<i class="${j === i ? 'now' : 'dim'}" style="--c:${COL[kk][0]};--l:${COL[kk][1]}">${val(r, lang)[kk]}</i>`).join(' ')}${lang === 'en' ? '.' : ''}</div>
      <div class="sn-pad"><canvas id="cv"></canvas></div>
      <div class="sn-dots">${ks.map((_, j) => `<span class="${j < i ? 'd' : j === i ? 'c' : ''}"></span>`).join('')}</div>
      <div class="sn-row"><button class="btn white" id="cl"><span class="bl"><b>🧽 Clear</b></span></button><button class="btn ${last ? 'yellow' : 'green'}" id="nw"><span class="bl"><b>${last ? 'I wrote it! ⭐' : 'Next'}</b></span>${last ? '' : `<span class="ni">${App.ICON.next}</span>`}</button></div>`;
  }
  function writePad(r, lang, back) {
    const ar = lang === 'ar', ks = parts(r, lang), cd = document.getElementById('cd'); let i = 0;
    cd.classList.add('writing');
    function show() {
      const k = ks[i]; cd.innerHTML = padHTML(r, lang, i);
      const cv = $('#cv', cd), box = cv.parentNode, dpr = Math.min(2, window.devicePixelRatio || 1), W0 = box.clientWidth, H0 = box.clientHeight;
      cv.width = Math.round(W0 * dpr); cv.height = Math.round(H0 * dpr); cv.style.width = W0 + 'px'; cv.style.height = H0 + 'px';
      const x = cv.getContext('2d'); x.scale(dpr, dpr);
      const word = val(r, lang)[k], col = COL[k][0];
      const guide = () => {
        x.clearRect(0, 0, W0, H0); x.lineWidth = 2;
        if (!ar) {    // copybook lines: top, dashed middle, red base line, bottom
          const top = H0 * .14, mid = H0 * .42, base = H0 * .7, desc = H0 * .9;
          x.strokeStyle = '#B9CBE0'; [top, desc].forEach(y => { x.beginPath(); x.moveTo(10, y); x.lineTo(W0 - 10, y); x.stroke(); });
          x.setLineDash([8, 8]); x.beginPath(); x.moveTo(10, mid); x.lineTo(W0 - 10, mid); x.stroke(); x.setLineDash([]);
          x.strokeStyle = '#EF9A9A'; x.beginPath(); x.moveTo(10, base); x.lineTo(W0 - 10, base); x.stroke();
          let fs = (base - top) * 1.3; x.font = `600 ${fs}px 'Baloo 2'`; const w = x.measureText(word).width; if (w > W0 * .9) { fs *= W0 * .9 / w; x.font = `600 ${fs}px 'Baloo 2'`; }
          x.fillStyle = col + '66'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillText(word, W0 / 2, base);
        } else {      // Arabic: a red base line, a light top line, the word big and faint in the Quran font to write over
          const base = H0 * .62; x.strokeStyle = '#B9CBE0'; x.beginPath(); x.moveTo(10, H0 * .1); x.lineTo(W0 - 10, H0 * .1); x.stroke();
          x.strokeStyle = '#EF9A9A'; x.beginPath(); x.moveTo(10, base); x.lineTo(W0 - 10, base); x.stroke();
          let fs = H0 * .4; x.font = `${fs}px 'AlQalam'`; x.direction = 'rtl'; const w = x.measureText(word).width; if (w > W0 * .9) { fs *= W0 * .9 / w; x.font = `${fs}px 'AlQalam'`; }
          x.fillStyle = col + '66'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillText(word, W0 / 2, base);
        }
      };
      guide();
      let down = false, last = null, ink = false; const lw = Math.max(5, Math.min(10, H0 * .045));
      const pt = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
      cv.addEventListener('pointerdown', e => { down = true; last = pt(e); try { cv.setPointerCapture(e.pointerId); } catch (er) {} x.fillStyle = '#1E3A8A'; x.beginPath(); x.arc(last[0], last[1], lw / 2, 0, 7); x.fill(); ink = true; e.preventDefault(); });
      cv.addEventListener('pointermove', e => { if (!down) return; const p = pt(e); x.strokeStyle = '#1E3A8A'; x.lineWidth = lw; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(last[0], last[1]); x.lineTo(p[0], p[1]); x.stroke(); last = p; e.preventDefault(); });
      const up = () => { down = false; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('pointerleave', up);
      App.tap($('#cl', cd), () => { guide(); ink = false; Sound.pop(); });
      App.tap($('#nw', cd), () => {
        if (!ink) { App.toast('Write it with your finger first ✍️'); return; }
        Sound.good(); i++;
        if (i < ks.length) return show();
        const id = r.id + '_' + lang;
        if (!WD()[id]) { WD()[id] = 1; App.addStars(1); const b = $('#nw', cd).getBoundingClientRect(); App.flyStar(b.left + b.width / 2, b.top); }
        App.save(); W.celebrate(undefined, 60); cd.classList.remove('writing'); back();
      });
    }
    show();
  }
  return { page, section, bind, group, lesson, game, R };
})();
