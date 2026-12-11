// ================= NUMBERS 11 TO 100 (11 Dec) =================
// The parent: "Can we add Arabic number upto 100?" Shown IDEA pictures (numbers_100_ideas.jpg); the parent chose all of them:
//  A+B  a world in Learn words (num100, after Numbers 1-10): 11-19, 20, 30 … 100, a tray of 10 apples for each ten (words.js);
//  C    🧩 Make 21 to 99: the ones come first, then وَ, then the tens (خَمْسَةٌ وَّعِشْرُوْنَ), then he builds numbers;
//  D    💯 the 1 to 100 chart in Arabic digits: tap a number to see its name;
//  E    🎮 four number games: Which number? · Count in tens · Match the digits · Missing number.
// Free play only: not on the journey, and the word games leave these numbers out. Best stars in D.best['n100_<id>'].
const Num100 = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => App.shuffle(a), range = (a, b) => { const r = []; for (let i = a; i <= b; i++) r.push(i); return r; };
  const AD = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);       // Arabic digits ١٢٣
  const dg = n => `<span class="nh-d">${AD(n)}</span>`;

  // ---------------- the name of any number 1 … 100 ----------------
  const UR = ['', 'ایک', 'دو', 'تین', 'چار', 'پانچ', 'چھ', 'سات', 'آٹھ', 'نو', 'دس', 'گیارہ', 'بارہ', 'تیرہ', 'چودہ', 'پندرہ', 'سولہ', 'سترہ', 'اٹھارہ', 'انیس', 'بیس',
    'اکیس', 'بائیس', 'تئیس', 'چوبیس', 'پچیس', 'چھبیس', 'ستائیس', 'اٹھائیس', 'انتیس', 'تیس', 'اکتیس', 'بتیس', 'تینتیس', 'چونتیس', 'پینتیس', 'چھتیس', 'سینتیس', 'اڑتیس', 'انتالیس', 'چالیس',
    'اکتالیس', 'بیالیس', 'تینتالیس', 'چوالیس', 'پینتالیس', 'چھیالیس', 'سینتالیس', 'اڑتالیس', 'انچاس', 'پچاس', 'اکاون', 'باون', 'ترپن', 'چون', 'پچپن', 'چھپن', 'ستاون', 'اٹھاون', 'انسٹھ', 'ساٹھ',
    'اکسٹھ', 'باسٹھ', 'تریسٹھ', 'چونسٹھ', 'پینسٹھ', 'چھیاسٹھ', 'سڑسٹھ', 'اڑسٹھ', 'انہتر', 'ستر', 'اکہتر', 'بہتر', 'تہتر', 'چوہتر', 'پچہتر', 'چھہتر', 'ستتر', 'اٹھہتر', 'اناسی', 'اسی',
    'اکیاسی', 'بیاسی', 'تراسی', 'چوراسی', 'پچاسی', 'چھیاسی', 'ستاسی', 'اٹھاسی', 'نواسی', 'نوے', 'اکانوے', 'بانوے', 'ترانوے', 'چورانوے', 'پچانوے', 'چھیانوے', 'ستانوے', 'اٹھانوے', 'ننانوے', 'سو'];
  const EN1 = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'], EN10 = ['', 'ten', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const NW = n => WORD['n' + n];                                            // 1-20, the tens and 100 are words in the app (W is the 3D world)
  const unit = n => n % 10, ten = n => n - n % 10, simple = n => n <= 20 || n % 10 === 0;
  const ar = n => simple(n) ? NW(n).ar : NW(unit(n)).ar + ' ' + (/ٌ$/.test(NW(unit(n)).ar) ? 'وَّ' : 'وَ') + NW(ten(n)).ar;   // خَمْسَةٌ وَّعِشْرُوْنَ · اِثْنَانِ وَعِشْرُوْنَ
  const en = n => simple(n) ? (n === 100 ? 'one hundred' : NW(n).en) : EN10[n / 10 | 0] + '-' + EN1[unit(n)];
  const ur = n => UR[n];
  const arHL = n => simple(n) ? `<span class="ar">${ar(n)}</span>`                                // the ones yellow, the tens blue
    : `<span class="ar"><span class="nh-o">${NW(unit(n)).ar}</span> <span class="nh-w">${/ٌ$/.test(NW(unit(n)).ar) ? 'وَّ' : 'وَ'}</span><span class="nh-t">${NW(ten(n)).ar}</span></span>`;

  const back = (id = 'back') => `<button class="rbtn" id="${id}" aria-label="Back">${App.ICON.back}</button>`;
  const bgFlat = () => { SC.garden(App.learnedIds(), {}); App.highView(); };
  const cheer = () => { const c = pick([['Well done!', 'شاباش!'], ['Super!', 'زبردست!'], ['Great job!', 'بہت خوب!'], ['Excellent!', 'بہترین!'], ['Brilliant!', 'کمال کر دیا!']]); return `${c[0]} 🎉<span class="ur">${c[1]}</span>`; };
  function shell(t) { bgFlat(); const el = App.screen(`<div class="top">${back()}<div class="chip title-chip">${t}</div><div class="grow"></div>${App.starChip()}</div><div class="gwrap" id="gw"></div>`); App.tap($('#back', el), () => App.Nav.back()); return $('#gw', el); }
  const GAMES = [
    { id: 'make', em: '🧩', en: 'Make 21 to 99', ur: 'اکیس سے ننانوے بناؤ', c: ['#FFF8D6', '#C9A100', '#5C4800'] },
    { id: 'chart', em: '💯', en: '1 to 100 chart', ur: 'ایک سے سو تک', c: ['#E0F6FA', '#0097A7', '#00353B'] },
    { id: 'which', em: '❓', en: 'Which number?', ur: 'کون سا نمبر؟', c: ['#F3E8FF', '#8E5BD8', '#3A1670'] },
    { id: 'tens', em: '🔟', en: 'Count in tens', ur: 'دس دس کر کے گنو', c: ['#E3F6DA', '#4C9A2A', '#1E4D12'] },
    { id: 'match', em: '🔗', en: 'Match the digits', ur: 'نمبر ملاؤ', c: ['#FFE9E3', '#D9534F', '#5C1410'] },
    { id: 'miss', em: '🧩', en: 'Missing number', ur: 'گمشدہ نمبر', c: ['#E7EEFF', '#3F6FD8', '#0E2A6B'] }];
  const GB = {}; GAMES.forEach(g => GB[g.id] = g);
  // the cards under the numbers' path in Learn words (app.js world())
  function moreHTML() {
    const B = App.D.best;
    return `<div class="nh-more"><div class="sech"><b>🎮 Number games</b><span class="ur">نمبروں کے کھیل</span></div><div class="cards nh-cards">${GAMES.map(g => { const b = B['n100_' + g.id] || 0;
      return `<div class="sc nhc" data-g="${g.id}" style="background:${g.c[0]};border-color:${g.c[1]};color:${g.c[2]}">${b ? `<span class="seen">${'⭐'.repeat(b)}</span>` : ''}<div class="em">${g.em}</div><div class="nm">${g.en}</div><div class="ur">${g.ur}</div></div>`; }).join('')}</div></div>`;
  }
  function bind(root) { $$('.nhc', root).forEach(c => App.tap(c, () => App.Nav.go(() => open(c.dataset.g), 'n100'))); }
  function open(id) { ({ make: rule, chart, which, tens, match, miss })[id](GB[id]); }
  function over(g, missN, msg) {
    if (!document.getElementById('gw')) return; // the child already left
    const stars = missN <= 1 ? 3 : missN <= 3 ? 2 : 1, D = App.D, k = 'n100_' + g.id; if (stars > (D.best[k] || 0)) D.best[k] = stars;
    App.addStars(stars); App.save(); Sound.win(); W.celebrate(undefined, 120);
    const m = App.modal(`<div class="big-praise"><div class="e mxcheer">${cheer()}</div>${App.starsRow(stars)}${msg ? `<div class="sub" style="color:#2E7D32;font-weight:700">${msg}</div>` : ''}</div>
      <div class="row" style="margin-top:12px"><button class="btn white" id="ag">${App.twoLine('Again', 'دوبارہ')}</button><button class="btn nhbtn" id="nb"><span class="bi">💯</span>${App.twoLine('Numbers', 'گنتی')}</button></div>`);
    App.tap($('#ag', m), () => { App.closeModal(); App.Nav.swap(() => open(g.id), 'n100'); }); App.tap($('#nb', m), () => { App.closeModal(); App.Nav.back(); });
  }
  const right = (el, x) => { el.classList.add('right'); Sound.good(); Speak.yes(); App.vib(20); const r = (x || el).getBoundingClientRect(); App.flyStar(r.left + r.width / 2, r.top); };
  const wrong = el => { el.classList.remove('wrong'); void el.offsetWidth; el.classList.add('wrong'); Sound.soft(); Speak.no(); App.vib([10, 40, 10]); };

  // ---------------- C: Make 21 to 99 ----------------
  function rule(g) {
    const area = shell(`${g.em} ${g.en}`);
    area.innerHTML = `<div class="gpanel nh-rule" style="margin-top:auto"><div class="nh-rt">💡 The ones come first!<span class="ur">پہلے اکائی، پھر دہائی</span></div>
      <div class="nh-eq">${dg(25)}<i>=</i><span class="nh-pill o">${dg(5)}</span><i>+</i><span class="nh-pill t">${dg(20)}</span></div>
      <div class="nh-big">${arHL(25)}</div><div class="nh-say"><b class="o">five</b> and <b class="t">twenty</b> = 25 · twenty-five</div>
      <div class="nh-ex"><span>${dg(21)}</span>${arHL(21)}</div><div class="nh-ex"><span>${dg(47)}</span>${arHL(47)}</div>
      <div class="tip nh-tip"><span class="ar">وَ</span> means <b>and</b>. Say the ones, then <span class="ar">وَ</span>, then the tens.<span class="ur">عربی میں پہلے اکائی، پھر وَ (اور)، پھر دہائی بولتے ہیں۔</span></div>
      <button class="btn green" id="go">${App.twoLine("Let's make numbers", 'چلو نمبر بنائیں')}<span class="ni">${App.ICON.next}</span></button></div>`;
    App.tap($('#go', area), () => make(g, area));
  }
  function make(g, area) {
    const N = 6; let k = 0, missN = 0;
    const qs = (() => { const out = [rnd(1, 2) === 1 ? 21 : 31, pick([22, 42, 62, 82])]; while (out.length < N) { const n = rnd(2, 9) * 10 + rnd(3, 9); if (!out.includes(n)) out.push(n); } return shuffle(out); })();
    function next() {
      if (k >= N) return over(g, missN, 'You can make numbers up to 99!');
      const n = qs[k], u = unit(n), t = ten(n) / 10;
      const us = shuffle([u, ...shuffle(range(1, 9).filter(x => x !== u)).slice(0, 2)]), ts = shuffle([t, ...shuffle(range(2, 9).filter(x => x !== t && x !== u)).slice(0, 2)]);
      area.innerHTML = `<div class="gpanel nh-make" style="margin-top:auto"><div class="qprompt">Make this number<span class="ur">یہ نمبر بناؤ</span></div>
        <div class="nh-tgt">${dg(n)}<small>${n}</small></div>
        <div class="nh-slots"><div class="nh-slot o" id="so"><small>ones · <span class="ur">اکائی</span></small></div><span class="nh-and ar">وَ</span><div class="nh-slot t" id="st"><small>tens · <span class="ur">دہائی</span></small></div></div>
        <div class="nh-res" id="res"></div>
        <div class="nh-tiles"><div class="nh-row">${us.map(x => `<div class="nh-tile o" data-k="o" data-v="${x}"><span class="ar">${NW(x).ar}</span><small>${x}</small></div>`).join('')}</div>
        <div class="nh-row">${ts.map(x => `<div class="nh-tile t" data-k="t" data-v="${x}"><span class="ar">${NW(x * 10).ar}</span><small>${x * 10}</small></div>`).join('')}</div></div>
        <div class="hint">${k + 1} of ${N}</div></div>`;
      const got = { o: false, t: false };
      $$('.nh-tile', area).forEach(el => App.tap(el, () => {
        if (document.body.classList.contains('thinking') || got.o && got.t) return;
        const kind = el.dataset.k, v = +el.dataset.v, ok = kind === 'o' ? v === u : v === t;
        if (got[kind]) return;
        if (!ok) { missN++; wrong(el); App.toast(kind === 'o' ? `The ones: ${n} has ${u} ones` : `The tens: ${n} has ${t} tens = ${t * 10}`); return; }
        got[kind] = true; el.classList.add('used'); Sound.pop();
        const sl = $(kind === 'o' ? '#so' : '#st', area); sl.classList.add('full'); sl.innerHTML = `<span class="ar">${NW(kind === 'o' ? u : t * 10).ar}</span>`;
        if (got.o && got.t) { right($('.nh-tgt', area)); W.celebrate(undefined, 40); k++;
          $('#res', area).innerHTML = `<div class="nh-name">${arHL(n)}</div><div class="nh-mean">${n} · ${en(n)}<span class="ur"> · ${ur(n)}</span></div>`;
          setTimeout(next, 2200); }
      }));
    }
    next();
  }

  // ---------------- D: the 1 to 100 chart ----------------
  function chart(g) {
    bgFlat();
    let cells = ''; for (let i = 1; i <= 100; i++) cells += `<div class="nh-c${i % 10 === 0 ? ' t' : ''}" data-n="${i}">${AD(i)}</div>`;
    const el = App.screen(`<div class="top">${back()}<div class="chip title-chip">${g.em} ${g.en}</div><div class="grow"></div>${App.starChip()}</div>
      <div class="nh-chartw"><div class="nh-chart">${cells}</div>
      <div class="nh-pop" id="pop"><div class="nh-hint">👆 Tap a number to see its name<span class="ur">نمبر پر ٹیپ کرو، اس کا نام دیکھو</span></div></div></div>`);
    App.tap($('#back', el), () => App.Nav.back());
    $$('.nh-c', el).forEach(c => App.tap(c, () => {
      const n = +c.dataset.n; $$('.nh-c.sel', el).forEach(x => x.classList.remove('sel')); c.classList.add('sel'); Sound.pop();
      $('#pop', el).innerHTML = `<div class="nh-pbig">${dg(n)}</div><div class="nh-pt"><div class="nh-pname">${arHL(n)}</div><small>${n} · ${en(n)}<span class="ur"> · ${ur(n)}</span></small></div>`;
    }));
  }

  // ---------------- E1: Which number? (the name → the number) ----------------
  function which(g) {
    const area = shell(`${g.em} ${g.en}`), N = 8; let k = 0, missN = 0;
    const pool = shuffle([...range(11, 19), ...range(2, 10).map(x => x * 10), ...shuffle(range(21, 99).filter(x => x % 10)).slice(0, 12)]);
    const qs = []; for (const n of pool) { if (qs.length < N && !qs.includes(n)) qs.push(n); }
    const near = n => { const u = unit(n), t = ten(n) / 10, c = [];
      if (u && t && u !== t) c.push(u * 10 + t);                     // 47 → 74
      if (n > 10 && n < 20) c.push(u * 10, u);                          // 13 → 30, 3
      if (n % 10 === 0 && n < 100) c.push(10 + n / 10, n / 10);         // 30 → 13, 3
      c.push(n + 1, n - 1, n + 10, n - 10, n === 100 ? 10 : n + 2);
      return shuffle([...new Set(c.filter(x => x >= 1 && x <= 100 && x !== n))]).slice(0, 3); };
    function next() {
      if (k >= N) return over(g, missN, 'You read the numbers!');
      const n = qs[k], opts = shuffle([n, ...near(n)]);
      area.innerHTML = `<div class="gpanel" style="margin-top:auto"><div class="qprompt">Which number is this?<span class="ur">یہ کون سا نمبر ہے؟</span></div>
        <div class="nh-word">${arHL(n)}</div><div class="opts nh-o4">${opts.map(v => `<div class="opt nh-opt" data-v="${v}">${dg(v)}<small>${v}</small></div>`).join('')}</div><div class="hint">${k + 1} of ${N}</div></div>`;
      let done = false;
      $$('.nh-opt', area).forEach(o => App.tap(o, () => {
        if (done || document.body.classList.contains('thinking')) return;
        if (+o.dataset.v === n) { done = true; right(o); $('.nh-word', area).insertAdjacentHTML('beforeend', `<div class="nh-mean">${n} · ${en(n)}<span class="ur"> · ${ur(n)}</span></div>`); k++; setTimeout(next, 1500); }
        else { missN++; wrong(o); App.toast(simple(n) ? `${ar(n)} = ${n}` : `Ones first: ${NW(unit(n)).ar} = ${unit(n)}`); }
      }));
    }
    next();
  }

  // ---------------- E2: Count in tens (tap the names in order) ----------------
  function tens(g) {
    const area = shell(`${g.em} ${g.en}`); let board = 0, missN = 0;
    const BOARDS = [{ ns: range(1, 10).map(x => x * 10), en: 'Count in tens: 10, 20, 30 … 100', ur: 'دس دس کر کے گنو' }, { ns: range(11, 20), en: 'Count from 11 to 20', ur: 'گیارہ سے بیس تک گنو' }];
    function next() {
      if (board >= BOARDS.length) return over(g, missN, 'You counted to 100!');
      const B = BOARDS[board]; let i = 0;
      area.innerHTML = `<div class="gpanel nh-tensp" style="margin-top:auto"><div class="qprompt">${B.en}<span class="ur">${B.ur}</span></div>
        <div class="nh-nexts" id="nx"></div><div class="nh-bub">${shuffle(B.ns.slice()).map(n => `<div class="nh-b" data-n="${n}"><span class="ar">${ar(n)}</span><small></small></div>`).join('')}</div>
        <div class="nh-line" id="ln">${B.ns.map(n => `<span data-n="${n}">${AD(n)}</span>`).join('')}</div><div class="hint">Board ${board + 1} of ${BOARDS.length}</div></div>`;
      const show = () => { const n = B.ns[i]; $('#nx', area).innerHTML = n ? `Next: <b>${dg(n)}</b> (${n})` : ''; };
      show();
      $$('.nh-b', area).forEach(b => App.tap(b, () => {
        if (b.classList.contains('right') || i >= B.ns.length || document.body.classList.contains('thinking')) return;
        const n = +b.dataset.n;
        if (n === B.ns[i]) { b.classList.add('right'); $('small', b).textContent = AD(n) + ' = ' + n; Sound.good(); App.vib(15); $(`#ln span[data-n="${n}"]`, area).classList.add('on'); i++; show();
          if (i === B.ns.length) { Speak.yes(); W.celebrate(undefined, 60); board++; setTimeout(next, 1500); } }
        else { missN++; wrong(b); App.toast(`Look for ${AD(B.ns[i])} (${B.ns[i]})`); }
      }));
    }
    next();
  }

  // ---------------- E3: Match the digits (١٢ ↔ 12, then ١٢ ↔ its name) ----------------
  function match(g) {
    const area = shell(`${g.em} ${g.en}`), R = 3, P = 5; let round = 0, missN = 0;
    function next() {
      if (round >= R) return over(g, missN, 'You matched them all!');
      const ns = []; while (ns.length < P) { const n = round === 0 ? rnd(11, 99) : pick([...range(11, 20), ...range(3, 10).map(x => x * 10), rnd(21, 99)]); if (!ns.includes(n) && !ns.includes(+String(n).split('').reverse().join(''))) ns.push(n); }
      const L = shuffle(ns.slice()), Rr = shuffle(ns.slice()), words = round > 0;
      area.innerHTML = `<div class="gpanel" style="margin-top:auto"><div class="qprompt">${words ? 'Match the number and its name' : 'Match the same numbers'}<span class="ur">${words ? 'نمبر اور اس کا نام ملاؤ' : 'ایک جیسے نمبر ملاؤ'}</span></div>
        <div class="nh-match${words ? ' w' : ''}"><div class="nh-col">${L.map(n => `<div class="nh-m l" data-n="${n}">${dg(n)}</div>`).join('')}</div>
        <div class="nh-col">${Rr.map(n => `<div class="nh-m r" data-n="${n}">${words ? `<span class="ar">${ar(n)}</span>` : `<b>${n}</b>`}</div>`).join('')}</div></div><div class="hint">Round ${round + 1} of ${R}</div></div>`;
      let sel = null, left = P;
      $$('.nh-m', area).forEach(m => App.tap(m, () => {
        if (m.classList.contains('right') || document.body.classList.contains('thinking')) return;
        if (!sel || sel.classList.contains(m.classList.contains('l') ? 'l' : 'r')) { if (sel) sel.classList.remove('sel'); sel = m; m.classList.add('sel'); Sound.pop(); return; }
        if (sel.dataset.n === m.dataset.n) { sel.classList.remove('sel'); sel.classList.add('right'); right(m); sel = null; left--;
          if (!left) { round++; W.celebrate(undefined, 50); setTimeout(next, 1100); } }
        else { missN++; wrong(m); sel.classList.remove('sel'); sel = null; }
      }));
    }
    next();
  }

  // ---------------- E4: Missing number (three rows of the chart, one is ؟) ----------------
  function miss(g) {
    const area = shell(`${g.em} ${g.en}`), N = 8; let k = 0, missN = 0;
    function next() {
      if (k >= N) return over(g, missN, 'You found every missing number!');
      const r0 = rnd(0, 7) * 10, n = r0 + rnd(1, 30), inR = x => x > r0 && x <= r0 + 30 && x !== n;
      const c = [...new Set([n + 1, n - 1, n + 10, n - 10].filter(inR))]; while (c.length < 3) { const x = r0 + rnd(1, 30); if (inR(x) && !c.includes(x)) c.push(x); }
      const opts = shuffle([n, ...shuffle(c).slice(0, 3)]);
      let cells = ''; for (let i = r0 + 1; i <= r0 + 30; i++) cells += `<div class="nh-c${i % 10 === 0 ? ' t' : ''}${i === n ? ' q' : ''}">${i === n ? '؟' : AD(i)}</div>`;
      area.innerHTML = `<div class="gpanel" style="margin-top:auto"><div class="qprompt">Which number is missing?<span class="ur">کون سا نمبر غائب ہے؟</span></div>
        <div class="nh-chart nh-part">${cells}</div><div class="opts nh-o4">${opts.map(v => `<div class="opt nh-opt" data-v="${v}">${dg(v)}<small>${v}</small></div>`).join('')}</div><div class="hint">${k + 1} of ${N}</div></div>`;
      let done = false;
      $$('.nh-opt', area).forEach(o => App.tap(o, () => {
        if (done || document.body.classList.contains('thinking')) return;
        if (+o.dataset.v === n) { done = true; right(o); const q = $('.nh-c.q', area); q.textContent = AD(n); q.classList.add('ok'); k++; setTimeout(next, 1300); }
        else { missN++; wrong(o); App.toast(`Look at the number before it: ${AD(n - 1)}`); }
      }));
    }
    next();
  }

  return { moreHTML, bind, open, ar, en, ur, AD };
})();
