// ================= MATHS · Number tricks (17 Nov) =================
// The parent: "my kid learned english and maths letters. i need addition, subtraction, multiplication and division tricks."
// Picture ideas maths_ideas_1to4 / 5to8 were shown; the parent chose home-page buttons and all parts:
// trick lessons for + − × ÷, practice with a 💡 trick hint, and maths games. English and Urdu (Urdu hides with the No Urdu setting).
// Progress lives in D.maths (stars only, never mixed with the Arabic garden).
const Maths = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => App.shuffle(a), range = (a, b) => { const r = []; for (let i = a; i <= b; i++) r.push(i); return r; };
  const M = '−', X = '×', DV = '÷';
  const L = s => `<span class="ltr">${s}</span>`;                       // numbers inside Urdu keep their left-to-right order
  const fr = (f, cls = '') => `<img class="mfr${cls ? ' ' + cls : ''}" src="img/fruits/${f}.webp" alt="">`;
  const MD = () => (App.D.maths = App.D.maths || {});
  const back = (id = 'back', ic) => `<button class="rbtn" id="${id}" aria-label="Back">${ic || App.ICON.back}</button>`;
  const cheer = () => { const c = pick([['Well done!', 'شاباش!'], ['Super!', 'زبردست!'], ['Great job!', 'بہت خوب!'], ['Excellent!', 'بہترین!'], ['Brilliant!', 'کمال کر دیا!']]); return `${c[0]} 🎉<span class="ur">${c[1]}</span>`; };
  const bgFlat = () => { SC.garden(App.learnedIds(), {}); App.highView(); };

  // ---------------- pictures that explain the tricks ----------------
  const V = {
    // ten frames; each cell: a = apple, b = orange, h = orange moved in (yellow), x = taken away, q = empty dashed, '' = empty
    frames(...fs) { return `<div class="mxfr">${fs.map(cells => `<div class="tf">${range(0, 9).map(i => { const c = cells[i] || ''; return `<i class="${c}">${c === 'a' || c === 'x' ? fr('apple') : c === 'b' || c === 'h' ? fr('orange') : ''}</i>`; }).join('')}</div>`).join('')}</div>`; },
    // number line lo..hi with hops [{ f, t, c, l, d }]
    line(lo, hi, o = {}) {
      const Wd = 352, x = v => 12 + (v - lo) * (Wd - 24) / (hi - lo); let t = '';
      for (let v = lo; v <= hi; v++) { const big = v % 5 === 0, hl = v === o.start || v === o.end;
        t += `<line x1="${x(v).toFixed(1)}" y1="83" x2="${x(v).toFixed(1)}" y2="${big ? 95 : 91}" stroke="#5B3FA8" stroke-width="2"/>`;
        t += `<text x="${x(v).toFixed(1)}" y="112" font-size="${hl ? (hi - lo > 15 ? 15 : 18) : (hi - lo > 15 ? 12 : 14)}" font-weight="800" text-anchor="middle" fill="${v === o.end ? '#0F8A63' : v === o.start ? '#0B3A6E' : '#6B6B80'}">${v}</text>`; }
      (o.hops || []).forEach(h => { if (!h) return; const a = x(h.f), b = x(h.t), up = Math.min(62, 12 + Math.abs(b - a) * 0.42), mx = (a + b) / 2;
        t += `<path d="M${a.toFixed(1)} 82 Q ${mx.toFixed(1)} ${(82 - up * 2).toFixed(1)} ${b.toFixed(1)} 82" fill="none" stroke="${h.c}" stroke-width="3.2"${h.d ? ' stroke-dasharray="6 4"' : ''} stroke-linecap="round"/><circle cx="${b.toFixed(1)}" cy="82" r="3.4" fill="${h.c}"/>`;
        if (h.l) t += `<text x="${mx.toFixed(1)}" y="${(82 - up - 5).toFixed(1)}" font-size="${String(h.l).length > 2 ? 15 : 12}" font-weight="800" text-anchor="middle" fill="${h.c}">${h.l}</text>`; });
      if (o.start != null) t += `<circle cx="${x(o.start).toFixed(1)}" cy="88" r="6.5" fill="#0B3A6E"/>`;
      if (o.end != null) t += `<circle cx="${x(o.end).toFixed(1)}" cy="88" r="6.5" fill="#0F8A63"/>`;
      return `<svg class="mxline" viewBox="0 0 ${Wd} 120" width="100%" preserveAspectRatio="xMidYMid meet"><line x1="5" y1="88" x2="${Wd - 5}" y2="88" stroke="#5B3FA8" stroke-width="3"/>${t}</svg>`;
    },
    // n groups (plates) of k fruit
    groups(n, k, f = 'strawberry') { const w = Math.min(112, Math.floor(344 / n) - 8), cols = Math.max(1, Math.ceil(Math.sqrt(k))), s = Math.max(14, Math.min(30, Math.floor((w - 14) / cols) - 2));
      return `<div class="mxgr" style="--s:${s}px">${range(1, n).map(() => `<div class="gc" style="width:${w}px;min-height:${Math.round(Math.max(44, w * 0.72))}px">${k ? range(1, k).map(() => fr(f)).join('') : '<span class="e0">0</span>'}</div>`).join('')}</div>`; },
    // rows of fruit; a name ending in * is highlighted
    rows(rs) { return `<div class="mxrows">${rs.map(r => `<div class="rw">${r.map(c => fr(c.replace('*', ''), c.endsWith('*') ? 'hl' : '')).join('')}</div>`).join('')}</div>`; },
    // tens rods and ones cubes
    to(n, o = {}) { if (o.hide) return `<div class="mxto"><div class="blk qto">?</div><div class="lab"><b>?</b></div></div>`; const T = Math.floor(n / 10), O = n % 10;
      return `<div class="mxto"><div class="blk"><div class="rods">${range(1, T).map(i => `<i class="rod${o.newT && i === T ? ' new' : ''}${o.gone && i === T ? ' gone' : ''}"></i>`).join('')}</div><div class="ones">${range(1, O).map(() => '<i class="one"></i>').join('')}</div></div><div class="lab"><b>${n}</b> = ${T} tens ${O} ones</div></div>`; },
    pair(a, b) { return `<div class="mxrow">${a}<b class="mxarw">→</b>${b}</div>`; },
    // ten fingers; finger f folded down (the 9 times trick)
    fingers(f, show = true) { const h = [64, 86, 94, 84, 56]; let Lh = '', Rh = '';
      for (let i = 1; i <= 10; i++) { const ht = i <= 5 ? h[i - 1] : h[10 - i], c = `<div class="fg${i === f ? ' fold' : i < f ? ' bf' : ' af'}" style="height:${ht}px"><em>${i}</em></div>`; if (i <= 5) Lh += c; else Rh += c; }
      return `<div class="mxhands9"><div class="hand">${Lh}</div><div class="hand">${Rh}</div></div><div class="mxlbls">${show ? `<span class="lbl t">${f - 1} before → ${f - 1} tens</span><span class="lbl o">${10 - f} after → ${10 - f} ones</span>` : `<span class="lbl t">before = tens</span><span class="lbl o">after = ones</span>`}</div>`; },
    // n hands of 5 fingers, counted in 5s
    hands(n, show = true) { return `<div class="mxhands">${range(1, n).map(i => `<div class="hd"><div class="fs">${[16, 22, 24, 21, 14].map(hh => `<i style="height:${hh}px"></i>`).join('')}</div><div class="pm"></div><b>${i < n || show ? i * 5 : '?'}</b></div>`).join('')}</div>`; },
    // share n*k strawberries between n children
    pile(tot, id) { return `<div class="pile"${id ? ` id="${id}"` : ''} style="max-width:${Math.min(10, Math.ceil(tot / 2)) * 26}px">${range(1, tot).map(() => fr('strawberry')).join('')}</div>`; },
    kids(n) { return ['boy', 'girl', 'boy', 'girl'].slice(0, n).map((c, i) => `<div class="kid"><img src="img/family/${c}.webp" alt=""${i === 2 ? ' style="transform:scaleX(-1)"' : ''}><div class="plate"></div></div>`).join(''); },
    share(n, k, dealt) { const kid = this.kids(n); return `<div class="mxsh">${dealt ? '' : V.pile(n * k)}<div class="kids">${dealt ? kid.replace(/<div class="plate"><\/div>/g, `<div class="plate">${range(1, k).map(() => fr('strawberry')).join('')}</div>`) : kid}</div></div>`; },
    // t fruit put in groups of g
    groupsOf(t, g, show = true) { return `<div class="mxgof">${range(1, t / g).map(i => `<span class="gb">${show ? `<em>${i}</em>` : ''}${range(1, g).map(() => fr('apple')).join('')}</span>`).join('')}</div>`; },
    // a number family: triangle and its four facts
    fam(a, b, c, op, ask, show = true) { const f = op === '+' ? [`${a} + ${b} = ${c}`, `${b} + ${a} = ${c}`, `${c} ${M} ${b} = ${a}`, `${c} ${M} ${a} = ${b}`] : [`${a} ${X} ${b} = ${c}`, `${b} ${X} ${a} = ${c}`, `${c} ${DV} ${a} = ${b}`, `${c} ${DV} ${b} = ${a}`];
      const k = ask == null ? 2 : ask, hideAt = k < 2 ? 't' : (op === '+') === (k === 2) ? 'l' : 'r';
      return `<div class="mxfam"><div class="tri"><span class="t">${!show && hideAt === 't' ? '?' : c}</span><span class="l">${!show && hideAt === 'l' ? '?' : a}</span><span class="r">${!show && hideAt === 'r' ? '?' : b}</span><em>${op === '+' ? '+ ' + M : X + ' ' + DV}</em></div>${show ? `<div class="facts">${f.map((s, i) => `<div class="${i === k ? 'k' : ''}">${s}</div>`).join('')}</div>` : ''}</div>`; },
    // rows × columns of dots, and turned around
    arr2(a, b) { const g = (r, c) => `<div class="arr"><div class="dots" style="grid-template-columns:repeat(${c},15px)">${'<i></i>'.repeat(r * c)}</div><b>${r} ${X} ${c}</b></div>`; return `<div class="mxrow">${g(a, b)}<b class="mxarw">⟲</b>${g(b, a)}</div>`; },
    half(n, show = true) { const h = n / 2, side = `<div class="hh">${range(1, h).map(() => fr('apple')).join('')}</div>`; return `<div class="mxhalf">${side}<div class="cut"></div>${side}</div><div class="mxlbls"><span class="lbl t">${show ? h : '?'}</span><span class="lbl t">${show ? h : '?'}</span></div>`; },
    digits(a, mode, show = true) { return `<div class="mxdg">${String(a).split('').map(d => `<span>${d}</span>`).join('')}${mode === 'add' && !show ? '<span class="z q">?</span>' : `<span class="z ${show ? (mode === 'add' ? 'new' : 'gone') : ''}">0</span>`}</div>`; },
    jumps(b, a, show = true) { return `<div class="mxjump${show ? '' : ' q'}">${range(1, a).map(i => `<span>${i < a || show ? i * b : '?'}</span>`).join(`<b>+${b}</b>`)}</div>`; },
  };

  // ---------------- the tricks ----------------
  const T = [], add = o => T.push(o);
  const hiOf = m => m <= 10 ? 10 : m <= 15 ? 15 : 20;
  // Adding
  add({ id: 'a_on', w: 'add', en: 'Count on from the big number', ur: 'بڑے نمبر سے آگے گنو', ex: { a: 3, b: 8 },
    gen: () => { const s = rnd(1, 3), b = rnd(5, 9); return Math.random() < 0.5 ? { a: s, b } : { a: b, b: s }; },
    q: p => ({ t: `${p.a} + ${p.b}`, ans: p.a + p.b }),
    steps: p => { const big = Math.max(p.a, p.b), sm = Math.min(p.a, p.b); return [`Start at ${big}`, range(big + 1, big + sm).join(', '), `${big + sm}`]; },
    vis: (p, show) => { const big = Math.max(p.a, p.b), sm = Math.min(p.a, p.b); return V.line(0, hiOf(big + sm + 1), show ? { start: big, end: big + sm, hops: range(0, sm - 1).map(i => ({ f: big + i, t: big + i + 1, c: '#0F8A63', l: i + 1 })) } : { start: big }); },
    tip: { en: 'Start with the bigger number, then count on the small one.', ur: 'بڑے نمبر سے شروع کرو، پھر چھوٹا نمبر آگے گنو۔' } });
  add({ id: 'a_f10', w: 'add', en: 'Friends of 10', ur: 'دس کے دوست', ex: { a: 7 },
    gen: () => ({ a: rnd(1, 9) }),
    q: p => ({ t: `${p.a} + ? = 10`, ans: 10 - p.a }),
    steps: p => [`${p.a} + ${10 - p.a} = 10`],
    vis: (p, show) => V.frames(range(0, 9).map(i => i < p.a ? 'a' : show ? 'b' : 'q')),
    tip: { en: 'These pairs make 10: 1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5.', ur: 'یہ جوڑے مل کر دس بناتے ہیں۔ انہیں یاد کر لو!' } });
  add({ id: 'a_m10', w: 'add', en: 'Make a 10', ur: 'پہلے دس بناؤ', ex: { a: 8, b: 5 },
    gen: () => { const a = rnd(6, 9); return { a, b: rnd(11 - a, 9) }; },
    q: p => ({ t: `${p.a} + ${p.b}`, ans: p.a + p.b }),
    steps: p => { const n = 10 - p.a, r = p.b - n; return [`${p.a} + ${n} + ${r}`, `10 + ${r}`, `${p.a + p.b}`]; },
    vis: p => { const n = 10 - p.a, r = p.b - n; return V.frames(range(0, 9).map(i => i < p.a ? 'a' : 'h'), range(0, 9).map(i => i < r ? 'b' : '')); },
    tip: { en: 'Fill the 10 first, then add what is left.', ur: 'پہلے دس پورے کرو، پھر باقی جمع کرو۔' } });
  add({ id: 'a_dbl', w: 'add', en: 'Doubles', ur: 'ڈبل', ex: { a: 6 },
    gen: () => ({ a: rnd(2, 10) }),
    q: p => ({ t: `${p.a} + ${p.a}`, ans: 2 * p.a }),
    steps: p => [`double ${p.a}`, `${2 * p.a}`],
    vis: p => V.rows([Array(p.a).fill('apple'), Array(p.a).fill('apple')]),
    tip: { en: 'The same number twice is a double: 5 + 5 = 10, 6 + 6 = 12, 7 + 7 = 14.', ur: 'ایک ہی نمبر دو بار؟ یہ ڈبل ہے۔ ڈبل یاد کر لو۔' } });
  add({ id: 'a_nd', w: 'add', en: 'Near doubles', ur: 'تقریباً ڈبل', ex: { a: 6 },
    gen: () => ({ a: rnd(2, 9) }),
    q: p => ({ t: `${p.a} + ${p.a + 1}`, ans: 2 * p.a + 1 }),
    steps: p => [`${p.a} + ${p.a} + 1`, `${2 * p.a} + 1`, `${2 * p.a + 1}`],
    vis: p => V.rows([Array(p.a).fill('apple'), Array(p.a).fill('apple').concat(['orange*'])]),
    tip: { en: 'Numbers next to each other? Double the smaller one, then add 1.', ur: 'ساتھ ساتھ والے نمبر؟ چھوٹے کو ڈبل کرو، پھر ایک جمع کرو۔' } });
  add({ id: 'a_9', w: 'add', en: 'Add 9', ur: 'نو جمع کرنا', ex: { a: 6 },
    gen: () => ({ a: rnd(2, 9) }),
    q: p => ({ t: `${p.a} + 9`, ans: p.a + 9 }),
    steps: p => [`${p.a} + 10 = ${p.a + 10}`, `${p.a + 10} ${M} 1 = ${p.a + 9}`],
    vis: (p, show) => V.line(0, 20, { start: p.a, end: show ? p.a + 9 : null, hops: [{ f: p.a, t: p.a + 10, c: '#3F6FD8', l: '+10', d: 1 }, show && { f: p.a + 10, t: p.a + 9, c: '#C62828', l: M + '1' }] }),
    tip: { en: '9 is one less than 10. Add 10, then take 1 away.', ur: 'نو، دس سے ایک کم ہے۔ دس جمع کرو، پھر ایک کم کرو۔' } });
  add({ id: 'a_10', w: 'add', en: 'Add 10', ur: 'دس جمع کرنا', ex: { a: 23 }, big: 1,
    gen: () => ({ a: rnd(1, 8) * 10 + rnd(1, 9) }),
    q: p => ({ t: `${p.a} + 10`, ans: p.a + 10 }),
    steps: p => [`${Math.floor(p.a / 10)} tens → ${Math.floor(p.a / 10) + 1} tens`, `${p.a + 10}`],
    vis: (p, show) => V.pair(V.to(p.a), V.to(p.a + 10, { newT: 1, hide: !show })),
    tip: { en: 'Adding 10? Only the tens go up by 1. The ones stay the same.', ur: 'دس جمع کرو تو صرف دہائی ایک بڑھتی ہے، اکائی وہی رہتی ہے۔' } });
  // Taking away
  add({ id: 's_back', w: 'sub', en: 'Count back', ur: 'پیچھے کی طرف گنو', ex: { a: 9, b: 3 },
    gen: () => ({ a: rnd(5, 20), b: rnd(1, 3) }),
    q: p => ({ t: `${p.a} ${M} ${p.b}`, ans: p.a - p.b }),
    steps: p => [`Start at ${p.a}`, range(1, p.b).map(i => p.a - i).join(', '), `${p.a - p.b}`],
    vis: (p, show) => V.line(0, hiOf(p.a + 1), show ? { start: p.a, end: p.a - p.b, hops: range(0, p.b - 1).map(i => ({ f: p.a - i, t: p.a - i - 1, c: '#C62828', l: i + 1 })) } : { start: p.a }),
    tip: { en: 'Taking away a small number? Start at the big number and count back.', ur: 'چھوٹا نمبر کم کرنا ہو تو بڑے نمبر سے پیچھے کی طرف گنو۔' } });
  add({ id: 's_up', w: 'sub', en: 'Count up', ur: 'آگے گن کر فرق نکالو', ex: { a: 12, b: 9 },
    gen: () => { const a = rnd(8, 20); return { a, b: a - rnd(2, 4) }; },
    q: p => ({ t: `${p.a} ${M} ${p.b}`, ans: p.a - p.b }),
    steps: p => [`From ${p.b} up to ${p.a}`, `${p.a - p.b} jumps`, `${p.a - p.b}`],
    vis: (p, show) => V.line(0, hiOf(p.a + 1), { start: p.b, end: p.a, hops: show ? range(0, p.a - p.b - 1).map(i => ({ f: p.b + i, t: p.b + i + 1, c: '#0F8A63', l: i + 1 })) : [] }),
    tip: { en: 'Numbers close together? Count up from the small one to the big one.', ur: 'دونوں نمبر قریب ہوں تو چھوٹے سے بڑے تک آگے گنو۔' } });
  add({ id: 's_b10', w: 'sub', en: 'Back to 10', ur: 'پہلے دس تک', ex: { a: 13, b: 5 },
    gen: () => { const a = rnd(11, 18); return { a, b: rnd(a - 9, 9) }; },
    q: p => ({ t: `${p.a} ${M} ${p.b}`, ans: p.a - p.b }),
    steps: p => { const o = p.a - 10, r = p.b - o; return [`${p.a} ${M} ${o} ${M} ${r}`, `10 ${M} ${r}`, `${p.a - p.b}`]; },
    vis: p => { const o = p.a - 10, r = p.b - o; return V.frames(range(0, 9).map(i => i >= 10 - r ? 'x' : 'a'), range(0, 9).map(i => i < o ? 'x' : '')); },
    tip: { en: 'First take away down to 10, then take away the rest.', ur: 'پہلے دس تک کم کرو، پھر باقی کم کرو۔' } });
  add({ id: 's_10', w: 'sub', en: 'Take away 10', ur: 'دس کم کرنا', ex: { a: 47 }, big: 1,
    gen: () => ({ a: rnd(2, 9) * 10 + rnd(1, 9) }),
    q: p => ({ t: `${p.a} ${M} 10`, ans: p.a - 10 }),
    steps: p => [`${Math.floor(p.a / 10)} tens → ${Math.floor(p.a / 10) - 1} tens`, `${p.a - 10}`],
    vis: (p, show) => V.pair(V.to(p.a, { gone: 1 }), V.to(p.a - 10, { hide: !show })),
    tip: { en: 'Taking away 10? Only the tens go down by 1.', ur: 'دس کم کرو تو صرف دہائی ایک کم ہوتی ہے۔' } });
  add({ id: 's_9', w: 'sub', en: 'Take away 9', ur: 'نو کم کرنا', ex: { a: 15 },
    gen: () => ({ a: rnd(11, 20) }),
    q: p => ({ t: `${p.a} ${M} 9`, ans: p.a - 9 }),
    steps: p => [`${p.a} ${M} 10 = ${p.a - 10}`, `${p.a - 10} + 1 = ${p.a - 9}`],
    vis: (p, show) => V.line(0, 20, { start: p.a, end: show ? p.a - 9 : null, hops: [{ f: p.a, t: p.a - 10, c: '#C62828', l: M + '10', d: 1 }, show && { f: p.a - 10, t: p.a - 9, c: '#0F8A63', l: '+1' }] }),
    tip: { en: '9 is one less than 10. Take away 10, then give 1 back.', ur: 'نو، دس سے ایک کم ہے۔ دس کم کرو، پھر ایک واپس دو۔' } });
  add({ id: 's_fam', w: 'sub', en: 'Number families', ur: 'نمبروں کا خاندان', ex: { a: 3, b: 4 },
    gen: () => ({ a: rnd(2, 9), b: rnd(2, 9) }),
    q: p => ({ t: `${p.a + p.b} ${M} ${p.b}`, ans: p.a }),
    steps: p => [`${p.a} + ${p.b} = ${p.a + p.b}`, `so ${p.a + p.b} ${M} ${p.b} = ${p.a}`],
    vis: (p, show) => V.fam(p.a, p.b, p.a + p.b, '+', 2, show),
    tip: { en: 'Three numbers make a family. If 3 + 4 = 7, then 7 − 4 = 3 and 7 − 3 = 4.', ur: 'تین نمبر ایک خاندان ہیں۔ جمع آتی ہو تو تفریق بھی آ جاتی ہے۔' } });
  // Times
  add({ id: 'm_grp', w: 'mul', en: '× means “groups of”', ur: 'ضرب یعنی گروپ', ex: { a: 3, b: 4 },
    gen: () => ({ a: rnd(2, 5), b: rnd(2, 5) }),
    q: p => ({ t: `${p.a} ${X} ${p.b}`, ans: p.a * p.b }),
    steps: p => [`${p.a} groups of ${p.b}`, Array(p.a).fill(p.b).join(' + '), `${p.a * p.b}`],
    vis: p => V.groups(p.a, p.b),
    tip: { en: '3 × 4 means 3 groups of 4. Add them up: 4 + 4 + 4 = 12.', ur: `${L('3 × 4')} کا مطلب ہے 4 کے 3 گروپ۔` } });
  add({ id: 'm_skip', w: 'mul', en: 'Skip counting', ur: 'چھلانگ لگا کر گنو', ex: { a: 4, b: 5 },
    gen: () => ({ a: rnd(2, 6), b: pick([2, 5, 10]) }),
    q: p => ({ t: `${p.a} ${X} ${p.b}`, ans: p.a * p.b }),
    steps: p => [range(1, p.a).map(i => i * p.b).join(' → '), `${p.a * p.b}`],
    vis: (p, show) => V.jumps(p.b, p.a, show),
    tip: { en: 'Count in jumps of the same size: 5, 10, 15, 20.', ur: 'ایک جیسی چھلانگیں لگا کر گنو۔' } });
  add({ id: 'm_turn', w: 'mul', en: 'Turn-around', ur: 'نمبر آگے پیچھے', ex: { a: 2, b: 5 },
    gen: () => { const a = rnd(2, 5); let b = rnd(3, 6); if (b === a) b++; return { a, b }; },
    q: p => ({ pre: `${p.a} ${X} ${p.b} = ${p.a * p.b}`, t: `${p.b} ${X} ${p.a}`, ans: p.a * p.b }),
    steps: p => [`${p.a} ${X} ${p.b} = ${p.a * p.b}`, `${p.b} ${X} ${p.a} = ${p.a * p.b}`],
    vis: p => V.arr2(p.a, p.b),
    tip: { en: 'Swap the numbers and the answer stays the same.', ur: 'نمبر آگے پیچھے کر دو، جواب وہی رہتا ہے۔' } });
  add({ id: 'm_x2', w: 'mul', en: '× 2 is a double', ur: '2 سے ضرب یعنی ڈبل', ex: { a: 7 },
    gen: () => ({ a: rnd(2, 10) }),
    q: p => ({ t: `${p.a} ${X} 2`, ans: 2 * p.a }),
    steps: p => [`${p.a} + ${p.a}`, `${2 * p.a}`],
    vis: p => V.rows([Array(p.a).fill('strawberry'), Array(p.a).fill('strawberry')]),
    tip: { en: 'Times 2? Just double the number.', ur: '2 سے ضرب؟ نمبر کو ڈبل کر دو۔' } });
  add({ id: 'm_x10', w: 'mul', en: '× 10: add a zero', ur: '10 سے ضرب: صفر لگاؤ', ex: { a: 6 }, big: 1,
    gen: () => ({ a: rnd(1, 10) }),
    q: p => ({ t: `${p.a} ${X} 10`, ans: 10 * p.a }),
    steps: p => [`${p.a} → ${p.a}0`, `${10 * p.a}`],
    vis: (p, show) => show ? V.pair(V.digits(p.a, 'add'), V.to(10 * p.a)) : V.digits(p.a, 'add', false),
    tip: { en: 'Times 10? Put a 0 at the end.', ur: '10 سے ضرب؟ آخر میں صفر لگا دو۔' } });
  add({ id: 'm_x5', w: 'mul', en: '× 5: count hands', ur: '5 سے ضرب: ہاتھ گنو', ex: { a: 4 },
    gen: () => ({ a: rnd(1, 10) }),
    q: p => ({ t: `${p.a} ${X} 5`, ans: 5 * p.a }),
    steps: p => [range(1, p.a).map(i => i * 5).join(', '), `${5 * p.a}`],
    vis: (p, show) => V.hands(p.a, show),
    tip: { en: 'Every hand has 5 fingers. Count the hands in 5s.', ur: 'ہر ہاتھ کی پانچ انگلیاں ہیں۔ پانچ پانچ کر کے گنو۔' } });
  add({ id: 'm_x9', w: 'mul', en: '× 9: the finger trick', ur: '9 کا پہاڑا: انگلیوں کی ترکیب', ex: { a: 3 },
    gen: () => ({ a: rnd(1, 10) }),
    q: p => ({ t: `9 ${X} ${p.a}`, ans: 9 * p.a }),
    steps: p => [`Fold finger ${p.a}`, `${p.a - 1} before · ${10 - p.a} after`, `${9 * p.a}`],
    vis: (p, show) => V.fingers(p.a, show),
    tip: { en: 'Hold up 10 fingers and fold down the finger for the number. Fingers before it are the tens, fingers after it are the ones.', ur: 'دس انگلیاں کھولو اور اس نمبر والی انگلی موڑ دو۔ پہلے والی انگلیاں دہائی ہیں، بعد والی اکائی۔' } });
  add({ id: 'm_10', w: 'mul', en: '× 1 and × 0', ur: '1 اور 0 سے ضرب', ex: { a: 4, z: 1 },
    gen: () => ({ a: rnd(2, 6), z: rnd(0, 1) }),
    q: p => ({ t: `${p.a} ${X} ${p.z}`, ans: p.a * p.z }),
    steps: p => [`${p.a} groups of ${p.z}`, `${p.a * p.z}`],
    vis: p => V.groups(p.a, p.z),
    tip: { en: 'Times 1: the number stays the same. Times 0: the answer is always 0.', ur: '1 سے ضرب: نمبر وہی رہتا ہے۔ 0 سے ضرب: جواب ہمیشہ 0 ہوتا ہے۔' } });
  // Sharing
  add({ id: 'd_sh', w: 'div', en: '÷ means share equally', ur: 'تقسیم یعنی برابر بانٹنا', ex: { n: 3, k: 4 },
    gen: () => ({ n: rnd(2, 4), k: rnd(2, 5) }),
    q: p => ({ t: `${p.n * p.k} ${DV} ${p.n}`, ans: p.k }),
    steps: p => [`${p.n * p.k} shared by ${p.n} children`, `${p.k} each`],
    vis: (p, show) => V.share(p.n, p.k, show),
    tip: { en: 'Give one to each child, again and again, until none are left. Everyone gets the same.', ur: 'ہر بچے کو ایک ایک دیتے جاؤ جب تک سب ختم نہ ہو جائیں۔ سب کو برابر ملتا ہے۔' } });
  add({ id: 'd_grp', w: 'div', en: '÷ how many groups?', ur: 'کتنے گروپ بنیں گے؟', ex: { g: 4, k: 3 },
    gen: () => ({ g: rnd(2, 5), k: rnd(2, 5) }),
    q: p => ({ t: `${p.g * p.k} ${DV} ${p.g}`, ans: p.k }),
    steps: p => [`Groups of ${p.g}`, `${p.k} groups`],
    vis: (p, show) => V.groupsOf(p.g * p.k, p.g, show),
    tip: { en: 'Put them in groups of that size, then count the groups.', ur: 'اتنے اتنے کے گروپ بناؤ، پھر گروپ گنو۔' } });
  add({ id: 'd_back', w: 'div', en: '÷ is times backwards', ur: 'تقسیم، ضرب کا الٹ ہے', ex: { a: 3, b: 4 },
    gen: () => ({ a: pick([2, 3, 4, 5, 10]), b: rnd(2, 10) }),
    q: p => ({ t: `${p.a * p.b} ${DV} ${p.a}`, ans: p.b }),
    steps: p => [`${p.a} ${X} ${p.b} = ${p.a * p.b}`, `so ${p.a * p.b} ${DV} ${p.a} = ${p.b}`],
    vis: (p, show) => V.fam(p.a, p.b, p.a * p.b, 'x', 2, show),
    tip: { en: 'Use the times table backwards: 3 × 4 = 12, so 12 ÷ 3 = 4.', ur: 'ضرب کا پہاڑا الٹا پڑھو، تقسیم کا جواب مل جائے گا۔' } });
  add({ id: 'd_half', w: 'div', en: '÷ 2 is a half', ur: '2 سے تقسیم یعنی آدھا', ex: { n: 14 },
    gen: () => ({ n: 2 * rnd(2, 10) }),
    q: p => ({ t: `${p.n} ${DV} 2`, ans: p.n / 2 }),
    steps: p => [`${p.n / 2} + ${p.n / 2} = ${p.n}`, `${p.n / 2}`],
    vis: (p, show) => V.half(p.n, show),
    tip: { en: 'Dividing by 2? Find the double that makes the number.', ur: '2 سے تقسیم؟ وہ ڈبل ڈھونڈو جو یہ نمبر بناتا ہے۔' } });
  add({ id: 'd_10', w: 'div', en: '÷ 10: take the zero away', ur: '10 سے تقسیم: صفر ہٹاؤ', ex: { a: 7 },
    gen: () => ({ a: rnd(1, 10) }),
    q: p => ({ t: `${p.a * 10} ${DV} 10`, ans: p.a }),
    steps: p => [`${p.a}0 → ${p.a}`, `${p.a}`],
    vis: (p, show) => show ? V.digits(p.a, 'take') : `<div class="mxdg"><span>${p.a * 10}</span></div>`.replace(/<span>(\d+)<\/span>/, (m, d) => d.split('').map(x => `<span>${x}</span>`).join('')),
    tip: { en: 'A number ending in 0, divided by 10? Take the 0 away.', ur: 'آخر میں صفر والا نمبر 10 سے تقسیم کرو تو صفر ہٹا دو۔' } });
  const TB = {}; T.forEach(t => TB[t.id] = t);
  const WS = [{ id: 'add', sign: '+', en: 'Adding tricks', ur: 'جمع', cls: 'w1' }, { id: 'sub', sign: M, en: 'Take-away tricks', ur: 'تفریق', cls: 'w2' },
    { id: 'mul', sign: X, en: 'Times tricks', ur: 'ضرب', cls: 'w3' }, { id: 'div', sign: DV, en: 'Sharing tricks', ur: 'تقسیم', cls: 'w4' }];
  const WB = {}; WS.forEach(w => WB[w.id] = w);
  const inW = wid => T.filter(t => t.w === wid);
  const isOpen = t => !!(App.unlocked() || MD()[t.id] || inW(t.w).find(x => !MD()[x.id]) === t);
  const eqShown = q => q.t.includes('?') ? q.t.replace('?', `<i>${q.ans}</i>`) : `${q.t} = <i>${q.ans}</i>`;
  const eqAsk = q => q.t.includes('?') ? q.t.replace('?', '<b class="qm">?</b>') : `${q.t} = <b class="qm">?</b>`;
  const stepsHTML = (t, p) => t.steps(p).map((s, i, a) => `<span class="sp${i === a.length - 1 ? ' end' : ''}">${s}</span>`).join('<b class="ar2">→</b>');
  function options(t, ans) {
    const offs = t.big ? [10, -10, 1, -1, 11, -9] : ans >= 20 ? [1, -1, 2, -2, 10, -10] : [1, -1, 2, -2, 3, -3];
    let c = shuffle(offs.map(o => ans + o));
    if (t.id === 'm_x9') c = shuffle([ans + 9, ans - 9, +String(ans).split('').reverse().join('')]).concat(c);
    if (t.w === 'div' || t.id === 'm_10') c = [ans + 1, ans - 1, ans + 2, ans * 2].concat(c);
    c = c.filter((v, i, a) => v >= 0 && v !== ans && a.indexOf(v) === i);
    return shuffle([ans, ...c.slice(0, 3)]);
  }

  // ---------------- screens ----------------
  function page() {
    bgFlat();
    const el = App.screen(`<div class="top">${back()}<div class="chip title-chip" style="color:#3A1670">🧮 Maths<span class="urx"> · <span class="ur">ریاضی</span></span></div><div class="grow"></div>${App.starChip()}</div>
      <div class="list mxlist">${WS.map(w => { const ts = inW(w.id), d = ts.filter(t => MD()[t.id]).length;
        return `<div class="mxw ${w.cls}" data-w="${w.id}"><div class="em">${w.sign}</div><div class="tt"><b>${w.en}</b><span class="ur">${w.ur}</span></div><div class="s">${ts.slice(0, 4).map(t => t.en).join(' · ')} …</div><div class="bar"><i style="width:${d / ts.length * 100}%"></i></div><div class="n">${d} / ${ts.length} tricks</div></div>`; }).join('')}
        <div class="sech"><b>🎮 Maths games</b><span class="ur">ریاضی کے کھیل</span></div>
        <div class="cards mxcards">${cards()}</div></div>`);
    App.tap($('#back', el), () => App.Nav.back());
    $$('.mxw', el).forEach(c => App.tap(c, () => { const w = c.dataset.w; App.Nav.go(() => path(w), 'mpath'); }));
    $$('.sc.mg', el).forEach(c => App.tap(c, () => { const id = c.dataset.id; App.Nav.go(() => game(id), 'mgame'); }));
  }
  function path(wid) {
    bgFlat(); const w = WB[wid], ts = inW(wid);
    const el = App.screen(`<div class="top">${back()}<div class="chip title-chip">${w.sign} ${w.en}<span class="urx"> · <span class="ur">${w.ur}</span></span></div><div class="grow"></div>${App.starChip()}</div>
      <div class="list mxpath">${ts.map((t, i) => { const done = MD()[t.id], open = isOpen(t);
        return `<div class="mxn ${w.cls} ${done ? 'done' : open ? 'cur' : 'lock'}" data-id="${t.id}"><div class="no">${i + 1}</div><div class="tx"><b>${t.en}</b><span class="ur">${t.ur}</span><div class="exq">${eqShown(t.q(t.ex))}</div></div>${done ? `<span class="badge">${'⭐'.repeat(done.s || 1)}</span>` : open ? '' : `<div class="lkb">${App.ICON.lock}</div>`}</div>`; }).join('')}</div>`);
    App.tap($('#back', el), () => App.Nav.back());
    $$('.mxn', el).forEach(n => App.tap(n, () => { const t = TB[n.dataset.id]; if (isOpen(t)) App.Nav.go(() => lesson(t), 'mlesson'); else { Sound.soft(); App.toast('Learn the glowing one first ✨'); } }));
  }
  const NPRAC = 4;
  const top = (i, t) => { let s = ''; for (let k = 0; k < 3; k++) s += `<span class="${k < i ? 'done' : k === i ? 'on' : ''}"></span>`; return `<div class="top">${back('x', App.ICON.home)}<div class="steps">${s}</div>${App.starChip()}</div>`; };
  function lesson(t) { bgFlat(); learn({ t, miss: 0, seen: [JSON.stringify(t.ex)] }); }
  function learn(st) {
    const t = st.t, p = t.ex, q = t.q(p), w = WB[t.w];
    const el = App.screen(`${top(0)}<div class="mxb"><div class="card mxcard ${w.cls}">
      <div class="mxtag">${w.sign} Trick: ${t.en}</div><span class="ur mxtu">${t.ur}</span>
      ${q.pre ? `<div class="mxpre">${q.pre}</div>` : ''}<div class="mxeq">${eqShown(q)}</div>
      <div class="mxv">${t.vis(p, true)}</div>
      <div class="mxs">${stepsHTML(t, p)}</div>
      <div class="mxtip">${t.tip.en}<span class="ur">${t.tip.ur}</span></div>
      <button class="btn green mxgo" id="go"><span class="bl"><b>Your turn</b><small class="ur">اب تم کرو</small></span><span class="ni">${App.ICON.next}</span></button></div></div>`);
    App.tap($('#x', el), () => App.Nav.back()); App.tap($('#go', el), () => ask(st, 1, 0));
  }
  function fresh(st) { const t = st.t; let p, n = 0; do { p = t.gen(); n++; } while (st.seen.includes(JSON.stringify(p)) && n < 30); st.seen.push(JSON.stringify(p)); return p; }
  // i = 1: your turn (picture shown); i = 2: practice (picture hidden until 💡)
  function ask(st, i, k) {
    if (i === 2 && k >= NPRAC) return reward(st);
    const t = st.t, w = WB[t.w], p = fresh(st), q = t.q(p), ans = q.ans, prac = i === 2;
    const el = App.screen(`${top(i)}<div class="mxb"><div class="card mxcard ${w.cls}">
      <div class="mxtag">${prac ? `Practice · ${k + 1} of ${NPRAC}` : 'Your turn'}<span class="urx"> · <span class="ur">${prac ? 'مشق' : 'اب تم کرو'}</span></span></div>
      ${q.pre ? `<div class="mxpre">${q.pre}</div>` : ''}<div class="mxeq" id="eq">${eqAsk(q)}</div>
      <div class="mxv${prac ? ' hide' : ''}" id="vis">${t.vis(p, false)}</div>
      <div class="opts g2 mxopts">${options(t, ans).map(v => `<div class="opt mxo" data-v="${v}">${v}</div>`).join('')}</div>
      <button class="mxhint" id="hint">💡 Use the trick<span class="urx"> · <span class="ur">ترکیب دیکھو</span></span></button>
      <div class="mxtip hide" id="tp">💡 ${t.tip.en}<span class="ur">${t.tip.ur}</span></div>
      <div class="mxs hide" id="st">${stepsHTML(t, p)}</div>
      <button class="btn green mxgo hide" id="nx"><span class="bl"><b>Next</b><small class="ur">آگے</small></span><span class="ni">${App.ICON.next}</span></button></div></div>`);
    App.tap($('#x', el), () => App.Nav.back());
    // 💡 shows the trick (rule and picture) but not the answer; the worked steps come after the right answer
    let hinted = false;
    const hint = () => { $('#tp', el).classList.remove('hide'); $('#vis', el).classList.remove('hide'); $('#hint', el).classList.add('hide'); };
    App.tap($('#hint', el), () => { Sound.soft(); if (!hinted && prac) st.miss += 0.5; hinted = true; hint(); $('#tp', el).scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
    App.tap($('#nx', el), () => ask(st, 2, i === 1 ? 0 : k + 1));
    let first = true;
    $$('.mxo', el).forEach(o => App.tap(o, () => {
      if (o.classList.contains('right')) return;
      if (+o.dataset.v === ans) {
        o.classList.add('right'); Sound.good(); Speak.yes(); App.vib(20); if (first) { const r = o.getBoundingClientRect(); App.flyStar(r.left + r.width / 2, r.top); }
        $('#eq', el).innerHTML = eqShown(q); $('#vis', el).innerHTML = t.vis(p, true); $('#vis', el).classList.remove('hide'); $('#hint', el).classList.add('hide'); $('#tp', el).classList.add('hide'); $('#st', el).classList.remove('hide'); W.celebrate(undefined, 40);
        $$('.mxo', el).forEach(x => x.style.pointerEvents = 'none'); $('#nx', el).classList.remove('hide'); $('#nx', el).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      } else { first = false; st.miss++; hinted = true; o.classList.remove('wrong'); void o.offsetWidth; o.classList.add('wrong'); o.classList.add('no'); Sound.soft(); Speak.no(); App.vib([10, 40, 10]); hint(); App.toast('Try again, use the trick 💡'); }
    }));
  }
  function reward(st) {
    const t = st.t, stars = st.miss <= 1 ? 3 : st.miss <= 3 ? 2 : 1, d = MD(), first = !d[t.id];
    if (first) { d[t.id] = { t: Date.now(), s: stars }; App.addStars(stars); } else d[t.id].s = Math.max(d[t.id].s || 0, stars);
    App.save(); App.screen(`<div class="top"><div class="grow"></div>${App.starChip()}</div>`); Sound.win(); W.celebrate(undefined, 100);
    const nx = inW(t.w).find(x => !MD()[x.id]) || T.find(x => !MD()[x.id]) || null;
    const m = App.modal(`<div class="big-praise"><div class="e mxcheer">${cheer()}</div>${App.starsRow(stars)}<div class="learned">You learned the trick<div class="mxlearned"><b>${t.en}</b><span class="ur">${t.ur}</span><div class="mxeq sm">${eqShown(t.q(t.ex))}</div></div></div></div>
      <div class="go-col">${nx ? `<button class="btn green" id="nx"><span class="bl"><b>Next trick</b><small class="ur">اگلی ترکیب</small></span><span class="ni">${App.ICON.next}</span></button>` : ''}
      <div class="row"><button class="btn orange" id="pl"><span class="bi">🎮</span><span class="bl"><b>Games</b></span></button><button class="btn white" id="bk"><span class="bi">🧮</span><span class="bl"><b>Maths</b></span></button></div></div>`);
    App.tap($('#nx', m), () => { App.closeModal(); App.Nav.swap(() => lesson(nx), 'mlesson'); });
    App.tap($('#pl', m), () => { App.closeModal(); App.Nav.backTo('mpage', () => { const g = $('.mxlist .sech'), l = $('.mxlist'); if (g && l) l.scrollTo({ top: g.offsetTop - 8, behavior: 'smooth' }); }); });
    App.tap($('#bk', m), () => { App.closeModal(); App.Nav.back(); });
    App.jrEnd('m', t.id, m);   // 🗺️ the journey (2 Dec)
  }

  // ---------------- games ----------------
  const GAMES = [
    { id: 'mf10', emoji: '🫧', en: 'Friends of 10', ur: 'دس کے دوست', c: ['#E1F3FF', '#3C83C9', '#0B3A6E'] },
    { id: 'mjump', emoji: '⚽', en: 'Number-line jump', ur: 'نمبر لائن پر چھلانگ', c: ['#E3F6DA', '#4C9A2A', '#1E4D12'] },
    { id: 'mshare', emoji: '🍓', en: 'Share the fruit', ur: 'پھل بانٹو', c: ['#FFE9E3', '#D9534F', '#5C1410'] },
    { id: 'mrace', emoji: '🏎️', en: 'Times race', ur: 'ضرب کی دوڑ', c: ['#E7EEFF', '#3F6FD8', '#0E2A6B'] },
    { id: 'mmiss', emoji: '❓', en: 'Missing number', ur: 'گمشدہ نمبر', c: ['#F3E8FF', '#8E5BD8', '#3A1670'] }];
  const GB = {}; GAMES.forEach(g => GB[g.id] = g);
  const cards = () => GAMES.map(g => { const best = App.D.best[g.id] || 0; return `<div class="sc mg" data-id="${g.id}" style="background:${g.c[0]};border-color:${g.c[1]};color:${g.c[2]}">${best ? `<span class="seen">${'⭐'.repeat(best)}</span>` : ''}<div class="em">${g.emoji}</div><div class="nm">${g.en}</div><div class="ur">${g.ur}</div></div>`; }).join('');
  function shell(g) { bgFlat(); const el = App.screen(`<div class="top">${back()}<div class="chip title-chip">${g.emoji} ${g.en}</div><div class="grow"></div>${App.starChip()}</div><div class="gwrap" id="gw"></div>`); App.tap($('#back', el), () => App.Nav.back()); return $('#gw', el); }
  function over(g, miss, msg) {
    if (!document.getElementById('gw')) return; // the child already left the game
    const fromHub = App.Nav.prevTag() === 'hub', stars = miss <= 1 ? 3 : miss <= 3 ? 2 : 1, D = App.D; if (stars > (D.best[g.id] || 0)) D.best[g.id] = stars; App.addStars(stars); App.save(); Sound.win(); W.celebrate(undefined, 120);
    const m = App.modal(`<div class="big-praise"><div class="e mxcheer">${cheer()}</div>${App.starsRow(stars)}${msg ? `<div class="sub" style="color:#2E7D32;font-weight:700">${msg}</div>` : ''}</div>
      <div class="row" style="margin-top:12px"><button class="btn white" id="ag">${App.twoLine('Again', 'دوبارہ')}</button>${fromHub ? `<button class="btn orange" id="mg"><span class="bi">🎮</span>${App.twoLine('Games', 'کھیل')}</button>` : `<button class="btn mxbtn" id="mg"><span class="bi">🧮</span>${App.twoLine('Maths', 'ریاضی')}</button>`}</div>`);
    App.tap($('#ag', m), () => { App.closeModal(); App.Nav.swap(() => game(g.id), 'mgame'); }); App.tap($('#mg', m), () => { App.closeModal(); App.Nav.back(); });
    App.jrEnd('mg', g.id, m);
  }
  const optsHTML = (opts, four) => `<div class="opts ${four ? 'mxo4' : 'g2'} mxopts">${opts.map(v => `<div class="opt mxo" data-v="${v}">${v}</div>`).join('')}</div>`;
  const near = (ans, list) => shuffle([ans, ...shuffle(list).filter((v, i, a) => v >= 0 && v !== ans && a.indexOf(v) === i).slice(0, 3)]);
  // tap the options: right -> cb(true, el); wrong -> wiggle, miss
  function onOpts(area, ans, right, wrong) {
    $$('.mxo', area).forEach(o => App.tap(o, () => {
      if (o.classList.contains('right') || area.dataset.done) return;
      if (+o.dataset.v === ans) { area.dataset.done = 1; o.classList.add('right'); Sound.good(); Speak.yes(); App.vib(20); const r = o.getBoundingClientRect(); App.flyStar(r.left + r.width / 2, r.top); right(o); }
      else { o.classList.remove('wrong'); void o.offsetWidth; o.classList.add('wrong'); Sound.soft(); Speak.no(); App.vib([10, 40, 10]); wrong && wrong(o); }
    }));
  }
  function game(id) { const g = GB[id]; ({ mf10, mjump, mshare, mrace, mmiss })[id](g); }

  // Friends of 10: pop two bubbles that make 10 (two boards of four pairs)
  function mf10(g) {
    const area = shell(g); let board = 0, miss = 0;
    function next() {
      if (board >= 2) return over(g, miss, 'You found all the friends of 10!');
      board++; const as = shuffle([1, 2, 3, 4, 5]).slice(0, 4), nums = shuffle(as.flatMap(a => [a, 10 - a])); let left = 4, sel = null;
      area.innerHTML = `<div class="gpanel" style="margin-top:auto"><div class="qprompt">Pop two numbers that make 10<span class="ur">ایسے دو نمبر چنو جن کا جوڑ دس ہو</span></div>
        <div class="mxbub">${nums.map(n => `<div class="bb" data-n="${n}">${n}</div>`).join('')}</div>
        <div class="mxf10" id="fx"><div class="mxeq sm" style="opacity:.45">? + ? = 10</div></div><div class="hint">Board ${board} of 2</div></div>`;
      $$('.bb', area).forEach(b => App.tap(b, () => {
        if (b.classList.contains('pop')) return;
        if (!sel) { sel = b; b.classList.add('sel'); Sound.pop(); return; }
        if (sel === b) { b.classList.remove('sel'); sel = null; return; }
        const a = +sel.dataset.n, c = +b.dataset.n, s = sel; sel = null;
        if (a + c === 10) { [s, b].forEach(x => { x.classList.remove('sel'); x.classList.add('pop'); }); Sound.good(); Speak.yes(); App.vib(20);
          $('#fx', area).innerHTML = `${V.frames(range(0, 9).map(i => i < a ? 'a' : 'b'))}<div class="mxeq sm">${a} + ${c} = <i>10</i></div>`; if (--left === 0) setTimeout(next, 1400); }
        else { miss++; Sound.soft(); Speak.no(); App.vib([10, 40, 10]); [s, b].forEach(x => { x.classList.remove('sel', 'wrong'); void x.offsetWidth; x.classList.add('wrong'); }); App.toast(`${a} + ${c} = ${a + c}, not 10`); }
      }));
    }
    next();
  }
  // Number-line jump: where does the ball land? Then the ball hops there.
  function mjump(g) {
    const area = shell(g), N = 7; let k = 0, miss = 0;
    function next() {
      if (k >= N) return over(g, miss, 'Great jumping!');
      k++; const plus = Math.random() < 0.55; let a, b; if (plus) { a = rnd(2, 14); b = rnd(2, Math.min(6, 20 - a)); } else { a = rnd(6, 20); b = rnd(2, Math.min(6, a - 1)); }
      const ans = plus ? a + b : a - b;
      area.innerHTML = `<div class="gpanel" style="margin-top:auto"><div class="qprompt">Where does the ball land?<span class="ur">گیند کہاں رکے گی؟</span></div>
        <div class="mxeq">${a} ${plus ? '+' : M} ${b} = <b class="qm">?</b></div>
        <div class="mxjl" id="jl">${V.line(0, 20, { start: a })}<img class="jball" id="jb" src="img/things/ball.webp" alt=""></div>
        ${optsHTML(near(ans, [ans + 1, ans - 1, ans + 2, ans - 2, plus ? a - b : a + b].filter(v => v <= 20)))}<div class="hint">Jump ${k} of ${N}</div></div>`;
      delete area.dataset.done;
      const jl = $('#jl', area), ball = $('#jb', area);
      const pos = (v, lift = 0) => { const wv = jl.clientWidth, hv = wv * 120 / 352, x = (12 + v * 328 / 20) / 352 * wv, y = 88 / 120 * hv; ball.style.transform = `translate(${x - 15}px,${y - 30 - lift}px)`; };
      pos(a); requestAnimationFrame(() => pos(a));
      onOpts(area, ans, () => {
        let v = a, n = 0; const dir = plus ? 1 : -1;
        const hopOne = () => { if (n >= b) { $('#jl', area).querySelector('svg').outerHTML = V.line(0, 20, { start: a, end: ans, hops: range(0, b - 1).map(i => ({ f: a + i * dir, t: a + (i + 1) * dir, c: plus ? '#0F8A63' : '#C62828', l: i + 1 })) }); pos(ans); setTimeout(next, 1200); return; }
          const f0 = v, t0 = performance.now(); Sound.hop();
          const step = now => { const tt = Math.min(1, (now - t0) / 260); pos(f0 + dir * tt, Math.sin(tt * Math.PI) * 22); if (tt < 1) requestAnimationFrame(step); else { v = f0 + dir; n++; hopOne(); } };
          requestAnimationFrame(step); };
        hopOne();
      }, () => { miss++; App.toast(`Start at ${a} and jump ${b} ${plus ? 'forward' : 'back'}`); });
    }
    next();
  }
  // Share the fruit: deal one to each child until the pile is gone, then say how many each
  function mshare(g) {
    const area = shell(g), N = 6; let k = 0, miss = 0;
    function next() {
      if (k >= N) return over(g, miss, 'Everyone got the same!');
      k++; const n = rnd(2, 4), each = rnd(2, 5), tot = n * each; let given = 0;
      area.innerHTML = `<div class="gpanel" style="margin-top:auto"><div class="qprompt">Share ${tot} strawberries with ${n} children<span class="ur">${L(tot)} اسٹرابیریاں ${L(n)} بچوں میں برابر بانٹو</span></div>
        <div class="mxsh">${V.pile(tot, 'pile')}<div class="kids">${V.kids(n)}</div></div>
        <button class="btn green mxgo" id="deal"><span class="bl"><b>Give one to each</b><small class="ur">ہر ایک کو ایک دو</small></span></button>
        <div id="qa"></div><div class="hint">Turn ${k} of ${N}</div></div>`;
      delete area.dataset.done;
      App.tap($('#deal', area), () => {
        if (given >= each) return; given++; Sound.pop(); const pile = $$('#pile img:not(.gone)', area);
        $$('.plate', area).forEach((pl, i) => { if (pile[i]) pile[i].classList.add('gone'); pl.insertAdjacentHTML('beforeend', fr('strawberry', 'in')); });
        if (given === each) { $('#deal', area).classList.add('hide');
          $('#qa', area).innerHTML = `<div class="qprompt sm">How many does each child get?<span class="ur">ہر بچے کو کتنی ملیں؟</span></div>${optsHTML(near(each, [each + 1, each - 1, each + 2, n, tot]), 1)}`;
          onOpts(area, each, () => { $('#qa .qprompt', area).innerHTML = `<div class="mxeq sm">${tot} ${DV} ${n} = <i>${each}</i></div>`; setTimeout(next, 1500); }, () => { miss++; App.toast('Count the strawberries on one plate 🍓'); }); }
      });
    }
    next();
  }
  // Times race: every right answer drives the car closer to the flag.
  // 10 Dec, the parent: "The game you add in Maths section. Please add 1-10 Table multiplication".
  // Now it opens a page of tables (1 … 10, and all tables mixed). A table's race asks its 10 lines
  // (3 × 1 … 3 × 10) and fills the table on the screen as he answers. Stars per table in D.best.mrace_<n> (mix: mrace_mix);
  // D.best.mrace keeps the best of them for the game card. The journey's step still plays the old race (tables 2, 3, 4, 5, 10).
  const TBC = [['#3F6FD8', '#E7EEFF', '#0E2A6B'], ['#E8743B', '#FFF1E8', '#8A3A12'], ['#1E9E7A', '#E2F6EF', '#0B5440'], ['#D84E8A', '#FDEBF3', '#7E1E4A'], ['#7E57C2', '#EFEBFD', '#2B1A5C'],
    ['#C9A100', '#FFF8D6', '#5C4800'], ['#0E9BB5', '#E0F6FA', '#0A4652'], ['#D9534F', '#FFE9E3', '#5C1410'], ['#4C9A2A', '#E3F6DA', '#1E4D12'], ['#5C6BC0', '#ECEEFB', '#26306E']];
  let RACE_ORDER = 'order';                                  // 'order': 1 to 10 · 'mix': the 10 lines mixed up
  const raceKey = n => 'mrace_' + (n || 'mix');
  function mrace(g) {
    if (typeof Journey !== 'undefined' && Journey.isAct && Journey.isAct('mg', 'mrace')) return race0(g);
    bgFlat(); const B = App.D.best;
    const tile = n => { const c = TBC[n - 1], b = B[raceKey(n)] || 0;
      return `<div class="mxtb" data-n="${n}" style="--c:${c[0]};--l:${c[1]};--d:${c[2]}">${b ? `<span class="seen">${'⭐'.repeat(b)}</span>` : ''}<div class="tn">${n}</div>
        <div class="tt"><b>Table of ${n}</b><span class="ur">${L(n)} کا پہاڑا</span><small>${range(1, 4).map(k => n * k).join(' · ')} …</small></div></div>`; };
    const bm = B[raceKey(0)] || 0;
    const el = App.screen(`<div class="top">${back()}<div class="chip title-chip">${g.emoji} ${g.en}<span class="urx"> · <span class="ur">${g.ur}</span></span></div><div class="grow"></div>${App.starChip()}</div>
      <div class="list mxlist mxtbl"><div class="sech"><b>🔢 Which table?</b><span class="ur">کون سا پہاڑا؟</span></div>
        <div class="mxtbg">${range(1, 10).map(tile).join('')}<div class="mxtb all" data-n="0" style="--c:#5F6B76;--l:#F1F4F7;--d:#26323D">${bm ? `<span class="seen">${'⭐'.repeat(bm)}</span>` : ''}<div class="tn">🎲</div>
          <div class="tt"><b>All tables mixed</b><span class="ur">سب پہاڑے ملا کر</span><small>1 to 10 · 10 questions</small></div></div></div></div>`, 'wide');
    App.tap($('#back', el), () => App.Nav.back());
    $$('.mxtb', el).forEach(t => App.tap(t, () => App.Nav.go(() => race(g, +t.dataset.n), 'mrace')));
  }
  // one race: n = 1 … 10 a table, n = 0 all tables mixed
  function race(g, n) {
    const area = shell({ ...g, en: n ? `Table of ${n}<span class="urx"> · <span class="ur">${L(n)} کا پہاڑا</span></span>` : `All tables<span class="urx"> · <span class="ur">سب پہاڑے</span></span>` }), N = 10, done = {}; let k = 0, miss = 0;
    const qs = n ? (RACE_ORDER === 'mix' ? shuffle(range(1, 10)) : range(1, 10)).map(b => [n, b])
      : (() => { const out = [], seen = {}; while (out.length < N) { const a = rnd(1, 10) === 1 ? 1 : rnd(2, 10), b = rnd(1, 10); if (seen[a + 'x' + b] || seen[b + 'x' + a]) continue; seen[a + 'x' + b] = 1; out.push([a, b]); } return out; })();
    const line = (b, cur) => `<div class="ln${done[b] ? ' d' : b === cur ? ' c' : ''}" data-b="${b}"><span>${n} ${X} ${b} =</span><b>${done[b] ? n * b : b === cur ? '?' : ''}</b></div>`;
    const tip = (a, b) => a === 1 ? `1 ${X} ${b}: one ${b}` : a === 10 ? `10 ${X} ${b}: ${b} tens` : b <= 2 ? `${a} ${X} ${b} = ${b === 1 ? a : `${a} + ${a}`}` : `Count in ${a}s: ${range(1, b - 1).map(j => a * j).join(', ')}, …`;
    function next() {
      const [a, b] = qs[k], ans = a * b;
      const wrong = [ans + a, ans - a, ans + 1, ans - 1, a * (b + 1) + 1, ans + 10, ans - 10].filter(v => v > 0 && v !== ans);
      area.innerHTML = `<div class="gpanel mxrace" style="margin-top:auto"><div class="qprompt">Answer to drive the car to the flag<span class="ur">صحیح جواب دو، گاڑی آگے بڑھے گی</span></div>
        <div class="mxtrack"><div class="road"></div><img class="car" id="car" src="img/places/car.webp" alt="" style="left:calc((100% - 132px) * ${k / N})"><span class="flag">🏁</span></div>
        ${n ? `<div class="mxtab" id="tab">${range(1, 10).map(j => line(j, b)).join('')}</div>` : ''}
        <div class="mxeq">${a} ${X} ${b} = <b class="qm">?</b></div>${optsHTML(shuffle([ans, ...shuffle([...new Set(wrong)]).slice(0, 3)]))}<div class="hint">${k} of ${N}</div></div>`;
      delete area.dataset.done;
      onOpts(area, ans, () => { k++; done[b] = 1; Sound.whoosh(); $('#car', area).style.left = `calc((100% - 132px) * ${k / N})`;
        const l = $(`#tab .ln[data-b="${b}"]`, area); if (l) l.outerHTML = line(b, 0);
        $('.mxeq', area).innerHTML = `${a} ${X} ${b} = <i>${ans}</i>`;
        setTimeout(() => k >= N ? tover(g, n, miss) : next(), 1000); },
        () => { miss++; App.toast(tip(a, b)); });
    }
    next();
  }
  function tover(g, n, miss) {
    if (!document.getElementById('gw')) return; // the child already left the game
    const stars = miss <= 1 ? 3 : miss <= 3 ? 2 : 1, D = App.D, key = raceKey(n);
    if (stars > (D.best[key] || 0)) D.best[key] = stars; if (stars > (D.best.mrace || 0)) D.best.mrace = stars; App.addStars(stars); App.save(); Sound.win(); W.celebrate(undefined, 120);
    // 11 Dec, the parent: "in maths table if kid complete 1 table then give reward". The first time he finishes a table
    // (1 … 10) he wins a prize for his garden (it floats on the home page). Again gives stars only; all tables mixed gives none.
    let pz = null; if (n) { const TP = (D.racePz = D.racePz || {}); if (!TP[n] && typeof Speak !== 'undefined' && Speak.award) { TP[n] = 1; pz = Speak.award(); W.celebrate(undefined, 200); } }
    const prize = pz ? `<div class="mxpz"><span class="e">${pz[0]}</span><span class="t"><b>Table of ${n} done! 🎁</b>You won a ${pz[1]} for your garden!<span class="ur">${L(n)} کا پہاڑا مکمل! باغ کے لیے انعام</span></span></div>` : '';
    const all = n ? `<div class="mxtab end">${range(1, 10).map(b => `<div class="ln d"><span>${n} ${X} ${b} =</span><b>${n * b}</b></div>`).join('')}</div>` : '';
    const m = App.modal(`<div class="big-praise"><div class="e mxcheer">${cheer()}</div>${App.starsRow(stars)}<div class="sub" style="color:#2E7D32;font-weight:700">${n ? `You know the table of ${n}! 🏁` : 'You won the race! 🏁'}</div>${prize}${all}</div>
      <div class="go-col">${n && n < 10 ? `<button class="btn green" id="nx"><span class="bl"><b>Table of ${n + 1}</b><small class="ur">${L(n + 1)} کا پہاڑا</small></span><span class="ni">${App.ICON.next}</span></button>` : ''}
      <div class="row"><button class="btn white" id="ag">${App.twoLine('Again', 'دوبارہ')}</button><button class="btn mxbtn" id="tb"><span class="bi">🔢</span>${App.twoLine('Tables', 'پہاڑے')}</button></div></div>`);
    App.tap($('#ag', m), () => { App.closeModal(); App.Nav.swap(() => race(g, n), 'mrace'); });
    if (n && n < 10) App.tap($('#nx', m), () => { App.closeModal(); App.Nav.swap(() => race(g, n + 1), 'mrace'); });
    App.tap($('#tb', m), () => { App.closeModal(); App.Nav.back(); });
  }
  // the journey's race (as before 10 Dec): 8 questions from the tables of 2, 3, 4, 5 and 10
  function race0(g) {
    const area = shell(g), N = 8; let k = 0, miss = 0;
    function next() {
      const a = pick([2, 3, 4, 5, 10]), b = rnd(1, 10), ans = a * b;
      area.innerHTML = `<div class="gpanel" style="margin-top:auto"><div class="qprompt">Answer to drive the car to the flag<span class="ur">صحیح جواب دو، گاڑی آگے بڑھے گی</span></div>
        <div class="mxtrack"><div class="road"></div><img class="car" id="car" src="img/places/car.webp" alt="" style="left:calc((100% - 132px) * ${k / N})"><span class="flag">🏁</span></div>
        <div class="mxeq">${b} ${X} ${a} = <b class="qm">?</b></div>${optsHTML(near(ans, [ans + a, ans - a, ans + 1, ans - 1, ans + 10]))}<div class="hint">${k} of ${N}</div></div>`;
      delete area.dataset.done;
      onOpts(area, ans, () => { k++; Sound.whoosh(); $('#car', area).style.left = `calc((100% - 132px) * ${k / N})`; setTimeout(() => k >= N ? over(g, miss, 'You won the race! 🏁') : next(), 900); },
        () => { miss++; App.toast(`${b} ${X} ${a} = ${b} groups of ${a}`); });
    }
    next();
  }
  // Missing number: + − × ÷ with a box to fill, and the number family as the hint
  function mmiss(g) {
    const area = shell(g), N = 8; let k = 0, miss = 0;
    function next() {
      if (k >= N) return over(g, miss, 'You found every missing number!');
      k++; const ty = (k - 1) % 4; let t, ans, fam;
      if (ty === 0) { const a = rnd(1, 9), b = rnd(1, 9); t = `${a} + ? = ${a + b}`; ans = b; fam = sh => V.fam(a, b, a + b, '+', 3, sh); }
      else if (ty === 1) { const d = rnd(1, 9), b = rnd(1, 9); t = `? ${M} ${b} = ${d}`; ans = d + b; fam = sh => V.fam(d, b, d + b, '+', 0, sh); }
      else if (ty === 2) { const a = pick([2, 3, 4, 5, 10]), b = rnd(1, 10); t = `${a} ${X} ? = ${a * b}`; ans = b; fam = sh => V.fam(a, b, a * b, 'x', 2, sh); }
      else { const a = pick([2, 3, 4, 5, 10]), d = rnd(1, 10); t = `? ${DV} ${a} = ${d}`; ans = a * d; fam = sh => V.fam(a, d, a * d, 'x', 0, sh); }
      area.innerHTML = `<div class="gpanel" style="margin-top:auto"><div class="qprompt">Which number is missing?<span class="ur">کون سا نمبر غائب ہے؟</span></div>
        <div class="mxeq" id="eq">${t.replace('?', '<b class="qbox">?</b>')}</div>
        ${optsHTML(near(ans, [ans + 1, ans - 1, ans + 2, ans - 2, ans * 2]))}
        <button class="mxhint" id="hint">💡 Number family<span class="urx"> · <span class="ur">نمبروں کا خاندان</span></span></button><div class="mxv hide" id="fam">${fam(false)}</div><div class="hint">${k} of ${N}</div></div>`;
      delete area.dataset.done;
      App.tap($('#hint', area), () => { $('#fam', area).classList.remove('hide'); $('#hint', area).classList.add('hide'); });
      onOpts(area, ans, () => { $('#eq', area).innerHTML = t.replace('?', `<i>${ans}</i>`); $('#fam', area).innerHTML = fam(true); $('#fam', area).classList.remove('hide'); $('#hint', area).classList.add('hide'); setTimeout(next, 1500); },
        () => { miss++; $('#fam', area).classList.remove('hide'); $('#hint', area).classList.add('hide'); });
    }
    next();
  }

  return { page, path, lesson, game, cards, T, TB, GAMES, options, race, setRaceOrder: o => { RACE_ORDER = o; } };
})();
