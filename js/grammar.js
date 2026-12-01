// ================= GRAMMAR RULES (23 Nov) =================
// The parent sent a "Grammar Rules" picture (I → am; He, She, It → is; You, We, They → are; was / were; have / has) and asked
// "how can we add these?". Shown 4 IDEA pictures (shots/grammar_ideas.jpg); the parent: "make all option. then will decide".
// So: 3 rule lessons on the English page (a chart with arrows and the parent's pictures, examples, a quick check),
// two games (Arrow match, Fill the gap with a 💡 Rule card), and a 💡 Rule button on the IS / AM / ARE box in Sentences.
// The parent's picture put "has" with I / You / We / They; that is a mistake: has goes with He / She / It (told the parent).
// Then: "add all these in Arabic section allso". Arabic has no am / is / are, so the Arabic rules are the ones doing the same
// jobs: the present verb's first letter (اَشْرَبُ تَشْرَبُ يَشْرَبُ نَشْرَبُ يَشْرَبُوْنَ), كَانَ for was / were, عِنْدَ + ending for have / has.
// Data in js/gramdata.js (tools/make_gram_ar.py). They sit in the Arabic tab of the Sentences page, with the same two games.
const Gram = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const src = p => `img/${p}.webp`;
  // ---------- English ----------
  const PIC_EN = { I: 'people/ana_boy', You: 'people/anta', He: 'people/huwa', She: 'people/hiya', It: 'animals/cat', We: 'people/nahnu', They: 'people/hum' };
  const RULES_EN = [
    { id: 'be', name: 'am · is · are', sub: 'I am · He is · They are',
      verbs: [{ v: 'am', c: '#1E88E5', p: ['I'] }, { v: 'is', c: '#8E6BD8', p: ['He', 'She', 'It'] }, { v: 'are', c: '#3FA34D', p: ['You', 'We', 'They'] }],
      tip: '<b>I</b> goes with <i style="--c:#1E88E5">am</i>. <b>He, she, it</b> go with <i style="--c:#8E6BD8">is</i>. <b>You, we, they</b> go with <i style="--c:#3FA34D">are</i>.',
      ex: [['people/ana_boy', 'I [am] a boy.'], ['tales/boy_read', 'He [is] reading.'], ['tales/cats_found', 'They [are] cats.']] },
    { id: 'was', name: 'was · were', sub: 'Yesterday I was · we were',
      verbs: [{ v: 'was', c: '#F08C00', p: ['I', 'He', 'She', 'It'] }, { v: 'were', c: '#E53935', p: ['You', 'We', 'They'] }],
      tip: '<i style="--c:#F08C00">was</i> and <i style="--c:#E53935">were</i> are for <b>before</b> (yesterday). <b>I, he, she, it</b> use <i style="--c:#F08C00">was</i>. <b>You, we, they</b> use <i style="--c:#E53935">were</i>.',
      ex: [['tales/boy_slept', 'Yesterday, he [was] sleeping.'], ['tales/ant_both', 'Yesterday, they [were] talking.'], ['tales/dog_bridge', 'Yesterday, it [was] on the bridge.']] },
    { id: 'have', name: 'have · has', sub: 'I have · He has',
      verbs: [{ v: 'have', c: '#00897B', p: ['I', 'You', 'We', 'They'] }, { v: 'has', c: '#D84E8A', p: ['He', 'She', 'It'] }],
      tip: '<b>I, you, we, they</b> use <i style="--c:#00897B">have</i>. <b>He, she, it</b> use <i style="--c:#D84E8A">has</i>.',
      ex: [['people/ana_boy', 'I [have] two hands.'], ['tales/boy_ate', 'He [has] an apple.'], ['tales/ant_carry', 'It [has] a seed.']] },
  ];
  const FILL_EN = [
    ['be', 'tales/boy_read', 'He [is] reading a book.'], ['be', 'people/ana_boy', 'I [am] a boy.'], ['be', 'tales/cats_found', 'They [are] looking at the bread.'],
    ['be', 'tales/ant_carry', 'It [is] carrying a seed.'], ['be', 'people/hiya', 'She [is] a girl.'], ['be', 'people/nahnu', 'We [are] a family.'],
    ['be', 'people/anta', 'You [are] my friend.'], ['be', 'tales/ant_both', 'They [are] talking.'], ['be', 'tales/boy_slept', 'He [is] sleeping.'], ['be', 'animals/cat', 'It [is] a cat.'],
    ['was', 'tales/boy_slept', 'Yesterday, he [was] sleeping.'], ['was', 'tales/ant_both', 'Yesterday, they [were] talking.'], ['was', 'tales/dog_bridge', 'Yesterday, it [was] on the bridge.'],
    ['was', 'people/nahnu', 'Last night, we [were] at home.'], ['was', 'people/ana_boy', 'Yesterday, I [was] at school.'], ['was', 'people/anta', 'Yesterday, you [were] at the masjid.'],
    ['was', 'tales/cats_found', 'They [were] hungry.'], ['was', 'people/hiya', 'Yesterday, she [was] at home.'],
    ['have', 'tales/boy_read', 'He [has] a book.'], ['have', 'tales/boy_ate', 'He [has] an apple.'], ['have', 'tales/ant_carry', 'It [has] a seed.'],
    ['have', 'people/ana_boy', 'I [have] two hands.'], ['have', 'people/nahnu', 'We [have] a big family.'], ['have', 'tales/cats_found', 'They [have] some bread.'],
    ['have', 'people/anta', 'You [have] a topi.'], ['have', 'people/hiya', 'She [has] a green scarf.'], ['have', 'tales/dog_walk', 'It [has] the bread.'],
    // 23 Nov, the parent: "Please add more sentence for I, am, You, we, he she. Was were. For all"
    ['be', 'tales/boy_wrote', 'I [am] writing.'], ['be', 'tales/boy_read', 'You [are] reading a book.'], ['be', 'family/father', 'He [is] my father.'],
    ['be', 'family/mother', 'She [is] my mother.'], ['be', 'family/brothers', 'We [are] brothers.'], ['be', 'people/hunna', 'They [are] girls.'], ['be', 'tales/boy_heard', 'He [is] listening.'],
    ['was', 'tales/boy_read', 'I [was] reading a book yesterday.'], ['was', 'tales/boy_drank', 'You [were] drinking water yesterday.'], ['was', 'family/girl', 'She [was] at home yesterday.'],
    ['was', 'family/brothers', 'We [were] at the masjid yesterday.'], ['was', 'people/hum', 'They [were] at the masjid yesterday.'], ['was', 'tales/boy_wrote', 'He [was] writing last night.'],
    ['have', 'family/girl', 'She [has] a pink scarf.'], ['have', 'family/father', 'He [has] a beard.'], ['have', 'tales/boy_wrote', 'I [have] a pen.'],
  ].map(([r, pic, s]) => ({ r, pic, s, a: s.match(/\[(.+?)\]/)[1] }));
  // ---------- the two languages ----------
  const AR = GRAM_AR, PB = {}; AR.pron.forEach(p => PB[p.k] = p);
  const L = {
    en: { ar: false, pron: Object.keys(PIC_EN), pic: k => PIC_EN[k], lab: k => `<b>${k}</b>`, rules: RULES_EN, fill: FILL_EN, home: '🔤 English', key: '' },
    ar: { ar: true, pron: AR.pron.map(p => p.k), pic: k => PB[k].pic, lab: k => `<b class="ar">${PB[k].ar}</b><small>${PB[k].en}</small>`, rules: AR.rules, fill: AR.fill, home: '✏️ Sentences', key: '_ar' },
  };
  const RB = {}; ['en', 'ar'].forEach(l => L[l].rules.forEach(r => { RB[r.id] = r; r.lang = l; }));
  const PRE = { 'ا': '#1E88E5', 'ت': '#8E6BD8', 'ي': '#3FA34D', 'ن': '#F08C00' };
  function colOf(r, w) {   // a word's colour: its colour in the chart, or (other verbs in the first Arabic rule) the colour of its first letter
    const v = r.verbs.find(x => x.v === w); if (v) return v.c;
    if (r.id === 'a_pre') return /وْنَ$/.test(w) ? '#00897B' : PRE[w[0]] || '#5F6B76';
    return '#5F6B76';
  }
  const GD = () => (App.D.gram = App.D.gram || {});
  const bg = () => { SC.garden(App.learnedIds(), { soft: true }); App.highView(); };
  const vchip = (r, v, cls = '') => `<span class="gv ${cls} ${r.lang === 'ar' ? 'ar' : ''}" style="--c:${colOf(r, v)}">${v}</span>`;
  const sentHTML = (r, s, show) => s.replace(/\[(.+?)\]/, (m, w) => show ? `<i class="gw" style="--c:${colOf(r, w)}">${w}</i>` : '<span class="ggap"></span>');
  const rname = r => r.lang === 'ar' ? `<span class="ar">${r.name}</span>` : r.name;

  // ---------------- the rule chart: pronouns with the parent's pictures, each word with arrows to its pronouns ----------------
  function chartHTML(r) {
    const l = L[r.lang];
    return `<div class="gchart ${l.ar ? 'rtl' : ''}" ${l.ar ? 'dir="rtl"' : ''}><svg class="garr"></svg>${r.verbs.map(v => `<div class="ggrp"><div class="gps">${v.p.map(p => `<div class="gp" data-p="${p}"><img src="${src(l.pic(p))}" alt="">${l.lab(p)}</div>`).join('')}</div>
      <span class="gv big ${l.ar ? 'ar' : ''}" data-to="${v.p.join(',')}" style="--c:${v.c}">${v.v}</span></div>`).join('')}</div>`;
  }
  function drawArrows(root) {   // from each word to each of its pronouns, in the word's colour (either side: Arabic charts are mirrored)
    const ch = root.classList && root.classList.contains('gchart') ? root : $('.gchart', root), svg = ch && $('svg.garr', ch); if (!svg) return;
    const box = ch.getBoundingClientRect(); svg.setAttribute('width', box.width); svg.setAttribute('height', box.height); let h = '';
    $$('[data-to]', ch).forEach(c => { const cr = c.getBoundingClientRect(), col = c.style.getPropertyValue('--c');
      c.dataset.to.split(',').filter(Boolean).forEach(p => { const t = $(`.gp[data-p="${p}"]`, ch); if (!t) return; const tr = t.getBoundingClientRect(), right = cr.left > tr.left, s = right ? 1 : -1;
        const x1 = (right ? cr.left - 4 : cr.right + 4) - box.left, y1 = cr.top + cr.height / 2 - box.top, x2 = (right ? tr.right + 8 : tr.left - 8) - box.left, y2 = tr.top + tr.height / 2 - box.top, k = Math.max(16, Math.abs(x1 - x2) * 0.45);
        h += `<path d="M${x1},${y1} C${x1 - s * k},${y1} ${x2 + s * k},${y2} ${x2},${y2}" stroke="${col}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M${x2},${y2} l${s * 11},-7 M${x2},${y2} l${s * 11},7" stroke="${col}" stroke-width="4" stroke-linecap="round" fill="none"/>`; }); });
    svg.innerHTML = h;
  }
  function keepArrows(el, root) {   // redraw after pictures and fonts load and when the window changes size
    const go = () => el.isConnected && drawArrows(root);
    go(); $$('img', root).forEach(i => i.complete || i.addEventListener('load', go)); document.fonts && document.fonts.ready.then(go); setTimeout(go, 400);
    const ro = () => { if (!el.isConnected) return removeEventListener('resize', ro); go(); }; addEventListener('resize', ro);
  }
  // the small rule card (the 💡 Rule button in the games and in Sentences)
  function ruleMini(id) { const r = RB[id], l = L[r.lang];
    return `<div class="grule"><div class="grh">💡 Rule · ${rname(r)}</div>${r.lang === 'ar' ? `<div class="grn">${r.en}</div>` : ''}${r.verbs.map(v => `<div class="grr ${l.ar ? 'rtl' : ''}">${vchip(r, v.v)}<span>${l.ar ? `<span class="ar">${v.p.map(p => PB[p].ar).join('، ')}</span> <small>(${v.p.map(p => PB[p].en).join(', ')})</small>` : v.p.join(' · ')}</span></div>`).join('')}${r.id === 'was' ? '<div class="grn">for before: yesterday, last night</div>' : ''}</div>`; }
  function showRule(id) { const m = App.modal(`${ruleMini(id)}<div style="margin-top:12px"><button class="btn green" id="gok"><span class="bl"><b>Got it 👍</b></span></button></div>`); App.tap($('#gok', m), () => App.closeModal()); }

  // ---------------- the section: English page (en) or the Arabic tab of Sentences (ar) ----------------
  function section(lang = 'en') {
    const l = L[lang];
    const rows = l.rules.map(r => { const st = GD()[r.id];
      return `<div class="enode gnode ${st ? 'done' : 'cur'}" data-r="${r.id}">${st ? '<span class="badge">✓</span>' : ''}<div class="gmini">${(r.mini || r.verbs.map(v => v.v)).map(v => vchip(r, v)).join('')}</div>
        <div>${l.ar ? `<div class="es ar gesa">${r.name}</div><div class="gsub">${r.en} · ${r.sub}</div>` : `<div class="es">${r.name}</div><div class="gsub">${r.sub}</div>`}</div></div>`; }).join('');
    const card = (id, e, t, s) => { const b = App.D.best[id + l.key] || 0; return `<div class="sc ggame" data-g="${id}" data-l="${lang}">${b ? `<span class="seen">${'⭐'.repeat(b)}</span>` : ''}<div class="gge">${e}</div><div class="nm">${t}</div><div class="tln">${s}</div></div>`; };
    return `<div class="sech"><b>📏 ${l.ar ? 'Arabic grammar' : 'Grammar rules'}</b><span class="tsub">${l.rules.length} rules</span></div>${rows}
      <div class="sech"><b>🎮 Grammar games</b><span class="tsub">2 games</span></div><div class="ggames">${card('gmatch', '🎯', 'Arrow match', 'Join each word to its partner')}${card('gfill', '✏️', 'Fill the gap', l.ar ? '<span class="ar">يَشْرَبُ · كَانَ · عِنْدَهٗ</span>' : 'He ___ reading. is / am / are')}</div>`;
  }
  function bind(el) {
    $$('.gnode', el).forEach(n => App.tap(n, () => App.Nav.go(() => lesson(n.dataset.r), 'glesson')));
    $$('.ggame', el).forEach(n => App.tap(n, () => App.Nav.go(() => game(n.dataset.g, n.dataset.l), 'ggame')));
  }

  // ---------------- a rule lesson: 1 the chart, 2 examples, 3 a quick check (3 sentences) ----------------
  function lesson(id) { bg(); step({ r: RB[id] }, 0); }
  const top = i => { let s = ''; for (let k = 0; k < 3; k++) s += `<span class="${k < i ? 'done' : k === i ? 'on' : ''}"></span>`; return `<div class="top">${App.backBtn('x', App.ICON.home)}<div class="steps">${s}</div>${App.starChip()}</div>`; };
  function step(st, i) {
    const r = st.r, l = L[r.lang];
    if (i === 0) {
      const el = App.screen(`${top(0)}<div class="glist"><div class="card gcard"><div class="gtag">📏 Rule · ${rname(r)}</div>${l.ar ? `<div class="gen">${r.en}</div>` : ''}${chartHTML(r)}<div class="gtip">${r.tip}</div>
        <div style="margin-top:12px"><button class="btn green" id="go"><span class="bl"><b>Next</b></span><span class="ni">${App.ICON.next}</span></button></div></div></div>`, 'gscr');
      App.tap($('#x', el), () => App.Nav.back()); keepArrows(el, el); App.tap($('#go', el), () => step(st, 1)); return;
    }
    if (i === 1) {
      const el = App.screen(`${top(1)}<div class="glist"><div class="card gcard"><div class="gtag">📏 ${rname(r)} · examples</div>
        ${r.ex.map(([pic, s, m]) => `<div class="gex"><img src="${src(pic)}" alt="">${l.ar ? `<div><div class="ar gexa">${sentHTML(r, s, true)}</div><div class="gexm">${m}</div></div>` : `<div>${sentHTML(r, s, true)}</div>`}</div>`).join('')}
        <div class="gtip">${r.tip}</div><div style="margin-top:12px"><button class="btn green" id="go"><span class="bl"><b>Let's check</b></span><span class="ni">${App.ICON.next}</span></button></div></div></div>`, 'gscr');
      App.tap($('#x', el), () => App.Nav.back()); App.tap($('#go', el), () => step(st, 2)); return;
    }
    // the quick check: 3 sentences from the bank (not the examples), every word of the rule used where it can be
    const exS = r.ex.map(e => e[1]), pool = App.shuffle(l.fill.filter(f => f.r === r.id && !exS.includes(f.s))), qs = [];
    r.verbs.forEach(v => { const f = pool.find(x => x.a === v.v && !qs.includes(x)); if (f && qs.length < 3) qs.push(f); });
    pool.forEach(f => { if (qs.length < 3 && !qs.includes(f)) qs.push(f); });
    play(App.shuffle(qs), r.lang, { lesson: st });
  }

  // ---------------- Fill the gap (the lesson's check and the game) ----------------
  function game(id, lang = 'en') { bg(); if (id === 'gmatch') return match(lang); const l = L[lang], qs = [];
    l.rules.forEach((r, i) => qs.push(...App.shuffle(l.fill.filter(f => f.r === r.id)).slice(0, i === 0 ? 3 : 2))); play(App.shuffle(qs).slice(0, 7), lang, {}); }
  function play(qs, lang, opt) {
    const l = L[lang]; let qi = 0, miss = 0;
    const el = App.screen(opt.lesson ? `${top(2)}<div class="tl-pic" id="pic"></div><div class="bottom"><div class="card gfcard ${l.ar ? 'gar' : ''}" id="cd"></div></div>`
      : `<div class="top">${App.backBtn()}<div class="chip title-chip">✏️ Fill the gap</div><div class="grow"></div>${App.starChip()}</div><div class="tl-pic" id="pic"></div><div class="bottom"><div class="card gfcard ${l.ar ? 'gar' : ''}" id="cd"></div></div>`, 'gfill-scr');
    App.tap($('#x', el) || $('#back', el), () => App.Nav.back());
    const cd = $('#cd', el), opts = qs.map(f => f.o ? App.shuffle(f.o.slice()) : RB[f.r].verbs.map(v => v.v));
    const html = (f, done, i) => { const r = RB[f.r];
      return `<div class="gfh"><span class="gtag">${rname(r)}</span>${f.you ? '<span class="gyou">👆 You are the boy!</span>' : ''}<button class="gbulb" id="rb">💡 Rule</button></div>
        <div class="gq ${l.ar ? 'ar' : ''}" ${l.ar ? 'dir="rtl"' : ''}>${sentHTML(r, f.s, done)}</div>${l.ar ? `<div class="gqm">${f.en}</div>` : ''}
        <div class="gopts" ${l.ar ? 'dir="rtl"' : ''}>${opts[i].map(v => `<button class="gopt ${l.ar ? 'ar' : ''}" data-v="${v}" style="--c:${colOf(r, v)}">${v}</button>`).join('')}</div>
        <div class="gdots">${qs.map((_, j) => `<span class="${j < qi || (done && j === qi) ? 'd' : j === qi ? 'c' : ''}"></span>`).join('')}</div>`; };
    // one card height for every sentence (so the picture never grows or shrinks)
    let h = 0; qs.forEach((f, i) => [false, true].forEach(d => { cd.innerHTML = html(f, d, i); h = Math.max(h, cd.offsetHeight); })); cd.style.minHeight = h + 'px';
    function round() {
      if (qi >= qs.length) return end();
      const f = qs[qi]; let first = true;
      $('#pic', el).innerHTML = Tales.pic(f.pic); $('#pic', el).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
      cd.innerHTML = html(f, false, qi);
      App.tap($('#rb', cd), () => showRule(f.r));
      $$('.gopt', cd).forEach(b => App.tap(b, () => {
        if (b.dataset.v !== f.a) { if (first) miss++; first = false; Sound.soft(); Speak.no(); App.vib([10, 40, 10]); b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong'); App.toast('Look at the rule 💡'); $('#rb', cd).classList.add('glow'); return; }
        Sound.good(); Speak.yes(); App.vib(15); b.classList.add('right'); $$('.gopt', cd).forEach(x => x.style.pointerEvents = 'none');
        const rr = b.getBoundingClientRect(); if (first) App.flyStar(rr.left + rr.width / 2, rr.top);
        setTimeout(() => { if (!el.isConnected) return; $('.gq', cd).innerHTML = sentHTML(RB[f.r], f.s, true); $$('.gdots span', cd)[qi].className = 'd'; W.celebrate(undefined, 40);
          setTimeout(() => { if (!el.isConnected) return; qi++; round(); }, 1100); }, 350);
      }));
    }
    function end() {
      const stars = miss === 0 ? 3 : miss <= (opt.lesson ? 1 : 2) ? 2 : 1;
      if (opt.lesson) { const r = opt.lesson.r, old = GD()[r.id] || 0; if (stars > old) { GD()[r.id] = stars; App.addStars(stars - old); } }
      else { const k = 'gfill' + l.key; if (stars > (App.D.best[k] || 0)) App.D.best[k] = stars; App.addStars(stars); }
      App.save(); Sound.win(); W.celebrate(undefined, 120);
      const rs = l.rules, nx = opt.lesson ? rs[rs.indexOf(opt.lesson.r) + 1] : null;
      const m = App.modal(`<div class="big-praise"><div class="e" style="font-size:26px">${opt.lesson ? `You know ${rname(opt.lesson.r)}!` : 'Well done!'}</div>${App.starsRow(stars)}</div>
        <div class="go-col">${nx ? `<button class="btn green" id="nx"><span class="bl"><b>Next rule · ${rname(nx)}</b></span><span class="ni">${App.ICON.next}</span></button>` : ''}
        <div class="row">${opt.lesson ? `<button class="btn orange" id="pl"><span class="bi">🎯</span><span class="bl"><b>Play</b></span></button>` : `<button class="btn orange" id="ag"><span class="bi">🔁</span><span class="bl"><b>Again</b></span></button>`}<button class="btn white" id="bk"><span class="bl"><b>${l.home}</b></span></button></div></div>`);
      const b = (id, fn) => { const e = $('#' + id, m); if (e) App.tap(e, () => { App.closeModal(); fn(); }); };
      b('nx', () => App.Nav.swap(() => lesson(nx.id), 'glesson')); b('pl', () => App.Nav.swap(() => game('gmatch', lang), 'ggame'));
      b('ag', () => App.Nav.swap(() => game('gfill', lang), 'ggame')); b('bk', () => App.Nav.back());
      if (opt.lesson) App.jrEnd('r', opt.lesson.r.id, m); else App.jrEnd('rg', 'gfill', m, lang);   // 🗺️ the journey (2 Dec)
    }
    round();
  }

  // ---------------- Arrow match: tap a word (who), then its partner; the arrow draws in that colour ----------------
  function match(lang = 'en') {
    const l = L[lang]; let ri = 0, miss = 0;
    const el = App.screen(`<div class="top">${App.backBtn()}<div class="chip title-chip">🎯 Arrow match</div><div class="grow"></div>${App.starChip()}</div>
      <div class="ghint" id="hint"></div><div class="bottom gmwrap"><div class="card gmcard" id="cd"></div></div>`, 'gm-scr');
    App.tap($('#back', el), () => App.Nav.back());
    const cd = $('#cd', el), side = l.ar ? 'right' : 'left', point = l.ar ? '👉' : '👈';
    function round() {
      if (ri >= l.rules.length) return end();
      const r = l.rules[ri], order = App.shuffle(l.pron.slice()), made = {}; let sel = null;
      cd.innerHTML = `<div class="gfh"><span class="gtag">Round ${ri + 1} of ${l.rules.length} · ${rname(r)}</span><button class="gbulb" id="rb">💡 Rule</button></div>
        <div class="gchart gm ${l.ar ? 'rtl' : ''}" ${l.ar ? 'dir="rtl"' : ''}><svg class="garr"></svg><div class="gml">${order.map(p => `<div class="gp" data-p="${p}"><img src="${src(l.pic(p))}" alt="">${l.lab(p)}</div>`).join('')}</div>
        <div class="gmr">${App.shuffle(r.verbs.slice()).map(v => `<span class="gv big ${l.ar ? 'ar' : ''}" data-v="${v.v}" data-to="" style="--c:${v.c}">${v.v}</span>`).join('')}</div></div>`;
      const ch = $('.gchart', cd); keepArrows(el, cd);
      const hint = t => $('#hint', el).innerHTML = t;
      hint(`Tap a word on the ${side} ${point}`);
      App.tap($('#rb', cd), () => showRule(r.id));
      $$('.gp', cd).forEach(p => App.tap(p, () => { if (made[p.dataset.p]) return; $$('.gp', cd).forEach(x => x.classList.remove('sel')); p.classList.add('sel'); sel = p.dataset.p; Sound.pop();
        hint(`Now tap the word for ${l.ar ? `<span class="ar">${PB[sel].ar}</span> (${PB[sel].en})` : `<u>${sel}</u>`}`); }));
      $$('.gmr .gv', cd).forEach(v => App.tap(v, () => {
        if (!sel) { App.toast(`Tap a word on the ${side} first ${point}`); return; }
        const want = r.verbs.find(x => x.p.includes(sel)).v;
        if (v.dataset.v !== want) { miss++; Sound.soft(); Speak.no(); App.vib([10, 40, 10]); v.classList.remove('wrong'); void v.offsetWidth; v.classList.add('wrong'); App.toast('Look at the rule 💡'); $('#rb', cd).classList.add('glow'); return; }
        Sound.good(); Speak.yes(); App.vib(15); made[sel] = 1; const p = $(`.gp[data-p="${sel}"]`, cd); p.classList.remove('sel'); p.classList.add('ok'); p.style.setProperty('--c', v.style.getPropertyValue('--c'));
        v.dataset.to = v.dataset.to ? v.dataset.to + ',' + sel : sel; drawArrows(ch);
        const rr = p.getBoundingClientRect(); App.flyStar(rr.left + rr.width / 2, rr.top); sel = null;
        if (Object.keys(made).length === l.pron.length) { hint('🎉 All joined!'); W.celebrate(undefined, 80); setTimeout(() => { if (!el.isConnected) return; ri++; round(); }, 1500); }
        else hint(`Good! Tap the next word ${point}`);
      }));
    }
    function end() {
      const stars = miss <= 1 ? 3 : miss <= 4 ? 2 : 1, k = 'gmatch' + l.key; if (stars > (App.D.best[k] || 0)) App.D.best[k] = stars; App.addStars(stars); App.save(); Sound.win(); W.celebrate(undefined, 120);
      const m = App.modal(`<div class="big-praise"><div class="e" style="font-size:26px">Well done! You joined them all!</div>${App.starsRow(stars)}</div>
        <div class="go-col"><div class="row"><button class="btn orange" id="ag"><span class="bi">🔁</span><span class="bl"><b>Again</b></span></button><button class="btn white" id="bk"><span class="bl"><b>${l.home}</b></span></button></div></div>`);
      App.tap($('#ag', m), () => { App.closeModal(); App.Nav.swap(() => game('gmatch', lang), 'ggame'); });
      App.tap($('#bk', m), () => { App.closeModal(); App.Nav.back(); });
      App.jrEnd('rg', 'gmatch', m, lang);
    }
    round();
  }
  return { section, bind, lesson, game, showRule, ruleMini, RULES: RULES_EN, FILL: FILL_EN, L, RB };
})();
