// ================= SCIENCE (18 Nov) =================
// The parent: "can we add some science topics?" Picture ideas (shots/science/science_ideas_*.png) were shown first; the parent chose
// all four topic groups, all four parts (short picture lessons, science games, try it at home, Quran links) and its own home button.
// Lessons are SCI_LESSONS (js/sciencedata.js, made by tools/make_science.py). English with an Urdu line under it (the No Urdu setting
// hides it). The Arabic word chips come from the app's own word list. Every Quran ayah was matched against the Tanzil Indo-Pak text.
// Pictures: the app's own pictures, plus simple drawings made here (a plant, a seed growing, the rain cycle, ice, a bowl of water,
// day and night, the moon's shapes, orbits and the planets). Nothing drawn here has a face. Pictures never grow or shrink.
// Progress lives in D.science ({ l: lesson stars, h: try-at-home done }); game stars in D.best like the other games.
const Science = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  Object.assign(TALE_SIZES, SCI_SIZES);
  const LB = {}; SCI_LESSONS.forEach(l => LB[l.id] = l);
  const WB = {}; SCI_WORLDS.forEach(w => WB[w.id] = w);
  const inW = wid => SCI_LESSONS.filter(l => l.w === wid);
  const SD = () => { const d = (App.D.science = App.D.science || {}); d.l = d.l || {}; d.h = d.h || {}; return d; };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const HL = s => esc(s).replace(/\[([^\]]+)\]/g, '<b class="tk">$1</b>');
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const cheer = () => { const c = pick([['Well done!', 'شاباش!'], ['Super!', 'زبردست!'], ['Great job!', 'بہت خوب!'], ['Excellent!', 'بہترین!'], ['Brilliant!', 'کمال کر دیا!']]); return `${c[0]} 🎉<span class="ur">${c[1]}</span>`; };
  const bg = soft => { SC.garden(App.learnedIds(), soft ? { soft: true } : {}); App.highView(); };
  const stl = c => `--c:${c[0]};--l:${c[1]};--d:${c[2]}`;

  // ---------------- drawings ----------------
  let uid = 0;
  const f1 = n => (+n).toFixed(1);
  const IM = (p, x, y, w, extra = '') => { const s = TALE_SIZES[p] || [1, 1]; return `<image href="img/${p}.webp" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(w * s[1] / s[0])}"${extra}/>`; };
  const imH = (p, w) => { const s = TALE_SIZES[p] || [1, 1]; return w * s[1] / s[0]; };
  const FONT = `font-family="'Baloo 2',sans-serif" font-weight="800"`;
  let BARE = false;   // small pictures (cards, game tiles) are drawn without their labels
  const pill = (x, y, t, on) => { if (BARE) return ''; const w = t.length * 8.6 + 22; return `<g><rect x="${f1(x - w / 2)}" y="${y - 14}" width="${f1(w)}" height="28" rx="14" fill="${on ? '#FFB300' : '#fff'}" stroke="${on ? '#C77C00' : '#C9D6E2'}" stroke-width="2"/><text x="${x}" y="${y + 5.5}" text-anchor="middle" font-size="15.5" ${FONT} fill="${on ? '#4A2A00' : '#0B3A6E'}">${t}</text></g>`; };
  const line = (x1, y1, x2, y2, c = '#C77C00') => BARE ? '' : `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 6"/>`;
  const glowDef = id => `<filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="0" stdDeviation="3.5" flood-color="#FFC400" flood-opacity="1"/><feDropShadow dx="0" dy="0" stdDeviation="2" flood-color="#FFE57F" flood-opacity="1"/></filter>`;
  const space = (W, H, id) => `<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B1F4B"/><stop offset="1" stop-color="#2E2A6B"/></linearGradient></defs><rect x="0" y="0" width="${W}" height="${H}" rx="22" fill="url(#${id}s)"/>`
    + [[0.07, 0.12], [0.2, 0.8], [0.33, 0.18], [0.48, 0.9], [0.62, 0.1], [0.75, 0.84], [0.9, 0.2], [0.95, 0.66], [0.12, 0.5], [0.55, 0.45]].map(([a, b], i) => `<circle cx="${f1(a * W)}" cy="${f1(b * H)}" r="${i % 3 ? 1.4 : 2.1}" fill="#fff" opacity="${i % 2 ? .55 : .85}"/>`).join('');
  const svg = (W, H, body, cls = '') => `<svg class="tl-img tl-svg sci-svg ${cls}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax meet">${body}</svg>`;

  // a plant; lv 1 seed … 4 flowering; hi = the part to show (roots, stem, leaves, flower)
  function plantParts(lv, id) {
    const top = { 3: 128, 4: 84 }[lv] || 84, gy = 236;
    const roots = lv >= 4
      ? `M160 ${gy} C160 262 156 282 150 314 M160 250 C176 262 194 272 208 298 M158 256 C140 266 124 280 112 304 M152 286 C142 292 134 302 128 318 M170 266 C182 284 184 300 196 316`
      : `M160 ${gy} C160 258 157 274 152 298 M160 252 C172 260 184 268 192 284 M158 256 C146 264 136 272 128 288`;
    const leaf = (x, y, dir, s = 1) => { const d = dir * s; return `<path d="M${x} ${y} C${x + 25 * d} ${y - 20 * s} ${x + 61 * d} ${y - 18 * s} ${x + 75 * d} ${y - 4 * s} C${x + 59 * d} ${y + 12 * s} ${x + 25 * d} ${y + 16 * s} ${x} ${y}Z" fill="#5DB33A" stroke="#3E7F22" stroke-width="2"/><path d="M${x + 4 * d} ${y} C${x + 30 * d} ${y - 4 * s} ${x + 52 * d} ${y - 5 * s} ${x + 70 * d} ${y - 4 * s}" stroke="#3E7F22" stroke-width="1.6" fill="none"/>`; };
    const leaves = lv >= 4 ? leaf(162, 190, 1) + leaf(158, 158, -1) + leaf(162, 128, 1, .8) + leaf(158, 112, -1, .7) : leaf(162, 176, 1, .8) + leaf(158, 152, -1, .7);
    const fl = (cx, cy) => [0, 60, 120, 180, 240, 300].map(a => `<circle cx="${f1(cx + 19 * Math.cos(a * Math.PI / 180))}" cy="${f1(cy + 19 * Math.sin(a * Math.PI / 180))}" r="15" fill="#F06292" stroke="#C2185B" stroke-width="1.5"/>`).join('') + `<circle cx="${cx}" cy="${cy}" r="12" fill="#FFC107" stroke="#E0A000" stroke-width="1.5"/>`;
    return {
      roots: `<path d="${roots}" stroke="#E9D3AE" stroke-width="5" fill="none" stroke-linecap="round"/>`,
      stem: `<path d="M160 ${gy + 2} C157 ${(gy + top) / 2 + 20} 163 ${(gy + top) / 2 - 20} 160 ${top}" stroke="#4C9A2A" stroke-width="9" fill="none" stroke-linecap="round"/>`,
      leaves, flower: lv >= 4 ? fl(160, top - 12) : ''
    };
  }
  const soil = (gy, W = 320, H = 340) => `<path d="M0 ${gy} Q${W / 2} ${gy - 14} ${W} ${gy} V${H} H0Z" fill="#8D5A3B"/><path d="M0 ${gy} Q${W / 2} ${gy - 14} ${W} ${gy}" stroke="#6BA43A" stroke-width="7" fill="none"/>`
    + [[40, 30], [90, 70], [250, 40], [280, 90], [60, 92], [220, 82]].map(([x, y]) => `<ellipse cx="${x}" cy="${gy + y}" rx="7" ry="4.5" fill="#6E4329"/>`).join('');
  function plant(hi) {
    const id = 'sg' + (++uid), P = plantParts(4), order = ['roots', 'stem', 'leaves', 'flower'];
    // [pill x, pill y, line from x, y, to x, y]
    const lab = { roots: [262, 306, 206, 296, 232, 304], stem: [60, 214, 152, 214, 90, 214], leaves: [272, 154, 214, 180, 244, 162], flower: [252, 40, 192, 64, 224, 46] }[hi];
    let b = `<defs>${glowDef(id)}</defs>` + soil(236);
    b += order.map(k => `<g${k === hi ? ` filter="url(#${id})"` : ` opacity="${hi ? .5 : 1}"`}>${P[k]}</g>`).join('');
    if (lab) b += line(lab[2], lab[3], lab[4], lab[5]) + pill(lab[0], lab[1], hi, true);
    return svg(320, 340, b);
  }
  // a seed growing, n = 1 seed, 2 root and shoot, 3 young plant, 4 flowers, 5 what a plant needs. Same ground and size as plant().
  function seed(n) {
    const id = 'sd' + (++uid), gy = 236;
    let b = `<defs>${glowDef(id)}<radialGradient id="${id}b" cx=".35" cy=".35" r=".8"><stop offset="0" stop-color="#C9824F"/><stop offset="1" stop-color="#7A3F1C"/></radialGradient></defs>` + soil(gy);
    const bean = open => open
      ? `<path d="M138 290 C136 274 150 268 158 276 C160 284 152 296 138 290Z" fill="url(#${id}b)"/><path d="M182 290 C184 274 170 268 162 276 C160 284 168 296 182 290Z" fill="url(#${id}b)"/>`
      : `<ellipse cx="160" cy="284" rx="24" ry="15" fill="url(#${id}b)"/><path d="M146 280 Q160 274 172 280" stroke="#E2A577" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
    const sh = (y0, top, s) => { const dx = 20 * s; return `<path d="M160 ${y0} C158 ${(y0 + top) / 2} 162 ${(y0 + top) / 2} 160 ${top}" stroke="#4C9A2A" stroke-width="${6 + 2 * s}" fill="none" stroke-linecap="round"/>`
      + [1, -1].map(d => `<path d="M160 ${top} C${160 + d * dx} ${top - 16 * s} ${160 + d * 2 * dx} ${top - 8 * s} ${160 + d * 2.2 * dx} ${top + 2} C${160 + d * 1.4 * dx} ${top + 8 * s} ${160 + d * .6 * dx} ${top + 6 * s} 160 ${top}Z" fill="#7CC54A" stroke="#3E7F22" stroke-width="1.5"/>`).join(''); };
    if (n === 1) b += `<g filter="url(#${id})">${bean(false)}</g>` + line(188, 286, 230, 300) + pill(262, 304, 'seed', true);
    if (n === 2) b += `<path d="M160 292 C158 310 152 322 146 336" stroke="#E9D3AE" stroke-width="5" fill="none" stroke-linecap="round"/>` + bean(true) + sh(278, 204, .8)
      + line(146, 322, 98, 312) + pill(66, 310, 'root', true) + line(188, 202, 234, 180) + pill(266, 172, 'shoot', true);
    if (n >= 3) { const P = plantParts(n === 3 ? 3 : 4); b += P.roots + P.stem + P.leaves + P.flower; }
    if (n === 3) b += line(214, 162, 240, 138) + pill(258, 122, 'young plant', true);
    if (n === 4) b += line(192, 64, 224, 46) + pill(252, 40, 'flowers', true);
    if (n === 5) {
      b += IM('sky/sun', 4, 4, 80) + pill(46, 104, 'sunlight', true);
      b += [[258, 40], [284, 66], [252, 82]].map(([x, y]) => `<path d="M${x} ${y} C${x - 9} ${y + 14} ${x - 9} ${y + 22} ${x} ${y + 22} C${x + 9} ${y + 22} ${x + 9} ${y + 14} ${x} ${y}Z" fill="#4FB3F0" stroke="#1E88E5" stroke-width="1.5"/>`).join('') + pill(272, 128, 'water', true);
      b += [[10, 200], [20, 218]].map(([x, y]) => `<path d="M${x} ${y} q18 -9 36 0 t36 0" stroke="#90A4AE" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('') + pill(44, 176, 'air', true);
    }
    return svg(320, 340, b);
  }
  // how rain comes; step 1–5 shows one step bright (0 = all)
  function cycle(step) {
    const id = 'cy' + (++uid), on = s => !step || s.includes(step);
    const g = (s, body) => `<g opacity="${on(s) ? 1 : .28}">${body}</g>`;
    const num = (x, y, n) => `<g opacity="${!step || step === n ? 1 : .35}"><circle cx="${x}" cy="${y}" r="14" fill="${step === n ? '#FFB300' : '#1E88E5'}" stroke="#fff" stroke-width="2.5"/><text x="${x}" y="${y + 5.5}" text-anchor="middle" font-size="16" ${FONT} fill="${step === n ? '#4A2A00' : '#fff'}">${n}</text></g>`;
    const arr = `<defs><marker id="${id}a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="#1E88E5"/></marker></defs>`;
    let b = arr + `<rect x="2" y="2" width="416" height="316" rx="24" fill="#fff" opacity=".6"/>`;
    b += g([1, 2, 5], IM('earth/sea', 8, 194, 160));
    b += g([5], IM('earth/river', 252, 194, 160));
    b += g([1], IM('sky/sun', 12, 6, 82) + `<path d="M74 92 L104 180" stroke="#F2A900" stroke-width="4" stroke-dasharray="7 7" fill="none" marker-end="url(#${id}a)"/>`);
    b += g([2], [96, 124, 152].map(x => `<path d="M${x} 186 q-9 -14 0 -28 t0 -28 t0 -28" stroke="#4FB3F0" stroke-width="4" stroke-dasharray="3 7" stroke-linecap="round" fill="none"/>`).join(''));
    b += g([3], IM('sky/cloud', 150, 26, 124) + `<path d="M276 58 L300 66" stroke="#1E88E5" stroke-width="4" fill="none" marker-end="url(#${id}a)"/>`);
    b += g([4], IM('sky/rain', 304, 14, 106) + `<path d="M350 112 L338 182" stroke="#1E88E5" stroke-width="4" stroke-dasharray="8 6" fill="none" marker-end="url(#${id}a)"/>`);
    b += g([5], `<path d="M250 268 L176 268" stroke="#1E88E5" stroke-width="4" stroke-dasharray="8 6" fill="none" marker-end="url(#${id}a)"/>`);
    b += num(104, 136, 1) + num(150, 104, 2) + num(212, 104, 3) + num(368, 150, 4) + num(213, 246, 5);
    return svg(420, 320, b);
  }
  // ice, melting ice, water in a glass, steam from a pot
  function water(kind) {
    const id = 'wt' + (++uid);
    const cube = (x, y, s = 70, soft) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${soft ? 18 : 10}" fill="#C6EAFB" stroke="#7CC3E6" stroke-width="3"/><rect x="${x + 8}" y="${y + 8}" width="${s - 16}" height="${s - 16}" rx="${soft ? 14 : 7}" fill="#E4F6FE"/><path d="M${x + 14} ${y + s * .55} L${x + 14} ${y + 14} L${x + s * .55} ${y + 14}" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    const flake = (x, y, r = 9) => [0, 60, 120].map(a => { const c = Math.cos(a * Math.PI / 180) * r, s = Math.sin(a * Math.PI / 180) * r; return `<path d="M${f1(x - c)} ${f1(y - s)} L${f1(x + c)} ${f1(y + s)}" stroke="#7CC3E6" stroke-width="3" stroke-linecap="round"/>`; }).join('');
    const plate = `<ellipse cx="160" cy="236" rx="128" ry="15" fill="#E7EFF5" stroke="#B9CBD8" stroke-width="3"/>`;
    let b = '', W = 320, H = 260;
    if (kind === 'ice') b = plate + cube(78, 158) + cube(168, 162) + cube(122, 92) + flake(56, 70) + flake(266, 96) + flake(240, 40, 7) + pill(160, 30, 'very cold', true);
    if (kind === 'melt') b = plate + `<ellipse cx="160" cy="232" rx="104" ry="14" fill="#8ED3F6" opacity=".9"/>` + cube(122, 168, 58, true)
      + [[112, 214], [196, 206], [214, 226]].map(([x, y]) => `<path d="M${x} ${y} C${x - 6} ${y + 9} ${x - 6} ${y + 14} ${x} ${y + 14} C${x + 6} ${y + 14} ${x + 6} ${y + 9} ${x} ${y}Z" fill="#4FB3F0"/>`).join('') + IM('sky/sun', 232, 6, 78) + pill(90, 40, 'warm', true);
    if (kind === 'glass') b = `<defs><linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD3F5"/><stop offset="1" stop-color="#3C93D4"/></linearGradient></defs>`
      + `<path d="M114 122 Q137 114 160 122 T206 122 L197 232 Q160 240 123 232 Z" fill="url(#${id}w)" opacity=".92"/><path d="M108 64 L212 64 L199 236 Q160 246 121 236 Z" fill="rgba(225,242,252,.35)" stroke="#8FB0C4" stroke-width="4" stroke-linejoin="round"/><path d="M124 84 L133 216" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>` + pill(258, 150, 'water', true);
    if (kind === 'steam') {
      b = `<defs><linearGradient id="${id}p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7D8B97"/><stop offset=".45" stop-color="#C3CDD5"/><stop offset="1" stop-color="#6E7C88"/></linearGradient></defs>`
        + [[128, 250], [160, 246], [192, 250]].map(([x, y], i) => `<path d="M${x} ${y} C${x - 13} ${y - 12} ${x - 4} ${y - 26} ${x} ${y - 34} C${x + 4} ${y - 26} ${x + 13} ${y - 12} ${x} ${y}Z" fill="${i === 1 ? '#FFB300' : '#FF7043'}"/>`).join('')
        + `<path d="M84 150 L236 150 L230 212 Q228 226 214 226 L106 226 Q92 226 90 212 Z" fill="url(#${id}p)" stroke="#5B6873" stroke-width="3"/><rect x="62" y="160" width="26" height="10" rx="5" fill="#5B6873"/><rect x="232" y="160" width="26" height="10" rx="5" fill="#5B6873"/>`
        + `<ellipse cx="160" cy="150" rx="78" ry="12" fill="#5B6873"/><ellipse cx="160" cy="151" rx="68" ry="8" fill="#5BB8F0"/>`
        + [[124, 140], [160, 136], [196, 140]].map(([x, y]) => { const d = `M${x} ${y} C${x - 22} ${y - 24} ${x + 22} ${y - 46} ${x} ${y - 70} C${x - 18} ${y - 88} ${x + 14} ${y - 104} ${x + 2} ${y - 118}`; return `<path d="${d}" stroke="#B0BEC5" stroke-width="13" fill="none" stroke-linecap="round" opacity=".55"/><path d="${d}" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>`; }).join('')
        + pill(262, 50, 'hot!', true);
    }
    return svg(W, H, b);
  }
  // a glass bowl of water; mode f = floats, s = sinks, a = still above the bowl (the float game starts there)
  const ITEM = { 'plants/leaf': { w: 64, rot: 90 }, 'earth/stones': { w: 120 }, 'things/ball': { w: 80 }, 'home/key': { w: 120 }, 'fruits/apple': { w: 74 }, 'fruits/orange': { w: 72 }, 'places/ship': { w: 132 } };
  const SURF = 140, BOT = 250;
  function itemBox(p) { const o = ITEM[p] || { w: 90 }, w = o.w, h = imH(p, w); return o.rot ? { w, h, bw: h, bh: w, rot: o.rot } : { w, h, bw: w, bh: h, rot: 0 }; }
  const itemY = (p, mode) => { const b = itemBox(p); return mode === 's' ? BOT - b.bh : mode === 'f' ? SURF - b.bh * (p === 'plants/leaf' ? .72 : .6) : 6; };   // top of the item's box
  function bowl(p, mode, gid) {
    const id = 'bw' + (++uid), b = itemBox(p), top = itemY(p, mode), x = 160 - b.bw / 2;
    const cx = 160, cy = top + b.bh / 2;
    const img = `<image href="img/${p}.webp" x="${f1(cx - b.w / 2)}" y="${f1(cy - b.h / 2)}" width="${f1(b.w)}" height="${f1(b.h)}"${b.rot ? ` transform="rotate(${b.rot} ${f1(cx)} ${f1(cy)})"` : ''}/>`;
    const bowlP = 'M26 112 Q26 268 160 268 Q294 268 294 112 Z';
    let s = `<defs><clipPath id="${id}c"><path d="${bowlP}"/></clipPath><linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9BDAF7"/><stop offset="1" stop-color="#3C93D4"/></linearGradient></defs>`;
    s += `<ellipse cx="160" cy="112" rx="134" ry="16" fill="rgba(225,242,252,.5)" stroke="#9FBCCD" stroke-width="3"/>`;
    s += `<g clip-path="url(#${id}c)"><rect x="0" y="${SURF}" width="320" height="140" fill="url(#${id}w)" opacity=".9"/><ellipse cx="160" cy="${SURF}" rx="132" ry="9" fill="#C3EBFC"/></g>`;
    s += `<g class="sg-it"${gid ? ` id="${gid}"` : ''}>${img}</g>`;
    s += `<g clip-path="url(#${id}c)" pointer-events="none"><rect x="0" y="${SURF + 2}" width="320" height="140" fill="#3C93D4" opacity=".38"/></g>`;
    s += `<path d="${bowlP}" fill="none" stroke="#8FB0C4" stroke-width="4"/><path d="M26 112 Q160 140 294 112" fill="none" stroke="#9FBCCD" stroke-width="3"/><path d="M46 146 Q52 214 92 244" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`;
    if (mode !== 'a') s += pill(mode === 'f' ? 262 : 270, mode === 'f' ? 70 : 82, mode === 'f' ? 'floats' : 'sinks', true);
    return svg(320, 280, s);
  }
  // day and night: the sun on the left, the Earth on the right; the far side is dark
  function daynight(mode) {
    const id = 'dn' + (++uid), ex = 298, ey = 132, r = 90;
    const house = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-10" y="-17" width="20" height="17" fill="#fff" stroke="#C62828" stroke-width="2.5"/><path d="M-14 -16 L0 -30 L14 -16Z" fill="#E53935" stroke="#C62828" stroke-width="2"/><rect x="-3" y="-9" width="6" height="9" fill="#C62828"/></g>`;
    let b = `<defs><marker id="${id}a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#FFB300"/></marker></defs>` + space(420, 264, id);
    b += `<path d="M104 98 L${ex - 14} ${ey - r + 8} L${ex - 14} ${ey + r - 8} L104 166Z" fill="#FFE082" opacity=".28"/>`;
    b += IM('sky/sun', 6, 72, 118);
    b += IM('sky/earth', ex - r, ey - r, 2 * r);
    b += `<path d="M${ex} ${ey - r} A${r} ${r} 0 0 1 ${ex} ${ey + r} Z" fill="#070E2E" opacity=".64"/>`;
    if (mode === 'spin') b += `<path d="M${ex - 64} ${ey - r - 6} Q${ex} ${ey - r - 44} ${ex + 64} ${ey - r - 6}" stroke="#FFB300" stroke-width="6" fill="none" stroke-linecap="round" marker-end="url(#${id}a)"/><path d="M${ex + 64} ${ey + r + 6} Q${ex} ${ey + r + 44} ${ex - 64} ${ey + r + 6}" stroke="#FFB300" stroke-width="6" fill="none" stroke-linecap="round" marker-end="url(#${id}a)"/>`;
    if (mode === 'day') b += house(ex - r + 2, ey, -90);
    if (mode === 'night') b += house(ex + r - 2, ey, 90);
    if (mode !== 'spin') b += pill(ex - 46, 250, 'day', mode === 'day') + pill(ex + 46, 250, 'night', mode === 'night');
    return svg(420, 264, b);
  }
  // the moon's shapes over a month
  function phases() {
    const id = 'ph' + (++uid), r = 36, cy = 70, xs = [58, 159, 260, 361, 462];
    const lit = k => { const x = xs[k];
      if (k === 2) return `<circle cx="${x}" cy="${cy}" r="${r}" fill="#F7E7A1"/>`;
      const half = `M${x} ${cy - r} A${r} ${r} 0 0 1 ${x} ${cy + r} Z`, cres = `M${x} ${cy - r} A${r} ${r} 0 0 1 ${x} ${cy + r} A${r * .55} ${r} 0 0 0 ${x} ${cy - r} Z`;
      const d = k === 0 || k === 4 ? cres : half;
      return `<path d="${d}" fill="#F7E7A1"${k > 2 ? ` transform="translate(${2 * x} 0) scale(-1 1)"` : ''}/>`; };
    let b = space(520, 160, id);
    b += xs.map((x, k) => `<circle cx="${x}" cy="${cy}" r="${r}" fill="#3A4670"/>${lit(k)}`).join('');
    b += ['crescent', 'half', 'full', 'half', 'crescent'].map((t, k) => pill(xs[k], 134, t, k === 0)).join('');
    return svg(520, 160, b);
  }
  // the moon around the Earth, or the Earth around the sun
  function orbit(kind) {
    const id = 'or' + (++uid), cx = 210, cy = 142, rx = 168, ry = 84, a = -28 * Math.PI / 180, ox = cx + rx * Math.cos(a), oy = cy + ry * Math.sin(a);
    let b = `<defs><marker id="${id}a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#FFB300"/></marker></defs>` + space(420, 284, id);
    b += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#C5CAE9" stroke-width="2.5" stroke-dasharray="6 8"/>`;
    b += `<path d="M${cx - 80} ${cy + ry - 6} Q${cx} ${cy + ry + 12} ${cx + 80} ${cy + ry - 6}" stroke="#FFB300" stroke-width="5" fill="none" stroke-linecap="round" marker-end="url(#${id}a)"/>`;
    if (kind === 'moon') b += IM('sky/earth', cx - 52, cy - 52, 104) + IM('sky/moon', ox - 26, oy - 26, 52) + pill(cx, cy - 68, 'Earth', false) + pill(ox, oy - 42, 'moon', true);
    else b += IM('sky/sun', cx - 60, cy - 61, 120) + IM('sky/earth', ox - 26, oy - 26, 52) + pill(ox, oy - 42, 'Earth', true) + pill(cx, 30, '1 year = 1 trip', false);
    return svg(420, 284, b);
  }
  // the eight planets in a row from the sun (not to scale)
  function planets(mode) {
    const id = 'pl' + (++uid), cy = 102;
    const P = [['Mercury', 112, 6, '#B7B0A8', '#7D756C'], ['Venus', 142, 10, '#F1D08F', '#C49A4A'], ['Earth', 176, 11, '#4FA3F0', '#1E5FA8'], ['Mars', 208, 8, '#E07A4E', '#A2421C'],
      ['Jupiter', 272, 34, '#E3B27A', '#A86B37'], ['Saturn', 374, 26, '#EED89A', '#B9984A'], ['Uranus', 456, 15, '#9EDDEA', '#4A9FB2'], ['Neptune', 512, 14, '#5C86E6', '#26489E']];
    const hi = { jup: 'Jupiter', sat: 'Saturn', all: 'Earth' }[mode];
    let b = `<defs>${P.map((p, i) => `<radialGradient id="${id}g${i}" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="${p[3]}"/><stop offset="1" stop-color="${p[4]}"/></radialGradient>`).join('')}<radialGradient id="${id}sun" cx=".6" cy=".5" r=".6"><stop offset="0" stop-color="#FFF3B0"/><stop offset=".6" stop-color="#FFC107"/><stop offset="1" stop-color="#FF8F00"/></radialGradient>${glowDef(id + 'f')}</defs>` + space(560, 200, id);
    b += `<clipPath id="${id}pc"><rect x="0" y="0" width="560" height="200" rx="22"/></clipPath><circle cx="-34" cy="${cy}" r="104" fill="url(#${id}sun)" clip-path="url(#${id}pc)"/>`;
    P.forEach(([n, x, r], i) => {
      const dim = mode !== 'all' && n !== hi ? ' opacity=".35"' : '', glow = mode !== 'all' && n === hi ? ` filter="url(#${id}f)"` : '';
      let pl = `<circle cx="${x}" cy="${cy}" r="${r}" fill="url(#${id}g${i})"/>`;
      if (n === 'Jupiter') pl += `<clipPath id="${id}jc"><circle cx="${x}" cy="${cy}" r="${r}"/></clipPath><g clip-path="url(#${id}jc)" opacity=".55">${[-20, -9, 4, 16].map((dy, k) => `<rect x="${x - r}" y="${cy + dy}" width="${2 * r}" height="${k % 2 ? 4 : 6}" fill="${k % 2 ? '#FFF1D6' : '#9C5B2C'}"/>`).join('')}</g><ellipse cx="${x + 10}" cy="${cy + 10}" rx="6" ry="3.5" fill="#C0582E"/>`;
      if (n === 'Earth') pl += `<path d="M${x - 6} ${cy - 6} q4 -3 7 0 q-1 5 -5 6z M${x + 2} ${cy + 3} q4 0 5 4 q-4 2 -6 -1z" fill="#5DB33A"/>`;
      if (n === 'Saturn') pl = `<ellipse cx="${x}" cy="${cy}" rx="${r * 2}" ry="${r * .5}" fill="none" stroke="#D9C07A" stroke-width="6" transform="rotate(-14 ${x} ${cy})"/>` + pl + `<path d="M${x - r * 2} ${cy} A${r * 2} ${r * .5} 0 0 0 ${x + r * 2} ${cy}" fill="none" stroke="#D9C07A" stroke-width="6" transform="rotate(-14 ${x} ${cy})"/>`;
      b += `<g${dim}${glow}>${pl}</g>`;
      b += `<text x="${x}" y="${cy + 64}" text-anchor="middle" font-size="15" ${FONT} fill="#C5CAE9"${dim}>${i + 1}</text>`;
    });
    const hx = P.find(p => p[0] === hi);
    b += pill(hx[1], cy - hx[2] - 30, hi, true);
    return svg(560, 200, b);
  }
  // ---------------- colours and mixing (24 Nov) ----------------
  // the parent's paint splashes (img/colors) and the app's own Arabic colour words (WORD ids)
  const CL = { red: ['ahmar', '#F43337'], yellow: ['asfar', '#F4C12E'], blue: ['azraq', '#377DF5'], white: ['abyad', '#F9FAF8'], black: ['aswad', '#1A1A1A'], green: ['akhdar', '#12C748'],
    orange: ['burtuqali', '#F47030'], purple: ['banafsaji', '#822AE2'], pink: ['wardi', '#F96EA6'], grey: ['ramadi', '#888888'], brown: ['bunni', '#9C5016'] };
  const MIXES = [['red', 'yellow', 'orange'], ['blue', 'yellow', 'green'], ['red', 'blue', 'purple'], ['red', 'white', 'pink'], ['black', 'white', 'grey'], ['red', 'green', 'brown']];
  const mixOf = (a, b) => (MIXES.find(m => (m[0] === a && m[1] === b) || (m[0] === b && m[1] === a)) || [])[2];
  const arC = c => WORD[CL[c][0]] ? WORD[CL[c][0]].ar : '';
  const hexAvg = (a, b) => '#' + [1, 3, 5].map(i => Math.round((parseInt(a.substr(i, 2), 16) + parseInt(b.substr(i, 2), 16)) / 2).toString(16).padStart(2, '0')).join('');
  const light = h => { const n = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)); return n[0] * 0.3 + n[1] * 0.59 + n[2] * 0.11 > 170; };
  // each splash sits on a light plate (so white paint shows), with a big colour-name chip under it
  // the plate under a splash: white paint sits on a black plate so it shows (the parent, 24 Nov: "try background black then white color will be visible").
  // window.MIX_PLATE = 'all' (IDEA B) puts every colour on a black plate, and black paint on a light one.
  const darkPlate = c => (window.MIX_PLATE === 'all') ? c !== 'black' : c === 'white';
  const plateFill = c => darkPlate(c) ? ['#1C1F24', '#000'] : ['#EEF3F8', '#D3DEE9'];
  const plateCls = c => darkPlate(c) ? ' dk' : '';
  const splashImg = (c, x, y, w) => `<circle cx="${x + w / 2}" cy="${y + w / 2}" r="${w * 0.47}" fill="${plateFill(c)[0]}" stroke="${plateFill(c)[1]}" stroke-width="3"/><image href="img/colors/${c}.webp" x="${x + w * 0.08}" y="${y + w * 0.08}" width="${w * 0.84}" height="${w * 0.84}" preserveAspectRatio="xMidYMid meet"/>`;
  const chip = (x, y, c) => { if (BARE) return ''; const w = c.length * 13.5 + 30, h = CL[c][1];
    return `<g><rect x="${f1(x - w / 2)}" y="${y - 20}" width="${f1(w)}" height="40" rx="20" fill="${h}" stroke="rgba(0,0,0,.18)" stroke-width="2"/><text x="${x}" y="${y + 8}" text-anchor="middle" font-size="24" ${FONT} fill="${light(h) ? '#3A2A00' : '#fff'}">${c}</text></g>`; };
  function mixDraw(a, b, c) {   // splash + splash = splash
    let s = splashImg(a, 14, 8, 150) + splashImg(b, 205, 8, 150) + splashImg(c, 396, 8, 150);
    s += `<text x="185" y="100" text-anchor="middle" font-size="46" ${FONT} fill="#5F6B76">+</text><text x="376" y="100" text-anchor="middle" font-size="46" ${FONT} fill="#5F6B76">=</text>`;
    s += chip(89, 182, a) + chip(280, 182, b) + chip(471, 182, c);
    return svg(560, 205, s);
  }
  function primDraw() { return svg(560, 205, splashImg('red', 14, 8, 150) + splashImg('yellow', 205, 8, 150) + splashImg('blue', 396, 8, 150) + chip(89, 182, 'red') + chip(280, 182, 'yellow') + chip(471, 182, 'blue')); }
  // all six mixes on one page (the parent, 24 Nov: "Can you give full list in one page?")
  const mxPlate = (c, cls) => `<span class="mxc-pl${plateCls(c)}${cls || ''}"><img src="img/colors/${c}.webp" alt=""></span>`;
  const mxName = c => `<span class="mxc-n" style="--c:${CL[c][1]};color:${light(CL[c][1]) ? '#3A2A00' : '#fff'}">${c}</span>`;
  function chartDraw() {
    return `<div class="mxc">${MIXES.map(([a, b, c]) => `<div class="mxc-card"><div class="mxc-row">${mxPlate(a)}<i>+</i>${mxPlate(b)}<i>=</i>${mxPlate(c, ' res')}</div>
      <div class="mxc-en">${mxName(a)} + ${mxName(b)} = ${mxName(c)}</div><div class="mxc-ar ar">${arC(a)} + ${arC(b)} = ${arC(c)}</div></div>`).join('')}</div>`;
  }
  function mixQDraw(a, b) {   // a quick question: splash + splash = ?
    let s = splashImg(a, 14, 8, 150) + splashImg(b, 205, 8, 150) + `<circle cx="471" cy="83" r="70" fill="#FFD54F" stroke="#E0A000" stroke-width="5"/><text x="471" y="113" text-anchor="middle" font-size="86" ${FONT} fill="#6B4A00">?</text>`;
    s += `<text x="185" y="100" text-anchor="middle" font-size="46" ${FONT} fill="#5F6B76">+</text><text x="376" y="100" text-anchor="middle" font-size="46" ${FONT} fill="#5F6B76">=</text>`;
    return svg(560, 205, s + chip(89, 182, a) + chip(280, 182, b));
  }
  const mixAr = (ids, prim) => ids.map(id => WORD[id] ? WORD[id].ar : '').join(prim ? ' · ' : ' + ').replace(/ \+ ([^+]+)$/, prim ? ' · $1' : ' = $1');

  function draw(p) {
    const a = p.split(':');
    switch (a[1]) {
      case 'plant': return plant(a[2]);
      case 'seed': return seed(+a[2]);
      case 'cycle': return cycle(+a[2]);
      case 'ice': case 'melt': case 'glass': case 'steam': return water(a[1]);
      case 'bowl': return bowl(a[2], a[3]);
      case 'dn': return daynight(a[2]);
      case 'phases': return phases();
      case 'orbit': return orbit(a[2]);
      case 'planets': return planets(a[2]);
      case 'mix': return mixDraw(a[2], a[3], a[4]);
      case 'prim': return primDraw();
      case 'chart': return chartDraw();
      case 'mixq': return mixQDraw(a[2], a[3]);
    }
    return '';
  }
  const pic = (p, cls) => typeof p === 'string' && p.startsWith('svg:') ? draw(p) : Tales.pic(p, cls);
  const picB = p => { BARE = true; try { return pic(p); } finally { BARE = false; } };

  // ---------------- the Science page ----------------
  function page() {
    bg();
    const el = App.screen(`<div class="top">${App.backBtn()}<div class="chip title-chip" style="color:#7A1E4A">🔬 Science<span class="urx"> · <span class="ur">سائنس</span></span></div><div class="grow"></div>${App.starChip()}</div>
      <div class="cards scards">${SCI_WORLDS.map(w => { const ls = inW(w.id), d = ls.filter(l => SD().l[l.id]).length;
        return `<div class="sc sw" data-w="${w.id}" style="${stl(w.c)}"><div class="tlc">${picB(w.cover)}</div><div class="nm">${w.en}</div><div class="ur">${w.ur}</div>
          <div class="s">${w.sub}</div><div class="bar"><i style="width:${d / ls.length * 100}%"></i></div><div class="n">${d} / ${ls.length} lessons</div></div>`; }).join('')}
        <div class="sech"><b>🎮 Science games</b><span class="ur">سائنس کے کھیل</span></div>${cards()}</div>`, 'wide');
    App.tap($('#back', el), () => App.Nav.back());
    $$('.sc.sw', el).forEach(c => App.tap(c, () => { const w = c.dataset.w; App.Nav.go(() => world(w), 'sworld'); }));
    bindGames(el);
  }
  function world(wid) {
    bg(); const w = WB[wid];
    const el = App.screen(`<div class="top">${App.backBtn()}<div class="chip title-chip" style="color:${w.c[2]}">${w.em} ${w.en}</div><div class="grow"></div>${App.starChip()}</div>
      <div class="cards scards">${inW(wid).map(l => { const s = SD().l[l.id];
        return `<div class="sc tl sl" data-id="${l.id}" style="${stl(w.c)}">${s ? `<span class="seen">${'⭐'.repeat(s)}</span>` : ''}<div class="tlc">${picB(l.cover)}</div><div class="nm">${l.en}</div><div class="ur">${l.ur}</div>
          <div class="tln">${l.pages.length} pages${l.home ? ' · 🏠 try it' : ''}${l.quran ? ' · 📖 Quran' : ''}</div></div>`; }).join('')}</div>`, 'wide');
    App.tap($('#back', el), () => App.Nav.back());
    $$('.sc.sl', el).forEach(c => App.tap(c, () => { const id = c.dataset.id; App.Nav.go(() => lesson(id), 'slesson'); }));
  }

  // ---------------- a lesson: picture pages, try it at home, the Quran, 2 quick questions ----------------
  function lesson(id) {
    const l = LB[id], w = WB[l.w];
    const steps = l.pages.map((p, k) => ({ kind: 'fact', p, k })).concat(l.home ? [{ kind: 'home' }] : [], l.quran ? [{ kind: 'quran' }] : []);
    const n = steps.length; let i = 0;
    bg(true);
    const el = App.screen(`<div class="top">${App.backBtn()}<div class="chip title-chip">${l.em} ${l.en}</div><div class="grow"></div>${App.starChip()}</div>
      <div class="tl-pic" id="pic"></div>
      <div class="bottom"><div class="cap tl-cap sci-cap" id="cap"></div><div id="qc"></div><div class="dots" id="dots"></div>
      <div class="ctrl"><button class="btn white sq" id="pv" aria-label="Back a page"><span class="ni">${App.ICON.back}</span></button><button class="btn green" id="nx"></button></div></div>`);
    App.tap($('#back', el), () => App.Nav.back());
    const capEl = $('#cap', el);
    const factHTML = (p, k) => `${l.icons ? `<div class="sci-icons">${l.icons.map((c, j) => `<span class="${j === k ? 'on' : ''}">${c}</span>`).join('')}</div>` : `<div class="tl-tag">Page ${k + 1} of ${l.pages.length}</div>`}
      <div class="sci-en">${HL(p.en)}</div>${p.mix ? `<div class="sci-ar ar">${mixAr(p.mix, p.pic === 'svg:prim')}</div>` : `<div class="sci-ur ur">${HL(p.ur)}</div>`}
      ${p.chip && WORD[p.chip] ? `<div class="sci-chip"><small>Arabic</small><span class="ar">${WORD[p.chip].ar}</span><small>${esc(WORD[p.chip].en)}</small></div>` : ''}
      ${p.dyk ? `<div class="sci-dyk">💡 <b>Did you know?</b> ${esc(p.dyk.en)}<span class="ur">${esc(p.dyk.ur)}</span></div>` : ''}`;
    // the fact pages keep one caption height, so the picture above them never grows or shrinks between pages
    let capH = 0;
    const measure = () => { capEl.className = 'cap tl-cap sci-cap'; capEl.style.minHeight = ''; capEl.style.display = ''; capH = 0; l.pages.forEach((p, k) => { capEl.innerHTML = factHTML(p, k); capH = Math.max(capH, capEl.offsetHeight); }); };
    // short screens: make the words a little smaller (never bigger) until the picture keeps a good size above them
    const fit = () => { el.classList.remove('ssq1', 'ssq2'); measure();
      for (const c of ['ssq1', 'ssq2']) { if (innerHeight - 180 - capH >= Math.max(180, innerHeight * 0.3)) break; el.classList.add(c); measure(); } };
    fit();
    if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(() => { if (el.isConnected && steps[i].kind === 'fact' && $('.ctrl', el).style.display !== 'none') { fit(); render(true); } });
    const fade = e => e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' });
    function render(first) {
      const s = steps[i];
      capEl.className = 'cap tl-cap sci-cap' + (s.kind === 'home' ? ' sci-home' : '');
      capEl.style.minHeight = s.kind === 'fact' && s.p.pic !== 'svg:chart' ? capH + 'px' : '';   // the colour chart page keeps its short caption, so the chart gets the room
      capEl.style.display = s.kind === 'quran' ? 'none' : ''; $('#qc', el).innerHTML = '';
      if (s.kind === 'fact') { $('#pic', el).innerHTML = pic(s.p.pic); capEl.innerHTML = factHTML(s.p, s.k); }
      if (s.kind === 'home') {
        const h = l.home, done = SD().h[l.id];
        $('#pic', el).innerHTML = pic(h.pic);
        capEl.innerHTML = `<div class="tl-tag">🏠 Try it at home with Ammi or Abbu<span class="urx"> · <span class="ur">گھر پر کر کے دیکھو</span></span></div>
          <div class="sci-ht"><b>${esc(h.en)}</b><span class="ur">${esc(h.ur)}</span></div>
          <ol class="sci-steps">${h.steps.map((x, j) => `<li><b>${j + 1}</b><span>${esc(x.en)}<span class="ur">${esc(x.ur)}</span></span></li>`).join('')}</ol>
          <button class="btn ${done ? 'white' : 'orange'} sci-did" id="did">${done ? '<span class="bi">✅</span>' + App.twoLine('We did it!', 'ہم نے کر لیا!') : '<span class="bi">⭐</span>' + App.twoLine('We did it!', 'ہم نے کر لیا!')}</button>`;
        App.tap($('#did', el), () => { if (SD().h[l.id]) { Sound.pop(); return; } SD().h[l.id] = 1; App.addStars(1); App.save(); Sound.good(); App.vib(20);
          const b = $('#did', el), r = b.getBoundingClientRect(); App.flyStar(r.left + r.width / 2, r.top, '+1 ⭐'); W.celebrate(undefined, 50);
          b.className = 'btn white sci-did'; b.innerHTML = '<span class="bi">✅</span>' + App.twoLine('We did it!', 'ہم نے کر لیا!'); });
        // a very short screen leaves almost no room above the steps: then no picture rather than a tiny one
        const im = $('#pic .tl-img', el); if (im && im.getBoundingClientRect().height < 70) $('#pic', el).innerHTML = '';
      }
      if (s.kind === 'quran') {
        const q = l.quran;
        $('#pic', el).innerHTML = pic(q.pic);
        const ur = `<div class="ur tr">${App.hl(q.ur)}</div>`, en = `<div class="en">${App.hl(q.en)}</div>`;
        $('#qc', el).innerHTML = `<div class="qcard"><div class="tag">📖 In the Quran<span class="urx"> · <span class="ur">قرآن میں</span></span></div><div class="ayah ar">${App.hl(q.ar)}</div>
          <div class="mn trs">${App.D.set.lang === 'en' ? en + ur : ur + en}</div><div class="ref ar">${refAr(q.ref)}</div></div>`;
      }
      if (!first) { fade($('#pic', el)); fade(s.kind === 'quran' ? $('#qc', el) : capEl); }
      $('#dots', el).innerHTML = steps.map((_, k) => `<span class="${k === i ? 'on' : ''}"></span>`).join('');
      $('#nx', el).innerHTML = i === n - 1 ? `<span class="bl"><b>Quick questions</b><small class="ur">سوال</small></span><span class="ni">${App.ICON.next}</span>` : `<span class="bl"><b>Next</b><small class="ur">آگے</small></span><span class="ni">${App.ICON.next}</span>`;
      $('#pv', el).style.visibility = i ? 'visible' : 'hidden';
    }
    App.tap($('#nx', el), () => { if (i < n - 1) { i++; render(); Sound.whoosh(); } else ask(el, l, 0, { miss: 0 }); });
    App.tap($('#pv', el), () => { if (i > 0) { i--; render(); Sound.whoosh(); } });
    render(true);
  }
  function ask(el, l, k, st) {
    if (k >= l.quiz.length) return finish(el, l, st);
    const q = l.quiz[k], opts = App.shuffle(q.o.map((o, j) => Object.assign({ ok: j === 0 }, o))), capEl = $('#cap', el);
    $('#pic', el).innerHTML = q.pic ? pic(q.pic) : svg(120, 120, `<circle cx="60" cy="60" r="54" fill="#FFD54F" stroke="#E0A000" stroke-width="5"/><text x="60" y="86" text-anchor="middle" font-size="74" ${FONT} fill="#6B4A00">?</text>`, 'sci-qm');
    $('#dots', el).innerHTML = ''; $('.ctrl', el).style.display = 'none';
    capEl.className = 'cap tl-cap sci-cap'; capEl.style.minHeight = ''; capEl.style.display = ''; $('#qc', el).innerHTML = '';
    capEl.innerHTML = `<div class="tl-tag q">Quick question ${k + 1} of ${l.quiz.length}</div><div class="sci-en sm">${esc(q.en)}</div><div class="sci-ur ur">${esc(q.ur)}</div>
      <div class="tl-opts${opts[0].p ? ' pics' : ' one'}">${opts.map((o, j) => { const cc = o.p && (o.p.match(/^colors\/(\w+)$/) || [])[1];
        return `<div class="tl-o${cc ? ' mxq-o' : ''}" data-j="${j}">${cc && CL[cc] ? `${mxPlate(cc)}<b>${cc}</b><span class="ar">${arC(cc)}</span>` : o.p ? pic(o.p) : `<b>${esc(o.t)}</b><small class="ur">${esc(o.u)}</small>`}</div>`; }).join('')}</div>`;
    capEl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
    let first = true;
    $$('.tl-o', el).forEach(o => App.tap(o, () => {
      if (o.classList.contains('right')) return;
      if (opts[+o.dataset.j].ok) {
        o.classList.add('right'); Sound.good(); Speak.yes(); App.vib(20); const r = o.getBoundingClientRect(); if (first) App.flyStar(r.left + r.width / 2, r.top); W.celebrate(undefined, 40);
        $$('.tl-o', el).forEach(x => x.style.pointerEvents = 'none'); setTimeout(() => el.isConnected && ask(el, l, k + 1, st), 1200);
      } else { first = false; st.miss++; o.classList.remove('wrong'); void o.offsetWidth; o.classList.add('wrong', 'no'); Sound.soft(); Speak.no(); App.vib([10, 40, 10]); App.toast('Try again 🌼'); }
    }));
  }
  function finish(el, l, st) {
    const stars = st.miss === 0 ? 3 : st.miss === 1 ? 2 : 1, d = SD(), first = !d.l[l.id];
    d.l[l.id] = Math.max(d.l[l.id] || 0, stars); App.addStars(first ? stars : 1); App.save(); Sound.win(); W.celebrate(undefined, 110);
    const ls = inW(l.w), at = ls.indexOf(l);
    const nx = ls.slice(at + 1).concat(ls.slice(0, at)).find(x => !SD().l[x.id]) || SCI_LESSONS.find(x => !SD().l[x.id]) || null;
    const m = App.modal(`<div class="big-praise"><div class="e mxcheer">${cheer()}</div>${App.starsRow(stars)}
      <div class="learned">You learned<div class="tl-done sci-done"><b>${l.em} ${l.en}</b><span class="ur">${l.ur}</span></div></div></div>
      <div class="go-col">${nx ? `<button class="btn green" id="nx2"><span class="bl"><b>Next lesson</b><small class="ur">اگلا سبق</small></span><span class="ni">${App.ICON.next}</span></button>` : ''}
      <div class="row"><button class="btn white" id="ag"><span class="bi">🔁</span>${App.twoLine('Again', 'دوبارہ')}</button><button class="btn scibtn" id="bk"><span class="bi">🔬</span>${App.twoLine('Science', 'سائنس')}</button></div></div>`);
    App.tap($('#nx2', m), () => { App.closeModal(); if (nx.w === l.w) App.Nav.swap(() => lesson(nx.id), 'slesson'); else App.Nav.backTo('spage', () => App.Nav.go(() => world(nx.w), 'sworld')); });
    App.tap($('#ag', m), () => { App.closeModal(); App.Nav.swap(() => lesson(l.id), 'slesson'); });
    App.tap($('#bk', m), () => { App.closeModal(); App.Nav.back(); });
    App.jrEnd('c', l.id, m);   // 🗺️ the journey (2 Dec)
  }

  // ---------------- games ----------------
  const GAMES = [
    { id: 'slive', emoji: '🌿', pic: 'animals/cat', en: 'Living or not?', ur: 'جاندار یا بے جان؟', sub: 'sort it', c: ['#E3F6DA', '#4C9A2A', '#1E4D12'] },
    { id: 'sorder', emoji: '🌱', pic: 'plants/tree', en: 'Put it in order', ur: 'ترتیب سے لگاؤ', sub: 'plant · rain · ice', c: ['#FFF3D6', '#E0A000', '#5C3D00'] },
    { id: 'sfloat', emoji: '🛟', pic: 'svg:bowl:things/ball:f', en: 'Float or sink?', ur: 'تیرے یا ڈوبے؟', sub: 'guess, then see', c: ['#E3F2FD', '#1E88E5', '#0E2A6B'] },
    { id: 'smake', emoji: '🎨', pic: 'svg:prim', en: 'Make this colour', ur: '', sub: 'pick two paints', c: ['#FFF3E0', '#F08C00', '#7A4300'] }];
  const GB = {}; GAMES.forEach(g => GB[g.id] = g);
  const cards = () => GAMES.map(g => { const best = App.D.best[g.id] || 0;
    return `<div class="sc sg" data-id="${g.id}" style="background:${g.c[0]};border-color:${g.c[1]};color:${g.c[2]}">${best ? `<span class="seen">${'⭐'.repeat(best)}</span>` : ''}<div class="tlc">${picB(g.pic)}</div><div class="nm">${g.en}</div><div class="ur">${g.ur}</div><div class="tln">${g.sub}</div></div>`; }).join('');
  const bindGames = root => $$('.sc.sg', root).forEach(c => App.tap(c, () => { const id = c.dataset.id; App.Nav.go(() => game(id), 'sgame'); }));
  function shell(g) { bg(); const el = App.screen(`<div class="top">${App.backBtn()}<div class="chip title-chip">${g.emoji} ${g.en}</div><div class="grow"></div>${App.starChip()}</div><div class="gwrap" id="gw"></div>`); App.tap($('#back', el), () => App.Nav.back()); return $('#gw', el); }
  function over(g, miss, msg) {
    if (!document.getElementById('gw')) return; // the child already left the game
    const fromHub = App.Nav.prevTag() === 'hub', stars = miss <= 1 ? 3 : miss <= 3 ? 2 : 1, D = App.D; if (stars > (D.best[g.id] || 0)) D.best[g.id] = stars; App.addStars(stars); App.save(); Sound.win(); W.celebrate(undefined, 120);
    const m = App.modal(`<div class="big-praise"><div class="e mxcheer">${cheer()}</div>${App.starsRow(stars)}${msg ? `<div class="sub" style="color:#2E7D32;font-weight:700">${msg}</div>` : ''}</div>
      <div class="row" style="margin-top:12px"><button class="btn white" id="ag">${App.twoLine('Again', 'دوبارہ')}</button>${fromHub ? `<button class="btn orange" id="mg"><span class="bi">🎮</span>${App.twoLine('Games', 'کھیل')}</button>` : `<button class="btn scibtn" id="mg"><span class="bi">🔬</span>${App.twoLine('Science', 'سائنس')}</button>`}</div>`);
    App.tap($('#ag', m), () => { App.closeModal(); App.Nav.swap(() => game(g.id), 'sgame'); }); App.tap($('#mg', m), () => { App.closeModal(); App.Nav.back(); });
    App.jrEnd('cg', g.id, m);
  }
  const wig = x => { x.classList.remove('wrong'); void x.offsetWidth; x.classList.add('wrong'); };
  function game(id) { const g = GB[id]; ({ slive, sorder, sfloat, smake })[id](g); }

  // Living or not? One picture at a time: tap the right box.
  function slive(g) {
    const area = shell(g), G = SCI_GAMES.living, list = App.shuffle(App.shuffle(G.yes).slice(0, 4).map(p => [p, 'yes']).concat(App.shuffle(G.no).slice(0, 4).map(p => [p, 'no'])));
    let k = 0, miss = 0;
    area.innerHTML = `<div class="gpanel sgp" style="margin-top:auto"><div class="qprompt">Put each one in the right box<span class="ur">ہر چیز کو صحیح ڈبے میں رکھو</span></div>
      <div class="sg-item" id="it"></div>
      <div class="sg-bins"><div class="sg-bin yes" data-v="yes"><b>🌿 Living</b><span class="ur">جاندار</span><div class="in"></div></div><div class="sg-bin no" data-v="no"><b>🪨 Not living</b><span class="ur">بے جان</span><div class="in"></div></div></div>
      <div class="sci-dyk">💡 Living things grow, eat, drink and breathe.<span class="ur">جاندار بڑھتے ہیں، کھاتے پیتے ہیں اور سانس لیتے ہیں۔</span></div><div class="hint" id="hn"></div></div>`;
    let busy = false;
    function show() { if (k >= list.length) return over(g, miss, 'You know what is living!'); $('#it', area).innerHTML = pic(list[k][0]); $('#it', area).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250 }); $('#hn', area).textContent = `${k + 1} of ${list.length}`; busy = false; }
    $$('.sg-bin', area).forEach(bn => App.tap(bn, () => {
      if (busy) return; const [p, v] = list[k];
      if (bn.dataset.v === v) { busy = true; Sound.good(); Speak.yes(); App.vib(20); const r = bn.getBoundingClientRect(); App.flyStar(r.left + r.width / 2, r.top);
        $('.in', bn).insertAdjacentHTML('beforeend', `<span class="sg-mini">${pic(p)}</span>`); $('#it', area).innerHTML = ''; W.celebrate(undefined, 30); k++; setTimeout(() => area.isConnected && show(), 650); }
      else { miss++; Sound.soft(); Speak.no(); App.vib([10, 40, 10]); wig(bn); App.toast(v === 'yes' ? 'It grows and eats! 🌱' : 'Does it eat or grow? 🪨'); }
    }));
    show();
  }
  // Put it in order: tap the pictures in the right order (plant, rain, ice)
  function sorder(g) {
    const area = shell(g), sets = SCI_GAMES.order; let k = 0, miss = 0;
    function next() {
      if (k >= sets.length) return over(g, miss, 'Everything is in the right order!');
      const s = sets[k], items = s.items, pool = App.shuffle(items.map((it, j) => j)); let at = 0;
      area.innerHTML = `<div class="gpanel sgp" style="margin-top:auto"><div class="qprompt">${esc(s.en)}<span class="ur">${esc(s.ur)}</span></div><div class="sg-sub">Tap them in order<span class="urx"> · <span class="ur">ترتیب سے دباؤ</span></span></div>
        <div class="sg-slots">${items.map((_, j) => `<div class="sg-slot" data-j="${j}"><i>${j + 1}</i></div>`).join('')}</div>
        <div class="sg-pool">${pool.map(j => `<div class="sg-card" data-j="${j}">${picB(items[j][0])}<small>${esc(items[j][1])}</small></div>`).join('')}</div><div class="hint">${k + 1} of ${sets.length}</div></div>`;
      $$('.sg-card', area).forEach(c => App.tap(c, () => {
        const j = +c.dataset.j; if (c.classList.contains('used')) return;
        if (j === at) { c.classList.add('used'); const sl = $(`.sg-slot[data-j="${at}"]`, area); sl.classList.add('full'); sl.innerHTML = `<i>${at + 1}</i>${picB(items[j][0])}<small>${esc(items[j][1])}</small><span class="ur">${esc(items[j][2])}</span>`;
          Sound.good(); App.vib(15); at++; if (at === items.length) { W.celebrate(undefined, 60); Sound.win(); Speak.yes(); k++; setTimeout(() => area.isConnected && next(), 1500); } }
        else { miss++; Sound.soft(); Speak.no(); App.vib([10, 40, 10]); wig(c); App.toast(at === 0 ? 'What comes first? 🌼' : 'What comes next? 🌼'); }
      }));
    }
    next();
  }
  // Float or sink? Guess first, then the thing drops into the bowl and shows what really happens
  function sfloat(g) {
    const area = shell(g), list = App.shuffle(SCI_GAMES.float).slice(0, 6); let k = 0, miss = 0;
    const urQ = (u, gd) => gd === 'f' ? `کیا ${u} پانی پر تیرے گی یا ڈوب جائے گی؟` : gd === 'p' ? `کیا ${u} پانی پر تیریں گے یا ڈوب جائیں گے؟` : `کیا ${u} پانی پر تیرے گا یا ڈوب جائے گا؟`;
    function next() {
      if (k >= list.length) return over(g, miss, 'Great guessing, little scientist!');
      const [p, ans, en, ur, gd] = list[k];
      area.innerHTML = `<div class="gpanel sgp" style="margin-top:auto"><div class="sg-bowl" id="bw">${bowl(p, 'a', 'mv')}</div>
        <div class="sci-en sm">Will <b class="tk">${esc(en)}</b> float or sink?</div><div class="sci-ur ur">${urQ(ur, gd)}</div>
        <div class="sg-fs"><button class="btn white" data-v="f"><span class="bi">🛟</span>${App.twoLine('Floats', 'تیرتا ہے')}</button><button class="btn white" data-v="s"><span class="bi">⬇️</span>${App.twoLine('Sinks', 'ڈوبتا ہے')}</button></div><div class="hint">${k + 1} of ${list.length}</div></div>`;
      let done = false;
      $$('.sg-fs .btn', area).forEach(b => App.tap(b, () => {
        if (done) return; done = true; const ok = b.dataset.v === ans;
        $$('.sg-fs .btn', area).forEach(x => x.classList.add(x.dataset.v === ans ? 'right' : 'dim'));
        const mv = $('#mv', area), y0 = itemY(p, 'a'), y1 = itemY(p, ans), ys = itemY(p, 'f');
        const kf = ans === 's' ? [{ transform: 'translate(0px,0px)' }, { transform: `translate(0px,${ys - y0}px)`, offset: .4 }, { transform: `translate(0px,${y1 - y0}px)` }] : [{ transform: 'translate(0px,0px)' }, { transform: `translate(0px,${y1 - y0 + 8}px)`, offset: .6 }, { transform: `translate(0px,${y1 - y0}px)` }];
        mv.animate(kf, { duration: ans === 's' ? 1300 : 900, easing: 'ease-in-out', fill: 'forwards' }); Sound.splash && setTimeout(() => Sound.splash(), 420);
        setTimeout(() => { if (!area.isConnected) return;
          $('#bw svg', area).insertAdjacentHTML('beforeend', pill(ans === 'f' ? 262 : 270, ans === 'f' ? 70 : 82, ans === 'f' ? 'floats' : 'sinks', true));
          if (ok) { Sound.good(); Speak.yes(); App.vib(20); const r = b.getBoundingClientRect(); App.flyStar(r.left + r.width / 2, r.top); W.celebrate(undefined, 40); }
          else { miss++; Sound.soft(); App.toast(ans === 'f' ? `It floats! 🛟` : `It sinks! ⬇️`); }
          k++; setTimeout(() => area.isConnected && next(), 1700); }, ans === 's' ? 1350 : 950);
      }));
    }
    next();
  }

  // ---------------- colour mixing games (24 Nov) ----------------
  // a glass bowl: the paint rises in it as two swirls, then the swirls fade into the mixed colour (the bowl never changes size)
  function mixBowl() {
    return `<svg class="mx-bowl" viewBox="0 0 230 150"><defs><clipPath id="mxc"><path d="M18 44 Q20 136 115 138 Q210 136 212 44 Z"/></clipPath>
      <radialGradient id="mxs" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="115" cy="143" rx="80" ry="6" fill="rgba(0,0,0,.15)"/>
      <g clip-path="url(#mxc)"><g class="mx-liq"><rect x="0" y="58" width="230" height="92" class="mx-base"/>
        <path class="mx-a" d="M10 62 C60 50 90 88 132 72 S196 56 222 68 L222 84 C176 74 150 100 108 92 S54 78 10 88 Z"/>
        <path class="mx-b" d="M10 100 C62 88 98 118 142 106 S192 94 222 104 L222 118 C170 110 140 130 102 122 S56 110 10 118 Z"/></g></g>
      <path d="M18 44 Q20 136 115 138 Q210 136 212 44" fill="url(#mxs)" stroke="#9FB7C9" stroke-width="4"/>
      <ellipse cx="115" cy="44" rx="97" ry="12" fill="rgba(255,255,255,.35)" stroke="#9FB7C9" stroke-width="4"/></svg>`;
  }
  function bowlCtl(root) {
    const liq = $('.mx-liq', root), base = $('.mx-base', root), A = $('.mx-a', root), B = $('.mx-b', root);
    const set = (el, c, o) => { el.style.fill = c; el.style.opacity = o; };
    return {
      empty(now) { liq.getAnimations().forEach(x => x.cancel()); liq.animate([{ transform: liq.style.transform || 'scaleY(1)' }, { transform: 'scaleY(0)' }], { duration: now ? 1 : 450, fill: 'forwards' }); liq.style.transform = 'scaleY(0)'; },
      one(c) { set(base, c, 1); set(A, c, 0); set(B, c, 0); liq.animate([{ transform: 'scaleY(0)' }, { transform: 'scaleY(.55)' }], { duration: 500, easing: 'ease-out', fill: 'forwards' }); liq.style.transform = 'scaleY(.55)'; },
      two(a, b, m, done) {   // a and b swirl in, then become m
        set(base, m, 1); set(A, a, .95); set(B, b, .95);
        liq.animate([{ transform: liq.style.transform || 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 550, easing: 'ease-out', fill: 'forwards' }); liq.style.transform = 'scaleY(1)';
        setTimeout(() => { [A, B].forEach(x => x.animate([{ opacity: .95 }, { opacity: 0 }], { duration: 1100, easing: 'ease-in-out', fill: 'forwards' })); setTimeout(() => done && done(), 1150); }, 650);
      } };
  }
  const cName = c => `<b>${c}</b><span class="ar">${arC(c)}</span>`;
  const eqHTML = (a, b, c) => { const ch = x => `<span class="mx-ch" style="--c:${CL[x][1]};color:${light(CL[x][1]) ? '#3A2A00' : '#fff'}">${x}</span>`;
    return `<div>${ch(a)} + ${ch(b)} = ${ch(c)}</div><div class="ar">${arC(a)} + ${arC(b)} = ${arC(c)}</div>`; };
  // Make this colour: tap two of three paint pots; they pour into the bowl and mix.
  // 24 Nov, the parent: "You give 6 colors. Give only 3 colors." So each round has 3 pots: the 2 right paints and 1 other, mixed up.
  function smake(g) {
    const area = shell(g), list = App.shuffle(MIXES.slice()), POTS = ['red', 'yellow', 'blue', 'white', 'black', 'green']; let k = 0, miss = 0;
    area.innerHTML = `<div class="gpanel mxp" style="margin-top:auto"><div class="mx-target" id="tg"></div><div class="mx-bw" id="bw">${mixBowl()}</div>
      <div class="mx-q">Tap two paints to mix 👇</div><div class="mx-pots three" id="pots"></div><div class="mx-eq" id="eq"></div></div>`;
    const bowl = bowlCtl(area), tg = $('#tg', area), eq = $('#eq', area), potsEl = $('#pots', area); let sel = [], busy = false, first = true, c;
    function next() {
      if (k >= list.length) return over(g, miss, 'You can make any colour! 🎨');
      const [r1, r2] = list[k]; c = list[k][2]; sel = []; busy = false; first = true; bowl.empty(true); eq.innerHTML = '';
      const other = App.shuffle(POTS.filter(x => x !== r1 && x !== r2 && x !== c))[0], three = App.shuffle([r1, r2, other]);
      tg.innerHTML = `<span class="mx-mk">Make</span><img class="${plateCls(c).trim()}" src="img/colors/${c}.webp" alt="">${cName(c)}`;
      potsEl.innerHTML = three.map(x => `<button class="mx-pot" data-c="${x}"><i style="--c:${CL[x][1]}"></i><span class="mx-pn">${cName(x)}</span></button>`).join('');
      $$('.mx-pot', potsEl).forEach(p => App.tap(p, () => pick(p)));
    }
    function pick(p) {
      if (busy) return; const pc = p.dataset.c;
      if (sel[0] === pc) { sel = []; p.classList.remove('on'); bowl.empty(); Sound.pop(); return; }   // tap again: take it back
      sel.push(pc); p.classList.add('on'); Sound.pop();
      if (sel.length === 1) { bowl.one(CL[pc][1]); return; }
      busy = true; const [a, b] = sel, m = mixOf(a, b), col = m ? CL[m][1] : hexAvg(CL[a][1], CL[b][1]);
      bowl.two(CL[a][1], CL[b][1], col, () => {
        if (!area.isConnected) return;
        if (m === c) { Sound.good(); Speak.yes(); App.vib(15); const r = $('#bw', area).getBoundingClientRect(); if (first) App.flyStar(r.left + r.width / 2, r.top + 20); W.celebrate(undefined, 60); eq.innerHTML = eqHTML(a, b, c); k++; setTimeout(() => area.isConnected && Speak.say({ lang: 'ar', ar: arC(c), en: c, pic: `img/colors/${c}.webp` }, () => area.isConnected && next()), 1700); return; }   // 🗣️ say the colour (25 Nov)
        if (first) miss++; first = false; Sound.soft(); Speak.no(); App.vib([10, 40, 10]);
        eq.innerHTML = `<div class="mx-no">${m ? `That made <b>${m}</b> <span class="ar">${arC(m)}</span>.` : 'That made a muddy colour.'} Try again 🙂</div>`;
        setTimeout(() => { if (!area.isConnected) return; sel = []; busy = false; $$('.mx-pot', area).forEach(x => x.classList.remove('on')); bowl.empty(); }, 1400);
      });
    }
    next();
  }
  return { page, world, lesson, game, cards, bindGames, pic, LB, GB };
})();
