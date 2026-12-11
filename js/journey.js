// ================= MY JOURNEY (2 Dec) =================
// The parent: "this app has different sections and kid open which he wants. Is there any way to connect all sections and word and
// make one journey in which kid complete go through every word and then open next next levels". Four picture ideas were shown and
// the parent picked all four:
//   A  one winding road per level: every word, with games, stories, spelling, maths, science, English and sentences in between;
//   B  today's path: 5 steps a day (about 10 minutes), then a prize for the garden;
//   C  level islands: each level has a checklist and ends with a quiz (8 of 10 to pass) that opens the next level;
//   D  a big Continue button on home that takes him straight to his next step.
// Free play stays open (all the old buttons work as before), and the journey starts from the very beginning: words he learned
// before are learned again in the journey. His stars, garden and prizes stay.
// Progress is in D.jr: { done: { stopKey: 1 }, day: { date, from, won, bonus }, dn (days walked), pz (a day prize waiting), q (quiz best) }.
const Journey = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const DAY = 5, QN = 10, PASS = 0.8;
  const ud = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const tl = (en, ur) => App.twoLine(en, ur);
  const localDay = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

  // ---------------- the 48 levels: every word of the app once (an opposite pair is one step) ----------------
  // Picture words and basic words take turns, so he never does a long run of grammar words; Level 2 words come last.
  const LEVELS = [
    ['hello', '👋', 'Hello', 'سلام', 'bi li t_salam t_wasalam t_shukran t_afwan'],
    ['fruits1', '🍎', 'Fruits', 'پھل', 'tuffaha mawz inab rumman tamr burtuqal'],
    ['family', '🏡', 'My family', 'میرا گھرانہ', 'ab umm akh ukht walad bint'],
    ['colors1', '🎨', 'Colours', 'رنگ', 'ahmar akhdar azraq asfar abyad aswad'],
    ['numbers1', '🔢', 'Numbers 1 to 5', 'گنتی ۱ سے ۵', 'n1 n2 n3 n4 n5'],
    ['animals1', '🐘', 'Animals', 'جانور', 'fil jamal baqara ijl ghanam maaz'],
    ['sky1', '☀️', 'Sun and moon', 'سورج اور چاند', 'shams qamar hilal najm kawkab samaa sahab'],
    ['talk2', '🌅', 'Good morning', 'صبح بخیر', 't_sabah t_masa t_layla t_ahlan t_kayfa t_bikhayr t_ismuka'],
    ['fruits2', '🍉', 'More fruits', 'مزید پھل', 'tin zaytun bittikh manju farawila ananas'],
    ['this', '👉', 'This and that', 'یہ اور وہ', 'hadha hadhihi dhalika tilka haulai ulaika'],
    ['body1', '👂', 'My body', 'میرا جسم', 'ras wajh shar jabin ayn udhun'],
    ['numbers2', '🔟', 'Numbers 6 to 10', 'گنتی ۶ سے ۱۰', 'n6 n7 n8 n9 n10'],
    ['pron1', '👥', 'He and she', 'ضمیر منفصل ۱', 'huwa huma hum hiya hunna'],
    ['animals2', '🐾', 'Pets and farm', 'پالتو جانور', 'qitta kalb hisan himar baghl'],
    ['pron2', '👆', 'You and me', 'ضمیر منفصل ۲', 'anta antuma antum anti antunna ana nahnu'],
    ['body2', '✋', 'My body 2', 'میرا جسم ۲', 'anf fam shafa yad rijl qalb'],
    ['where', '📍', 'Where words', 'کہاں والے الفاظ', 'ala fi min ila taht maa fawq'],
    ['home1', '🚪', 'My home', 'میرا گھر', 'bayt bab nafidha sarir kursi tawila arika'],
    ['attach1', '🔗', 'His and her', 'ضمیر متصل ۱', 'c_hu c_huma c_hum c_ha c_huma_f c_hunna'],
    ['birds', '🐦', 'Birds', 'پرندے', 'tayr hudhud ghurab salwa ababil'],
    ['attach2', '🔗', 'Your and my', 'ضمیر متصل ۲', 'c_ka c_kuma c_kum c_ki c_kuma_f c_kunna c_ya c_na'],
    ['bugs', '🐞', 'Little creatures', 'کیڑے مکوڑے', 'namla nahla ankabut baooda dhubab farash jarad qamla arada'],
    ['here', '🚩', 'Here and questions', 'یہاں، وہاں اور سوال', 'huna hunalika ayna man ma kayfa'],
    ['home2', '💡', 'Things at home', 'گھر کی چیزیں', 'misbah kub ibriq miftah saa sajjada'],
    ['food', '🍯', 'Food', 'کھانا', 'khubz laban zabadi asal bayd'],
    ['talk3', '🙏', 'Please and thank you', 'مہربانی اور شکریہ', 't_fadlak t_jazak t_asif t_maasalama t_insha t_masha'],
    ['things', '🎒', 'My things', 'میری چیزیں', 'kitab qalam aqlam haqiba kura quran'],
    ['animals3', '🌴', 'Wild animals', 'جنگلی جانور', 'asad qird dhib hayya thuban difda'],
    ['join', '➕', 'Joining words', 'جوڑنے والے الفاظ', 'wa thumma la naam'],
    ['sky2', '🌧️', 'Rain and wind', 'بارش اور ہوا', 'matar rih nur fajr nahar layl'],
    ['earth', '⛰️', 'Land and water', 'زمین اور پانی', 'ard jabal hajar water bahr nahr nar'],
    ['colors2', '🖌️', 'More colours', 'مزید رنگ', 'bunni ramadi burtuqali wardi banafsaji'],
    ['plants', '🌳', 'Trees and flowers', 'درخت اور پھول', 'shajara zahra waraqa nakhla'],
    ['animals4', '🐾', 'More animals', 'مزید جانور', 'samaka hut naqa ibil naja anam dabba'],
    ['places', '🕌', 'Places and travel', 'جگہیں اور سفر', 'masjid kaba safina sayyara taira'],
    ['days', '📅', 'Days of the week', 'ہفتے کے دن', 'usbu ahad ithnayn thulatha arbia khamis jumua sabt'],
    ['months1', '🌙', 'Islamic months', 'اسلامی مہینے', 'shahr muharram safar rabi1 rabi2 jumada1 jumada2'],
    ['months2', '🌙', 'Islamic months 2', 'اسلامی مہینے ۲', 'rajab shaban ramadan shawwal dhulqada dhulhijja'],
    ['sent1', '🧩', 'Short sentences', 'چھوٹے جملے', 's_kitab s_shajara s_ahad s_rabbuna s_muslim s_qamar'],
    ['verb1', '👟', 'Action words', 'کام کے الفاظ', 'akala shariba qaraa kataba nama jalasa fataha'],
    ['sent2', '🧩', 'More sentences', 'مزید جملے', 's_shams s_maa s_nur s_rasul s_maana s_ihdina'],
    ['verb2', '👟', 'More action words', 'مزید کام کے الفاظ', 'dakhala kharaja dhahaba samia raa qala sajada'],
    ['adj1', '↔️', 'Opposites', 'الٹ', 'kabir kathir jadid harr qarib thaqil qawiyy'],
    ['plur1', '📚', 'One and many', 'واحد اور جمع', 'kutub buyut abwab nujum jibal samawat thamarat'],
    ['adj2', '↔️', 'More opposites', 'مزید الٹ', 'adhb yamin dhakar jamil tayyib samin yaqiz'],
    ['plur2', '📚', 'More plurals', 'مزید جمع', 'awlad banat ashjar anhar masajid tuyur qitat'],
    ['adj3', '↔️', 'Opposites 3', 'الٹ ۳', 'maftuh sayf mashriq hayy mumtali tawil'],
    ['plur3', '📚', 'Plurals 3', 'جمع ۳', 'baqarat qulub kurat aynan bahran muslima'],
  ];
  // a game that fits the level comes first (then the games take turns)
  const THEME = { fruits1: ['picture'], family: ['memory'], colors1: ['paint'], numbers1: ['count'], animals1: ['bubbles'], sky1: ['catch'], talk2: ['reply', 'build'],
    fruits2: ['shop'], this: ['pairs'], numbers2: ['count'], where: ['place', 'fill'], food: ['shop'], talk3: ['reply'], colors2: ['paint'], things: ['odd'],
    sent1: ['build'], sent2: ['build'], verb1: ['fill', 'build'], verb2: ['fill', 'build'], home1: ['odd'], animals3: ['river'], days: ['pairs'], months1: ['memory', 'pairs'] };
  const ROT = ['picture', 'pairs', 'memory', 'bloom', 'catch', 'bubbles', 'river', 'odd', 'ayah', 'build', 'fill', 'shop', 'place', 'paint', 'count', 'reply'];
  const FOCUS_G = { picture: 1, pairs: 1, memory: 1, bloom: 1, catch: 1, bubbles: 1, river: 1 };   // word games that use the level's own words

  // ---------------- the plan: every step of every level, in order ----------------
  let P = null;
  const keyOf = s => s.k === 'g' ? 'g:' + s.lv + ':' + s.slot : s.k + ':' + s.id + (s.lang ? ':' + s.lang : '');
  function plan() {
    if (P) return P;
    const lv = LEVELS.map(([id, em, en, ur, ws], li) => { const words = ws.split(' ').filter(x => WORD[x]), wd = WORLDS[WORD[words[0]].w];
      return { li, id, em, en, ur, words, c: wd.color, l: wd.light, d: wd.dark, stops: [] }; });
    const tail = id => { const w = WORD[id]; return w && w.opp && WORD[w.opp] ? w.opp : null; };
    const lvOf = {}; lv.forEach(L => L.words.forEach(id => { lvOf[id] = L.li; const t = tail(id); if (t) lvOf[t] = L.li; }));
    // a word the list above missed still goes in (at the end), so no word is ever left out
    // 11 Dec: numbers 11-100 (world num100) are free play only, so the journey leaves them out
    const miss = WORDS.filter(w => lvOf[w.id] == null && !(w.opp && lvOf[w.opp] != null) && WORLDS[w.w].id !== 'num100');
    if (miss.length) { const L = lv[lv.length - 1]; miss.forEach(w => { L.words.push(w.id); lvOf[w.id] = L.li; }); }
    const order = []; lv.forEach(L => L.words.forEach(id => order.push(id)));
    // a Quran story comes right after the first journey word that belongs to it
    const stAt = {};
    STORIES.forEach(s => { const set = new Set(s.words.concat(WORDS.filter(w => w.story === s.id).map(w => w.id)));
      const f = order.find(id => set.has(id) || (tail(id) && set.has(tail(id)))); if (f) (stAt[f] = stAt[f] || []).push(s.id); });
    // Arabic stories and Arabic spelling come at the end of the level where their last word is learned
    const endAt = {}, at = (li, s) => (endAt[li] = endAt[li] || []).push(s);
    const needLv = ids => { let m = 0; for (const id of ids) { if (!WORD[id]) continue; if (lvOf[id] == null) return lv.length - 1; m = Math.max(m, lvOf[id]); } return m; };
    TALES.forEach(t => { if (t.lang === 'ar' || t.lang === 'both') at(needLv(t.need || []), { k: 't', id: t.id, lang: 'ar' }); });
    const spLv = Spell.G.map(g => ({ g, li: needLv(g.w.map(x => x[0])) })).sort((a, b) => a.li - b.li);
    spLv.forEach(({ g, li }) => at(li, { k: 'p', id: g.id, lang: 'ar' }));
    if (spLv[1]) at(spLv[1].li, { k: 'pg', id: 'spell', lang: 'ar' }); if (spLv[3]) at(spLv[3].li, { k: 'pg', id: 'miss', lang: 'ar' });
    const thisLv = lv.find(L => L.id === 'this'); if (thisLv) at(thisLv.li, { k: 'eg', id: 'bridge' });   // "Same in Arabic!" once the Arabic this / that words are learned
    // the other sections are spread evenly over the levels, each in its own order
    const weave = (a, b) => { if (!b.length) return a.slice(); const out = [], pos = b.map((x, j) => Math.ceil((j + 1) * a.length / (b.length + 1))); let j = 0;
      a.forEach((x, i) => { out.push(x); while (j < b.length && pos[j] <= i + 1) out.push(b[j++]); }); while (j < b.length) out.push(b[j++]); return out; };
    const M = [], S = [], E = [], A = [];
    const MG = { a_f10: 'mf10', s_back: 'mjump', s_fam: 'mmiss', m_10: 'mrace', d_sh: 'mshare' };
    Maths.T.forEach(t => { M.push({ k: 'm', id: t.id }); if (MG[t.id]) M.push({ k: 'mg', id: MG[t.id] }); });
    const SG = { living: 'slive', ice: 'sorder', float: 'sfloat', mixing: 'smake' };
    SCI_LESSONS.forEach(l => { S.push({ k: 'c', id: l.id }); if (SG[l.id]) S.push({ k: 'cg', id: SG[l.id] }); });
    const sentsOf = g => SENT_R.filter(r => r.g === g);
    const SEQ = { en: [['be', ['boy', 'me', 'you', 'he', 'she', 'we', 'they']], ['was', ['past']], ['have', ['ant', 'bird', 'pets']]],
                  ar: [['a_pre', ['boy', 'me', 'you', 'he', 'she', 'we', 'they']], ['a_kana', ['past']], ['a_inda', ['ant', 'bird', 'pets']]] };
    const track = lang => { const out = []; SEQ[lang].forEach(([rule, gs]) => { out.push({ k: 'r', id: rule }); gs.forEach(g => sentsOf(g).forEach(r => out.push({ k: 'n', id: r.id, lang }))); });
      out.push({ k: 'rg', id: 'gfill', lang }, { k: 'rg', id: 'gmatch', lang }, { k: 'ng', id: 'step', lang }, { k: 'ng', id: 'box', lang }); return out; };
    ENGLISH.lessons.forEach((l, i) => { E.push({ k: 'e', id: l.id }); if (i === 1) E.push({ k: 'eg', id: 'enfit' }); });
    const enSide = weave(TALES.filter(t => t.lang === 'en' || t.lang === 'both').map(t => ({ k: 't', id: t.id, lang: 'en' })),
      Spell.G.map(g => ({ k: 'p', id: g.id, lang: 'en' })).concat([{ k: 'pg', id: 'spell', lang: 'en' }, { k: 'pg', id: 'miss', lang: 'en' }]));
    E.push(...weave(track('en'), enSide)); A.push(...track('ar'));
    // 📖 Quran words from the parent's book (2 Dec): each set's rounds, its ayah finds and its marks, then the keys, in the book's order
    const QW = typeof QWords !== 'undefined' ? QWords.track() : [];
    const N = lv.length, side = lv.map(() => ({ E: [], M: [], A: [], S: [], Q: [] }));
    const spread = (items, a, b, t) => items.forEach((it, j) => side[Math.min(N - 1, a + Math.floor(j * (b - a + 1) / items.length))][t].push(it));
    const liOf = id => (lv.find(L => L.id === id) || { li: 0 }).li;
    spread(E, 1, N - 1, 'E'); spread(M, 2, N - 2, 'M'); spread(S, 3, N - 3, 'S'); spread(A, liOf('pron2'), N - 1, 'A'); spread(QW, liOf('sky1'), N - 1, 'Q');
    // which word game: the simulated learned words at that point decide what can open (the real ones can only be more)
    const D = App.D, realL = D.learned, sim = {}, last = []; let rp = 0;
    const openSim = g => { try { if (g === 'ayah') return App.learnedWords().filter(w => w.ayah && !w.parts).length >= 4; return Games.isOpen(g); } catch (e) { return false; } };
    const pickGame = (L, slot) => { D.learned = sim; try {
        const th = (THEME[L.id] || [])[slot], cands = (th ? [th] : []).concat(ROT.slice(rp), ROT.slice(0, rp));
        for (const g of cands) { if (g !== th && last.includes(g)) continue; if (!openSim(g)) continue;
          if (g !== th) rp = (ROT.indexOf(g) + 1) % ROT.length; last.push(g); if (last.length > 3) last.shift(); return g; }
        return 'picture'; } finally { D.learned = realL; } };
    const learnSim = id => { sim[id] = { t: 0, s: 1 }; const t = tail(id); if (t) sim[t] = { t: 0, s: 1 }; };
    try {
      lv.forEach(L => {
        const n = L.words.length, sd = side[L.li], mix = [], tr = [sd.E, sd.M, sd.A, sd.S, sd.Q];
        for (let r = 0; tr.some(t => t.length > r); r++) tr.forEach(t => { if (t[r]) mix.push(t[r]); });
        const nG = n >= 7 ? 2 : 1, after = {}, put = (p, s) => (after[p] = after[p] || []).push(s);
        for (let g = 0; g < nG; g++) put(Math.ceil((g + 1) * n / (nG + 1)), { k: 'g', slot: g });
        mix.forEach((s, j) => put(Math.max(1, Math.ceil((j + 1) * n / (mix.length + 1))), s));
        // a level's own game (paint for colours…) waits until the end of the level if its words are not learned yet at its place
        const late = [], themeOpen = slot => { const th = (THEME[L.id] || [])[slot]; if (!th) return true; D.learned = sim; try { return openSim(th); } finally { D.learned = realL; } };
        L.words.forEach((id, i) => {
          L.stops.push({ k: 'w', id }); learnSim(id);
          (stAt[id] || []).forEach(sid => L.stops.push({ k: 's', id: sid }));
          (after[i + 1] || []).forEach(s => { if (s.k === 'g') { s.lv = L.id; if (i < n - 1 && !themeOpen(s.slot)) return late.push(s); s.g = pickGame(L, s.slot); } L.stops.push(s); });
        });
        late.forEach(s => { s.g = pickGame(L, s.slot); L.stops.push(s); });
        (endAt[L.li] || []).forEach(s => L.stops.push(s));
        L.stops.push({ k: 'q', id: L.id });
      });
    } finally { D.learned = realL; }
    const flat = []; lv.forEach(L => L.stops.forEach(s => { s.li = L.li; s.key = keyOf(s); s.n = flat.length; flat.push(s); }));
    P = { levels: lv, flat, lvOf };
    return P;
  }

  // ---------------- progress ----------------
  const jr = () => { const D = App.D; D.jr = D.jr || { done: {}, dn: 0, q: {} }; D.jr.done = D.jr.done || {}; D.jr.q = D.jr.q || {}; return D.jr; };
  const isDone = s => !!jr().done[s.key];
  const curIndex = () => { const f = plan().flat, d = jr().done; for (let i = 0; i < f.length; i++) if (!d[f[i].key]) return i; return f.length; };
  const cur = () => plan().flat[curIndex()] || null;
  const curLevel = () => { const c = cur(); return c ? c.li : plan().levels.length - 1; };
  const started = () => Object.keys(jr().done).length > 0;
  // today's path: 5 steps from where he was when the day began (a new day starts a new path; a finished path can be followed by another)
  function day() {
    const J = jr(), t = localDay();
    if (!J.day || J.day.date !== t) { J.day = { date: t, from: curIndex(), won: false }; J.dn = (J.dn || 0) + 1; App.save(); }
    return J.day;
  }
  const dayStops = () => plan().flat.slice(day().from, day().from + DAY);
  const dayDone = () => dayStops().filter(isDone).length;
  function markDone(s) {
    const J = jr(); if (J.done[s.key]) return; J.done[s.key] = 1;
    const d = day(), ss = dayStops(); if (!d.won && ss.length && ss.every(isDone)) { d.won = true; J.pz = 1; }
    App.save();
  }
  // the step that is being played right now (set when the journey opens it; cleared when the road, home or a journey page shows again)
  let act = null;
  const setAct = s => { act = { s, gid: s.k === 'g' || s.k === 'eg' ? gameOf(s) : null }; focusCache = null; };
  const clear = () => { act = null; focusCache = null; };
  function gameOf(s) { const g = s.k === 'eg' ? s.id : s.g; if (Games.isOpen(g)) return g;
    return (s.k === 'eg' ? ['enfit', 'picture'] : ['picture', 'pairs', 'memory', 'bubbles']).find(x => Games.isOpen(x)) || 'picture'; }
  // the word games in the journey use the words of this level and the one before it (at least 6 words when there are)
  let focusCache = null;
  function focus() {
    if (!act || act.s.k !== 'g' || !FOCUS_G[act.gid]) return null; if (focusCache) return focusCache;
    const L = plan().levels, set = new Set(); let li = act.s.li;
    const add = l => L[l].stops.forEach(s => { if (s.k === 'w' && isDone(s)) { set.add(s.id); const w = WORD[s.id]; if (w.opp && WORD[w.opp]) set.add(w.opp); } });
    add(li); if (li > 0) add(--li); while (set.size < 6 && li > 0) add(--li);
    return (focusCache = set);
  }

  // ---------------- what each step is, and how it opens ----------------
  const GL = () => { const o = {}; Games.LIST.forEach(g => o[g.id] = g); return o; };
  const sentText = (r, lang) => { const o = lang === 'en' ? r.en : r.ar; return ['who', 'be', 'do', 'what', 'where', 'when'].filter(k => o[k]).map(k => o[k]).join(' ') + (lang === 'en' ? '.' : ''); };
  function info(s) {
    const L = lg => lg === 'ar' ? 'Arabic' : 'English', LU = lg => lg === 'ar' ? 'عربی' : 'انگریزی';
    switch (s.k) {
      case 'w': { const w = WORD[s.id], t = w.opp && WORD[w.opp] ? WORD[w.opp] : null;
        return { pic: SC.thumb(t ? 'pr_' + w.id : w.id), ar: t ? w.ar + ' ↔ ' + t.ar : w.ar, en: t ? w.en + ' ↔ ' + t.en : w.en, ur: t ? w.ur + ' ↔ ' + t.ur : w.ur, v: 'Learn', vu: 'سیکھو', kind: 'w' }; }
      case 's': { const st = STORY[s.id]; return { em: App.STORY_EMOJI[s.id] || '🌙', en: App.hl(st.en).replace(/<[^>]+>/g, ''), ur: st.ur, v: 'Quran story', vu: 'قرآن کی کہانی', kind: 'st' }; }
      case 't': { const t = Tales.TB[s.id]; return { em: s.lang === 'ar' ? '📗' : '📘', en: t.title.en, v: L(s.lang) + ' story', vu: LU(s.lang) + ' کہانی', kind: 'st' }; }
      case 'g': case 'eg': { const g = GL()[s.k === 'eg' ? s.id : s.g] || {}; return { em: g.emoji || '🎮', en: g.en, ur: g.ur, v: 'Play', vu: 'کھیلو', kind: 'g' }; }
      case 'm': { const t = Maths.TB[s.id]; return { em: '🧮', en: t.en, ur: t.ur, v: 'Maths', vu: 'ریاضی', kind: 'm' }; }
      case 'mg': { const g = Maths.GAMES.find(x => x.id === s.id); return { em: g.emoji, en: g.en, ur: g.ur, v: 'Maths game', vu: 'ریاضی کا کھیل', kind: 'g' }; }
      case 'c': { const l = Science.LB[s.id]; return { em: '🔬', en: l.en, ur: l.ur, v: 'Science', vu: 'سائنس', kind: 'c' }; }
      case 'cg': { const g = Science.GB[s.id]; return { em: g.emoji, en: g.en, ur: g.ur, v: 'Science game', vu: 'سائنس کا کھیل', kind: 'g' }; }
      case 'e': { const l = ENGLISH.lessons.find(x => x.id === s.id); return { pic: SC.thumb(l.pic), en: l.key + ' ' + l.rest, v: 'English', vu: 'انگریزی', kind: 'e' }; }
      case 'r': { const r = Gram.RB[s.id]; return { em: '📏', en: r.lang === 'ar' ? 'Arabic rule' : r.name, ar: r.lang === 'ar' ? r.name : '', v: 'Rule', vu: 'قاعدہ', kind: 'e' }; }
      case 'rg': return { em: s.id === 'gfill' ? '✏️' : '🎯', en: (s.id === 'gfill' ? 'Fill the gap' : 'Arrow match') + (s.lang === 'ar' ? ' · Arabic' : ''), v: 'Grammar game', vu: 'قواعد کا کھیل', kind: 'g' };
      case 'n': { const r = SENT_R.find(x => x.id === s.id); return { pic: `img/${r.pic}.webp`, en: s.lang === 'en' ? sentText(r, 'en') : '', ar: s.lang === 'ar' ? sentText(r, 'ar') : '', v: 'Make the sentence', vu: 'جملہ بناؤ', tag: L(s.lang), kind: 'n' }; }
      case 'ng': return { em: s.id === 'step' ? '✏️' : '📋', en: (s.id === 'step' ? 'Make sentences' : 'Fill the boxes') + ' · ' + L(s.lang), v: 'Sentence game', vu: 'جملوں کا کھیل', kind: 'g' };
      case 'p': { const g = Spell.G.find(x => x.id === s.id); return { em: '🔡', en: 'Spell: ' + g.en + ' · ' + L(s.lang), v: 'Spelling', vu: 'ہجے', kind: 'p' }; }
      case 'pg': return { em: s.id === 'spell' ? '🔤' : '🧩', en: (s.id === 'spell' ? 'Spell it!' : 'Missing letter') + ' · ' + L(s.lang), v: 'Spelling game', vu: 'ہجے کا کھیل', kind: 'g' };
      case 'q': return { em: '🏆', en: 'Level quiz', ur: 'امتحان', v: 'Quiz', vu: 'امتحان', kind: 'q' };
      case 'qa': case 'qb': case 'qc': case 'qd': return QWords.info(s);
    }
    return { em: '⭐', en: '' };
  }
  function runner(s) {
    switch (s.k) {
      case 'w': return [() => App.lesson(s.id, { jr: 1 }), 'lesson'];
      case 's': return [() => App.storyPlayer(s.id), 'story'];
      case 't': return [() => Tales.play(s.id, s.lang), 'tale'];
      case 'g': case 'eg': return [() => Games.start(act && act.s === s ? act.gid : gameOf(s)), 'game'];
      case 'm': return [() => Maths.lesson(Maths.TB[s.id]), 'mlesson'];
      case 'mg': return [() => Maths.game(s.id), 'mgame'];
      case 'c': return [() => Science.lesson(s.id), 'slesson'];
      case 'cg': return [() => Science.game(s.id), 'sgame'];
      case 'e': return [() => App.engLesson(ENGLISH.lessons.find(x => x.id === s.id)), 'elesson'];
      case 'r': return [() => Gram.lesson(s.id), 'glesson'];
      case 'rg': return [() => Gram.game(s.id, s.lang), 'ggame'];
      case 'n': return [() => Sent.lesson(s.id, s.lang), 'snles'];
      case 'ng': return [() => Sent.game(s.id, s.lang), 'sgame2'];
      case 'p': return [() => Spell.group(s.id, s.lang), 'spgroup'];
      case 'pg': return [() => Spell.game(s.id, s.lang), 'spgame'];
      case 'q': return [() => quiz(s.li), 'jquiz'];
      case 'qa': case 'qb': case 'qc': case 'qd': return [() => QWords.play(s.k, s.id), 'qwgame'];
    }
  }
  // open a step: the road of its level goes underneath, so finishing (or back) comes back to the road
  function launch(s, how) {
    const J = jr(), d0 = day(); if (d0.won && s.n >= curIndex()) { J.day = { date: localDay(), from: curIndex(), won: false, bonus: (J.day.bonus || 0) + 1 }; App.save(); }   // after today's prize: another 5
    if (how === 'road') App.Nav.go(() => road(null), 'jroad');
    setAct(s); const [fn, tag] = runner(s);
    if (how === 'swap') App.Nav.swap(fn, tag); else App.Nav.go(fn, tag);
  }
  const open = s => !!s && (isDone(s) || s.n <= curIndex() || App.unlocked());
  function tapStop(s, from) { if (!open(s)) { Sound.soft(); App.vib(10); App.toast('Do the glowing step first ✨'); return; } launch(s, from === 'road' ? 'go' : 'road'); }

  // ---------------- the end of a step: called by every section when it finishes ----------------
  // kind / id say what just finished; m is its "Well done" box. If it is the step the journey opened, the step is done and
  // the box gets "Next step" and "My path" (the section's own buttons are hidden; its Again button stays).
  function end(kind, id, m, lang) {
    if (!act) return false; const s = act.s, k = s.k === 'eg' ? 'g' : s.k, sid = s.k === 'g' || s.k === 'eg' ? act.gid : s.id;
    if (k !== kind || sid !== id || (s.lang && lang && s.lang !== lang)) return false;
    markDone(s); if (m) decorate(m); return true;
  }
  const isAct = (kind, id, lang) => !!act && act.s.k === kind && act.s.id === id && (!act.s.lang || act.s.lang === lang);
  function nextLabel() {
    if (jr().pz) return `<button class="btn yellow jr-nx" id="jrn"><span class="bi">🎁</span>${tl("Today's prize!", 'آج کا انعام!')}</button>`;
    const n = cur(); if (!n) return `<button class="btn green jr-nx" id="jrn"><span class="bi">🏆</span>${tl('My journey', 'میرا سفر')}</button>`;
    const f = info(n);
    return `<button class="btn green jr-nx" id="jrn"><span class="bl"><b>Next step</b><small class="ur">اگلا قدم</small></span><span class="jr-nxi">${f.pic ? `<img src="${f.pic}" alt="">` : `<i>${f.em}</i>`}</span><span class="ni">${App.ICON.next}</span></button>`;
  }
  function decorate(m) {
    const card = $('.card', m); if (!card || $('.jr-end', card)) return; m.classList.add('jr-m');
    const ag = $('#ag', card), box = document.createElement('div'); box.className = 'jr-end';
    box.innerHTML = `${nextLabel()}<div class="row"><button class="btn white" id="jrp"><span class="bi">🗺️</span>${tl('My path', 'میرا راستہ')}</button></div>`;
    card.appendChild(box); if (ag) { $('.row', box).prepend(ag); }
    App.tap($('#jrn', box), next); App.tap($('#jrp', box), () => { App.closeModal(); App.Nav.backTo('jroad'); });
  }
  function next() {
    App.closeModal();
    if (jr().pz) return dayPrize(goNext);
    goNext();
  }
  function goNext() { const s = cur(); if (!s) return App.Nav.backTo('jroad'); launch(s, 'swap'); }

  // ---------------- B: the day's prize ----------------
  const DPZ = [['🌻', 'sunflower', 'سورج مکھی'], ['🌈', 'rainbow', 'قوس قزح'], ['🦋', 'butterfly', 'تتلی'], ['🎈', 'balloon', 'غبارہ'], ['🪁', 'kite', 'پتنگ'], ['🌷', 'tulip', 'ٹیولپ'], ['🍄', 'mushroom', 'کھمبی'], ['🌸', 'blossom', 'کلی']];
  function dayPrize(after) {
    const J = jr(); J.pz = 0; J.wins = (J.wins || 0) + 1; const pz = DPZ[(J.wins - 1) % DPZ.length], PR = (App.D.prizes = App.D.prizes || []); PR.push(pz[0]); App.save();
    Sound.win(); W.celebrate(undefined, 150);
    const ov = document.createElement('div'); ov.className = 'sy-ov pz jr-pz';
    ov.innerHTML = `<div class="card pz-card"><div class="pz-t">Today's path done! 🎉</div><div class="ur jr-pzu">آج کا راستہ مکمل!</div><div class="pz-e">${pz[0]}</div>
      <div class="pz-s">You won a <b>${pz[1]}</b> for your garden!</div><div class="pz-all">${PR.slice(-8).map(x => `<span>${x}</span>`).join('')}</div>
      <div class="go-col"><button class="btn green" id="jrk"><span class="bi">▶</span>${tl('Keep going', 'آگے چلو')}</button><button class="btn white" id="jrg"><span class="bi">🏡</span>${tl('Garden', 'باغ')}</button></div></div>`;
    document.body.appendChild(ov); const close = () => ov.remove();
    App.tap($('#jrk', ov), () => { close(); after && after(); }); App.tap($('#jrg', ov), () => { close(); App.Nav.home(); });
    window.addEventListener('popstate', close, { once: true });
  }

  // ---------------- shared bits ----------------
  const ring = (n, of, sz = 64) => { const r = sz / 2 - 6, c = 2 * Math.PI * r; return `<svg class="jr-ring" width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}"><circle cx="${sz / 2}" cy="${sz / 2}" r="${r}" fill="none" stroke="#E3EEF8" stroke-width="7"/>${n ? `<circle cx="${sz / 2}" cy="${sz / 2}" r="${r}" fill="none" stroke="#5CB85C" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c * n / of} ${c}" transform="rotate(-90 ${sz / 2} ${sz / 2})"/>` : ''}<text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-size="${sz / 3.6}" font-weight="800" fill="#0B3A6E">${n}/${of}</text></svg>`; };
  const iconHTML = (f, cls = '') => f.pic ? `<span class="jr-ic ${cls}"><img src="${f.pic}" alt=""></span>` : `<span class="jr-ic ${cls}"><i>${f.em}</i></span>`;
  // a short line for a step: "Learn تُفَّاحَةٌ apple", "Play Picture match"…
  function lineHTML(s) { const f = info(s);
    if (s.k === 'w') return `<b>Learn</b> <span class="ar">${f.ar}</span><small>${esc(f.en)}</small>`;
    if (s.k === 'n') return `<b>${f.v}</b> <small>${f.tag}</small>`;
    return `<b>${esc(f.v)}</b><small>${esc(f.en || '')}${f.ar ? ` <span class="ar">${f.ar}</span>` : ''}</small>`; }
  const KINDS = [['w', '📖', 'Learn the words', 'الفاظ سیکھو'], ['st', '🌙', 'Read the stories', 'کہانیاں پڑھو'], ['g', '🎮', 'Play the games', 'کھیل کھیلو'], ['e', '🔤', 'English', 'انگریزی'],
    ['n', '✏️', 'Make sentences', 'جملے بناؤ'], ['m', '🧮', 'Maths', 'ریاضی'], ['c', '🔬', 'Science', 'سائنس'], ['p', '🔡', 'Spelling', 'ہجے'], ['qw', '💡', 'Understand the Quran', 'قرآن سمجھو']];
  function checklist(L) {
    const rows = KINDS.map(([k, em, en, ur]) => { const ss = L.stops.filter(s => info(s).kind === k); if (!ss.length) return '';
      const d = ss.filter(isDone).length, all = d === ss.length;
      return `<div class="jr-ck${all ? ' ok' : ''}"><span class="jr-cb">${all ? '✓' : ''}</span><span class="jr-ce">${em}</span><span class="jr-ct">${en}<small class="ur">${ur}</small></span><span class="jr-cn">${d}/${ss.length}</span></div>`; }).join('');
    const q = L.stops[L.stops.length - 1], qd = isDone(q), best = jr().q[L.id];
    return rows + `<div class="jr-ck q${qd ? ' ok' : ''}"><span class="jr-cb">${qd ? '✓' : ''}</span><span class="jr-ce">🏆</span><span class="jr-ct">Level quiz · 8 of 10 to pass<small class="ur">امتحان</small></span><span class="jr-cn">${best != null ? best + '/' + QN : ''}</span></div>`;
  }
  const lvDone = L => L.stops.filter(isDone).length;
  const lvName = L => `Level ${L.li + 1} · ${L.en}`;
  const lvNameU = L => `درجہ ${ud(L.li + 1)} · ${L.ur}`;
  const bgSoft = () => { SC.garden(App.learnedIds(), {}); App.highView(); };

  // ---------------- D: the Continue card on home ----------------
  function homeHTML() {
    clear(); const P0 = plan(), c = cur();
    if (!c) return `<div class="jr-home done" id="jrh"><div class="jr-hk">🗺️ MY JOURNEY</div><div class="jr-hm"><span class="jr-ic big"><i>🏆</i></span><div class="jr-ht"><b>Journey complete!</b><span>MashaAllah! All ${P0.levels.length} levels done</span></div></div></div>`;
    const L = P0.levels[c.li], f = info(c), d = day(), dd = dayDone(), first = !started();
    const dots = dayStops().map(s => `<i class="${isDone(s) ? 'd' : s === c ? 'c' : ''}"></i>`).join('');
    return `<div class="jr-home" id="jrh" style="--c:${L.c}">
      <div class="jr-hk">🗺️ MY JOURNEY · ${esc(lvName(L))}</div>
      <div class="jr-hm">${iconHTML(f, 'big')}<div class="jr-ht"><b>▶ ${first ? 'Start my journey' : 'Continue'}</b><small class="ur">${first ? 'سفر شروع کرو' : 'آگے چلو'}</small>
        <span class="jr-nx2">Next: ${c.k === 'w' ? `learn <span class="ar">${f.ar}</span> ${esc(f.en)}` : esc(f.v.toLowerCase() === 'quiz' ? 'Level quiz 🏆' : f.v + (f.en ? ': ' + f.en : ''))}</span></div></div>
      <div class="jr-hb"><button class="jr-pill" id="jrt"><span class="jr-dots">${dots}</span>${d.won ? 'Today ✓ 🌻' : `Today ${dd}/${DAY}`}</button><button class="jr-pill" id="jrm">🏝️ Levels</button></div></div>`;
  }
  function bindHome(el) {
    const h = $('#jrh', el); if (!h) return;
    App.tap($('#jrt', h), e => { e.stopPropagation(); App.Nav.go(today, 'jday'); });
    App.tap($('#jrm', h), e => { e.stopPropagation(); App.Nav.go(map, 'jmap'); });
    App.tap(h, e => { if (e.target.closest('.jr-pill')) return; const c = cur(); if (!c) return App.Nav.go(map, 'jmap'); launch(c, 'road'); });
  }

  // ---------------- A: the road of one level ----------------
  function road(li0) {
    clear(); bgSoft(); const P0 = plan(), li = li0 == null ? curLevel() : li0, L = P0.levels[li], c = cur(), ci = curIndex();
    const prevOK = li === 0 || isDone(P0.levels[li - 1].stops[P0.levels[li - 1].stops.length - 1]);
    const d = day(), today = new Set(dayStops().map(s => s.key)), dd = dayDone(), nd = lvDone(L);
    const el = App.screen(`<div class="top">${App.backBtn()}<div class="chip title-chip">🗺️ My journey<span class="urx"> · <span class="ur">میرا سفر</span></span></div><div class="grow"></div>${App.starChip()}</div>
      <div class="jr-ban" style="--c:${L.c};--d:${L.d}"><div class="jr-bt"><span class="jr-be">${L.em}</span><div><b>${esc(lvName(L))}</b><small class="ur">${lvNameU(L)}</small></div><button class="jr-lv" id="jrm">🏝️ Levels</button></div>
        <div class="jr-bar"><i style="width:${nd / L.stops.length * 100}%"></i></div><div class="jr-bs">${nd} / ${L.stops.length} steps${prevOK ? '' : ' · 🔒 pass the level before first'}</div></div>
      <div class="path jr-path" id="path"></div>
      <div class="jr-foot"><button class="jr-day" id="jrt">${ring(dd, DAY, 50)}<span><b>${d.won ? 'Today ✓' : "Today's path"}</b><small class="ur">آج کا راستہ</small></span></button>
        ${c && c.li === li ? `<button class="btn green" id="jrc"><span class="bi">▶</span>${tl('Continue', 'آگے چلو')}</button>` : c && c.li > li ? `<button class="btn white" id="jrc"><span class="bi">▶</span>${tl('My next step', 'اگلا قدم')}</button>` : `<button class="btn locked" id="jrc"><span class="bi">🔒</span>${tl('Not open yet', 'ابھی بند ہے')}</button>`}</div>`, 'jr-scr');
    App.tap($('#back', el), () => App.Nav.back()); App.tap($('#jrm', el), () => App.Nav.go(map, 'jmap')); App.tap($('#jrt', el), () => App.Nav.go(today, 'jday'));
    App.tap($('#jrc', el), () => { if (!c) return; if (c.li !== li && !(c.li > li)) { Sound.soft(); return App.toast('Finish the level before this one first 🔒'); } launch(c, c.li === li ? 'go' : 'road'); });
    const pathEl = $('#path', el), W0 = pathEl.clientWidth || 360, ss = L.stops, step = 128;
    const cols = W0 >= 760 ? Math.max(2, Math.min(6, Math.floor((W0 - 20) / 200))) : 1, rowStep = step + 40;
    const pts = cols === 1 ? ss.map((s, i) => ({ x: W0 * [0.5, 0.74, 0.5, 0.26][i % 4], y: 74 + i * step }))
      : ss.map((s, i) => { const r = Math.floor(i / cols), c0 = i % cols, cc = r % 2 ? cols - 1 - c0 : c0; return { x: W0 * (cc + 0.5) / cols, y: 74 + r * rowStep, r }; });
    let dp = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i];
      if (cols === 1) { dp += ` C ${a.x} ${a.y + 64}, ${b.x} ${b.y - 64}, ${b.x} ${b.y}`; continue; }
      if (a.r === b.r) { const dx = b.x - a.x, wv = i % 2 ? 20 : -20; dp += ` C ${a.x + dx / 3} ${a.y - wv}, ${a.x + 2 * dx / 3} ${b.y + wv}, ${b.x} ${b.y}`; }
      else { const sg = a.x > W0 / 2 ? 1 : -1, k = W0 / cols * 0.62; dp += ` C ${a.x + sg * k} ${a.y}, ${b.x + sg * k} ${b.y}, ${b.x} ${b.y}`; } }
    const H = (cols > 1 ? Math.ceil(ss.length / cols) * rowStep : ss.length * step) + 40;
    let html = `<svg class="pathsvg" width="${W0}" height="${H}"><path d="${dp}" stroke="#FFF6E0" stroke-width="22" fill="none" stroke-linecap="round"/><path d="${dp}" stroke="${L.c}" stroke-width="5" fill="none" stroke-dasharray="2 13" stroke-linecap="round"/></svg>`;
    ss.forEach((s, i) => { const f = info(s), dn = isDone(s), isC = s === c, op = open(s), cls = dn ? 'done' : isC ? 'cur' : op ? 'open' : 'lock';
      const lab = s.k === 'w' ? `<span class="ar">${f.ar}</span><small>${esc(f.en)}</small>` : s.k === 'n' ? `<b>✏️ ${f.tag}</b><small>sentence</small>` : `<b>${esc(f.v)}</b><small>${esc(f.en || '')}</small>`;
      html += `<div class="jn ${cls}${s.k === 'q' ? ' quiz' : ''}${today.has(s.key) && !dn ? ' today' : ''}" data-n="${s.n}" style="left:${pts[i].x}px;top:${pts[i].y}px">
        ${isC ? `<span class="jr-start">${s.k === 'q' ? 'QUIZ' : 'START'}</span>` : ''}${iconHTML(f)}${dn ? '<span class="badge">✓</span>' : !op ? `<span class="jr-lk">${App.ICON.lock}</span>` : ''}
        ${today.has(s.key) && !dn ? '<span class="jr-sun">☀️</span>' : ''}<span class="jr-lab${s.k === 'w' && f.ar.length > 14 ? ' long' : ''}">${lab}</span></div>`; });
    pathEl.innerHTML = `<div style="position:relative;height:${H}px">${html}</div>`;
    $$('.jr-lab small, .jr-lab b', pathEl).forEach(m => { let fz = parseFloat(getComputedStyle(m).fontSize), k = 0; while (m.scrollWidth > m.clientWidth + 1 && k++ < 8) m.style.fontSize = (fz -= 0.5) + 'px'; });
    $$('.jn', el).forEach(n => App.tap(n, () => tapStop(P0.flat[+n.dataset.n], 'road')));
    const cn = $('.jn.cur', el) || (nd === L.stops.length ? $$('.jn', el).pop() : null);
    if (cn && !App.Nav.restoring) setTimeout(() => cn.isConnected && cn.scrollIntoView({ block: 'center', behavior: 'smooth' }), 250);
  }

  // ---------------- B: today's path ----------------
  function today() {
    clear(); bgSoft(); const d = day(), ss = dayStops(), dd = dayDone(), c = cur(), J = jr();
    const row = s => { const dn = isDone(s), isC = s === c, op = open(s);
      return `<div class="jr-tr${dn ? ' done' : isC ? ' cur' : op ? '' : ' lock'}" data-n="${s.n}">${iconHTML(info(s))}<div class="jr-tt">${lineHTML(s)}</div><span class="jr-ts">${dn ? '✅' : isC ? '▶' : op ? '' : App.ICON.lock}</span></div>`; };
    const el = App.screen(`<div class="top">${App.backBtn()}<div class="chip title-chip">☀️ Today's path<span class="urx"> · <span class="ur">آج کا راستہ</span></span></div><div class="grow"></div>${App.starChip()}</div>
      <div class="bottom"><div class="card jr-dayc">
        <div class="jr-dh">${ring(dd, ss.length || DAY, 70)}<div><b>Day ${J.dn || 1}${d.bonus ? ' · bonus path' : ''} · Today's path</b><small>About 10 minutes · finish to win a ${DPZ[(J.wins || 0) % DPZ.length][0]}</small><small class="ur">لگ بھگ دس منٹ · مکمل کرو اور انعام جیتو</small></div></div>
        ${d.won ? `<div class="jr-won">🎉 Today's path is done! <b>Well done!</b><small class="ur">شاباش! آج کا راستہ مکمل</small></div>` : ''}
        <div class="jr-tl">${ss.map(row).join('') || '<div class="jr-won">🏆 Journey complete!</div>'}</div>
        ${c ? `<button class="btn green" id="jrc"><span class="bi">▶</span>${d.won ? tl('Keep going · 5 more', 'آگے چلو · پانچ اور') : tl('Continue', 'آگے چلو')}</button>` : ''}
        <div class="row jr-links"><button class="btn white" id="jrr"><span class="bi">${c ? plan().levels[c.li].em : '🏆'}</span>${tl('My road', 'میرا راستہ')}</button><button class="btn white" id="jrm"><span class="bi">🏝️</span>${tl('Levels', 'درجے')}</button></div>
      </div></div>`, 'jr-scr');
    App.tap($('#back', el), () => App.Nav.back()); App.tap($('#jrm', el), () => App.Nav.go(map, 'jmap')); App.tap($('#jrr', el), () => App.Nav.go(() => road(null), 'jroad'));
    if (c) App.tap($('#jrc', el), () => launch(c, 'road'));
    $$('.jr-tr', el).forEach(r => App.tap(r, () => tapStop(plan().flat[+r.dataset.n])));
  }

  // ---------------- C: the level islands ----------------
  function map() {
    clear(); bgSoft(); const P0 = plan(), c = cur(), cl = c ? c.li : P0.levels.length - 1, L = P0.levels[cl], nx = P0.levels[cl + 1];
    const el = App.screen(`<div class="top">${App.backBtn()}<div class="chip title-chip">🏝️ Levels<span class="urx"> · <span class="ur">درجے</span></span></div><div class="grow"></div>${App.starChip()}</div>
      <div class="path jr-map" id="path"></div>
      <div class="card jr-sheet"><div class="jr-sh"><span class="jr-be">${L.em}</span><div><b>${esc(lvName(L))}</b><small class="ur">${lvNameU(L)}</small></div></div>
        <div class="jr-shs">${nx ? `Finish all to open Level ${nx.li + 1} · ${esc(nx.en)}` : 'The last level!'}</div>
        <div class="jr-cl">${checklist(L)}</div>
        ${c ? `<button class="btn green" id="jrc"><span class="bi">▶</span>${tl('Continue', 'آگے چلو')}</button>` : ''}</div>`, 'jr-scr');
    App.tap($('#back', el), () => App.Nav.back()); if (c) App.tap($('#jrc', el), () => launch(c, 'road'));
    const pathEl = $('#path', el), W0 = pathEl.clientWidth || 360, step = 116, lv = P0.levels;
    const cols = W0 >= 760 ? Math.max(2, Math.min(7, Math.floor((W0 - 20) / 170))) : 1, rowStep = 150;
    const pts = cols === 1 ? lv.map((x, i) => ({ x: W0 * [0.3, 0.7][i % 2], y: 80 + i * step }))
      : lv.map((x, i) => { const r = Math.floor(i / cols), c0 = i % cols, cc = r % 2 ? cols - 1 - c0 : c0; return { x: W0 * (cc + 0.5) / cols, y: 80 + r * rowStep, r }; });
    const H = (cols > 1 ? Math.ceil(lv.length / cols) * rowStep : lv.length * step) + 50;
    let dp = `M ${pts[0].x} ${pts[0].y}`; for (let i = 1; i < pts.length; i++) dp += ` L ${pts[i].x} ${pts[i].y}`;
    let html = `<svg class="pathsvg" width="${W0}" height="${H}"><path d="${dp}" stroke="#fff" stroke-width="7" fill="none" stroke-dasharray="1 15" stroke-linecap="round"/></svg>`;
    lv.forEach((x, i) => { const q = x.stops[x.stops.length - 1], dn = isDone(q), isC = i === cl && !!c, nd = lvDone(x), cls = dn ? 'done' : isC ? 'cur' : 'lock';
      html += `<div class="ji ${cls}" data-i="${i}" style="left:${pts[i].x}px;top:${pts[i].y}px;--c:${x.c}"><span class="ji-n">Level ${i + 1}</span><span class="ji-b"><i>${dn || isC ? x.em : '🔒'}</i>${dn ? '<span class="badge">✓</span>' : ''}</span>
        <span class="ji-t">${esc(x.en)}</span>${isC ? `<span class="ji-p"><i style="width:${nd / x.stops.length * 100}%"></i></span>` : ''}</div>`; });
    pathEl.innerHTML = `<div style="position:relative;height:${H}px">${html}</div>`;
    $$('.ji', el).forEach(n => App.tap(n, () => { const i = +n.dataset.i, x = lv[i];
      if (i > cl && !App.unlocked()) { Sound.soft(); App.vib(10); n.classList.remove('wig'); void n.offsetWidth; n.classList.add('wig'); return App.toast(`Pass the Level ${i} quiz to open it 🔒`); }
      App.Nav.go(() => road(i), 'jroad'); }));
    const cn = $('.ji.cur', el); if (cn && !App.Nav.restoring) setTimeout(() => cn.isConnected && cn.scrollIntoView({ block: 'center', behavior: 'smooth' }), 250);
  }

  // ---------------- C: the level quiz (10 questions; 8 right opens the next level) ----------------
  function quiz(li) {
    const P0 = plan(), L = P0.levels[li], qStop = L.stops[L.stops.length - 1], sh = App.shuffle;
    const ws = []; L.words.forEach(id => { ws.push(WORD[id]); const w = WORD[id]; if (w.opp && WORD[w.opp]) ws.push(WORD[w.opp]); });
    const talk = w => WORLDS[w.w].id === 'talk', noPic = w => !!w.parts || talk(w);
    // each word once (taking turns: meaning → Arabic, then Arabic → picture), then the other kind, up to 10
    const a = sh(ws), qs = [];
    a.forEach((w, i) => qs.push({ w, t: noPic(w) ? 'm' : i % 2 ? 'p' : 'm' }));
    sh(a).forEach(w => { if (qs.length < QN && !noPic(w)) qs.push({ w, t: qs.find(q => q.w === w).t === 'm' ? 'p' : 'm' }); });
    sh(a).forEach(w => { if (qs.length < QN && noPic(w) && w.parts && !App.arOnly()) qs.push({ w, t: 'x' }); });   // a sentence: what does it mean?
    const list = sh(qs.slice(0, QN)), n = list.length, need = Math.ceil(n * PASS);
    const poolFor = w => { const lvw = sh(ws.filter(x => x.id !== w.id)), same = sh(WORDS.filter(x => x.w === w.w && x.id !== w.id)), all = sh(WORDS.filter(x => x.w !== w.w && WORLDS[x.w].id !== 'num100'));
      const ok = x => talk(w) ? talk(x) : w.parts ? !!x.parts : !x.parts && !talk(x); return lvw.concat(same, all).filter(ok); };
    let i = 0, right = 0; const res = [];
    bgSoft();
    function ask() {
      if (i >= n) return finish();
      const q = list[i], w = q.w, opts = sh(App.pickDistinct(poolFor(w), 3, [w])), ar = App.arOnly();
      let prompt, body;
      if (q.t === 'p') { prompt = `<div class="qprompt">Find the picture for<div class="qm"><span class="mean"><span class="a ar">${w.ar}</span></span></div><div class="ur">تصویر تلاش کرو</div></div>`;
        body = `<div class="opts">${opts.map(o => `<div class="opt pic" data-id="${o.id}"><img src="${SC.thumb(o.id)}" alt=""></div>`).join('')}</div>`; }
      else if (q.t === 'x') { prompt = `<div class="qprompt">What does it mean?<div class="qm"><span class="mean"><span class="a ar">${w.ar}</span></span></div><div class="ur">اس کا مطلب کیا ہے؟</div></div>`;
        body = `<div class="opts col">${opts.map(o => `<div class="opt mopt" data-id="${o.id}"><span class="e">${App.hl(o.en)}</span><span class="ur">${App.hl(o.ur)}</span></div>`).join('')}</div>`; }
      else { const ph = talk(w);
        prompt = ar && !w.parts && !ph ? `<div class="qprompt">Which word is this?<div class="qpic"><img src="${SC.thumb(w.id)}" alt=""></div></div>`
          : `<div class="qprompt">${w.parts ? 'Which sentence means' : ph ? 'What do we say for' : 'Which word means'}<div class="qm">${App.meaning(w)}</div><div class="ur">${w.parts ? 'کون سا جملہ ہے؟' : ph ? 'ہم کیا کہتے ہیں؟' : 'کون سا لفظ ہے؟'}</div></div>`;
        body = `<div class="opts${ph || w.parts ? ' col' : ''}">${opts.map(o => `<div class="opt" data-id="${o.id}"><span class="ar">${o.ar}</span></div>`).join('')}</div>`; }
      const dots = list.map((x, k) => `<span class="${k < i ? (res[k] ? 'done' : 'miss') : k === i ? 'on' : ''}"></span>`).join('');
      const el = App.screen(`<div class="top">${App.backBtn()}<div class="steps jr-qd">${dots}</div>${App.starChip()}</div>
        <div class="bottom"><div class="card jr-qc" data-a="${w.id}"><div class="jr-qt">🏆 Level quiz · ${i + 1} of ${n}<span class="urx"> · <span class="ur">امتحان</span></span><span class="jr-qs">✓ ${right}</span></div>${prompt}${body}</div></div>`, 'jr-scr');
      App.tap($('#back', el), () => App.Nav.back()); App.fitIn(el, '.opt .ar');
      let done = false;
      $$('.opt', el).forEach(o => App.tap(o, () => { if (done) return; done = true; const ok = o.dataset.id === w.id; res.push(ok);
        $$('.opt', el).forEach(x => { x.style.pointerEvents = 'none'; if (x.dataset.id === w.id) x.classList.add('right'); });
        if (ok) { right++; Sound.good(); Speak.yes(); App.vib(20); const r = o.getBoundingClientRect(); App.flyStar(r.left + r.width / 2, r.top, '✓'); W.celebrate(undefined, 30); }
        else { o.classList.add('wrong'); Sound.soft(); App.vib([10, 40, 10]); }
        setTimeout(() => { if (!el.isConnected) return; i++; ask(); }, ok ? 1000 : 1700); }));
    }
    function finish() {
      const J = jr(), pass = right >= need, nx = P0.levels[li + 1]; J.q[L.id] = Math.max(J.q[L.id] || 0, right);
      App.screen(`<div class="top"><div class="grow"></div>${App.starChip()}</div>`, 'jr-scr');
      if (pass) { const stars = right === n ? 3 : right >= n - 1 ? 2 : 1, first = !isDone(qStop);
        markDone(qStop);
        if (first) { App.addStars(stars + 2); (App.D.prizes = App.D.prizes || []).push('🏆'); }
        App.save(); Sound.win(); W.celebrate(undefined, 180);
        const m = App.modal(`<div class="big-praise jr-qend"><div class="jr-qbig">${right}<small>/${n}</small></div><div class="e">Level ${li + 1} done! 🎉<span class="ur"> درجہ ${ud(li + 1)} مکمل!</span></div>${App.starsRow(stars)}
          ${nx ? `<div class="jr-open"><span class="jr-be">${nx.em}</span><div><b>Level ${li + 2} · ${esc(nx.en)} is open!</b><small class="ur">${lvNameU(nx)} کھل گیا!</small></div></div>` : '<div class="sub">🏆 The whole journey is done. MashaAllah!</div>'}
          ${first ? '<div class="sub" style="color:#2E7D32;font-weight:700">🏆 A cup for your garden!</div>' : ''}</div>
          <div class="go-col">${nextLabel()}<div class="row"><button class="btn white" id="jrm"><span class="bi">🏝️</span>${tl('Levels', 'درجے')}</button></div></div>`);
        App.tap($('#jrn', m), next); App.tap($('#jrm', m), () => { App.closeModal(); App.Nav.backTo('jroad', () => App.Nav.go(map, 'jmap')); });
      } else {
        Sound.soft(); App.save();
        const m = App.modal(`<div class="big-praise jr-qend"><div class="jr-qbig no">${right}<small>/${n}</small></div><div class="e">Nearly there!<span class="ur"> بس تھوڑا سا اور!</span></div>
          <div class="sub">You need ${need} right to open the next level. Look at the words again, then try again!</div><div class="ur jr-qu">اگلا درجہ کھولنے کے لیے ${ud(need)} صحیح جواب چاہییں۔ الفاظ دوبارہ دیکھو اور پھر کوشش کرو!</div></div>
          <div class="go-col"><button class="btn green" id="jra"><span class="bi">🔁</span>${tl('Try again', 'دوبارہ کوشش')}</button><div class="row"><button class="btn white" id="jrp"><span class="bi">📖</span>${tl('See the words', 'الفاظ دیکھو')}</button></div></div>`);
        App.tap($('#jra', m), () => { App.closeModal(); App.Nav.swap(() => quiz(li), 'jquiz'); }); App.tap($('#jrp', m), () => { App.closeModal(); App.Nav.backTo('jroad'); });
      }
    }
    ask();
  }

  // ---------------- Parent corner ----------------
  function parentHTML() {
    const P0 = plan(), J = jr(), ci = curIndex(), c = cur();
    return `<div class="prow lrow"><div><label>🗺️ My journey</label><div class="sub">${c ? `Level ${c.li + 1} of ${P0.levels.length} · step ${ci + 1} of ${P0.flat.length} · day ${J.dn || 0}` : 'Finished: all levels done'}. Every word, story, game, sentence, maths, science and English lesson, 5 steps a day. Free play stays open.</div></div>
      <button class="btn white" id="jrx" style="min-height:48px">${tl('Start again', 'نئے سرے سے')}</button></div>`;
  }
  function bindParent(m) { let armed = false; const b = $('#jrx', m); if (!b) return;
    App.tap(b, () => { if (!armed) { armed = true; b.innerHTML = tl('Tap again to restart', 'دوبارہ دبائیں'); return; } const D = App.D; D.jr = { done: {}, dn: 0, q: {} }; App.save(); b.innerHTML = tl('Restarted ✓', 'ہو گیا'); App.toast('The journey starts again from Level 1'); }); }

  return { plan, homeHTML, bindHome, road, today, map, quiz, end, isAct, next, focus, clear, parentHTML, bindParent, cur, info, get act() { return act; } };
})();
