// Kalimaat light background: one still picture plus a few small CSS-animated shapes
// (clouds, birds, butterflies, sunlight sparkles, the child's flowers).
// It needs no WebGL work at all, so it stays smooth on old computers.
const BG = (() => {
  const SETS = {
    meadow: { color: '#487D34', p: { src: 'img/bg/meadow_p.webp', a: 780 / 1688 }, l: { src: 'img/bg/meadow_l.webp', a: 1.6 } },
    night: { color: '#060D1D', p: { src: 'img/bg/night_p.webp', a: 780 / 1688 }, l: { src: 'img/bg/night_l.webp', a: 1.6 } },
    // 30 Nov: Bubble pop's rainbow sky (IDEA B, painted by tools/bubblebg.py); it takes turns with the soft meadow (IDEA D)
    rainbow: { color: '#F7C6D9', p: { src: 'img/bg/bub_sunset_p.webp', a: 780 / 1688 }, l: { src: 'img/bg/bub_sunset_l.webp', a: 1.6 } }
  };
  // where the picture sits on screen: f = like background-position-y, up = extra lift (share of picture height)
  const MODES = { home: { p: [0.5, 0], l: [0.5, 0] }, lesson: { p: [0.5, 0.17], l: [0.5, 0.07] } };
  const PETALS = ['#F48FB1', '#FFB74D', '#9FA8DA', '#F06292', '#81D4FA', '#CE93D8', '#FFF59D', '#A5D6A7'];
  let root = null, box = null, pic = null, life = null, flw = null, kind = null, mode = 'home', orient = '', flowers = [];

  const flowerSVG = c => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -60 40 62"><path d="M0 0 V-38" stroke="#5E9A48" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="-7" cy="-17" rx="7.5" ry="3.4" fill="#76B35C" transform="rotate(-28 -7 -17)"/><ellipse cx="7" cy="-25" rx="7" ry="3.2" fill="#76B35C" transform="rotate(28 7 -25)"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${(Math.cos(a * Math.PI / 180) * 7.5).toFixed(2)}" cy="${(-42 + Math.sin(a * Math.PI / 180) * 7.5).toFixed(2)}" r="6.6" fill="${c}"/>`).join('')}<circle cx="0" cy="-42" r="4.8" fill="#FFD36B"/><circle cx="-1.4" cy="-43.4" r="1.6" fill="#fff" opacity=".6"/></svg>`);
  const FL = PETALS.map(flowerSVG);
  const birdSVG = d => `<svg viewBox="0 0 26 14"><g class="mb-wing" style="animation-delay:-${d}s"><path d="M1 6 Q7 0 13 7 Q19 0 25 6 Q19 3 13 10 Q7 3 1 6Z" fill="#3B4A57"/></g></svg>`;
  const bflySVG = (c1, c2) => `<svg viewBox="0 0 28 22"><g class="mb-bw"><ellipse cx="8" cy="7" rx="7" ry="6" fill="${c1}"/><ellipse cx="9" cy="16" rx="5" ry="4.5" fill="${c2}"/></g><g class="mb-bw"><ellipse cx="20" cy="7" rx="7" ry="6" fill="${c1}"/><ellipse cx="19" cy="16" rx="5" ry="4.5" fill="${c2}"/></g><rect x="13" y="4" width="2" height="14" rx="1" fill="#4A3A2A"/></svg>`;
  const rnd = (() => { let s = 11; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();

  function build() {
    if (root) return;
    root = document.createElement('div'); root.id = 'mbg';
    root.innerHTML = '<div class="mb-box"><img class="mb-pic" alt=""><div class="mb-life"></div><div class="mb-flowers"></div></div>';
    const cv = document.getElementById('bg'); document.body.insertBefore(root, cv || document.body.firstChild);
    box = root.firstChild; pic = box.querySelector('.mb-pic'); life = box.querySelector('.mb-life'); flw = box.querySelector('.mb-flowers');
    window.addEventListener('resize', layout);
  }
  function fillLife() {
    const home = mode === 'home';
    if (kind === 'night') {
      let h = ''; for (let i = 0; i < 14; i++) h += `<i class="mb-tw" style="left:${(4 + rnd() * 92).toFixed(1)}%;top:${(4 + rnd() * 50).toFixed(1)}%;animation-delay:-${(rnd() * 4).toFixed(1)}s;animation-duration:${(2.5 + rnd() * 3).toFixed(1)}s"></i>`;
      life.innerHTML = h; return;
    }
    let h = '<div class="mb-glow"></div>';
    h += '<div class="mb-drift" style="animation-duration:80s;animation-delay:-30s"><img class="mb-cloud c1" src="img/bg/cloud1.webp"></div>';
    h += '<div class="mb-drift" style="animation-duration:58s;animation-delay:-40s"><img class="mb-cloud c2" src="img/bg/cloud2.webp"></div>';
    for (let i = 0; i < 10; i++) h += `<i class="mb-mote" style="left:${(52 + (i * 37) % 40).toFixed(1)}%;top:${(30 + (i * 53) % 16).toFixed(1)}%;animation-duration:${5 + (i % 4)}s;animation-delay:-${(i * 0.9).toFixed(1)}s"></i>`;
    const flock = (top, dur, delay, n) => { let b = ''; const P = [[0, 16, 1.25], [7, 4, 1.1], [8, 30, 1.05], [14.5, -6, 0.95], [15.5, 42, 0.9]]; for (let i = 0; i < n; i++) b += `<span class="mb-bird" style="left:${P[i][0]}%;top:${P[i][1]}%;width:${(5.6 * P[i][2]).toFixed(2)}em">${birdSVG((i * 0.13).toFixed(2))}</span>`; return `<div class="mb-fly" style="top:${top}%;animation-duration:${dur}s;animation-delay:-${delay}s">${b}</div>`; };
    h += flock(home ? 10 : 6, 26, 4, 5) + flock(home ? 17 : 12, 34, 22, 3);
    if (home) h += `<div class="mb-wander w1"><span class="mb-bfly">${bflySVG('#FFB74D', '#FFE082')}</span></div><div class="mb-wander w2"><span class="mb-bfly">${bflySVG('#81D4FA', '#B3E5FC')}</span></div>`;
    life.innerHTML = h;
  }
  function layout() {
    if (!root || !kind) return;
    const vw = innerWidth, vh = innerHeight, o = vw > vh ? 'l' : 'p', S = SETS[kind][o];
    if (orient !== o + kind) { orient = o + kind; pic.src = S.src; root.dataset.o = o; }
    const bw = Math.max(vw, vh * S.a), bh = bw / S.a, m = MODES[mode][o];
    const ox = (vw - bw) / 2, oy = (vh - bh) * m[0] - m[1] * bh;
    box.style.width = bw + 'px'; box.style.height = bh + 'px'; box.style.transform = `translate3d(${ox.toFixed(1)}px,${oy.toFixed(1)}px,0)`;
    box.style.fontSize = (bw / 100) + 'px';
  }
  function setFlowers(ids, plant) {
    flowers = []; if (!ids || !ids.length) { flw.innerHTML = ''; return; }
    const list = (typeof WORDS !== 'undefined' ? WORDS.filter(w => ids.includes(w.id)) : ids.map(id => ({ id, w: 0 }))).slice(-130);
    const r = (() => { let s = 5; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
    const pts = list.map((w, i) => { const y = 0.495 + r() * 0.115, k = (y - 0.49) / 0.12; return { id: w.id, c: (w.w + i) % PETALS.length, x: 3 + r() * 94, y, s: 6.5 + k * 5, d: r() * 4 }; });
    const pl = pts.find(p => p.id === plant); if (pl) { pl.x = 50; pl.y = 0.70; pl.s = 17; }
    pts.sort((a, b) => a.y - b.y);
    flw.innerHTML = pts.map((p, i) => `<img class="mb-fl${p.id === plant ? ' grow' : ''}${i % 3 === 0 ? ' sway' : ''}" data-id="${p.id}" src="${FL[p.c]}" style="left:${p.x.toFixed(2)}%;top:${(p.y * 100).toFixed(2)}%;width:${p.s.toFixed(2)}em;animation-delay:${p.id === plant ? '0.9s' : '-' + p.d.toFixed(1) + 's'}">`).join('');
    if (pl) flw.insertAdjacentHTML('afterbegin', '<i class="mb-plantglow"></i>');
    flowers = pts;
  }
  function show(k, opts = {}) {
    build(); const newMode = opts.mode || 'home';
    if (!k) { root.classList.remove('on'); kind = null; return; }
    const changed = k !== kind || newMode !== mode; kind = k; mode = newMode;
    root.style.background = SETS[k].color; root.classList.add('on'); root.dataset.k = k; root.dataset.m = mode;
    root.classList.toggle('soft', !!opts.soft); root.classList.toggle('hazy', !!opts.haze);   // 7 Dec: the good-night picture's background is blurred and dim   // 18 Nov: behind a story picture the garden's flowers are blurred and pale, so the picture stands out
    if (changed) fillLife();
    layout();
    if (k === 'meadow' && mode === 'home') setFlowers(opts.flowers || [], opts.plant); else flw.innerHTML = '';
  }
  function pick(x, y) {
    if (!root || !kind || mode !== 'home') return null; let best = null, bd = 1e9;
    flw.querySelectorAll('.mb-fl').forEach(el => { const r = el.getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height * 0.3; const d = Math.hypot(x - cx, y - cy); if (d < Math.max(26, r.width * 0.9) && d < bd) { bd = d; best = { id: el.dataset.id, x: cx, y: r.top, el }; } });
    return best;
  }
  function bounce(el) { if (!el) return; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
  return { show, pick, bounce, layout, get kind() { return kind; } };
})();
if (typeof W !== 'undefined' && W.onFlat) W.onFlat(on => { if (!on) BG.show(null); });
