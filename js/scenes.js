// Kalimaat scenes: shared meadow world, word pictures, home garden, story worlds and thumbnails.
const SC = (() => {
  const { T, E, P, M, B, G, mesh, rnd, rr, V } = W;
  const PI = Math.PI, ON_TOP = 0.89;

  function animator(g) {
    const list = []; g.traverse(o => { const u = o.userData; ['tw', 'pulse', 'flick', 'fall', 'step', 'flow'].forEach(k => { if (typeof u[k] === 'function') list.push([k, u[k]]); }); });
    return (dt, t) => { for (const [k, f] of list) (k === 'fall' || k === 'step' || k === 'flow') ? f(dt) : f(t); };
  }
  function clouds(g, n = 7, rad = 14, y = [3, 7], s = [0.8, 1.6]) {
    const cs = []; for (let i = 0; i < n; i++) { const c = P.cloud(rr(s[0], s[1])); const a = rnd() * PI * 2; c.position.set(Math.cos(a) * rad * rr(0.6, 1), rr(y[0], y[1]), -Math.abs(Math.sin(a)) * rad * rr(0.6, 1) - 5); c.userData.sp = rr(0.15, 0.35); g.add(c); cs.push(c); }
    return dt => cs.forEach(c => { c.position.x += c.userData.sp * dt; if (c.position.x > 30) c.position.x = -30; });
  }
  const s0 = o => (o.userData.s0v || (o.userData.s0v = o.scale.clone()));
  const pop = (o, dur = 0.6, delay = 0, mult = 1) => { const v = s0(o); o.scale.copy(v).multiplyScalar(0.001); W.to(o.scale, { x: v.x * mult, y: v.y * mult, z: v.z * mult }, dur, E.back, delay); };
  const hide = o => { o.scale.copy(s0(o)).multiplyScalar(0.001); };
  const full = o => o.scale.copy(s0(o));
  const cycle = (t, len) => ((t % len) + len) % len;
  const lerp = (a, b, k) => a + (b - a) * k;

  // ---------------- shared meadow world ----------------
  const ENV = { h: () => 0, tick: () => {} };
  const LAKE = { x: -6, z: -16, r: 5.5 };
  W.defineEnv('meadow', () => {
    const g = G(); const t = W.terrain({ flat: 7, lake: LAKE, pal: 'meadow', hills: 1 }); g.add(t.mesh); ENV.h = t.h;
    const lw = P.water(LAKE.r * 1.45, 0, 0, { amp: 0.02, cx: LAKE.x, cz: LAKE.z, r: LAKE.r * 1.3 }, true); lw.position.set(LAKE.x, -0.18, LAKE.z); g.add(lw);
    const front = (x, z) => z > 2.5 && Math.abs(x) < 9;
    const nearLake = (x, z, k = 1.45) => Math.hypot(x - LAKE.x, z - LAKE.z) < LAKE.r * k;
    g.add(W.grass({ count: 8000, radius: 30, inner: 2.9, h: t.h, skip: (x, z) => nearLake(x, z, 1.3) || (z > 3.2 && Math.abs(x) < 6.5) }));
    const d = G(); const put = (o, x, z) => { o.position.set(x, t.h(x, z) - 0.05, z); o.rotation.y = rnd() * PI * 2; d.add(o); };
    for (let i = 0; i < 46; i++) { const a = rnd() * PI * 2, r = rr(9.5, 30); const x = Math.cos(a) * r, z = Math.sin(a) * r; if (front(x, z) || nearLake(x, z, 1.5)) continue; put(i % 6 === 0 ? P.palm(rr(1.1, 1.4)) : i % 5 === 0 ? P.pine(rr(1.2, 1.7)) : P.tree(rr(1.1, 1.8), i % 7 === 0 ? 0xE53935 : i % 9 === 0 ? 0xFB8C00 : 0, i), x, z); }
    for (let i = 0; i < 40; i++) { const a = rnd() * PI * 2, r = rr(36, 52); put(P.pine(rr(1.6, 2.6)), Math.cos(a) * r, Math.sin(a) * r); }
    for (let i = 0; i < 26; i++) { const a = rnd() * PI * 2, r = rr(6.5, 14); const x = Math.cos(a) * r, z = Math.sin(a) * r; if (front(x, z) && r < 9 || nearLake(x, z)) continue; put(P.bush(rr(0.8, 1.3), [0x43A047, 0x388E3C, 0x66BB6A][i % 3]), x, z); }
    for (let i = 0; i < 18; i++) { const a = rnd() * PI * 2, r = rr(5, 20); const x = Math.cos(a) * r, z = Math.sin(a) * r; if (front(x, z) && r < 8) continue; const k = P.rock(rr(0.2, 0.5), [0x9E9A92, 0xB0ABA2, 0x8D8A82][i % 3]); k.scale.y *= 0.7; put(k, x, z); }
    for (let p = 0; p < 22; p++) { const a = rnd() * PI * 2, r = rr(4.2, 16); const cx = Math.cos(a) * r, cz = Math.sin(a) * r; if (nearLake(cx, cz)) continue; const col = W.PETALS[p % 7];
      for (let i = 0; i < 7; i++) { const x = cx + rr(-0.8, 0.8), z = cz + rr(-0.8, 0.8); const f = P.flower(col, rr(0.32, 0.5), undefined, true); put(f, x, z); } }
    [[LAKE.x - 3, LAKE.z + 4.8], [LAKE.x + 4, LAKE.z + 4.2], [LAKE.x + 1, LAKE.z + 5.6]].forEach(q => { const k = P.rock(0.45, 0xBDB6A8); k.scale.y = 0.35; put(k, q[0], q[1]); });
    g.add(W.merge(d));
    const cs = []; for (let i = 0; i < 11; i++) { const c = P.cloud(rr(1.6, 3.2)); const a = rnd() * PI * 2; c.position.set(Math.cos(a) * rr(25, 60), rr(13, 22), Math.sin(a) * rr(25, 60) - 15); c.userData.sp = rr(0.2, 0.5); g.add(c); cs.push(c); }
    ENV.tick = dt => cs.forEach(c => { c.position.x += c.userData.sp * dt; if (c.position.x > 70) c.position.x = -70; });
    return g;
  });
  function stage(g, r = 2.2) { const s = G();
    s.add(mesh(new T.CylinderGeometry(r, r + 0.12, 0.14, 56), M(0x7DC24A, { f: false, r: 1 }), 0, 0.07, 0));
    for (let i = 0; i < 30; i++) { const a = i / 30 * PI * 2; const k = mesh(W.jitter(new T.DodecahedronGeometry(0.17, 0), 0.05), M([0xE6E0D2, 0xCFC8B8, 0xF1ECE0][i % 3]), Math.cos(a) * (r + 0.05), 0.12, Math.sin(a) * (r + 0.05)); k.scale.y = 0.7; s.add(k); }
    for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2 + 0.2; const f = P.flower(W.PETALS[i % 7], rr(0.24, 0.32)); f.position.set(Math.cos(a) * (r + 0.42), 0, Math.sin(a) * (r + 0.42)); s.add(f); }
    g.add(W.merge(s)); g.add(W.grass({ count: 900, radius: r - 0.1, h: () => 0.13, height: 0.16 })); return 0.14; }

  // ---------------- word pictures ----------------
  const R = {};
  // show one model centered, auto-fitted, with a soft shadow and a gentle idle motion
  function stand(g, o, opt = {}) {
    const holder = G(o); g.add(holder); holder.updateMatrixWorld(true); const box = new T.Box3().setFromObject(o); const sz = box.getSize(V());
    const lim = opt.fit ?? 2.5; const k = Math.min(opt.max ?? 1.6, lim / Math.max(sz.x, sz.z * 0.8, sz.y * 1.15, 0.01)); holder.scale.setScalar(k);
    const c = box.getCenter(V()); holder.position.set(-c.x * k, (opt.y ?? 0) - box.min.y * k, -c.z * k + (opt.z ?? 0));
    if (opt.shadow !== false) { const b = W.blob(Math.max(sz.x, sz.z) * k * 0.55); b.position.z = opt.z ?? 0; g.add(b); }
    const base = holder.position.clone(), anim = opt.anim || 'turn';
    return { holder, update: t => { if (anim === 'turn') holder.rotation.y = Math.sin(t * 0.55) * 0.45; else if (anim === 'bob') { holder.position.y = base.y + Math.sin(t * 1.6) * 0.08; holder.rotation.y = Math.sin(t * 0.5) * 0.35; } else if (anim === 'spin') holder.rotation.y = t * 0.6; else if (anim === 'breathe') { holder.scale.set(k, k * (1 + Math.sin(t * 2) * 0.015), k); holder.rotation.y = Math.sin(t * 0.4) * 0.25 - 0.25; } } };
  }
  const simple = (make, opt = {}) => g => { const s = stand(g, make(), opt); return { update: t => { s.update(t); opt.extra && opt.extra(s, t); }, night: opt.night, sky: opt.sky }; };

  // little words (scene demos)
  R.bi = g => { const t = P.table(); g.add(t); const pl = G(P.plate()); pl.position.y = 0.91; t.add(pl);
    [[-0.2, 0, 0.1, 'date'], [0, 0, 0.22, 'date'], [0.2, 0, 0.1, 'date'], [-0.18, 0, -0.15, 'apple'], [0.2, 0, -0.18, 'grapes']].forEach(q => { const f = P.fruit(q[3]); f.position.set(q[0], 0.06, q[2]); pl.add(f); });
    g.add(W.sparkles(24, [2, 1.2, 1.2], 0xFFE7A0, 0.15, 1.1)); return { update: t => { pl.rotation.y = t * 0.3; } }; };
  R.li = g => { const b = P.box(0xAB47BC, false, 0xFFD54F); g.add(b); const h = W.icon('heart', '#E53950', 0.6); g.add(h); g.add(W.sparkles(20, [2, 1.5, 1.5], 0xFFC9D9, 0.14, 1));
    return { update: t => { b.rotation.y = Math.sin(t * 0.7) * 0.35; h.position.set(0, 1.55 + Math.sin(t * 2) * 0.1, 0); const s = 0.6 * (1 + 0.08 * Math.sin(t * 4)); h.scale.set(s, s, 1); } }; };
  R.ala = g => { const b = P.box(0xF06292); g.add(b); const ball = P.ball(); g.add(ball); return { update: t => { const k = Math.abs(Math.sin(t * 2.2)); ball.position.set(0, ON_TOP + 0.3 + k * 0.28, 0); ball.rotation.y = t; } }; };
  R.fi = g => { const b = P.box(0x26A69A, true, 0xFFFFFF); g.add(b); const ball = P.ball(); g.add(ball); const IN = 0.36, UP = 1.55;
    return { pose: 2.4, update: t => { const s = cycle(t, 3.4); let y = IN; if (s < 0.6) y = lerp(IN, UP, E.out(s / 0.6)); else if (s < 1.1) y = UP; else if (s < 1.8) y = lerp(UP, IN, E.bounce((s - 1.1) / 0.7)); ball.position.set(0, y, 0); ball.rotation.x = t * 0.8; } }; };
  R.min = g => { const b = P.box(0xFF7043, true, 0xFFD54F); b.position.x = -1.1; g.add(b); const ball = P.ball(); g.add(ball); const ar = W.icon('arrowR', '#EF9F27', 0.5); ar.position.set(0.3, 1.45, 0); g.add(ar);
    return { pose: 1.2, update: t => { const s = cycle(t, 3.2); let x, y, sc = 1;
      if (s < 0.6) { const k = s / 0.6; x = lerp(-1.1, -0.35, k); y = 0.36 + Math.sin(k * PI) * 0.9 + (0.3 - 0.36) * k; } else { const k = Math.min(1, (s - 0.6) / 1.9); x = lerp(-0.35, 1.7, E.out(k)); y = 0.3; if (s > 2.7) sc = Math.max(0.001, 1 - (s - 2.7) / 0.5); }
      ball.position.set(x, y, 0.1); ball.rotation.z = -x * 2.5; ball.scale.setScalar(sc); ar.position.x = 0.3 + Math.sin(t * 4) * 0.08; } }; };
  R.ila = g => { const b = P.box(0x42A5F5, false, 0xFFFFFF); b.position.x = 1.2; g.add(b); const r = P.ring(0.75); r.position.x = 1.2; g.add(r); const ball = P.ball(); g.add(ball); const ar = W.icon('arrowR', '#1E88E5', 0.5); ar.position.set(-0.2, 1.4, 0); g.add(ar);
    return { pose: 1.0, update: t => { const s = cycle(t, 3.4); const k = Math.min(1, s / 2.2); const x = lerp(-1.9, 0.43, E.inout(k)); let sc = 1; if (s < 0.3) sc = Math.max(0.001, s / 0.3); ball.position.set(x, 0.3, 0.05); ball.rotation.z = -x * 2.5; ball.scale.setScalar(sc); ar.position.x = -0.2 + Math.sin(t * 4) * 0.08; } }; };
  R.taht = g => { g.add(P.table()); const ball = P.ball(); g.add(ball); return { update: t => { ball.position.set(Math.sin(t * 1.3) * 0.35, 0.3, 0); ball.rotation.z = -Math.sin(t * 1.3) * 1.2; } }; };
  R.maa = g => { const a = P.ball(0.28), b = P.ball(0.28, [0x7E57C2, 0xFFFFFF, 0xFFD54F, 0xF06292, 0x26A69A, 0xFFFFFF]); g.add(a, b); const h = W.icon('heart', '#E53950', 0.42); g.add(h); g.add(P.ring(1.3, 0xF06292));
    return { update: t => { const ang = t * 0.9; [a, b].forEach((o, i) => { const q = ang + i * 0.62; o.position.set(Math.cos(q) * 0.8, 0.28, Math.sin(q) * 0.8); o.rotation.x = t * 3; }); const m = ang + 0.31; h.position.set(Math.cos(m) * 0.8, 0.95 + Math.sin(t * 3) * 0.05, Math.sin(m) * 0.8); } }; };
  R.fawq = g => { const b = P.box(0x7CB342, false, 0xFFFFFF); g.add(b); const ball = P.ball(); g.add(ball); g.add(W.sparkles(14, [1.4, 0.6, 1.4], 0xFFFFFF, 0.12, 1.1)); return { update: t => { ball.position.set(0, ON_TOP + 0.95 + Math.sin(t * 1.8) * 0.12, 0); ball.rotation.y = t * 0.8; } }; };
  const arrowDown = (g, y, color, z = 0) => { const a = P.arrow(color, 0.55); a.position.set(0, y, z); g.add(a); return t => { a.position.y = y + Math.abs(Math.sin(t * 3)) * 0.18; }; };
  R.ana = g => { const f = P.figure('boy'); f.position.z = 0.3; g.add(f); const r = P.ring(0.75); r.position.z = 0.3; g.add(r); const ab = arrowDown(g, 1.75, 0xEF9F27, 0.3); g.add(W.sparkles(16, [1.6, 1.6, 1], 0xFFE7A0, 0.13, 0.4)); return { update: t => { ab(t); f.rotation.y = Math.sin(t * 0.8) * 0.2; } }; };
  R.anta = g => { const a = P.figure('boy', 0x26A69A); a.position.set(-1.05, 0, 0.1); a.rotation.y = PI / 2 - 0.3; const b = P.figure('boy', 0x1E88E5); b.position.set(1.05, 0, 0.1); b.rotation.y = -0.5; g.add(a, b);
    const r = P.ring(0.7); r.position.set(1.05, 0, 0.1); g.add(r); const ar = P.arrow(0xEF9F27, 0.75); ar.rotation.z = PI / 2; g.add(ar); return { update: t => { ar.position.set(0.55 + Math.sin(t * 3) * 0.08, 0.95, 0.15); } }; };
  R.nahnu = g => { [['boy', -0.8, 0x26A69A], ['girl', 0, 0xF06292], ['boy', 0.8, 0x1E88E5]].forEach(q => { const f = P.figure(q[0], q[2]); f.position.set(q[1], 0, 0.1); g.add(f); }); g.add(P.ring(1.45)); const h = W.icon('heart', '#E53950', 0.5); g.add(h); return { update: t => { h.position.set(0, 1.85 + Math.sin(t * 2) * 0.08, 0.1); } }; };
  R.huwa = g => { const f = P.figure('boy'); g.add(f, P.ring(0.75, 0x64B5F6)); return { update: t => { f.rotation.y = Math.sin(t * 0.7) * 0.4; } }; };
  R.hiya = g => { const f = P.figure('girl'); g.add(f, P.ring(0.75, 0xF06292)); return { update: t => { f.rotation.y = Math.sin(t * 0.7) * 0.4; } }; };
  R.hum = g => { const fs = [['boy', -0.9, 0x26A69A], ['girl', 0, 0xF06292], ['boy', 0.9, 0x1E88E5]].map(q => { const f = P.figure(q[0], q[2]); f.position.set(q[1], 0, -0.9); f.scale.setScalar(0.85); g.add(f); return f; }); const r = P.ring(1.55, 0xB39DDB); r.position.z = -0.9; g.add(r); return { update: t => fs.forEach((f, i) => f.rotation.y = Math.sin(t * 0.8 + i) * 0.3) }; };
  // ----- pronoun scenes: who is meant gets a glowing ring; attached pronouns also show a book that belongs to them -----
  const PCOL = { boy: [0x1E88E5, 0x26A69A, 0x5C6BC0], girl: [0xF06292, 0xAB47BC, 0xFF8A65] };
  const pron = (who, mode, own) => g => {
    const n = who.length, far = mode === 'far', talk = mode === 'talk', self = mode === 'self';
    const gx = talk ? 0.45 : 0, gz = far ? -0.8 : 0.1, sc = far ? 0.85 : 1, gap = 0.78 * sc;
    const cnt = { boy: 0, girl: 0 }; const fs = who.map((k, i) => { const f = P.figure(k, PCOL[k][cnt[k]++ % 3]); f.scale.setScalar(sc); f.position.set(gx + (i - (n - 1) / 2) * gap, 0, gz + (n > 2 && i === 1 ? -0.25 : 0)); if (talk) f.rotation.y = -0.45; g.add(f); return f; });
    const ring = P.ring(0.45 + n * 0.32, far ? 0xB39DDB : 0xFFC93C); ring.position.set(gx, 0, gz); g.add(ring);
    let sp = null, ar = null, ab = null;
    if (talk) { sp = P.figure('boy', 0x26A69A); sp.position.set(-1.35, 0, 0.35); sp.rotation.y = PI / 2 - 0.25; g.add(sp); ar = P.arrow(0xEF9F27, 0.7); ar.rotation.z = PI / 2; g.add(ar); }
    if (self) ab = arrowDown(g, 1.8, 0xEF9F27, gz);
    let bk = null, lab = null;
    if (own) { bk = P.book([0xEF9F27, 0x1E88E5, 0x43A047][own.length % 3]); bk.scale.setScalar(0.42); bk.position.set(gx, 0.05, gz + 0.62); bk.rotation.y = 0.3; g.add(bk);
      lab = W.label(own, { h: 0.5, border: '#7F77DD', color: '#26215C' }); lab.position.set(gx, (far ? 1.55 : 1.75) + 0.1, gz + 0.2); g.add(lab); }
    return { update: t => { fs.forEach((f, i) => { f.rotation.y = (talk ? -0.45 : 0) + Math.sin(t * 0.8 + i) * 0.22; }); if (ar) ar.position.set(-0.75 + Math.sin(t * 3) * 0.08, 0.95, 0.3); if (ab) ab(t); if (lab) lab.position.y = (far ? 1.65 : 1.85) + Math.sin(t * 1.6) * 0.04; } };
  };
  Object.assign(R, {
    huma: pron(['boy', 'girl'], 'far'), hunna: pron(['girl', 'girl', 'girl'], 'far'),
    antuma: pron(['boy', 'girl'], 'talk'), antum: pron(['boy', 'girl', 'boy'], 'talk'), anti: pron(['girl'], 'talk'), antunna: pron(['girl', 'girl', 'girl'], 'talk'),
    c_hu: pron(['boy'], 'far', 'كِتَابُهٗ'), c_huma: pron(['boy', 'girl'], 'far', 'كِتَابُهُمَا'), c_hum: pron(['boy', 'girl', 'boy'], 'far', 'كِتَابُهُمْ'), c_ha: pron(['girl'], 'far', 'كِتَابُهَا'), c_huma_f: pron(['girl', 'girl'], 'far', 'كِتَابُهُمَا'), c_kuma_f: pron(['girl', 'girl'], 'talk', 'كِتَابُكُمَا'), c_hunna: pron(['girl', 'girl', 'girl'], 'far', 'كِتَابُهُنَّ'),
    c_ka: pron(['boy'], 'talk', 'كِتَابُكَ'), c_kuma: pron(['boy', 'girl'], 'talk', 'كِتَابُكُمَا'), c_kum: pron(['boy', 'girl', 'boy'], 'talk', 'كِتَابُكُمْ'), c_ki: pron(['girl'], 'talk', 'كِتَابُكِ'), c_kunna: pron(['girl', 'girl', 'girl'], 'talk', 'كِتَابُكُنَّ'),
    c_ya: pron(['boy'], 'self', 'كِتَابِیْ'), c_na: pron(['boy', 'girl', 'boy'], 'self', 'كِتَابُنَا')
  });
  R.hadha = g => { g.add(mesh(new T.CylinderGeometry(0.45, 0.55, 0.5, 24), M(0xFFCA28, { f: false }), 0, 0.25, 0.7)); const bk = P.book(0x1E88E5); bk.position.set(0, 0.52, 0.7); bk.rotation.x = 0.35; g.add(bk); const r = P.ring(0.85); r.position.z = 0.7; g.add(r); const ab = arrowDown(g, 1.25, 0xEF9F27, 0.7); return { update: t => { ab(t); bk.rotation.y = Math.sin(t * 0.6) * 0.25; } }; };
  R.hadhihi = g => { const tr = P.tree(1, 0xE53935); tr.position.z = 0.4; g.add(tr); const r = P.ring(0.95, 0xF06292); r.position.z = 0.4; g.add(r); return { update: t => { tr.userData.crown.rotation.z = Math.sin(t * 1.2) * 0.04; } }; };
  R.dhalika = (g, c = {}) => { const m = P.crescent(0xFFD54F, c.thumb ? 0.45 : 1.2); const far = c.thumb ? V(0.6, 1.7, -2.5) : V(1.4, 2.6, -12); m.position.copy(far); g.add(m);
    const ar = P.arrow(0xD4537E, 0.6); ar.position.set(-0.5, 1.0, 0.3); ar.lookAt(far); ar.rotateX(-PI / 2); g.add(ar); return { night: true, update: t => { m.rotation.y = Math.sin(t * 0.5) * 0.3; } }; };
  R.tilka = (g, c = {}) => { const st = P.staff(); const far = c.thumb ? V(0.55, 0, -2.2) : V(1.3, 0, -4.5); st.position.copy(far); st.scale.set(c.thumb ? 1.4 : 2.6, c.thumb ? 0.9 : 1.5, c.thumb ? 1.4 : 2.6); st.rotation.z = -0.12; g.add(st);
    const r = P.ring(0.5, 0xD4537E); r.position.set(far.x, 0.02, far.z); g.add(r);
    const ar = P.arrow(0xD4537E, 0.6); ar.position.set(-0.5, 1.0, 0.3); ar.lookAt(V(far.x, 1.6, far.z)); ar.rotateX(-PI / 2); g.add(ar); return { update: t => { st.rotation.z = -0.12 + Math.sin(t * 0.8) * 0.04; } }; };
  R.haulai = g => { [['boy', -0.75, 0x26A69A], ['girl', 0, 0xF06292], ['boy', 0.75, 0xFB8C00]].forEach(q => { const f = P.figure(q[0], q[2]); f.position.set(q[1], 0, 0.6); g.add(f); }); const r = P.ring(1.4, 0xD4537E); r.position.z = 0.6; g.add(r); return {}; };
  R.huna = g => { const f = P.flag(0xE53935); f.position.z = 0.8; g.add(f); const r = P.ring(0.7); r.position.z = 0.8; g.add(r); return { update: t => { f.userData.cloth.rotation.y = Math.sin(t * 3) * 0.25; } }; };
  R.hunalika = (g, c = {}) => { const far = c.thumb ? V(1.3, 0, -2.6) : V(3.2, 0, -9); const f = P.flag(0x1E88E5); f.position.copy(far); f.scale.setScalar(c.thumb ? 0.6 : 1.4); g.add(f); const fr = P.ring(c.thumb ? 0.4 : 0.9, 0x64B5F6); fr.position.copy(far); g.add(fr);
    const dm = M(0xFFD54F, { e: 0xFFD54F, ei: 0.4 }); for (let i = 0; i < 9; i++) { const k = i / 9; g.add(mesh(new T.SphereGeometry(0.07, 8, 6), dm, lerp(0, far.x * 0.85, k), 0.05, lerp(1.2, far.z * 0.85, k))); }
    return { update: t => { f.userData.cloth.rotation.y = Math.sin(t * 3) * 0.25; } }; };
  R.ayna = g => { const cups = [-0.95, 0, 0.95].map((x, i) => { const c = P.cupU([0x7E57C2, 0xF06292, 0x26A69A][i]); c.position.x = x; g.add(c); return c; }); const ball = P.ball(0.22); ball.position.set(0, 0.22, 0); g.add(ball); const q = W.icon('q', '#1E88E5', 0.6); g.add(q);
    return { pose: 1.6, update: t => { const s = cycle(t, 3.6); let y = 0; if (s > 1 && s < 1.5) y = E.out((s - 1) / 0.5) * 0.9; else if (s >= 1.5 && s < 2.4) y = 0.9; else if (s >= 2.4 && s < 2.9) y = (1 - E.bounce((s - 2.4) / 0.5)) * 0.9; cups[1].position.y = y; q.position.set(0, 1.7 + Math.sin(t * 2.5) * 0.08, 0); } }; };
  R.man = g => { const a = P.arch(0xC7A27A); a.position.z = -0.2; g.add(a); const f = P.figure('boy'); f.traverse(o => { if (o.material) o.material = M(0x3B3A5A); }); f.position.set(0.25, 0, -0.7); g.add(f); const q = W.icon('q', '#BA7517', 0.6); g.add(q); return { update: t => { q.position.set(0, 2.55 + Math.sin(t * 2.5) * 0.08, 0); f.position.x = 0.25 + Math.sin(t * 0.8) * 0.15; } }; };
  R.ma = g => { const b = P.box(0xFFCA28, false, 0xD4537E); g.add(b); const q = W.icon('q', '#D85A30', 0.6); g.add(q); return { update: t => { const s = cycle(t, 2); const k = s < 0.4 ? Math.sin(s / 0.4 * PI) : 0; b.userData.lid.position.y = 0.8 + k * 0.12; b.userData.lid.rotation.z = k * 0.12; b.rotation.y = Math.sin(t) * 0.25; q.position.set(0, 1.75 + Math.sin(t * 2.5) * 0.08, 0); } }; };
  R.kayfa = g => { const sd = P.seed(), sp = P.sprout(), fl = P.flower(0xF06292, 0.9); g.add(sd, sp, fl); const qi = W.icon('q', '#BA7517', 0.55); g.add(qi);
    return { pose: 2.6, update: t => { const s = cycle(t, 4.2); sd.scale.setScalar(s < 1.2 ? 1 : 0.001); sp.scale.setScalar(s >= 1 && s < 2 ? Math.min(1, (s - 1) / 0.5) : 0.001); fl.scale.setScalar(s >= 2 ? 0.9 * Math.min(1, E.back(Math.min(1, (s - 2) / 0.8))) : 0.001); qi.position.set(0.9, 1.5 + Math.sin(t * 2.5) * 0.08, 0); } }; };
  R.wa = g => { const ap = P.apple(); ap.scale.setScalar(0.8); ap.position.x = -0.95; g.add(ap); const bl = P.ball(); bl.position.x = 0.95; g.add(bl); const p = W.icon('plus', '#534AB7', 0.5); p.position.set(0, 0.55, 0.2); g.add(p);
    return { update: t => { ap.position.y = Math.abs(Math.sin(t * 2.2)) * 0.25; bl.position.y = 0.3 + Math.abs(Math.sin(t * 2.2 + 1.5)) * 0.25; } }; };
  R.thumma = g => { const sd = P.seed(), sp = P.sprout(), fl = P.flower(0xFFD54F, 0.75); sd.position.x = -1.3; fl.position.x = 1.3; g.add(sd, sp, fl); const a1 = W.icon('arrowR', '#534AB7', 0.36), a2 = W.icon('arrowR', '#534AB7', 0.36); a1.position.set(-0.65, 0.35, 0.2); a2.position.set(0.65, 0.35, 0.2); g.add(a1, a2);
    return { pose: 3.2, update: t => { const s = cycle(t, 4.4); const k1 = Math.min(1, Math.max(0, (s - 0.9) / 0.4)), k2 = Math.min(1, Math.max(0, (s - 1.9) / 0.5)); sp.scale.setScalar(Math.max(0.001, E.back(k1))); fl.scale.setScalar(Math.max(0.001, 0.75 * E.back(k2))); a1.material.opacity = k1; a2.material.opacity = k2; } }; };
  R.la = g => { const b = P.ball(0.34); b.position.y = 0.34; g.add(b); const x = W.icon('x', '#E53935', 0.6); g.add(x); return { update: t => { const s = cycle(t, 2); b.rotation.y = s < 0.8 ? Math.sin(s / 0.8 * PI * 4) * 0.5 : 0; x.position.set(0, 1.25 + Math.sin(t * 2.5) * 0.05, 0); const k = 0.6 * (1 + 0.06 * Math.sin(t * 5)); x.scale.set(k, k, 1); } }; };
  R.naam = g => { const b = P.ball(0.34); b.position.y = 0.34; g.add(b); const c = W.icon('check', '#2E7D32', 0.65); g.add(c); g.add(W.sparkles(18, [1.6, 1.2, 1], 0xC5E1A5, 0.14, 0.8)); return { update: t => { const s = cycle(t, 1.6); b.rotation.x = s < 0.6 ? Math.sin(s / 0.6 * PI * 2) * 0.4 : 0; c.position.set(0, 1.3 + Math.abs(Math.sin(t * 2.6)) * 0.2, 0); } }; };
  // ----- Everyday phrases (world talk): small 3D scenes, figures without faces, nothing grows or shrinks -----
  const pairTalk = (g, ca = 0x26A69A, cb = 0x1E88E5, kb = 'boy') => { const a = P.figure('boy', ca); a.position.set(-0.85, 0, 0.1); a.rotation.y = PI / 2 - 0.4; const b = P.figure(kb, cb); b.position.set(0.85, 0, 0.1); b.rotation.y = -PI / 2 + 0.4; g.add(a, b); return [a, b]; };
  const glide = (o, x0, x1, y, t, per = 2.4, off = 0) => { const k = cycle(t + off, per) / per; o.position.set(lerp(x0, x1, k), y + Math.sin(k * PI) * 0.18, 0.15); o.material.opacity = Math.min(1, Math.sin(k * PI) * 2.2); };
  R.t_salam = g => { pairTalk(g); const h = W.icon('heart', '#E53950', 0.42); h.material.transparent = true; g.add(h); g.add(W.sparkles(14, [1.8, 1.0, 1], 0xFFE7A0, 0.13, 1.2));
    return { pose: 1.2, update: t => glide(h, -0.5, 0.5, 1.55, t) }; };
  R.t_wasalam = g => { pairTalk(g, 0x1E88E5, 0x26A69A); const h1 = W.icon('heart', '#E53950', 0.38), h2 = W.icon('heart', '#F06292', 0.38); [h1, h2].forEach(h => { h.material.transparent = true; g.add(h); });
    return { pose: 0.6, update: t => { glide(h1, -0.5, 0.5, 1.75, t, 2.4); glide(h2, 0.5, -0.5, 1.3, t, 2.4, 1.2); } }; };
  R.t_sabah = g => { const hs = P.cottage(); hs.position.set(0.35, 0, 0); hs.rotation.y = -0.25; g.add(hs); const s = P.sun(0.55); g.add(s); g.add(W.sparkles(16, [2.4, 1.2, 1], 0xFFE7A0, 0.13, 1.6));
    return { update: t => { s.position.set(-1.05, 2.15 + Math.sin(t * 0.9) * 0.07, -0.6); s.rotation.z = t * 0.2; } }; };
  R.t_masa = g => { const hs = P.cottage(); hs.position.set(-0.3, 0, 0); hs.rotation.y = 0.25; g.add(hs); const s = P.sun(0.5); s.traverse(o => { if (o.material) { o.material = o.material.clone(); if (o.material.color) o.material.color.set(0xFF8A3D); if (o.material.emissive) o.material.emissive.set(0xFF5A1F); } }); s.position.set(1.05, 0.55, -0.9); g.add(s); const st = P.star(0xFFE082, 0.16); g.add(st);
    return { update: t => { st.position.set(-1.25, 2.3 + Math.sin(t * 1.4) * 0.05, -0.4); st.rotation.y = t * 0.8; s.position.y = 0.55 + Math.sin(t * 0.7) * 0.04; } }; };
  // 7 Dec, the parent: "make some opacity low, the bed with moon is not looking good", then "I said the background make some blur":
  // the bed and moon stay solid; the night masjid picture behind them is blurred and dimmed (haze: BG class `hazy`).
  R.t_layla = g => { const b = P.bed(); b.rotation.y = 0.5; g.add(b); const m = P.crescent(0xFFD54F, 0.55); g.add(m); const st = [P.star(0xFFF3C0, 0.12), P.star(0xFFF3C0, 0.09)]; st[0].position.set(-1.0, 2.0, -0.3); st[1].position.set(0.2, 2.45, -0.5); g.add(...st);
    return { night: true, haze: true, update: t => { m.position.set(0.95, 2.05 + Math.sin(t * 1.1) * 0.06, -0.3); m.rotation.y = Math.sin(t * 0.5) * 0.3; st.forEach((s, i) => s.rotation.y = t * (0.7 + i * 0.3)); } }; };
  R.t_ahlan = g => { const d = P.door(); d.scale.setScalar(0.85); g.add(d); [[-1.25, 0xF06292], [1.25, 0xFFD54F], [-1.55, 0xAB47BC], [1.55, 0xF06292]].forEach((q, i) => { const f = P.flower(q[1], i < 2 ? 0.6 : 0.45); f.position.set(q[0], 0, 0.35); g.add(f); }); g.add(W.sparkles(18, [2.2, 1.8, 0.8], 0xFFE7A0, 0.13, 1.0)); return {}; };
  const qFig = (g, kind, col, icon, color) => { const f = P.figure(kind, col); f.position.z = 0.2; g.add(f); const q = typeof icon === 'string' ? W.icon(icon, color, 0.55) : icon; g.add(q); return { f, q }; };
  R.t_kayfa = g => { const { f, q } = qFig(g, 'boy', 0x26A69A, 'q', '#BA7517'); return { update: t => { q.position.set(0.75, 1.75 + Math.sin(t * 2.5) * 0.08, 0.2); f.rotation.y = Math.sin(t * 0.8) * 0.25; } }; };
  R.t_bikhayr = g => { const { f, q } = qFig(g, 'boy', 0x1E88E5, 'check', '#2E7D32'); g.add(W.sparkles(16, [1.6, 1.6, 1], 0xC5E1A5, 0.13, 0.6)); return { update: t => { q.position.set(0.75, 1.75 + Math.abs(Math.sin(t * 2.4)) * 0.15, 0.2); f.rotation.y = Math.sin(t * 0.8) * 0.25; } }; };
  R.t_ismuka = g => { const lb = W.label('اِسْمٌ ؟', { h: 0.5, border: '#00A08A', color: '#003D33' }); const { f, q } = qFig(g, 'girl', 0xAB47BC, lb); return { update: t => { q.position.set(0, 2.05 + Math.sin(t * 2) * 0.06, 0.2); f.rotation.y = Math.sin(t * 0.8) * 0.25; } }; };
  R.t_shukran = g => { const [a, b] = pairTalk(g, 0x26A69A, 0xF06292, 'girl'); const bx = P.box(0x1E88E5, false, 0xFFD54F); bx.scale.setScalar(0.32); g.add(bx); const h = W.icon('heart', '#E53950', 0.36); g.add(h);
    return { update: t => { bx.position.set(0, 0.62 + Math.sin(t * 1.6) * 0.05, 0.35); bx.rotation.y = Math.sin(t * 0.8) * 0.4; h.position.set(0.85, 1.85 + Math.sin(t * 2) * 0.07, 0.1); } }; };
  R.t_afwan = g => { const s = stand(g, P.hand(), { anim: 'turn', fit: 1.6 }); const h = W.icon('heart', '#F06292', 0.45); g.add(h); g.add(W.sparkles(12, [1.4, 1.2, 1], 0xFFC9D9, 0.12, 0.9)); return { update: t => { s.update(t); h.position.set(0.8, 1.7 + Math.sin(t * 2) * 0.08, 0.1); } }; };
  R.t_fadlak = g => { const m = P.mug(); m.position.set(0.55, 0, 0.2); g.add(m); const hd = P.hand(); hd.scale.setScalar(0.75); hd.position.set(-0.6, 0, 0); hd.rotation.z = -0.35; g.add(hd); const h = W.icon('heart', '#F06292', 0.34); g.add(h);
    return { update: t => { hd.rotation.z = -0.35 + Math.sin(t * 1.5) * 0.06; h.position.set(0, 1.75 + Math.sin(t * 2) * 0.07, 0.2); } }; };
  R.t_jazak = g => { const hs = [-0.42, 0.42].map((x, i) => { const hd = P.hand(); hd.scale.set(i ? -0.8 : 0.8, 0.8, 0.8); hd.position.set(x, 0, 0); hd.rotation.z = i ? -0.18 : 0.18; hd.rotation.x = -0.25; g.add(hd); return hd; }); g.add(W.sparkles(22, [1.8, 1.6, 1], 0xFFE7A0, 0.14, 1.4)); const st = P.star(0xFFD54F, 0.2); g.add(st);
    return { update: t => { st.position.set(0, 2.15 + Math.sin(t * 1.6) * 0.07, 0); st.rotation.y = t * 0.9; } }; };
  R.t_asif = g => { const m = P.mug(); m.rotation.z = PI / 2 - 0.15; m.position.set(-0.25, 0.34, 0); g.add(m); const pd = mesh(new T.CircleGeometry(0.55, 28).rotateX(-PI / 2), M(0x4FC3F7, { r: 0.1 }), 0.55, 0.02, 0.15, false); pd.scale.set(1.3, 1, 0.8); g.add(pd);
    const h = W.icon('heart', '#E53950', 0.38); g.add(h); return { update: t => { h.position.set(0, 1.45 + Math.sin(t * 2) * 0.07, 0.1); } }; };
  R.t_maasalama = g => { const hs = P.cottage(); hs.position.set(-0.9, 0, -0.4); hs.rotation.y = 0.35; hs.scale.setScalar(0.8); g.add(hs); const f = P.figure('boy', 0x1E88E5); f.rotation.y = PI / 2; g.add(f); const ar = W.icon('arrowR', '#00A08A', 0.42); g.add(ar);
    return { update: t => { f.position.set(0.75 + Math.sin(t * 0.8) * 0.12, 0, 0.35); ar.position.set(0.75 + Math.sin(t * 3) * 0.08, 1.9, 0.35); } }; };
  R.t_insha = g => { const c = P.clock(); c.position.set(0, 1.25, 0); c.scale.setScalar(0.85); g.add(c); g.add(mesh(new T.CylinderGeometry(0.08, 0.1, 0.5, 10), M(0x6D4C41), 0, 0.25, 0)); const s = P.sun(0.32); g.add(s); g.add(W.sparkles(14, [1.8, 1.6, 1], 0xFFE7A0, 0.12, 1.2)); const [hh, mm] = c.userData.hands;
    return { update: t => { mm.rotation.z = -t * 0.8; hh.rotation.z = -t * 0.07; s.position.set(1.1, 2.1 + Math.sin(t * 1.2) * 0.06, -0.2); } }; };
  R.t_masha = g => { const tr = P.tree(0.75, 0, 1); tr.position.set(0, 0, -0.5); g.add(tr); [[-1.0, 0xF06292, 0.55], [-0.45, 0xFFD54F, 0.45], [0.5, 0xAB47BC, 0.5], [1.05, 0xF06292, 0.6]].forEach(q => { const f = P.flower(q[1], q[2]); f.position.set(q[0], 0, 0.45); g.add(f); }); g.add(W.sparkles(22, [2.4, 1.8, 1.2], 0xFFE7A0, 0.13, 1.2));
    return { update: t => { if (tr.userData.crown) tr.userData.crown.rotation.z = Math.sin(t * 1.2) * 0.03; } }; };

  // sky
  R.shams = simple(() => { const s = P.sun(0.8); s.position.y = 1.3; return s; }, { anim: 'bob', extra: (s, t) => s.holder.children[0].userData.rays.rotation.z = t * 0.4, fit: 2.4 });
  R.qamar = g => { const m = P.crescent(0xFFD54F, 0.65); m.position.y = 1.6; g.add(m); const st = [0, 1, 2, 3, 4, 5].map(() => { const s = P.star(0xFFE7A0, 0.13); g.add(s); return s; });
    return { night: true, update: t => { m.rotation.y = Math.sin(t * 0.6) * 0.35; st.forEach((s, i) => { const a = i / 6 * PI * 2 + t * 0.3; s.position.set(Math.cos(a) * 1.4, 1.6 + Math.sin(a * 2) * 0.5, Math.sin(a) * 0.6); s.rotation.z = t; }); } }; };
  R.najm = g => { const s = P.star(0xFFD54F, 0.7); s.position.y = 1.5; g.add(s, W.glow(0xFFE9A8, 3, 0.4)); g.children[1].position.y = 1.5; const sm = [0, 1, 2, 3, 4, 5, 6].map(i => { const k = P.star(0xFFF59D, 0.12); g.add(k); return k; });
    return { night: true, update: t => { s.rotation.y = Math.sin(t * 0.8) * 0.5; sm.forEach((k, i) => { const a = i / 7 * PI * 2 + t * 0.2; k.position.set(Math.cos(a) * 1.6, 1.5 + Math.sin(a * 3 + t) * 0.6, Math.sin(a) * 0.6 - 0.5); k.rotation.z = t * 2; }); } }; };
  R.samaa = g => { const cs = [[-1.2, 1.6, 0], [0.9, 2.1, -0.4], [0.1, 2.7, -0.8], [1.6, 1.3, 0.2], [-1.7, 2.5, -0.6]].map(q => { const c = P.cloud(rr(0.45, 0.7)); c.position.set(q[0], q[1], q[2]); g.add(c); return c; }); const s = P.sun(0.35); s.position.set(-0.6, 3.1, -1.2); g.add(s);
    return { view: { p: [0, 1.0, 5.4], l: [0, 1.9, 0] }, update: t => cs.forEach((c, i) => { c.position.x += Math.sin(t * 0.4 + i) * 0.002; }) }; };
  R.sahab = simple(() => { const c = P.cloud(1.3); c.position.y = 1.6; return c; }, { anim: 'bob', fit: 2.8, shadow: false });
  R.matar = simple(() => P.raincloud(), { anim: 'none', fit: 2.6 });
  R.rih = g => { const w = P.wind(); g.add(w); const tr = P.tree(0.8); tr.position.set(1.0, 0, -0.6); g.add(tr); const lv = w.userData.leaves;
    return { update: t => { lv.forEach((l, i) => { const k = cycle(t * 0.6 + i / lv.length, 1); l.position.set(-1.6 + k * 3.4, 0.9 + Math.sin(k * 8 + i) * 0.5 + i * 0.12, Math.cos(k * 6 + i) * 0.4); l.rotation.set(t * 3 + i, t * 2, t); }); tr.userData.crown.rotation.z = -0.12 + Math.sin(t * 4) * 0.05; w.children.forEach((c, i) => c.rotation.x = t * (0.6 + i * 0.2)); } }; };
  R.nur = g => { g.add(mesh(new T.CylinderGeometry(0.42, 0.52, 0.4, 8), M(0x8A5A2E), 0, 0.2, 0)); const l = P.lantern(); l.position.y = 0.4; g.add(l); const rs = P.rays(0xFFE7A0, 5, 4); rs.position.y = 0.4; g.add(rs); g.add(W.sparkles(30, [3, 2.5, 2], 0xFFE7A0, 0.15, 0.3));
    return { night: true, update: t => { l.userData.glow.material.opacity = 0.6 + 0.2 * Math.sin(t * 3); } }; };
  R.fajr = g => { const s = P.sun(0.9); s.position.set(0, 0.35, -2); g.add(s); for (let i = 0; i < 3; i++) { const c = P.cloud(0.5); c.position.set(-1.5 + i * 1.5, 1.6 + (i % 2) * 0.4, -1.5); g.add(c); } return { sky: 'dawn', update: t => { s.position.y = 0.3 + Math.sin(t * 0.3) * 0.1; s.userData.rays.rotation.z = t * 0.2; } }; };
  R.nahar = g => { const s = P.sun(0.6); s.position.set(0.8, 2.4, -0.6); g.add(s); const h = P.cottage(); h.scale.setScalar(0.75); h.position.set(-0.5, 0, 0); g.add(h); const tr = P.tree(0.7); tr.position.set(0.9, 0, 0.3); g.add(tr); return { sky: 'day', update: t => { s.userData.rays.rotation.z = t * 0.4; } }; };
  R.layl = g => { const m = P.crescent(0xFFD54F, 0.4); m.position.set(0.9, 2.3, -0.6); g.add(m); const h = P.cottage(); h.scale.setScalar(0.75); h.position.set(-0.4, 0, 0); h.traverse(o => { if (o.material && o.material.color && o.material.color.b > 0.5 && o.material.emissive) { o.material.emissive.set(0xFFC860); o.material.emissiveIntensity = 1.2; } }); g.add(h);
    const st = [0, 1, 2, 3, 4].map(i => { const s = P.star(0xFFF59D, 0.1); s.position.set(-1.4 + i * 0.6, 2.4 + (i % 2) * 0.4, -0.8); g.add(s); return s; }); return { night: true, update: t => st.forEach((s, i) => s.rotation.z = t + i) }; };
  // earth & water
  R.ard = g => { const gl = P.globe(0.85); gl.position.y = 1.35; g.add(gl); g.add(P.ring(1.0, 0x4DB6AC)); return { update: t => { gl.rotation.y = t * 0.5; gl.rotation.z = 0.35; } }; };
  R.jabal = simple(() => P.mountain(2.4, 1.6, 0x8D9AA3, true), { anim: 'none', fit: 3.2 });
  R.hajar = simple(() => P.stone(), { anim: 'turn', fit: 2.4 });
  R.water = g => { const w = P.pool(1.25); w.position.y = 0.04; g.add(w); for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; g.add(mesh(W.jitter(new T.DodecahedronGeometry(0.16, 0), 0.05), M(0xB0ABA2), Math.cos(a) * 1.35, 0.08, Math.sin(a) * 1.35)); }
    const drop = mesh(new T.SphereGeometry(0.11, 14, 12), M(0x4FC3F7, { f: false, r: 0.15, e: 0x0B4A8C, ei: 0.3 }), 0, 2, 0); drop.scale.set(1, 1.35, 1); g.add(drop);
    const rp = new T.Mesh(new T.RingGeometry(0.1, 0.16, 32), B(0xFFFFFF, { o: 0.8, side: T.DoubleSide })); rp.rotation.x = -PI / 2; rp.position.y = 0.1; g.add(rp);
    return { pose: 0.5, update: t => { const s = cycle(t, 1.8); if (s < 0.7) { drop.visible = true; drop.position.y = lerp(2.0, 0.08, E.in(s / 0.7)); rp.visible = false; } else { drop.visible = false; rp.visible = true; const k = (s - 0.7) / 1.1; rp.scale.setScalar(1 + k * 6); rp.material.opacity = 0.8 * (1 - k); } } }; };
  R.bahr = g => { const w = P.water(4.4, 2.6, 40, { amp: 0.07, deep: 0x0D47A1, shallow: 0x29B6F6 }); w.position.set(0, 0.06, -0.2); g.add(w); const b = P.sailboat(); b.scale.setScalar(0.5); g.add(b); return { update: t => { b.position.set(Math.sin(t * 0.3) * 0.8, 0.12 + Math.sin(t * 1.4) * 0.05, -0.2); b.rotation.z = Math.sin(t * 1.2) * 0.06; } }; };
  R.nahr = g => { const r = P.river([[-2.6, -0.8], [-1, 0.3], [0.8, -0.4], [2.6, 0.5]], 1.0); r.position.y = 0.07; g.add(r); [[-1.6, 0.6], [0.2, 0.75], [1.4, -0.9], [-0.4, -0.8]].forEach(q => { const k = P.rock(0.18, 0xB0ABA2); k.position.set(q[0], 0.1, q[1]); g.add(k); }); const f = P.flower(0xFFD54F, 0.5); f.position.set(1.6, 0, 0.8); g.add(f); return {}; };
  R.nar = g => { const c = P.campfire(); g.add(c); return { update: t => c.userData.flick(t) }; };
  // plants
  R.shajara = g => { const tr = P.tree(1.35, 0xFB8C00); g.add(tr); g.add(W.blob(1.2)); return { view: { p: [0, 2.6, 7.4], l: [0, 1.5, 0] }, update: t => { tr.userData.crown.rotation.z = Math.sin(t * 1.1) * 0.05; } }; };
  R.zahra = g => { const f = P.flower(0xF06292, 2.0); g.add(f); [[-0.9, 0.3, 0xFFD54F], [0.9, 0.2, 0xBA68C8], [-0.5, 0.8, 0xFFFFFF], [0.6, 0.8, 0xFF8A65]].forEach(q => { const s = P.flower(q[2], 0.8); s.position.set(q[0], 0, q[1]); g.add(s); }); return { update: t => { f.userData.head.rotation.z = Math.sin(t * 1.2) * 0.1; } }; };
  R.waraqa = simple(() => P.leaf(), { anim: 'bob', fit: 2.3, y: 0.4 });
  R.nakhla = g => { const p = P.palm(1.35); g.add(p); g.add(W.blob(1)); return { view: { p: [0, 2.6, 7.6], l: [0, 1.7, 0] } }; };
  // fruits
  R.tuffaha = simple(() => P.apple(), { anim: 'turn', fit: 1.6 });
  R.mawz = simple(() => P.banana(), { anim: 'turn', fit: 2.2 });
  R.inab = simple(() => P.grapes(), { anim: 'turn', fit: 1.6 });
  R.rumman = simple(() => P.pomegranate(), { anim: 'turn', fit: 2.2 });
  R.tin = simple(() => P.fig(), { anim: 'turn', fit: 1.9 });
  R.zaytun = simple(() => P.olive(), { anim: 'turn', fit: 2.6, y: 0.2 });
  R.tamr = simple(() => P.dates(), { anim: 'spin', fit: 2.0 });
  R.burtuqal = simple(() => P.orange(), { anim: 'turn', fit: 1.5 });
  R.bittikh = simple(() => P.watermelon(), { anim: 'turn', fit: 2.6 });
  R.manju = simple(() => P.mango(), { anim: 'turn', fit: 1.8 });
  // animals
  R.fil = simple(() => P.elephant(), { anim: 'breathe', fit: 3.0 });
  R.jamal = simple(() => P.camel(), { anim: 'breathe', fit: 3.0 });
  R.baqara = simple(() => P.cow(), { anim: 'breathe', fit: 3.0 });
  R.ghanam = g => { const a = stand(g, P.sheep(), { anim: 'breathe', fit: 1.9, z: 0.3 }); const b = P.sheep(); b.scale.setScalar(0.7); b.position.set(1.15, 0, -0.7); b.rotation.y = 0.5; g.add(b); return { update: t => a.update(t) }; };
  R.hisan = simple(() => P.horse(), { anim: 'breathe', fit: 3.0 });
  R.asad = simple(() => P.lion(), { anim: 'breathe', fit: 3.0 });
  R.qitta = simple(() => P.cat(), { anim: 'turn', fit: 1.8 });
  R.kalb = g => { const s = stand(g, P.dog(), { anim: 'breathe', fit: 2.6 }); const tail = s.holder.children[0].userData.tail; return { update: t => { s.update(t); if (tail) tail.rotation.x = Math.sin(t * 9) * 0.3; } }; };
  R.tayr = g => { const b = P.bird(); g.add(b); const sh = W.blob(0.6); g.add(sh); const [wl, wr] = b.userData.wings; return { update: t => { b.position.set(Math.sin(t * 0.7) * 0.6, 1.35 + Math.sin(t * 2) * 0.15, 0); b.rotation.y = Math.cos(t * 0.7) * 0.4; b.scale.setScalar(1.5); wl.rotation.x = -0.3 - Math.sin(t * 14) * 0.6; wr.rotation.x = 0.3 + Math.sin(t * 14) * 0.6; sh.position.x = b.position.x; } }; };
  R.samaka = g => { const w = P.pool(1.3); w.position.y = 0.06; g.add(w); const f = P.fish(); g.add(f); return { pose: 0.7, update: t => { const s = cycle(t, 2.4), k = Math.min(1, s / 1.4); f.position.set(lerp(-0.9, 0.9, k), 0.15 + Math.sin(k * PI) * 1.3, 0); f.rotation.z = (0.5 - k) * 1.6; f.visible = s < 1.4; } }; };
  R.hut = g => { const w = P.water(4.6, 3, 40, { amp: 0.06, deep: 0x0D47A1, shallow: 0x29B6F6 }); w.position.set(0, 0.08, -0.3); g.add(w); const h = P.whale(); h.scale.setScalar(0.8); g.add(h); const sp = W.sparkles(20, [0.3, 1.2, 0.3], 0xE1F5FE, 0.18, 0); g.add(sp);
    return { update: t => { h.position.set(0, 0.48 + Math.sin(t * 1.2) * 0.08, -0.3); h.rotation.z = Math.sin(t * 1.2) * 0.05; h.userData.tail.rotation.z = 0.5 + Math.sin(t * 2) * 0.25; sp.position.set(0.55, 0.8, -0.3); } }; };
  R.namla = g => { const a = stand(g, P.ant(), { anim: 'none', fit: 2.2 }); const b = P.ant(0x6D3B22); b.scale.setScalar(0.9); b.position.set(-1.2, 0, 0.8); g.add(b); const c = P.leaf(); c.scale.setScalar(0.25); c.position.set(-1.1, 0.75, 0.8); g.add(c); return { update: t => { a.holder.position.x = Math.sin(t * 0.8) * 0.3; b.position.x = -1.2 + Math.sin(t * 0.8 + 1) * 0.3; } }; };
  R.nahla = g => { const b = P.bee(); g.add(b); const f = P.flower(0xF06292, 1.2); f.position.set(-0.7, 0, 0); g.add(f); const [wl, wr] = b.userData.wings; return { update: t => { b.scale.setScalar(1.3); b.position.set(0.5 + Math.sin(t) * 0.4, 1.5 + Math.sin(t * 2.3) * 0.15, Math.cos(t) * 0.3); b.rotation.y = Math.sin(t) * 0.5 + PI; wl.rotation.x = -Math.sin(t * 40) * 0.5; wr.rotation.x = Math.sin(t * 40) * 0.5; } }; };
  R.ankabut = g => { const w = P.web(1.5); w.position.set(0, 1.7, -1.0); g.add(w); [-1.6, 1.6].forEach(x => g.add(mesh(new T.CylinderGeometry(0.06, 0.07, 3.4, 8), M(0x8D6E63), x, 1.7, -1.05))); const s = stand(g, P.spider(), { anim: 'none', fit: 1.9, z: 0.3 }); return { update: t => { s.holder.position.y = Math.abs(Math.sin(t * 1.5)) * 0.08; } }; };
  R.hudhud = simple(() => P.hoopoe(), { anim: 'turn', fit: 2.0 });
  R.ghurab = simple(() => P.crow(), { anim: 'turn', fit: 2.0 });
  R.salwa = g => { const qs = [[0.1, 0.25, -0.75, 1.25], [-0.95, -0.45, -0.35, 0.95], [0.95, -0.5, -2.5, 1.0]].map(q => { const b = P.quail(); b.position.set(q[0], 0, q[1]); b.rotation.y = q[2]; b.scale.setScalar(q[3]); g.add(b); const sh = W.blob(0.42 * q[3]); sh.position.set(q[0], 0.01, q[1]); g.add(sh); return b; });
    const dg = new T.SphereGeometry(0.035, 8, 6), dm = M(0xFFFBEF, { e: 0xFFF3D0, ei: 0.25 }); for (let i = 0; i < 18; i++) g.add(mesh(dg, dm, rr(-1.5, 1.5), 0.03, rr(-0.9, 0.9)));
    return { update: t => qs.forEach((b, i) => { const k = Math.max(0, Math.sin(t * 2.2 + i * 2.1)); b.rotation.z = -k * k * k * 0.4; const [wl, wr] = b.userData.wings; wl.rotation.x = -0.05 - k * 0.15; wr.rotation.x = 0.05 + k * 0.15; }) }; };
  R.ababil = g => { const bs = []; for (let i = 0; i < 9; i++) { const b = P.bird(i % 3 ? 0x455A64 : 0x37474F, 0xCFD8DC); b.scale.setScalar(i ? 0.62 : 0.8); const pb = P.pebble(); pb.position.set(0.12, -0.3, 0); pb.scale.setScalar(1.3); b.add(pb); g.add(b); bs.push(b); }
    const sh = W.blob(1.5); sh.material.opacity = 0.5; g.add(sh);
    const upd = t => bs.forEach((b, i) => { const a = t * 0.55 + i / 9 * PI * 2, rad = 0.85 + (i % 3) * 0.4; b.position.set(Math.cos(a) * rad, 1.0 + (i % 3) * 0.38 + Math.sin(t * 2 + i) * 0.08, Math.sin(a) * rad * 0.55); b.rotation.y = Math.atan2(-0.55 * Math.cos(a), -Math.sin(a)); const [wl, wr] = b.userData.wings; const f = Math.sin(t * 13 + i); wl.rotation.x = -0.3 - f * 0.6; wr.rotation.x = 0.3 + f * 0.6; });
    upd(0); return { update: upd, view: { p: [0, 2.4, 5.8], l: [0, 1.25, 0] } }; };
  // family & body
  R.ab = simple(() => P.figure('man'), { anim: 'turn', fit: 2.6 });
  R.umm = simple(() => P.figure('woman'), { anim: 'turn', fit: 2.6 });
  R.akh = g => { const a = P.figure('boy', 0x1E88E5), b = P.figure('boy', 0x26A69A); a.position.x = -0.55; b.position.x = 0.55; b.scale.setScalar(0.82); g.add(a, b, P.ring(1.2, 0x64B5F6)); return { update: t => { a.rotation.y = Math.sin(t * 0.7) * 0.3; b.rotation.y = -Math.sin(t * 0.7) * 0.3; } }; };
  R.ukht = g => { const a = P.figure('girl', 0xF06292), b = P.figure('girl', 0xAB47BC); a.position.x = -0.55; b.position.x = 0.55; b.scale.setScalar(0.82); g.add(a, b, P.ring(1.2, 0xF48FB1)); return { update: t => { a.rotation.y = Math.sin(t * 0.7) * 0.3; b.rotation.y = -Math.sin(t * 0.7) * 0.3; } }; };
  R.walad = simple(() => P.figure('boy'), { anim: 'turn', fit: 2.4 });
  R.bint = simple(() => P.figure('girl'), { anim: 'turn', fit: 2.4 });
  R.yad = simple(() => P.hand(), { anim: 'turn', fit: 2.4 });
  R.rijl = simple(() => P.foot(), { anim: 'turn', fit: 2.6 });
  R.ras = g => { const f = P.figure('boy'); f.scale.setScalar(1.3); g.add(f); const r = P.ring(0.5, 0xFFCA28); r.rotation.x = 0; r.position.set(0, 1.55, 0); g.add(r); const ab = arrowDown(g, 2.0, 0xEF9F27, 0); return { update: t => { ab(t); r.rotation.z = t; f.rotation.y = Math.sin(t * 0.6) * 0.3; } }; };
  R.qalb = simple(() => P.heart(), { anim: 'spin', fit: 1.8, y: 0.4 });
  // home
  R.bayt = simple(() => P.cottage(), { anim: 'turn', fit: 2.8 });
  R.bab = simple(() => P.door(), { anim: 'none', fit: 2.8 });
  R.nafidha = simple(() => P.windowW(), { anim: 'none', fit: 2.8 });
  R.sarir = simple(() => P.bed(), { anim: 'turn', fit: 2.6 });
  R.kursi = simple(() => P.chair(), { anim: 'turn', fit: 2.0 });
  R.tawila = g => { const s = stand(g, P.table(), { anim: 'turn', fit: 2.6 }); const v = G(mesh(new T.CylinderGeometry(0.1, 0.14, 0.3, 16), M(0x42A5F5, { f: false })), (() => { const f = P.flower(0xF06292, 0.35); f.position.y = 0.1; return f; })()); v.position.set(0, 0.91 + 0.15, 0); s.holder.children[0].add(v); return { update: s.update }; };
  R.misbah = simple(() => P.lantern(), { anim: 'turn', fit: 1.6, night: true });
  R.kub = g => { const s = stand(g, P.mug(), { anim: 'turn', fit: 1.4 }); const st = s.holder.children[0].userData.steam; return { update: t => { s.update(t); st.children.forEach((p, i) => { const k = cycle(t * 0.5 + i / 3, 1); p.position.y = 0.8 + k * 0.6; p.material.opacity = 0.6 * (1 - k); }); } }; };
  R.miftah = simple(() => P.key(), { anim: 'spin', fit: 2.2, y: 0.6 });
  R.saa = g => { const c = P.clock(); c.position.y = 1.3; g.add(c); g.add(mesh(new T.CylinderGeometry(0.08, 0.1, 0.5, 10), M(0x6D4C41), 0, 0.25, 0)); g.add(W.blob(0.6)); const [h, m] = c.userData.hands; return { update: t => { m.rotation.z = -t * 1.2; h.rotation.z = -t * 0.1; c.rotation.y = Math.sin(t * 0.5) * 0.25; } }; };
  // food & things
  R.khubz = simple(() => G(P.plate(), (() => { const n = P.naan(); n.position.y = 0.04; n.scale.setScalar(0.8); return n; })()), { anim: 'turn', fit: 2.0 });
  R.laban = simple(() => P.milk(), { anim: 'turn', fit: 1.8 });
  R.asal = simple(() => P.honey(), { anim: 'turn', fit: 2.0 });
  R.bayd = simple(() => P.eggs(), { anim: 'turn', fit: 1.8 });
  R.kitab = g => { g.add(mesh(new T.CylinderGeometry(0.45, 0.55, 0.5, 24), M(0xFFCA28, { f: false }), 0, 0.25, 0.3)); const bk = P.book(0x1E88E5); bk.position.set(0, 0.52, 0.3); bk.rotation.x = 0.35; bk.scale.setScalar(1.3); g.add(bk); return { update: t => { bk.rotation.y = Math.sin(t * 0.6) * 0.25; } }; };
  R.qalam = simple(() => P.pencil(), { anim: 'spin', fit: 2.4 });
  R.haqiba = simple(() => P.bag(), { anim: 'turn', fit: 1.8 });
  R.kura = g => { const b = P.ball(0.5); g.add(b); const sh = W.blob(0.5); g.add(sh); return { update: t => { const k = Math.abs(Math.sin(t * 2.4)); b.position.y = 0.5 + k * 0.9; b.rotation.z = -t * 2; sh.scale.setScalar(1.2 - k * 0.4); } }; };
  R.quran = simple(() => P.quran(), { anim: 'turn', fit: 2.2 });
  // colours: a paint splash and two things of that colour
  const colorScene = (c, make) => g => { const p = P.paint(c); p.scale.setScalar(1.25); p.position.z = -0.35; g.add(p); const items = make(); items.forEach((o, i) => { o.position.x = (i ? 0.75 : -0.75); g.add(o); }); return { update: t => items.forEach((o, i) => { o.rotation.y = Math.sin(t * 0.6 + i) * 0.4; o.position.y = (o.userData.y0 ?? (o.userData.y0 = o.position.y)) + Math.abs(Math.sin(t * 1.8 + i * 1.5)) * 0.12; }) }; };
  const scaled = (o, s, y = 0) => { o.scale.multiplyScalar(s); o.position.y = y; return o; };
  R.ahmar = colorScene(0xE53935, () => [scaled(P.apple(), 0.85), scaled(G(P.heart()), 0.4, 0.55)]);
  R.akhdar = colorScene(0x43A047, () => [scaled(P.leaf(), 0.55, 0.8), scaled(P.tree(0.6), 1)]);
  R.azraq = colorScene(0x1E88E5, () => [scaled(P.ball(0.42, [0x1E88E5, 0x64B5F6, 0x1E88E5, 0x0D47A1, 0x1E88E5, 0x64B5F6]), 1, 0.42), scaled(P.bird(0x1E88E5, 0xBBDEFB), 0.9, 0.7)]);
  R.asfar = colorScene(0xFDD835, () => [scaled(P.banana(), 0.75), scaled(P.star(0xFDD835, 0.4), 1, 0.55)]);
  R.abyad = colorScene(0xFFFFFF, () => [scaled(P.cloud(0.5), 1, 0.7), scaled(P.milk(), 0.6)]);
  R.aswad = colorScene(0x212121, () => [scaled(P.crow(), 0.8), scaled(P.ball(0.4, [0x212121, 0x424242, 0x212121, 0x424242, 0x212121, 0x424242]), 1, 0.4)]);
  // numbers: count things
  const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  const numScene = n => (g, c = {}) => { const kinds = [() => P.apple(), () => P.ball(0.3), () => P.star(0xFFC107, 0.28), () => P.flower(0xF06292, 0.7)]; const make = kinds[(n - 1) % 4]; const items = [];
    const rows = n <= 5 ? 1 : 2, per = Math.ceil(n / rows); for (let i = 0; i < n; i++) { const r = Math.floor(i / per), k = i % per, cnt = Math.min(per, n - r * per); const o = make(); if (make === kinds[0]) o.scale.setScalar(0.42); const x = (k - (cnt - 1) / 2) * 0.62, z = rows === 2 ? (r ? 0.45 : -0.45) : 0; o.position.set(x, make === kinds[1] ? 0.3 : make === kinds[2] ? 0.35 : 0, z); g.add(o); items.push(o); }
    const lb = W.label(String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]), { h: c.thumb ? 0.7 : 0.75, border: '#0097A7', color: '#00353B', font: '700 150px Amiri, serif' }); lb.position.set(0, 1.75, 0); g.add(lb);
    return { update: t => items.forEach((o, i) => { o.position.y = (o.userData.y0 ?? (o.userData.y0 = o.position.y)) + Math.max(0, Math.sin(t * 3 - i * 0.5)) * 0.15; }) }; };
  for (let n = 1; n <= 10; n++) R['n' + n] = numScene(n);
  // places
  R.masjid = simple(() => P.masjid(), { anim: 'turn', fit: 2.9 });
  R.kaba = g => { const c = mesh(new T.CylinderGeometry(1.9, 1.9, 0.04, 48), M(0xF5F5F0, { f: false }), 0, 0.02, 0); g.add(c); const k = P.kaaba(); g.add(k); return { update: t => { k.rotation.y = Math.sin(t * 0.4) * 0.4; } }; };
  R.safina = g => { const w = P.pool(1.9); w.position.y = 0.06; g.add(w); const b = P.sailboat(); b.scale.setScalar(0.75); g.add(b); return { update: t => { b.position.y = 0.12 + Math.sin(t * 1.5) * 0.05; b.rotation.z = Math.sin(t * 1.2) * 0.07; b.rotation.y = Math.sin(t * 0.3) * 0.5; } }; };
  R.sayyara = simple(() => P.car(), { anim: 'turn', fit: 2.8 });
  R.taira = g => { const p = P.plane(); g.add(p); const sh = W.blob(1); g.add(sh); return { update: t => { p.scale.setScalar(1.05); p.position.set(Math.sin(t * 0.6) * 0.3, 1.5 + Math.sin(t * 1.2) * 0.15, 0); p.rotation.set(Math.sin(t * 1.2) * 0.12, 0.3 + Math.sin(t * 0.6) * 0.2, Math.sin(t * 0.8) * 0.06); } }; };

  // ---------------- word scene ----------------
  // ---------------- HD clay pictures (cut-outs) for animals: shown as a standee on the stage ----------------
  const PHOTO = { /* Level 2 action words: the parent's pictures (17 Nov), a blue arrow pointing at a boy doing the action */ akala: { d: 'verbs', f: 'ate', w: 1000, h: 435, s: 1.1, wm: 4.4, shx: 0.431, shw: 0.101 }, shariba: { d: 'verbs', f: 'drank', w: 1000, h: 433, s: 1.1, wm: 4.4, shx: 0.371, shw: 0.228 }, /* 18 Nov: the parent's drinking picture (boy drinking water, jug and glasses on a table) */ qaraa: { d: 'verbs', f: 'read', w: 1000, h: 436, s: 1.1, wm: 4.4, shx: 0.434, shw: 0.101 }, kataba: { d: 'verbs', f: 'wrote', w: 1000, h: 437, s: 1.1, wm: 4.4, shx: 0.438, shw: 0.101 }, nama: { d: 'verbs', f: 'slept', w: 1000, h: 312, s: 1.1, wm: 4.4, shx: 0.212, shw: 0.569 }, jalasa: { d: 'verbs', f: 'sat', w: 1000, h: 377, s: 1.1, wm: 4.4, shx: 0.384, shw: 0.227 }, fataha: { d: 'verbs', f: 'opened', w: 1000, h: 518, s: 1.1, wm: 4.4, shx: 0.359, shw: 0.278 }, dakhala: { d: 'verbs', f: 'went_in', w: 1000, h: 521, s: 1.1, wm: 4.4, shx: 0.277, shw: 0.363 }, dhahaba: { d: 'verbs', f: 'went_out', w: 1000, h: 520, s: 1.1, wm: 4.4, shx: 0.277, shw: 0.364 }, samia: { d: 'verbs', f: 'heard', w: 1000, h: 543, s: 1.1, wm: 4.4, shx: 0.390, shw: 0.147 }, raa: { d: 'verbs', f: 'saw', w: 1000, h: 545, s: 1.1, wm: 4.4, shx: 0.391, shw: 0.146 }, qala: { d: 'verbs', f: 'said', w: 1000, h: 604, s: 1.1, wm: 4.4, shx: 0.418, shw: 0.152 }, sajada: { d: 'verbs', f: 'sajda', w: 1000, h: 312, s: 1.1, wm: 4.4, shx: 0.167, shw: 0.664 }, qitta: { f: 'cat', w: 478, h: 640 }, ab: { d: 'family', f: 'father', w: 314, h: 616 }, umm: { d: 'family', f: 'mother', w: 289, h: 598 }, akh: { d: 'family', f: 'brothers', w: 508, h: 688 }, ukht: { d: 'family', f: 'sisters', w: 513, h: 680 }, walad: { d: 'family', f: 'boy', w: 334, h: 623 }, bint: { d: 'family', f: 'girl', w: 326, h: 598 }, kalb: { f: 'dog', w: 488, h: 659 }, ghanam: { f: 'sheep', w: 532, h: 644 }, ijl: { f: 'calf', w: 480, h: 615 }, baqara: { f: 'cow', w: 546, h: 648 }, jamal: { f: 'camel', w: 540, h: 655 }, fil: { f: 'elephant', w: 582, h: 612 }, asad: { f: 'lion', w: 576, h: 652 }, hisan: { f: 'horse', w: 499, h: 645 }, hut: { f: 'whale', w: 720, h: 329, swim: 1 }, namla: { f: 'ant', w: 720, h: 453 }, nahla: { f: 'bee', w: 519, h: 606, fly: 1 }, ankabut: { f: 'spider', w: 720, h: 494 }, maaz: { f: 'goat', w: 474, h: 659 }, baghl: { f: 'mule', w: 516, h: 701 }, himar: { f: 'donkey', w: 592, h: 679 }, dhib: { f: 'wolf', w: 555, h: 675 }, qird: { f: 'monkey', w: 720, h: 538 }, hayya: { f: 'snake', w: 555, h: 667 }, difda: { f: 'frog', w: 703, h: 567 }, baooda: { f: 'mosquito', w: 720, h: 503, fly: 1 }, dhubab: { f: 'fly', w: 720, h: 514, fly: 1 }, farash: { f: 'moth', w: 720, h: 407, fly: 1 }, jarad: { f: 'locust', w: 720, h: 470 }, qamla: { f: 'louse', w: 720, h: 510 }, arada: { f: 'termite', w: 720, h: 371 }, naqa: { f: 'she-camel', w: 540, h: 655 }, ibil: { f: 'camels', w: 857, h: 799 }, naja: { f: 'ewe', w: 532, h: 644 }, thuban: { f: 'serpent', w: 555, h: 667 }, anam: { f: 'livestock', w: 983, h: 892 }, dabba: { f: 'creatures', w: 1000, h: 846 }, shams: { d: 'sky', f: 'sun', w: 516, h: 524, air: 1, s: 0.8 }, qamar: { d: 'sky', f: 'moon', w: 460, h: 464, air: 1, s: 0.8, sky: 'night' }, hilal: { d: 'sky', f: 'crescent', w: 445, h: 494, air: 1, s: 0.8, sky: 'night' }, najm: { d: 'sky', f: 'star', w: 494, h: 494, air: 1, s: 0.75, sky: 'night' }, kawkab: { d: 'sky', f: 'planets', w: 1000, h: 416, air: 1, sky: 'night' }, sahab: { d: 'sky', f: 'cloud', w: 911, h: 432, air: 1 }, matar: { d: 'sky', f: 'rain', w: 642, h: 540, air: 1, s: 0.9 }, ard: { d: 'sky', f: 'earth', w: 462, h: 463, air: 1, s: 0.8 }, ayn: { d: 'body', f: 'eyes', w: 655, h: 729 }, jabin: { d: 'body', f: 'forehead', w: 590, h: 698 }, fam: { d: 'body', f: 'mouth', w: 603, h: 553, air: 1, s: 0.75 }, shafa: { d: 'body', f: 'lips', w: 813, h: 460, air: 1, s: 0.75 }, anf: { d: 'body', f: 'nose', w: 406, h: 506, air: 1, s: 0.8 }, udhun: { d: 'body', f: 'ears', w: 824, h: 508, air: 1, s: 0.8 }, shar: { d: 'body', f: 'hair', w: 622, h: 678, air: 1, s: 0.85 }, yad: { d: 'body', f: 'hand', w: 1000, h: 569, air: 1 }, ras: { d: 'body', f: 'head', w: 589, h: 697 }, rijl: { d: 'body', f: 'foot', w: 395, h: 605, s: 0.9 }, /* 2 Dec: the parent's foot, and the two greeting pictures (two boys, a speech bubble) */ t_salam: { d: 'phrases', f: 'salam', w: 969, h: 701, s: 1.1, wm: 4.4, bub: 1 }, t_wasalam: { d: 'phrases', f: 'wasalam', w: 969, h: 702, s: 1.1, wm: 4.4, bub: 1 }, /* 2 Dec evening: more of the parent's pictures */ t_shukran: { d: 'phrases', f: 'shukran', w: 988, h: 668, s: 1.1, wm: 4.4, bub: 1 }, sit_t_shukran: { d: 'phrases', f: 'shukran_en', w: 989, h: 666, s: 1.1, wm: 4.4 }, t_afwan: { d: 'phrases', f: 'afwan', w: 532, h: 661, s: 1.0, bub: 1 }, /* 10 Dec: the parent's 9 everyday-phrase pictures (two boys, the phrase in a bubble; tools/cut_talk.py) */ t_kayfa: { d: 'phrases', f: 'kayf', w: 526, h: 653, s: 1.1, wm: 4.4, bub: 1 }, t_bikhayr: { d: 'phrases', f: 'bikhayr', w: 526, h: 653, s: 1.1, wm: 4.4, bub: 1 }, t_ismuka: { d: 'phrases', f: 'ismuka', w: 526, h: 653, s: 1.1, wm: 4.4, bub: 1 }, t_fadlak: { d: 'phrases', f: 'fadlak', w: 526, h: 653, s: 1.1, wm: 4.4, bub: 1 }, t_jazak: { d: 'phrases', f: 'jazak', w: 725, h: 633, s: 1.1, wm: 4.4, bub: 1 }, t_asif: { d: 'phrases', f: 'asif', w: 725, h: 633, s: 1.1, wm: 4.4, bub: 1 }, t_maasalama: { d: 'phrases', f: 'maasalama', w: 737, h: 633, s: 1.1, wm: 4.4, bub: 1 }, t_insha: { d: 'phrases', f: 'insha', w: 737, h: 633, s: 1.1, wm: 4.4, bub: 1 }, t_masha: { d: 'phrases', f: 'masha', w: 738, h: 633, s: 1.1, wm: 4.4, bub: 1 }, bi: { d: 'phrases', f: 'bi', w: 356, h: 702, s: 1.0 }, li: { d: 'phrases', f: 'li', w: 944, h: 701, s: 1.1, wm: 4.4 }, wajh: { d: 'body', f: 'face', w: 589, h: 730 }, ahmar: { d: 'colors', f: 'red', w: 649, h: 760, air: 1, s: 0.85 }, akhdar: { d: 'colors', f: 'green', w: 728, h: 760, air: 1, s: 0.85 }, azraq: { d: 'colors', f: 'blue', w: 760, h: 673, air: 1, s: 0.85 }, asfar: { d: 'colors', f: 'yellow', w: 760, h: 758, air: 1, s: 0.85 }, abyad: { d: 'colors', f: 'white', w: 736, h: 760, air: 1, s: 0.85 }, aswad: { d: 'colors', f: 'black', w: 749, h: 760, air: 1, s: 0.85 }, bunni: { d: 'colors', f: 'brown', w: 760, h: 736, air: 1, s: 0.85 }, ramadi: { d: 'colors', f: 'grey', w: 760, h: 736, air: 1, s: 0.85 }, burtuqali: { d: 'colors', f: 'orange', w: 737, h: 760, air: 1, s: 0.85 }, wardi: { d: 'colors', f: 'pink', w: 760, h: 747, air: 1, s: 0.85 }, banafsaji: { d: 'colors', f: 'purple', w: 760, h: 751, air: 1, s: 0.85 }, tayr: { d: 'birds', f: 'bird', w: 625, h: 649, s: 0.9 }, hudhud: { d: 'birds', f: 'hoopoe', w: 655, h: 694, s: 0.95 }, ghurab: { d: 'birds', f: 'crow', w: 856, h: 650, s: 0.95 }, salwa: { d: 'birds', f: 'quail', w: 734, h: 711, s: 0.85 }, ababil: { d: 'birds', f: 'swallow', w: 900, h: 640, s: 0.9 }, tuffaha: { d: 'fruits', f: 'apple', w: 491, h: 575, s: 0.8 }, mawz: { d: 'fruits', f: 'banana', w: 312, h: 630, s: 0.8 }, inab: { d: 'fruits', f: 'grapes', w: 490, h: 658, s: 0.8 }, burtuqal: { d: 'fruits', f: 'orange', w: 513, h: 613, s: 0.8 }, bittikh: { d: 'fruits', f: 'watermelon', w: 613, h: 593, s: 0.8 }, manju: { d: 'fruits', f: 'mango', w: 377, h: 563, s: 0.8 }, farawila: { d: 'fruits', f: 'strawberry', w: 467, h: 624, s: 0.8 }, ananas: { d: 'fruits', f: 'pineapple', w: 338, h: 639, s: 0.8 }, rumman: { d: 'fruits', f: 'pomegranate', w: 621, h: 668, s: 0.8 }, tamr: { d: 'fruits', f: 'dates', w: 760, h: 477, s: 0.8 }, zaytun: { d: 'fruits', f: 'olive', w: 760, h: 571, s: 0.8 }, tin: { d: 'fruits', f: 'fig', w: 637, h: 714, s: 0.8 }, huwa: { d: 'people', f: 'huwa', w: 882, h: 681, s: 1.0 }, huma: { d: 'people', f: 'huma', w: 984, h: 712, s: 1.0 }, hum: { d: 'people', f: 'hum', w: 984, h: 712, s: 1.0 }, hiya: { d: 'people', f: 'hiya', w: 744, h: 676, s: 1.0 }, hunna: { d: 'people', f: 'hunna', w: 1000, h: 676, s: 1.0 }, anta: { d: 'people', f: 'anta', w: 573, h: 711, s: 1.0 }, antuma: { d: 'people', f: 'antuma', w: 756, h: 626, s: 1.0 }, antum: { d: 'people', f: 'antum', w: 903, h: 642, s: 1.0 }, anti: { d: 'people', f: 'anti', w: 592, h: 681, s: 1.0 }, antunna: { d: 'people', f: 'antunna', w: 887, h: 615, s: 1.0 }, ana: { d: 'people', f: 'ana_boy', w: 362, h: 684, s: 0.95 }, nahnu: { d: 'people', f: 'nahnu', w: 861, h: 677, s: 1.0 }, c_hu: { d: 'people', f: 'c_hu', w: 997, h: 663, s: 1.0 }, c_huma: { d: 'people', f: 'c_huma', w: 1000, h: 648, s: 1.0 }, c_hum: { d: 'people', f: 'c_hum', w: 1000, h: 588, s: 1.0 }, c_ha: { d: 'people', f: 'c_ha', w: 948, h: 655, s: 1.0 }, c_huma_f: { d: 'people', f: 'c_huma_f', w: 1000, h: 664, s: 1.0 }, c_hunna: { d: 'people', f: 'c_hunna', w: 1000, h: 664, s: 1.0 }, c_ka: { d: 'people', f: 'c_ka', w: 561, h: 683, s: 1.0 }, c_kuma: { d: 'people', f: 'c_kuma', w: 744, h: 690, s: 1.0 }, c_kum: { d: 'people', f: 'c_kum', w: 937, h: 682, s: 1.0 }, c_ki: { d: 'people', f: 'c_ki', w: 766, h: 645, s: 1.0 }, c_kuma_f: { d: 'people', f: 'c_kuma_f', w: 824, h: 681, s: 1.0 }, c_kunna: { d: 'people', f: 'c_kunna', w: 1000, h: 647, s: 1.0 }, c_ya: { d: 'people', f: 'ana_boy', w: 362, h: 684, s: 0.95 }, c_na: { d: 'people', f: 'nahnu', w: 861, h: 677, s: 1.0 }, kura: { d: 'things', f: 'ball', w: 628, h: 629, s: 0.75 }, kitab: { d: 'things', f: 'book', w: 478, h: 715, s: 0.85 }, qalam: { d: 'things', f: 'pen', w: 760, h: 350, air: 1, s: 0.75 }, aqlam: { d: 'things', f: 'pencils', w: 760, h: 399, air: 1, s: 0.8 }, quran: { d: 'things', f: 'quran', w: 497, h: 715, air: 1, s: 0.85 }, haqiba: { d: 'things', f: 'school_bag', w: 589, h: 737, s: 0.85 }, bayt: { d: 'home', f: 'house', w: 760, h: 637, s: 1.0 }, bab: { d: 'home', f: 'door', w: 386, h: 736, s: 1.0 }, nafidha: { d: 'home', f: 'window', w: 691, h: 716, s: 0.95 }, sarir: { d: 'home', f: 'bed', w: 760, h: 489, s: 0.9 }, kursi: { d: 'home', f: 'chair', w: 401, h: 717, s: 0.9 }, tawila: { d: 'home', f: 'table', w: 760, h: 463, s: 0.85 }, arika: { d: 'home', f: 'sofa', w: 760, h: 449, s: 0.85 }, misbah: { d: 'home', f: 'lamp', w: 458, h: 716, s: 0.85 }, kub: { d: 'home', f: 'cup', w: 754, h: 512, s: 0.7 }, ibriq: { d: 'home', f: 'teapot', w: 760, h: 479, s: 0.75 }, miftah: { d: 'home', f: 'key', w: 760, h: 267, air: 1, s: 0.7 }, saa: { d: 'home', f: 'clock', w: 671, h: 690, air: 1, s: 0.85 }, sajjada: { d: 'home', f: 'prayer_mat', w: 760, h: 368, s: 0.8 }, masjid: { d: 'places', f: 'masjid', w: 662, h: 760, s: 1.1 }, kaba: { d: 'places', f: 'kaaba', w: 760, h: 504, s: 0.95 }, safina: { d: 'places', f: 'ship', w: 760, h: 499, s: 1.0 }, sayyara: { d: 'places', f: 'car', w: 760, h: 366, s: 0.85 }, taira: { d: 'places', f: 'aeroplane', w: 760, h: 342, air: 1, s: 0.9 } , kutub: { d: 'l2', f: 'books3', w: 760, h: 525, s: 0.9, wm: 3.6 }, buyut: { d: 'l2', f: 'houses3', w: 760, h: 286, s: 0.9, wm: 3.8 }, abwab: { d: 'l2', f: 'doors3', w: 760, h: 537, s: 1.0, wm: 3.6 }, nujum: { d: 'l2', f: 'stars3', w: 760, h: 407, air: 1, s: 0.85, sky: 'night', wm: 3.6 }, thamarat: { d: 'l2', f: 'fruits3', w: 760, h: 386, s: 0.85, wm: 3.6 }, muslima: { d: 'l2', f: 'boygirl', w: 603, h: 596, s: 1.0 }, jamil: { d: 'l2', f: 'tulip', w: 458, h: 600, s: 0.9 } , n1: { d: 'numbers', f: 'n1', w: 575, h: 590, s: 0.75, wm: 4.2, num: 1 }, n2: { d: 'numbers', f: 'n2', w: 900, h: 455, s: 0.8, wm: 4.2, num: 2 }, n3: { d: 'numbers', f: 'n3', w: 900, h: 284, s: 0.8, wm: 4.2, num: 3 }, n4: { d: 'numbers', f: 'n4', w: 900, h: 339, s: 0.95, wm: 4.2, num: 4 }, n5: { d: 'numbers', f: 'n5', w: 900, h: 205, s: 0.85, wm: 4.2, num: 5 }, n6: { d: 'numbers', f: 'n6', w: 900, h: 496, s: 0.95, wm: 4.2, num: 6 }, n7: { d: 'numbers', f: 'n7', w: 900, h: 181, s: 0.85, wm: 4.2, num: 7 }, n8: { d: 'numbers', f: 'n8', w: 900, h: 369, s: 1.0, wm: 4.2, num: 8 }, n9: { d: 'numbers', f: 'n9', w: 532, h: 262, s: 0.95, wm: 4.2, num: 9 }, n10: { d: 'numbers', f: 'n10', w: 900, h: 402, s: 1.0, wm: 4.2, num: 10 }, n11: { d: 'num100', f: 'n11', w: 526, h: 194, s: 0.95, wm: 4.2, num: 11 }, n12: { d: 'num100', f: 'n12', w: 526, h: 194, s: 0.95, wm: 4.2, num: 12 }, n13: { d: 'num100', f: 'n13', w: 606, h: 194, s: 0.95, wm: 4.2, num: 13 }, n14: { d: 'num100', f: 'n14', w: 606, h: 194, s: 0.95, wm: 4.2, num: 14 }, n15: { d: 'num100', f: 'n15', w: 686, h: 194, s: 0.95, wm: 4.2, num: 15 }, n16: { d: 'num100', f: 'n16', w: 686, h: 194, s: 0.95, wm: 4.2, num: 16 }, n17: { d: 'num100', f: 'n17', w: 766, h: 194, s: 0.95, wm: 4.2, num: 17 }, n18: { d: 'num100', f: 'n18', w: 766, h: 194, s: 0.95, wm: 4.2, num: 18 }, n19: { d: 'num100', f: 'n19', w: 846, h: 194, s: 0.95, wm: 4.2, num: 19 }, n20: { d: 'num100', f: 'n20', w: 870, h: 194, s: 0.95, wm: 4.2, num: 20 }, n30: { d: 'num100', f: 'n30', w: 870, h: 402, s: 1.25, wm: 4.2, num: 30 }, n40: { d: 'num100', f: 'n40', w: 870, h: 402, s: 1.25, wm: 4.2, num: 40 }, n50: { d: 'num100', f: 'n50', w: 870, h: 610, s: 1.25, wm: 4.2, num: 50 }, n60: { d: 'num100', f: 'n60', w: 870, h: 610, s: 1.25, wm: 4.2, num: 60 }, n70: { d: 'num100', f: 'n70', w: 870, h: 818, s: 1.25, wm: 4.2, num: 70 }, n80: { d: 'num100', f: 'n80', w: 870, h: 818, s: 1.25, wm: 4.2, num: 80 }, n90: { d: 'num100', f: 'n90', w: 870, h: 1026, s: 1.25, wm: 4.2, num: 90 }, n100: { d: 'num100', f: 'n100', w: 870, h: 1026, s: 1.25, wm: 4.2, num: 100 } , khubz: { d: 'food', f: 'bread', w: 638, h: 638, s: 0.85 }, laban: { d: 'food', f: 'milk', w: 508, h: 641, s: 0.95 }, zabadi: { d: 'food', f: 'yoghurt', w: 618, h: 668, s: 0.95 }, asal: { d: 'food', f: 'honey', w: 800, h: 491, s: 0.85 }, bayd: { d: 'food', f: 'eggs', w: 800, h: 445, s: 0.85 }, shajara: { d: 'plants', f: 'tree', w: 800, h: 650, s: 1.25 }, waraqa: { d: 'plants', f: 'leaf', w: 414, h: 620, air: 1, s: 0.85 }, /* 6 Dec: the parent's flat cartoon flower and palm tree (tools/cut_plants.py) */ zahra: { d: 'plants', f: 'flower', w: 419, h: 606, s: 0.9 }, nakhla: { d: 'plants', f: 'palm', w: 503, h: 622, s: 1.2 } , jabal: { d: 'earth', f: 'mountain', w: 672, h: 497, s: 1.1, wm: 3.6 }, hajar: { d: 'earth', f: 'stones', w: 800, h: 282, s: 0.8, wm: 3.6 }, nar: { d: 'earth', f: 'fire', w: 800, h: 627, s: 1.05, wm: 3.6 }, nahr: { d: 'earth', f: 'river', w: 1204, h: 944, air: 1, s: 1.5, wm: 4.6 }, bahr: { d: 'earth', f: 'sea', w: 1204, h: 944, air: 1, s: 1.5, wm: 4.6 }, jibal: { d: 'l2', f: 'mountains3', w: 1288, h: 497, s: 1.0, wm: 4.2 }, bahran: { d: 'l2', f: 'seas2', w: 1662, h: 661, air: 1, s: 1.0, wm: 4.6 } , hadhihi: { d: 'this', f: 'stick_near', w: 516, h: 610, s: 1.1, wm: 3.6, shx: 0.296, shw: 0.12 }, tilka: { d: 'this', f: 'stick_far', w: 1000, h: 500, s: 1.1, wm: 4.6, shx: 0.414, shw: 0.12 }, haulai: { d: 'this', f: 'kids_near', w: 705, h: 440, s: 1.0, wm: 4.0, shx: 0.17, shw: 0.604 }, ulaika: { d: 'this', f: 'kids_far', w: 1000, h: 342, s: 1.0, wm: 4.6, shx: 0.319, shw: 0.33 } , ala: { d: 'where', f: 'ala', w: 760, h: 551, s: 1.0, wm: 3.8, bnc: { f: 'ala_table', w: 760, h: 613, s: 1.15, ball: 'ala_ball', bx: 0.3553, by: 0.1011, bw: 0.2632 } }, fi: { d: 'where', f: 'fi', w: 589, h: 737, s: 1.05, wm: 3.4 }, min: { d: 'where', f: 'min', w: 1029, h: 469, s: 1.0, wm: 4.6 }, ila: { d: 'where', f: 'ila', w: 977, h: 560, s: 1.0, wm: 4.6 }, taht: { d: 'where', f: 'taht', w: 760, h: 468, s: 1.0, wm: 3.8 }, maa: { d: 'where', f: 'maa', w: 521, h: 603, s: 1.05, wm: 3.4 }, fawq: { d: 'where', f: 'fawq', w: 640, h: 878, s: 1.15, wm: 3.6 } , hadha: { d: 'this', f: 'book_near', w: 668, h: 457, s: 1.1, wm: 3.8, shx: 0.229, shw: 0.536 }, dhalika: { d: 'this', f: 'boy_far', w: 1000, h: 469, s: 1.1, wm: 4.6, shx: 0.426, shw: 0.12 } , pr_kabir: { d: 'pairs', f: 'pr_kabir', w: 804, h: 540, s: 1.1, wm: 4.2 }, pr_kathir: { d: 'pairs', f: 'pr_kathir', w: 1311, h: 520, s: 1.1, wm: 4.6 }, pr_jadid: { d: 'pairs', f: 'pr_jadid', w: 823, h: 492, s: 1.1, wm: 4.2 }, pr_harr: { d: 'pairs', f: 'pr_harr', w: 1307, h: 488, s: 1.1, wm: 4.6 }, pr_qarib: { d: 'pairs', f: 'pr_qarib', w: 1398, h: 620, s: 1.1, wm: 4.6 }, pr_thaqil: { d: 'pairs', f: 'pr_thaqil', w: 976, h: 435, s: 1.1, wm: 4.6 }, pr_qawiyy: { d: 'pairs', f: 'pr_qawiyy', w: 749, h: 540, s: 1.1, wm: 4.2 }, pr_adhb: { d: 'pairs', f: 'pr_adhb', w: 1242, h: 468, s: 1.1, wm: 4.6 }, pr_yamin: { d: 'pairs', f: 'pr_yamin', w: 874, h: 184, s: 1.1, wm: 4.6 }, pr_dhakar: { d: 'pairs', f: 'pr_dhakar', w: 589, h: 540, s: 1.1, wm: 4.2 }, yamin: { d: 'pairs', f: 'arrow_r', w: 360, h: 190, air: 1, s: 0.8, wm: 3.0 }, shimal: { d: 'pairs', f: 'arrow_l', w: 360, h: 190, air: 1, s: 0.8, wm: 3.0 }, /* 21 Nov: days, months, more opposites, singular|plural (tools/make_newwords.py) */ usbu: { d: 'time', f: 'day0', w: 1000, h: 866, s: 1.0, wm: 3.4 }, ahad: { d: 'time', f: 'day1', w: 1000, h: 864, s: 1.0, wm: 3.4 }, ithnayn: { d: 'time', f: 'day2', w: 1000, h: 866, s: 1.0, wm: 3.4 }, thulatha: { d: 'time', f: 'day3', w: 1000, h: 866, s: 1.0, wm: 3.4 }, arbia: { d: 'time', f: 'day4', w: 1000, h: 864, s: 1.0, wm: 3.4 }, khamis: { d: 'time', f: 'day5', w: 1000, h: 866, s: 1.0, wm: 3.4 }, jumua: { d: 'time', f: 'day6', w: 1000, h: 866, s: 1.0, wm: 3.4 }, sabt: { d: 'time', f: 'day7', w: 1000, h: 866, s: 1.0, wm: 3.4 }, shahr: { d: 'time', f: 'month0', w: 1000, h: 986, s: 1.05, wm: 3.2 }, muharram: { d: 'time', f: 'month1', w: 1000, h: 1000, s: 1.05, wm: 3.2 }, safar: { d: 'time', f: 'month2', w: 1000, h: 986, s: 1.05, wm: 3.2 }, rabi1: { d: 'time', f: 'month3', w: 1000, h: 986, s: 1.05, wm: 3.2 }, rabi2: { d: 'time', f: 'month4', w: 1000, h: 986, s: 1.05, wm: 3.2 }, jumada1: { d: 'time', f: 'month5', w: 1000, h: 986, s: 1.05, wm: 3.2 }, jumada2: { d: 'time', f: 'month6', w: 1000, h: 986, s: 1.05, wm: 3.2 }, rajab: { d: 'time', f: 'month7', w: 1000, h: 986, s: 1.05, wm: 3.2 }, shaban: { d: 'time', f: 'month8', w: 1000, h: 986, s: 1.05, wm: 3.2 }, ramadan: { d: 'time', f: 'month9', w: 1000, h: 986, s: 1.05, wm: 3.2 }, shawwal: { d: 'time', f: 'month10', w: 1000, h: 986, s: 1.05, wm: 3.2 }, dhulqada: { d: 'time', f: 'month11', w: 1000, h: 1000, s: 1.05, wm: 3.2 }, dhulhijja: { d: 'time', f: 'month12', w: 1000, h: 1000, s: 1.05, wm: 3.2 }, samin: { d: 'pairs', f: 'op_samin', w: 593, h: 591, s: 1.0, wm: 3.4 }, nahif: { d: 'pairs', f: 'op_nahif', w: 310, h: 591, s: 1.0, wm: 3.4 }, hayy: { d: 'pairs', f: 'op_hayy', w: 454, h: 908, s: 1.0, wm: 3.4 }, mayyit: { d: 'pairs', f: 'op_mayyit', w: 510, h: 692, s: 1.0, wm: 3.4 }, mumtali: { d: 'pairs', f: 'op_mumtali', w: 476, h: 776, s: 1.0, wm: 3.4 }, farigh: { d: 'pairs', f: 'op_farigh', w: 476, h: 776, s: 1.0, wm: 3.4 }, sayf: { d: 'pairs', f: 'op_sayf', w: 795, h: 820, s: 1.0, wm: 3.4 }, mashriq: { d: 'pairs', f: 'op_mashriq', w: 1000, h: 673, air: 1, s: 1.2, wm: 4.2 }, maghrib: { d: 'pairs', f: 'op_maghrib', w: 1000, h: 673, air: 1, s: 1.2, wm: 4.2 }, tawil: { d: 'pairs', f: 'op_tawil', w: 1000, h: 125, air: 1, s: 0.5, wm: 4.2 }, qasir: { d: 'pairs', f: 'op_qasir', w: 433, h: 132, air: 1, s: 0.55, wm: 2.2 }, yaqiz: { d: 'tales', f: 'boy_sat', w: 242, h: 389, s: 1.0 }, raqid: { d: 'tales', f: 'boy_slept', w: 617, h: 318, s: 0.9, wm: 3.6 }, maftuh: { d: 'tales', f: 'boy_opened', w: 300, h: 530, s: 1.05 }, mughlaq: { d: 'home', f: 'door', w: 386, h: 736, s: 1.0 }, shita: { d: 'tales', f: 'ant_winter', w: 1204, h: 704, air: 1, s: 1.3, wm: 4.4 }, pr_samin: { d: 'pairs', f: 'pr_samin', w: 742, h: 444, s: 1.1, wm: 4.6 }, pr_yaqiz: { d: 'pairs', f: 'pr_yaqiz', w: 941, h: 467, s: 1.1, wm: 4.6 }, pr_maftuh: { d: 'pairs', f: 'pr_maftuh', w: 582, h: 467, s: 1.1, wm: 4.6 }, pr_sayf: { d: 'pairs', f: 'pr_sayf', w: 1162, h: 490, s: 1.1, wm: 4.6 }, pr_mashriq: { d: 'pairs', f: 'pr_mashriq', w: 1144, h: 398, s: 1.1, wm: 4.6 }, pr_hayy: { d: 'pairs', f: 'pr_hayy', w: 640, h: 467, s: 1.1, wm: 4.6 }, pr_mumtali: { d: 'pairs', f: 'pr_mumtali', w: 600, h: 421, s: 1.1, wm: 4.6 }, pr_tawil: { d: 'pairs', f: 'pr_tawil', w: 1000, h: 327, s: 1.1, wm: 4.6 }, awlad: { d: 'l2', f: 'boys3', w: 526, h: 444, s: 0.9, wm: 3.8 }, banat: { d: 'l2', f: 'girls3', w: 533, h: 444, s: 0.9, wm: 3.8 }, ashjar: { d: 'l2', f: 'trees3', w: 1141, h: 444, s: 0.9, wm: 3.8 }, anhar: { d: 'l2', f: 'rivers3', w: 1004, h: 480, s: 0.9, wm: 3.8, air: 1 }, masajid: { d: 'l2', f: 'masjids3', w: 858, h: 444, s: 0.9, wm: 3.8 }, tuyur: { d: 'l2', f: 'birds3', w: 934, h: 404, s: 0.9, wm: 3.8 }, qitat: { d: 'l2', f: 'cats3', w: 743, h: 424, s: 0.9, wm: 3.8 }, baqarat: { d: 'l2', f: 'cows3', w: 843, h: 424, s: 0.9, wm: 3.8 }, qulub: { d: 'l2', f: 'hearts3', w: 933, h: 330, s: 0.9, wm: 3.8, air: 1 }, kurat: { d: 'l2', f: 'balls3', w: 786, h: 324, s: 0.9, wm: 3.8 }, sp_kutub: { d: 'pairs', f: 'sp_kutub', w: 1058, h: 514, s: 1.05, wm: 4.6 }, sp_buyut: { d: 'pairs', f: 'sp_buyut', w: 1812, h: 514, s: 1.05, wm: 4.6 }, sp_abwab: { d: 'pairs', f: 'sp_abwab', w: 991, h: 514, s: 1.05, wm: 4.6 }, sp_nujum: { d: 'pairs', f: 'sp_nujum', w: 1284, h: 514, s: 1.05, wm: 4.6 }, sp_jibal: { d: 'pairs', f: 'sp_jibal', w: 1798, h: 514, s: 1.05, wm: 4.6 }, sp_aqlam: { d: 'pairs', f: 'sp_aqlam', w: 1515, h: 514, s: 1.05, wm: 4.6 }, sp_awlad: { d: 'pairs', f: 'sp_awlad', w: 881, h: 514, s: 1.05, wm: 4.6 }, sp_banat: { d: 'pairs', f: 'sp_banat', w: 892, h: 514, s: 1.05, wm: 4.6 }, sp_ashjar: { d: 'pairs', f: 'sp_ashjar', w: 1786, h: 514, s: 1.05, wm: 4.6 }, sp_anhar: { d: 'pairs', f: 'sp_anhar', w: 1492, h: 514, s: 1.05, wm: 4.6 }, sp_masajid: { d: 'pairs', f: 'sp_masajid', w: 1358, h: 514, s: 1.05, wm: 4.6 }, sp_tuyur: { d: 'pairs', f: 'sp_tuyur', w: 1566, h: 514, s: 1.05, wm: 4.6 }, sp_qitat: { d: 'pairs', f: 'sp_qitat', w: 1224, h: 514, s: 1.05, wm: 4.6 }, sp_baqarat: { d: 'pairs', f: 'sp_baqarat', w: 1371, h: 514, s: 1.05, wm: 4.6 }, sp_qulub: { d: 'pairs', f: 'sp_qulub', w: 1793, h: 514, s: 1.05, wm: 4.6 }, sp_kurat: { d: 'pairs', f: 'sp_kurat', w: 1532, h: 514, s: 1.05, wm: 4.6 } };
  const photoURL = id => 'img/' + (PHOTO[id].d || 'animals') + '/' + PHOTO[id].f + '.webp';
  const texCache = {};
  function photoTex(id) {
    if (texCache[id]) return texCache[id];
    const t = new T.TextureLoader().load(photoURL(id)); t.encoding = T.sRGBEncoding; t.anisotropy = 4; t._keep = true; texCache[id] = t; return t;
  }
  // The picture itself is a sharp <img> laid over the canvas and kept glued to the stage every frame,
  // so it stays HD even when the 3D view is drawn at low resolution on older computers.
  let standImg = null;
  function standEl() {
    if (standImg) return standImg;
    standImg = document.createElement('img'); standImg.id = 'stand'; standImg.alt = '';
    const bg = document.getElementById('bg'); bg.parentNode.insertBefore(standImg, bg.nextSibling); return standImg;
  }
  // bnc: in lessons, show the picture without the ball, and bounce the ball onto it (عَلٰی, the parent's idea 16 Nov). The ball never changes size.
  let ballImg = null, ballSh = null;
  function ballEls() {
    if (ballImg) return [ballImg, ballSh];
    const st = standEl(); ballSh = document.createElement('div'); ballSh.id = 'ballsh'; ballImg = document.createElement('img'); ballImg.id = 'ball2'; ballImg.alt = '';
    st.parentNode.insertBefore(ballSh, st.nextSibling); st.parentNode.insertBefore(ballImg, ballSh.nextSibling); return [ballImg, ballSh];
  }
  // height of the bouncing ball (0 = resting on the table, 1 = top of the hop) over a 4-second loop
  function hop(sec) { const p = sec % 4.2; const H = [[0, 0.84, 1], [0.84, 0.54, 0.4], [1.38, 0.32, 0.14]];
    for (const [a, d, h] of H) if (p >= a && p < a + d) { const u = (p - a) / d * 2 - 1; return h * (1 - u * u); } return 0; }
  function photoStand(g, id) {
    const ph0 = PHOTO[id], ph = ph0.bnc ? Object.assign({}, ph0, ph0.bnc) : ph0, ar = ph.w / ph.h; let h = 2.35 * (ph.s || 1), w = h * ar, wm = ph.wm || 3.3; if (w > wm) { w = wm; h = w / ar; }
    // invisible stand-in: keeps the auto-framing and the soft shadow working
    const sp = new T.Sprite(new T.SpriteMaterial({ transparent: true, opacity: 0, depthWrite: false })); sp.material.visible = false;
    sp.center.set(0.5, 0.03); sp.scale.set(w, h, 1);
    const y0 = ph.air ? 0.6 : ph.fly ? 0.45 : ph.swim ? 0.25 : 0; sp.position.y = y0; g.add(sp);
    // shx / shw: put the shadow under the object only (pictures with a floating arrow and empty space beside it)
    const sh = W.blob(Math.max(0.7, w * (ph.shw ? ph.shw * 0.6 : 0.42))); sh.scale.set(1, ph.fly ? 0.8 : 1, 1); if (ph.shx) sh.position.x = w * ph.shx; if (ph.air) sh.material.opacity = 0.45; g.add(sh);
    const img = standEl(); const src = 'img/' + (ph.d || 'animals') + '/' + ph.f + '.webp';
    const [bi, bs] = ph0.bnc ? ballEls() : [null, null]; if (bi) { const bsrc = 'img/' + ph.d + '/' + ph.ball + '.webp'; if (bi.getAttribute('src') !== bsrc) bi.src = bsrc; bi.style.visibility = bs.style.visibility = 'hidden'; }
    img.classList.remove('on'); img.style.visibility = 'hidden';
    if (img.getAttribute('src') !== src) img.src = src;
    const b = new T.Vector3(), tp = new T.Vector3(); let k = 1;
    W.setPost({
      update() {
        if (!img.complete || !img.naturalHeight) return;
        sp.updateMatrixWorld(); sp.getWorldPosition(b); const ws = sp.getWorldScale(new T.Vector3());
        b.y -= sp.center.y * ws.y; tp.copy(b); tp.y += ws.y;
        const pb = W.project(b), pt = W.project(tp); const hpx = (pb.y - pt.y) * k; if (!(hpx > 2)) return;
        const s = hpx / img.naturalHeight, wpx = img.naturalWidth * s;
        img.style.transform = `translate3d(${(pb.x - wpx / 2).toFixed(1)}px,${(pb.y - hpx).toFixed(1)}px,0) scale(${s.toFixed(4)})`;
        if (img.style.visibility !== 'visible') { img.style.visibility = 'visible'; requestAnimationFrame(() => img.classList.add('on')); }
        if (bi && bi.complete && bi.naturalWidth) { const x0 = pb.x - wpx / 2, y0 = pb.y - hpx, bw = ph.bw * wpx, bh = bw * bi.naturalHeight / bi.naturalWidth;
          const up = hop(performance.now() / 1000), lift = up * hpx * 0.3, bx = x0 + ph.bx * wpx, by = y0 + ph.by * hpx;
          bi.style.transform = `translate3d(${bx.toFixed(1)}px,${(by - lift).toFixed(1)}px,0)`; bi.style.width = bw.toFixed(1) + 'px';
          const sw = bw * (0.78 - 0.3 * up), sh = bw * 0.14; bs.style.transform = `translate3d(${(bx + bw / 2 - sw / 2).toFixed(1)}px,${(by + bh - sh * 0.75).toFixed(1)}px,0)`; bs.style.width = sw.toFixed(1) + 'px'; bs.style.height = sh.toFixed(1) + 'px'; bs.style.opacity = (0.55 - 0.35 * up).toFixed(2);
          if (bi.style.visibility !== 'visible') bi.style.visibility = bs.style.visibility = 'visible'; }
      },
      dispose() { img.classList.remove('on'); img.style.visibility = 'hidden'; if (bi) bi.style.visibility = bs.style.visibility = 'hidden'; }
    });
    return { update: t => { if (ph.air) sp.position.y = y0 + Math.sin(t * 1.1) * 0.05; else if (ph.fly) sp.position.y = y0 + Math.sin(t * 2.2) * 0.12; else if (ph.swim) sp.position.y = y0 + Math.sin(t * 1.3) * 0.08; } };
  }
  // a Level 2 word can reuse another word's picture or scene (its look field)
  const lookOf = id => (PHOTO[id] || R[id]) ? id : ((typeof WORD !== 'undefined' && WORD[id] && WORD[id].look) || id);
  function word(id) {
    id = lookOf(id);
    if (PHOTO[id]) {
      const g = W.begin(PHOTO[id].sky || 'day', 0.8, 'flat'); BG.show(PHOTO[id].sky === 'night' ? 'night' : 'meadow', { mode: 'lesson' });
      const rg = G(); g.add(rg); const r2 = photoStand(rg, id);
      if (PHOTO[id].sky === 'night') { const tw = W.sparkles(40, [6, 3.5, 2], 0xFFF3C0, 0.12, 0.9); tw.position.z = -1.6; rg.add(tw); }
      if (PHOTO[id].num) { const n = PHOTO[id].num, ph = PHOTO[id]; let h = 2.35 * (ph.s || 1), w = h * ph.w / ph.h; if (w > ph.wm) h = ph.wm * ph.h / ph.w; // the Arabic numeral floats above the counted things
        const lb = W.label(String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]), { h: 0.62, border: '#0097A7', color: '#00353B', font: '700 150px Amiri, serif' }); lb.position.set(0, h + 0.5, 0); rg.add(lb); }
      if (id === 'ankabut' && P.web) { const wb = P.web(); wb.position.set(0, 1.25, -0.35); wb.scale.setScalar(1.25); rg.add(wb); }
      const anim = animator(g); const v = { p: [0, 2.1, 5.6], l: [0, 1.0, 0] };
      W.camTo(V(...v.p), V(...v.l), 1.0, 0.16); W.fitSubject(rg, V(...v.p), V(...v.l));
      W.onUpdate((dt, t) => { anim(dt, t); ENV.tick(dt); r2.update(t); });
      return;
    }
    const fn = R[id] || R.naam; const probe = G(); const res = fn(probe, { probe: true }) || {}; W.dispose(probe);
    const g = W.begin(res.night ? 'night' : (res.sky || 'day'), 0.8, 'flat'); BG.show(res.night ? 'night' : 'meadow', { mode: 'lesson', haze: !!res.haze });
    const rg = G(); g.add(rg); const r2 = fn(rg, {}) || {};
    const anim = animator(g); const v = r2.view || { p: [0, 2.1, 5.6], l: [0, 1.0, 0] };
    W.camTo(V(...v.p), V(...v.l), 1.0, 0.16); W.fitSubject(rg, V(...v.p), V(...v.l));
    W.onUpdate((dt, t) => { anim(dt, t); ENV.tick(dt); r2.update && r2.update(t, dt); });
  }

  // ---------------- thumbnails (sticker style, high contrast) ----------------
  let TR, TS, TC; const cache = {};
  function thumb(id, o) {
    id = lookOf(id);
    if (PHOTO[id] && !(o && o.scene)) return photoURL(id);   // o.scene: the drawn scene (a picture whose bubble would give an answer away)
    if (cache[id]) return cache[id];
    try {
      if (!TR) {
        const cv = document.createElement('canvas'); cv.width = cv.height = 256;
        TR = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true }); TR.setPixelRatio(1); TR.setSize(256, 256, false); TR.setClearColor(0x000000, 0);
        TR.outputEncoding = T.sRGBEncoding; TR.toneMapping = T.ACESFilmicToneMapping; TR.toneMappingExposure = 1.0;
        TS = new T.Scene(); TS.add(new T.HemisphereLight(0xEAF4FF, 0x8A9A6A, 0.75)); const d = new T.DirectionalLight(0xFFF1DC, 2.0); d.position.set(3, 6, 5); TS.add(d); const f2 = new T.DirectionalLight(0xBFD8FF, 0.45); f2.position.set(-4, 2, 3); TS.add(f2);
        TC = new T.PerspectiveCamera(32, 1, 0.1, 200);
      }
      const g = G(); const rg = G(); g.add(rg); const res = (R[id] || R.naam)(rg, { thumb: true }) || {};
      const an = animator(g); an(0.016, res.pose ?? 0.6); res.update && res.update(res.pose ?? 0.6, 0.016);
      TS.add(g); g.updateMatrixWorld(true); const box = new T.Box3(); rg.traverse(o => { if (o.isMesh && !o.userData.pulse && o.material && !o.material.map) box.expandByObject(o); else if (o.isSprite && o.renderOrder === 5) { const p = o.getWorldPosition(V()); box.expandByPoint(p.clone().add(V(o.scale.x / 2, o.scale.y / 2, 0))); box.expandByPoint(p.clone().sub(V(o.scale.x / 2, o.scale.y / 2, 0))); } });
      if (box.isEmpty()) box.set(V(-1, 0, -1), V(1, 1.5, 1)); const c = box.getCenter(V()), sz = box.getSize(V());
      const half = Math.tan(T.MathUtils.degToRad(TC.fov / 2)); const dist = Math.max(sz.x * 0.52, sz.y * 0.58) / half + sz.z * 0.3 + 0.3;
      const dir = V(0, 0.42, 1).normalize(); TC.position.copy(c).addScaledVector(dir, dist); TC.lookAt(c.x, c.y - sz.y * 0.03, c.z);
      const sh = W.blob(Math.max(sz.x, sz.z) * 0.55); sh.position.set(c.x, box.min.y + 0.01, c.z); g.add(sh);
      TR.render(TS, TC); const url = TR.domElement.toDataURL('image/png'); TS.remove(g); W.dispose(g); cache[id] = url; return url;
    } catch (e) { console.warn('thumb', id, e); return ''; }
  }

  // ---------------- home garden ----------------
  let gardenFlowers = {};
  function garden(learned = [], opts = {}) {
    W.begin(opts.night ? 'night' : 'day', 0.6, 'flat'); gardenFlowers = {};
    BG.show(opts.night ? 'night' : 'meadow', { mode: 'home', flowers: learned, plant: opts.plant, soft: opts.soft });
    W.camTo(V(0, 5.2, 10.2), V(0, 0.6, -1), 0, 0);
    if (opts.plant) W.wait(1.9, () => W.celebrate(V(0, 1.6, 0), 90));
    W.onUpdate(() => {});
  }
  function petals(g, n = 60, cols = [0xF8BBD0, 0xFFFFFF, 0xFFE082]) {
    const geo = new T.PlaneGeometry(0.09, 0.07); const mat = new T.MeshBasicMaterial({ side: T.DoubleSide, transparent: true, opacity: 0.9 }); mat.toneMapped = false; const im = new T.InstancedMesh(geo, mat, n); const col = new T.Color(); const ps = [];
    for (let i = 0; i < n; i++) { col.set(cols[i % cols.length]); im.setColorAt(i, col); ps.push({ p: V(rr(-9, 9), rr(0, 7), rr(-8, 8)), s: rr(0.3, 0.7), r: rnd() * 6 }); }
    im.instanceColor.needsUpdate = true; im.frustumCulled = false; g.add(im); const d = new T.Object3D();
    return (dt, t) => { ps.forEach((q, i) => { q.p.y -= q.s * dt * 0.6; q.p.x += Math.sin(t + i) * dt * 0.3; if (q.p.y < 0) q.p.y = 7; d.position.copy(q.p); d.rotation.set(t * q.s * 2 + q.r, t * q.s, q.r); d.updateMatrix(); im.setMatrixAt(i, d.matrix); }); im.instanceMatrix.needsUpdate = true; };
  }
  // story ground: terrain by palette (meadow uses the shared world)
  function ground(g, color) {
    const pal = { 0xB08A5A: 'night', 0xE6C892: 'desert', 0x6B5A44: 'night', 0x4E5A3C: 'valley', 0xDCC193: 'desert' }[color];
    if (!pal && color !== 0x8DBF63) { W.showEnv('meadow'); return; }
    const t = W.terrain({ pal: pal || 'meadow', flat: 9, hills: pal === 'desert' ? 1.4 : 0.9, seg: 110 }); g.add(t.mesh);
  }
  // ---------------- stories ----------------
  const ST = {};
  function ground(g, color = 0x93C973, r = 80) { g.add(mesh(new T.CircleGeometry(r, 48).rotateX(-Math.PI / 2), M(color), 0, 0, 0, false)); }
  function ring(g, n, rad, make, z0 = -4) { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; const o = make(i); o.position.set(Math.cos(a) * rad, 0, Math.sin(a) * rad + z0); g.add(o); } }

  ST.bismillah = g => {
    W.setSky('dawn', 0.01); W.showEnv('meadow'); stage(g, 2.6); const t = P.table(); t.position.set(0, 0.14, -0.4); g.add(t); const pl = G(P.plate()); pl.position.y = 0.91; t.add(pl);
    const fr = [[-0.2, 0.1, 'date'], [0, 0.22, 'date'], [0.2, 0.1, 'date'], [-0.18, -0.15, 'apple'], [0.2, -0.18, 'grapes']].map(q => { const f = P.fruit(q[2]); f.position.set(q[0], 0.06, q[1]); pl.add(f); hide(f); return f; });
    const sun = P.sun(1.6); sun.position.set(-6, -3, -16); g.add(sun); const cl = clouds(g, 6, 14, [3, 6]);
    [[-2.3, -1.2], [2.4, -1.5], [-1.8, 1.6]].forEach((q, i) => { const tr = P.tree(0.9, i === 1 ? 0xF29425 : 0, i); tr.position.set(q[0], 0, q[1]); g.add(tr); });
    let lab = null;
    const setLab = (txt, col) => { if (lab) g.remove(lab); lab = W.label(txt, { h: 0.72, border: col, color: '#04342C' }); lab.position.set(0, 2.0, -0.4); g.add(lab); pop(lab, 0.7); };
    return { update: dt => cl(dt), page: cue => {
      if (cue === 'dawn') { W.setSky('dawn', 0.5); W.to(sun.position, { y: 7 }, 3.5, E.out); W.wait(1.2, () => W.setSky('day', 2.5)); W.camTo(V(0, 2.6, 7.5), V(0, 1, 0), 1.4, 0.2); }
      if (cue === 'food') { W.setSky('day', 0.6); sun.position.y = 7; fr.forEach((f, i) => pop(f, 0.5, 0.3 + i * 0.25)); W.camTo(V(0, 2.3, 3.9), V(0, 0.95, -0.4), 1.4, 0.1); }
      if (cue === 'bi') { fr.forEach(f => f.scale.setScalar(1)); setLab('بِسْمِ اللّٰهِ', '#1D9E75'); const s = W.sparkles(30, [2, 1.5, 1.5], 0xFFE7A0, 0.15, 1); s.position.z = -0.4; g.add(s); W.camTo(V(0, 2.4, 4.2), V(0, 1.2, -0.4), 1.2, 0.1); }
      if (cue === 'li') { fr.forEach(f => f.scale.setScalar(1)); setLab('اَلْحَمْدُ لِلّٰهِ', '#EF9F27'); const h = W.icon('heart', '#E2536F', 0.5); h.position.set(0.9, 1.2, -0.4); g.add(h); W.to(h.position, { y: 2.6 }, 2.5); W.wait(0.6, () => W.celebrate(V(0, 1.6, -0.4), 90)); }
    } };
  };

  ST.ark = g => {
    W.setSky('day', 0.01); ground(g, 0x8DBF63);
    const judi = mesh(W.jitter(new T.CylinderGeometry(1.5, 3.4, 3.4, 10, 3), 0.3), M(0x9C8268), 0, 1.7, -2); g.add(judi);
    for (let i = 0; i < 7; i++) { const m = P.mountain(rr(2, 4), rr(2, 3), [0xA88B6E, 0x8F7A62, 0xB59A7C][i % 3]); m.position.set(rr(-16, 16), 0, rr(-22, -12)); g.add(m); }
    const sea = P.water(90, 90, 60, { amp: 0.12, deep: 0x0B4A8C, shallow: 0x2C8FD6 }); sea.position.y = -0.6; g.add(sea);
    const ark = P.ark(); ark.position.set(-4.5, 0.42, 1.8); ark.rotation.y = 0.25; g.add(ark); const parts = ark.children.slice(); parts.forEach(hide);
    const rain = P.rain(700, 22, 10); rain.position.set(-2, 0, 0); rain.visible = false; g.add(rain);
    const sun = P.sun(1.4); sun.position.set(6, 9, -16); sun.visible = false; g.add(sun);
    const cl = clouds(g, 8, 16, [6, 9], [1.4, 2.4]);
    let level = -0.6, floating = false, onTop = false;
    return { update: (dt, t) => { cl(dt); if (rain.visible) rain.userData.fall(dt); sea.position.y = level; sea.userData.wave(t, 0.09);
      if (floating) { ark.position.y = level + 0.42 + Math.sin(t * 1.6) * 0.08; ark.rotation.z = Math.sin(t * 1.3) * 0.04; } else if (onTop) { ark.rotation.z *= 0.95; } },
      page: cue => {
        if (cue === 'build') { W.setSky('day', 0.6); parts.forEach((p, i) => pop(p, 0.5, i * 0.18)); W.camTo(V(-1.6, 3, 9.5), V(-3.6, 0.9, 0), 1.4, 0.2); }
        if (cue === 'rain') { parts.forEach(p => p.scale.setScalar(1)); W.setSky('dusk', 1.5); rain.visible = true; rain.material.opacity = 0.7; floating = true; W.to({ get l() { return level; }, set l(v) { level = v; } }, { l: 3.0 }, 5, E.inout); W.camTo(V(-1, 5.5, 13), V(-2.5, 2.5, 0), 2, 0.25); }
        if (cue === 'safe') { level = Math.max(level, 3.0); floating = true; rain.visible = true; W.setSky('dusk', 0.5); W.to(ark.userData.win, { emissiveIntensity: 1.4 }, 1.5); W.camTo(V(-3, 4.6, 7.5), V(-4.2, 3.6, 1.6), 1.6, 0.15); }
        if (cue === 'stop') { level = Math.max(level, 3.0); floating = true; ark.userData.win.emissiveIntensity = 1.2; W.to(rain.material, { opacity: 0 }, 1.5, E.out, 0, () => rain.visible = false); W.setSky('day', 2.5); sun.visible = true; pop(sun, 1.2, 1); W.camTo(V(-2, 6, 13), V(-2, 3, -2), 2, 0.2); }
        if (cue === 'rest') { rain.visible = false; sun.visible = true; sun.scale.setScalar(1.4); W.setSky('day', 0.5); level = Math.max(level, 3.0); floating = true;
          W.to(ark.position, { x: 0, z: -2 }, 2.4, E.inout); W.to(ark.rotation, { y: 0 }, 2.4, E.inout);
          W.wait(2.4, () => { floating = false; onTop = true; W.to(ark.position, { y: 3.4 + 0.4 }, 0.9, E.out); W.to({ get l() { return level; }, set l(v) { level = v; } }, { l: -0.4 }, 4, E.inout); W.wait(1.2, () => W.celebrate(V(0, 4.6, -2), 100)); });
          W.camTo(V(0, 5.5, 12), V(0, 2.6, -2), 2.5, 0.2); }
      } };
  };

  ST.cave = g => {
    W.setSky('night', 0.01); ground(g, 0xB08A5A);
    const mt = P.mountain(4.2, 3.6, 0x8C6F52); mt.position.z = -3; g.add(mt);
    const mouth = new T.Mesh(new T.CircleGeometry(0.85, 24, 0, Math.PI), M(0x1A120C)); mouth.position.set(0, 0, 0.42); g.add(mouth);
    const archR = mesh(new T.TorusGeometry(0.9, 0.16, 6, 14, Math.PI), M(0x7A604A), 0, 0, 0.44); g.add(archR);
    const inGlow = W.glow(0xFFD58A, 1.6, 0); inGlow.position.set(0, 0.45, 0.5); g.add(inGlow);
    for (let i = 0; i < 9; i++) { const m = P.mountain(rr(2.5, 5), rr(2, 3.5), [0x7E6550, 0x957A60, 0x6E5844][i % 3]); m.position.set(rr(-18, 18), 0, rr(-20, -9)); g.add(m); }
    const steps = []; for (let i = 0; i < 12; i++) { const k = i / 11; const s = mesh(new T.CircleGeometry(0.1, 10).rotateX(-Math.PI / 2), M(0x7A5A38), lerp(-5, -0.25, k) + (i % 2 ? 0.12 : -0.12), 0.02, lerp(5, 0.9, k), false); s.scale.set(1, 1, 1.5); hide(s); g.add(s); steps.push(s); }
    const torches = [0, 1].map(i => { const tg = G(mesh(new T.CylinderGeometry(0.04, 0.05, 1.1, 6), M(0x6B4A2A), 0, 0.55, 0), (() => { const f = P.fire(0.35); f.position.y = 1.1; return f; })()); tg.position.set(-8 - i * 0.8, 0, 3.5 + i * 0.6); tg.visible = false; g.add(tg); return tg; });
    const town = G(); [[9, -9], [10.5, -10], [11.5, -8.6], [8, -10.6], [12.6, -10.4]].forEach((q, i) => { const h = P.house(rr(0.9, 1.4), rr(0.7, 1.1)); h.position.set(q[0], 0, q[1]); town.add(h); }); [[7.5, -8], [13.5, -9], [10, -7.5]].forEach(q => { const p = P.palm(1.2); p.position.set(q[0], 0, q[1]); town.add(p); }); town.visible = false; g.add(town);
    const sp = W.sparkles(40, [3, 2, 1.5], 0xFFE7A0, 0.14, 0.4); sp.position.set(0, 0, 0.6); sp.visible = false; g.add(sp);
    return { page: cue => {
      if (cue === 'walk') { W.setSky('night', 0.5); steps.forEach((s, i) => pop(s, 0.3, 0.3 + i * 0.22)); W.camTo(V(-3.5, 3, 9.5), V(-1, 0.8, 0), 1.6, 0.2); }
      if (cue === 'inside') { steps.forEach(s => s.scale.set(1, 1, 1.5)); W.to(inGlow.material, { opacity: 0.85 }, 1.5); W.camTo(V(0, 1.4, 4.6), V(0, 0.6, 0), 1.6, 0.1); }
      if (cue === 'near') { inGlow.material.opacity = 0.5; torches.forEach((tg, i) => { tg.visible = true; tg.position.set(-8 - i * 0.8, 0, 3.5 + i * 0.6); W.to(tg.position, { x: -2.6 - i * 0.7, z: 1.9 + i * 0.5 }, 3, E.inout); }); W.camTo(V(-1.5, 2.2, 7.5), V(-1.2, 0.8, 0.8), 1.6, 0.15); }
      if (cue === 'calm') { torches.forEach((tg, i) => { tg.visible = true; W.to(tg.position, { x: -11 - i, z: 6 + i }, 3.5, E.inout, 0.6); }); W.to(inGlow.material, { opacity: 1 }, 1.5); inGlow.scale.setScalar(2.2); sp.visible = true; W.camTo(V(0, 1.6, 5), V(0, 0.8, 0), 1.6, 0.1); }
      if (cue === 'dawn') { torches.forEach(tg => tg.visible = false); W.setSky('dawn', 2.5); town.visible = true; W.camTo(V(3, 3.5, 9), V(8, 1, -7), 2.4, 0.2); }
    } };
  };

  ST.rock = g => {
    W.setSky('desert', 0.01); ground(g, 0xE6C892);
    for (let i = 0; i < 12; i++) { const d = mesh(new T.SphereGeometry(rr(3, 7), 14, 8), M([0xE0BE85, 0xD9B47A, 0xEACB96][i % 3]), rr(-26, 26), -rr(1.6, 3), rr(-30, -6), false); d.scale.y = 0.35; g.add(d); }
    const rock = P.rock(1, 0x6F5B4A); rock.scale.set(1.25, 1.0, 1.1); rock.position.y = 0.85; g.add(rock);
    const sun = P.sun(1.6); sun.position.set(5, 10, -18); g.add(sun);
    const staff = P.staff(); staff.position.set(1.1, 1.4, 0.8); staff.rotation.z = 0.6; hide(staff); g.add(staff);
    const flash = W.glow(0xBFE6FF, 2.5, 0); flash.position.set(0.6, 1.2, 0.9); g.add(flash);
    const em = []; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; em.push({ x: Math.cos(a) * 1.05, y: 0.75, z: Math.sin(a) * 1.0, dx: Math.cos(a), dz: Math.sin(a) }); }
    const ft = P.fountain(em); g.add(ft);
    const pools = em.map(e => { const p = P.pool(0.55); p.position.set(e.dx * 2.55, 0.03, e.dz * 2.4); hide(p); g.add(p); return p; });
    const palms = []; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + 0.2; const p = P.palm(0.9); p.position.set(Math.cos(a) * 4.2, 0, Math.sin(a) * 4); hide(p); g.add(p); palms.push(p); }
    const dua = W.sparkles(30, [3, 3, 2], 0xFFE7A0, 0.15, 0.3); dua.position.z = 2.5; dua.visible = false; g.add(dua);
    return { update: (dt, t) => { ft.userData.step(dt); if (dua.visible) dua.position.y = (t * 0.5) % 2; }, page: cue => {
      if (cue === 'hot') { W.camTo(V(0, 2.6, 7.6), V(0, 1, 0), 1.4, 0.2); }
      if (cue === 'ask') { dua.visible = true; W.camTo(V(0, 2.0, 7.4), V(0, 1.3, 0), 1.4, 0.15); }
      if (cue === 'staff') { dua.visible = false; pop(staff, 0.7); W.to(staff.rotation, { z: 0.05 }, 0.5, E.in, 1.0, () => { flash.material.opacity = 1; W.to(flash.material, { opacity: 0 }, 0.8); }); W.camTo(V(1.5, 2.5, 6.8), V(0.3, 1.1, 0), 1.2, 0.1); }
      if (cue === 'burst') { staff.scale.setScalar(1); staff.rotation.z = 0.05; ft.userData.on = true; pools.forEach((p, i) => pop(p, 0.8, 0.6 + i * 0.08)); W.camTo(V(0, 4.2, 8.4), V(0, 0.8, 0), 1.6, 0.2); }
      if (cue === 'drink') { ft.userData.on = true; ft.userData.str = 0.75; pools.forEach(p => p.scale.setScalar(1)); palms.forEach((p, i) => pop(p, 0.9, i * 0.15)); W.wait(1.4, () => W.celebrate(V(0, 2, 0), 100)); W.camTo(V(0, 5.5, 10), V(0, 0.8, 0), 2, 0.25); }
    } };
  };

  ST.isra = g => {
    W.setSky('night', 0.01); ground(g, 0x6B5A44);
    const ka = P.kaaba(); ka.position.set(-5, 0, 0); g.add(ka); const court = mesh(new T.CircleGeometry(2.6, 40).rotateX(-Math.PI / 2), M(0xEDE6D8), -5, 0.02, 0, false); g.add(court);
    const kr = P.ring(2.2, 0xFAC775); kr.position.set(-5, 0.04, 0); kr.visible = false; g.add(kr);
    const dm = P.dome(); dm.position.set(5, 0.3, -6); g.add(dm); g.add(mesh(new T.BoxGeometry(5, 0.3, 4), M(0xD9CBB0), 5, 0.15, -6));
    [[3, -4.2], [7.2, -4.4], [3.3, -7.8], [7, -7.9]].forEach(q => { const t = P.tree(0.6, 0, 2); t.position.set(q[0], 0.3, q[1]); g.add(t); });
    const dg = W.glow(0xFFE29A, 5, 0); dg.position.set(5, 2.2, -6); g.add(dg);
    for (let i = 0; i < 10; i++) { const m = P.mountain(rr(2.5, 5), rr(2, 3.5), [0x5E4C3A, 0x6E5A44, 0x4F3F30][i % 3]); const a = i / 10 * Math.PI; m.position.set(-5 + Math.cos(a + Math.PI / 2) * rr(7, 10), 0, Math.sin(a + Math.PI / 2) * 6 + 6 - 14); g.add(m); }
    const curve = new T.QuadraticBezierCurve3(V(-5, 2.2, 0), V(0, 8, -2), V(5, 2.6, -6));
    const tube = new T.Mesh(new T.TubeGeometry(curve, 90, 0.07, 8, false), B(0xFFE29A, { add: true, o: 0.95 })); tube.geometry.setDrawRange(0, 0); g.add(tube);
    const head = W.glow(0xFFF1C2, 1.4, 0); g.add(head);
    const sp = W.sparkles(80, [16, 8, 10], 0xFFFFFF, 0.18, 1); sp.position.z = -3; sp.visible = false; g.add(sp);
    let prog = 0; const total = tube.geometry.index.count;
    return { update: () => { tube.geometry.setDrawRange(0, Math.floor(prog * 90) * 8 * 6); if (prog > 0 && prog < 1) { head.material.opacity = 1; head.position.copy(curve.getPoint(prog)); } else head.material.opacity = prog >= 1 ? 0.6 : 0; if (prog >= 1) head.position.copy(curve.getPoint(1)); }, page: cue => {
      const P0 = { get v() { return prog; }, set v(x) { prog = x; } };
      if (cue === 'night') { prog = 0; W.camTo(V(0, 4.6, 13), V(0, 1.6, -3), 1.6, 0.25); }
      if (cue === 'from') { prog = 0; kr.visible = true; W.camTo(V(-4, 3, 5.4), V(-5, 1, 0), 1.6, 0.1); }
      if (cue === 'to') { kr.visible = true; prog = 0; W.to(P0, { v: 1 }, 3.4, E.inout, 0.4, () => W.to(dg.material, { opacity: 0.9 }, 1)); W.camTo(V(0, 6, 12), V(0, 3, -3), 1.8, 0.15); W.wait(2.8, () => W.camTo(V(4.6, 3.4, -0.6), V(5, 1.4, -6), 1.8, 0.1)); }
      if (cue === 'wow') { prog = 1; dg.material.opacity = 0.9; sp.visible = true; W.camTo(V(0, 6.5, 15), V(0, 2.5, -3), 2.2, 0.25); W.wait(1, () => W.celebrate(V(0, 4, -2), 80)); }
    } };
  };

  ST.staff = g => {
    W.setSky('night', 0.01); ground(g, 0x4E5A3C);
    const tur = P.mountain(5.5, 5, 0x6A5A48); tur.position.set(0, 0, -11); g.add(tur);
    for (let i = 0; i < 8; i++) { const m = P.mountain(rr(2.5, 4.5), rr(2.5, 4), [0x5A4C3C, 0x665644][i % 2]); m.position.set(rr(-18, 18) || 6, 0, rr(-16, -6)); if (Math.abs(m.position.x) < 5) m.position.x += 9 * Math.sign(m.position.x || 1); g.add(m); }
    const fire = P.fire(0.5); fire.position.set(0, 5.4, -11); g.add(fire);
    const rays = P.rays(0xFFE7A0, 6, 9); rays.position.set(0, 5.2, -11); rays.visible = false; g.add(rays);
    const big = W.glow(0xFFD58A, 9, 0); big.position.set(0, 5.8, -11); g.add(big);
    for (let i = 0; i < 14; i++) { const k = i / 13; g.add(mesh(W.jitter(new T.DodecahedronGeometry(0.16, 0), 0.05), M(0x8A7A66), Math.sin(k * 5) * 0.8, 0.06, lerp(5, -7, k))); }
    const staff = P.staff(); staff.position.set(0, 1.2, 1.2); hide(staff); g.add(staff); const sg = W.glow(0xFFE7A0, 2.5, 0); sg.position.set(0, 2.2, 1.2); g.add(sg);
    const sp = W.sparkles(50, [8, 5, 6], 0xFFE7A0, 0.16, 2); sp.position.z = -9; sp.visible = false; g.add(sp);
    const snake = P.snake(0x6B8E23); snake.position.set(0, 0, 1.2); snake.visible = false; g.add(snake); const fl = W.glow(0xFFF1C2, 3.5, 0); fl.position.set(0, 0.6, 1.2); g.add(fl); let spin = true, wig = 0;
    return { update: (dt, t) => { if (spin && staff.scale.x > 0.01) staff.rotation.y = t * 0.6; if (snake.visible) snake.userData.wave(t, wig, 0.32); fl.material.opacity *= 0.96; }, page: cue => {
      if (!['throw', 'snake', 'back'].includes(cue)) { snake.visible = false; spin = true; staff.rotation.set(0, 0, 0); staff.position.set(0, 1.2, 1.2); }
      if (cue === 'throw') { snake.visible = false; spin = false; full(staff); sg.material.opacity = 0.5; staff.rotation.set(0, 0, 0); staff.position.set(0, 1.2, 1.2); W.to(staff.position, { x: 1.05, y: 0.06 }, 0.9, E.in, 0.6); W.to(staff.rotation, { z: PI / 2 }, 0.9, E.in, 0.6); W.camTo(V(0.6, 2.0, 5.4), V(0, 0.8, 1.2), 1.4, 0.06); }
      if (cue === 'snake') { spin = false; hide(staff); sg.material.opacity = 0; snake.visible = true; wig = 1; pop(snake, 0.5, 0.1); fl.material.opacity = 1; W.camTo(V(0.9, 2.3, 5.2), V(0.1, 0.4, 1.2), 1.2, 0.05); }
      if (cue === 'back') { spin = true; snake.visible = true; full(snake); wig = 0.3; W.to(snake.scale, { x: 0.001, y: 0.001, z: 0.001 }, 0.6, E.in, 0.8, () => { snake.visible = false; }); staff.rotation.set(0, 0, 0); staff.position.set(0, 1.2, 1.2); pop(staff, 0.7, 1.3); W.wait(1.3, () => { fl.material.opacity = 1; sg.material.opacity = 1; sg.scale.setScalar(3.5); }); W.camTo(V(0.8, 2.6, 6.2), V(0, 1.8, 1.2), 1.4, 0.08); }
      if (cue === 'dark') { fire.scale.setScalar(0.35); W.camTo(V(0, 2, 9), V(0, 2.4, -6), 1.6, 0.2); }
      if (cue === 'fire') { W.to(fire.scale, { x: 0.9, y: 0.9, z: 0.9 }, 1.5); W.to(big.material, { opacity: 0.35 }, 1.5); W.camTo(V(0, 3, 2), V(0, 4.5, -11), 2.4, 0.15); }
      if (cue === 'call') { fire.scale.setScalar(0.9); rays.visible = true; sp.visible = true; W.to(big.material, { opacity: 0.85 }, 2); W.setSky('dusk', 2.5); W.camTo(V(0, 3.4, 1), V(0, 5, -11), 1.6, 0.12); }
      if (cue === 'ask') { rays.visible = true; big.material.opacity = 0.6; pop(staff, 0.9); W.to(sg.material, { opacity: 0.7 }, 1.2); W.camTo(V(0, 2.6, 6.4), V(0, 2.2, 1.2), 1.6, 0.08); }
      if (cue === 'staff') { staff.scale.setScalar(1); sg.material.opacity = 1; sg.scale.setScalar(3.5); const s2 = W.sparkles(30, [1.5, 2.5, 1.5], 0xFFE7A0, 0.14, 0.9); s2.position.z = 1.2; g.add(s2); W.camTo(V(0.8, 2.6, 6.2), V(0, 2.2, 1.2), 1.2, 0.08); }
    } };
  };

  ST.kaaba = g => {
    W.setSky('golden', 0.01); ground(g, 0xDCC193);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; const m = P.mountain(rr(3, 6), rr(3, 5), [0x9E7E5E, 0x8A6E52, 0xAE8E6C][i % 3]); m.position.set(Math.cos(a) * rr(13, 18), 0, Math.sin(a) * rr(13, 18) - 3); g.add(m); }
    g.add(mesh(new T.BoxGeometry(1.9, 0.1, 1.9), M(0xB4A58E), 0, 0.05, 0));
    const stones = []; const cols = [0x8E8174, 0x9C8E80, 0x7F7366];
    for (let L = 0; L < 6; L++) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { if (i > 0 && i < 3 && j > 0 && j < 3) continue; const s = mesh(new T.BoxGeometry(0.39, 0.29, 0.39), M(cols[(i + j + L) % 3]), -0.6 + i * 0.4, 0.25 + L * 0.3, -0.6 + j * 0.4); hide(s); g.add(s); stones.push(s); }
    const ka = P.kaaba(); hide(ka); g.add(ka);
    const sp = W.sparkles(40, [3, 4, 3], 0xFFE7A0, 0.16, 0.5); sp.visible = false; g.add(sp); const rays = P.rays(0xFFF1C2, 5, 8); rays.visible = false; g.add(rays);
    return { update: (dt, t) => { if (sp.visible) sp.position.y = (t * 0.4) % 1.5; }, page: cue => {
      if (cue === 'valley') { W.camTo(V(0, 3.4, 8), V(0, 0.8, 0), 1.6, 0.25); }
      if (cue === 'build') { stones.forEach((s, i) => pop(s, 0.35, 0.2 + i * 0.07)); W.camTo(V(2, 2.8, 5.6), V(0, 1, 0), 2, 0.15); }
      if (cue === 'dua') { stones.forEach(s => s.scale.setScalar(1)); sp.visible = true; rays.visible = true; W.camTo(V(0, 2, 5.2), V(0, 1.8, 0), 1.6, 0.1); }
      if (cue === 'done') { stones.forEach(s => s.scale.setScalar(1)); sp.visible = true; ka.scale.setScalar(0.001); W.to(ka.scale, { x: 1.03, y: 1.03, z: 1.03 }, 1.2, E.back, 0.3, () => stones.forEach(s => s.visible = false)); W.wait(1.4, () => W.celebrate(V(0, 2.4, 0), 100)); W.camTo(V(-2.8, 2.6, 5.6), V(0, 1, 0), 2.2, 0.2); }
    } };
  };

  ST.mihrab = g => {
    W.setSky('room', 0.01);
    g.add(mesh(new T.BoxGeometry(14, 0.2, 10), M(0xD8B98A), 0, -0.1, 0)); g.add(mesh(new T.BoxGeometry(14, 6, 0.3), M(0xF3E3C3), 0, 3, -2.2)); [-1, 1].forEach(k => g.add(mesh(new T.BoxGeometry(0.3, 6, 10), M(0xEDD9B2), k * 6.5, 3, 2.5)));
    const mh = P.mihrab(); mh.position.set(0, 0, -2.05); g.add(mh);
    for (let i = 0; i < 9; i++) g.add(mesh(new T.BoxGeometry(0.22, 0.22, 0.05), M([0x2F8F83, 0xE9B949, 0x378ADD][i % 3]), -2.4 + i * 0.6, 3.6, -2.03));
    const rug = mesh(new T.BoxGeometry(2.2, 0.03, 1.4), M(0xA32D2D), 0, 0.015, -0.6, false); g.add(rug); g.add(mesh(new T.BoxGeometry(1.9, 0.035, 1.1), M(0xE9B949), 0, 0.02, -0.6, false)); g.add(mesh(new T.BoxGeometry(1.7, 0.04, 0.9), M(0x7A1F2A), 0, 0.025, -0.6, false));
    const lamp = P.lamp(); lamp.position.set(0, 2.3, -1.2); g.add(lamp);
    const fr = [['grapes', -0.5, -0.5], ['pom', -0.15, -0.75], ['date', 0.15, -0.45], ['orange', 0.45, -0.7], ['apple', 0.05, -0.2], ['date', 0.3, -0.25]].map(q => { const f = P.fruit(q[0]); f.position.set(q[1], 0.04, q[2]); f.scale.setScalar(1.3); hide(f); g.add(f); return f; });
    const rays = P.rays(0xFFF1C2, 4, 6); rays.position.set(-3.5, 0, 0.5); rays.rotation.z = -0.5; g.add(rays);
    const sp = W.sparkles(30, [2, 1.5, 1.5], 0xFFE7A0, 0.14, 0.2); sp.position.z = -0.5; sp.visible = false; g.add(sp);
    const fl = []; for (let i = 0; i < 10; i++) { const f = P.flower([0xED93B1, 0xFAC775, 0xAFA9EC][i % 3], 0.5); f.position.set(i < 5 ? -5.8 : 5.8, 0, -1.5 + (i % 5) * 1.0); hide(f); g.add(f); fl.push(f); }
    return { update: (dt, t) => { lamp.rotation.z = Math.sin(t * 0.9) * 0.04; }, page: cue => {
      if (cue === 'room') { W.camTo(V(0, 1.9, 5.6), V(0, 1.4, -1), 1.6, 0.12); }
      if (cue === 'fruit') { fr.forEach((f, i) => pop(f, 0.5, 0.3 + i * 0.3)); W.camTo(V(0, 1.7, 2.6), V(0, 0.2, -0.5), 1.6, 0.06); }
      if (cue === 'ask') { fr.forEach(f => f.scale.setScalar(1.3)); sp.visible = true; W.camTo(V(0.8, 1.3, 1.9), V(0, 0.2, -0.5), 1.4, 0.05); }
      if (cue === 'dua') { fr.forEach(f => f.scale.setScalar(1.3)); W.to(lamp.userData.glow.scale, { x: 4, y: 4 }, 1.5); rays.children.forEach(c => W.to(c.material, { opacity: 0.2 }, 1.5)); W.camTo(V(0, 2.3, 4.6), V(0, 2, -1), 1.6, 0.1); }
      if (cue === 'answer') { fr.forEach(f => f.scale.setScalar(1.3)); fl.forEach((f, i) => pop(f, 0.7, i * 0.12)); W.wait(1, () => W.celebrate(V(0, 1.8, -0.5), 100)); W.camTo(V(0, 2.6, 7), V(0, 1.4, -1), 2, 0.15); }
    } };
  };

  ST.names = g => {
    W.setSky('dawn', 0.01); W.showEnv('meadow'); const cl = clouds(g, 6, 16, [5, 8.5]);
    const orb = W.glow(0xFFF1C2, 2.2, 0.9); orb.position.y = 1.6; g.add(orb); const osp = W.sparkles(30, [2, 2, 2], 0xFFF1C2, 0.15, 0.6); g.add(osp);
    const items = [[P.sun(0.32), 'شَمْسٌ'], [P.crescent(0xFAC775, 0.3), 'قَمَرٌ'], [P.tree(0.45), 'شَجَرَةٌ'], [mesh(new T.SphereGeometry(0.22, 14, 10), M(0x4AA8E8, { f: false, r: 0.2 })), 'مَآءٌ'], [P.mountain(0.8, 0.55, 0xA88B6E, true), 'جَبَلٌ'], [P.star(0xFAC775, 0.22), 'نَجْمٌ']];
    const slots = [[-1.0, 2.75], [0, 2.75], [1.0, 2.75], [-1.0, 0.95], [0, 1.25], [1.0, 0.95]]; const order = [0, 1, 5, 3, 4, 2];
    const objs = items.map((q, i) => { const o = q[0]; const sl = slots[order[i]]; const ground = i === 2 || i === 4; o.position.set(sl[0], ground ? (sl[1] > 2 ? 2.1 : 0.15) : sl[1], 0.6); if (i === 3) o.position.y = 1.25; hide(o); g.add(o);
      const lb = W.label(q[1], { h: 0.34 }); lb.position.set(o.position.x, sl[1] > 2 ? 2.1 : 0.32, o.position.z + 0.35); hide(lb); g.add(lb); const qi = W.icon('q', '#378ADD', 0.38); qi.position.copy(lb.position); hide(qi); g.add(qi); return { o, lb, qi }; });
    const tree = P.tree(1.5, 0xE24B4A, 1); tree.position.set(0, 0, -1.6); hide(tree); g.add(tree); const tr = P.ring(1.2, 0xED93B1); tr.position.set(0, 0.02, -1.6); tr.visible = false; g.add(tr);
    const fl = []; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; const f = P.flower([0xED93B1, 0xFAC775, 0xAFA9EC, 0xF0997B][i % 4], 0.45); f.position.set(Math.cos(a) * 3, 0, Math.sin(a) * 2.6 - 0.5); hide(f); g.add(f); fl.push(f); }
    const show = (k, s) => k.scale.setScalar(s);
    return { update: (dt, t) => { cl(dt); objs.forEach((q, i) => { q.o.rotation.y = Math.sin(t * 0.6 + i) * 0.4; }); }, page: cue => {
      if (cue === 'start') { W.setSky('golden', 2.5); W.camTo(V(0, 2.2, 7), V(0, 1.2, 0), 1.6, 0.2); }
      if (cue === 'names') { W.to(orb.material, { opacity: 0.15 }, 1); W.to(osp.scale, { x: 0.001, y: 0.001, z: 0.001 }, 1); objs.forEach((q, i) => { pop(q.o, 0.6, 0.2 + i * 0.45); pop(q.lb, 0.5, 0.45 + i * 0.45); hide(q.qi); }); W.camTo(V(0, 2.3, 6.6), V(0, 1.55, 0), 1.4, 0.12); }
      if (cue === 'ask') { objs.forEach(q => { full(q.o); hide(q.lb); pop(q.qi, 0.4, 0.1); }); }
      if (cue === 'told') { objs.forEach((q, i) => { full(q.o); hide(q.qi); pop(q.lb, 0.5, i * 0.25); }); W.wait(1.6, () => W.celebrate(V(0, 1.4, 0), 80)); }
      if (cue === 'tree') { objs.forEach(q => { W.to(q.o.scale, { x: 0.001, y: 0.001, z: 0.001 }, 0.5); W.to(q.lb.scale, { x: 0.001, y: 0.001 }, 0.4); hide(q.qi); }); orb.material.opacity = 0; pop(tree, 1.0, 0.4); tr.visible = true; W.camTo(V(0, 2.4, 5.2), V(0, 1.6, -1.6), 1.6, 0.1); }
      if (cue === 'sorry') { objs.forEach(q => { hide(q.o); hide(q.lb); hide(q.qi); }); full(tree); tr.visible = false; fl.forEach((f, i) => pop(f, 0.6, i * 0.1)); osp.visible = true; osp.scale.setScalar(1); W.setSky('golden', 1); W.camTo(V(0, 3, 8), V(0, 1, -0.6), 2, 0.2); }
    } };
  };

  ST.tree = g => {
    W.setSky('day', 0.01); const isl = P.island(3, 0x8FCB6B, false); g.add(isl); const cl = clouds(g, 9, 12, [-3, 9], [0.8, 1.6]);
    const mound = mesh(new T.SphereGeometry(0.4, 12, 8), M(0x8A5A30), 0, -0.15, 0); mound.scale.y = 0.5; g.add(mound);
    const seedO = P.seed(); seedO.position.y = 0.05; g.add(seedO); const sprout = P.sprout(); hide(sprout); g.add(sprout);
    const tree = P.tree(1.6, 0, 0); hide(tree); g.add(tree);
    const roots = G(); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; const len = rr(1.6, 2.6); const r = mesh(new T.CylinderGeometry(0.03, 0.09, len, 5), M(0x7A4E26), Math.cos(a) * 0.5, -len / 2, Math.sin(a) * 0.5); r.rotation.set(Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35); roots.add(r); }
    roots.position.y = -3.7; roots.scale.set(1, 0.001, 1); g.add(roots);
    const fruits = []; const fm = M(0xE24B4A, { f: false, e: 0x6A1010, ei: 0.2 }); for (let i = 0; i < 14; i++) { const a = rnd() * Math.PI * 2; const f = mesh(new T.SphereGeometry(0.1, 8, 6), fm, Math.cos(a) * 0.7, rr(-0.25, 0.7), Math.sin(a) * 0.7); hide(f); tree.userData.crown.add(f); fruits.push(f); }
    return { update: (dt, t) => { cl(dt); tree.userData.crown.rotation.z = Math.sin(t * 1.1) * 0.04; }, page: cue => {
      if (cue === 'seed') { W.camTo(V(0, 1.6, 5.6), V(0, 0.6, 0), 1.6, 0.15); }
      if (cue === 'grow') { W.to(seedO.scale, { x: 0.001, y: 0.001, z: 0.001 }, 0.5); pop(sprout, 0.6, 0.4); W.wait(1.3, () => { hide(sprout); pop(tree, 1.6, 0); }); W.camTo(V(0, 2.6, 8), V(0, 1.8, 0), 2, 0.15); }
      if (cue === 'roots') { seedO.scale.setScalar(0.001); tree.scale.setScalar(1.6); W.to(roots.scale, { y: 1 }, 2.2, E.out, 0.4); W.camTo(V(0, -2.2, 8.5), V(0, -2.6, 0), 2, 0.12); }
      if (cue === 'branches') { seedO.scale.setScalar(0.001); roots.scale.y = 1; W.to(tree.scale, { x: 2.3, y: 2.3, z: 2.3 }, 2.2, E.inout); W.camTo(V(0, 4.8, 9.5), V(0, 4.2, 0), 2.2, 0.15); }
      if (cue === 'fruit') { seedO.scale.setScalar(0.001); roots.scale.y = 1; tree.scale.setScalar(2.3); fruits.forEach((f, i) => pop(f, 0.4, 0.2 + i * 0.12)); W.wait(1.8, () => W.celebrate(V(0, 4, 0), 100)); W.camTo(V(0, 4.2, 9), V(0, 3.6, 0), 1.6, 0.15); }
    } };
  };

  ST.jannah = g => {
    W.setSky('golden', 0.01); ground(g, 0x86C466);
    const plat = G(); plat.add(mesh(new T.BoxGeometry(7, 0.5, 3), M(0x8FCB6B), 0, 1.6, -1.5)); plat.add(mesh(new T.BoxGeometry(7.05, 0.2, 3.05), M(0xE9D7B0), 0, 1.3, -1.5));
    [-3, -1, 1, 3].forEach(x => plat.add(mesh(new T.CylinderGeometry(0.18, 0.22, 1.3, 10), M(0xF4EBDD), x, 0.65, -0.2))); g.add(plat);
    const rv = P.river([[-16, -0.6], [0, -0.6], [16, -0.6]], 1.6); rv.position.y = 0.05; g.add(rv);
    const rv2 = P.river([[-16, 3.2], [0, 3.4], [16, 3.2]], 1.2); rv2.position.y = 0.05; g.add(rv2);
    const trees = []; [[-2.6, -1.8], [-1, -2.4], [0.8, -1.9], [2.6, -2.4], [-2, -0.8], [1.8, -0.8]].forEach((q, i) => { const t = i % 3 === 2 ? P.palm(0.8) : P.tree(0.75, 0, i); t.position.set(q[0], 1.85, q[1]); g.add(t); trees.push(t); });
    const fruits = []; trees.forEach(t => { if (!t.userData.crown) return; for (let i = 0; i < 6; i++) { const a = rnd() * Math.PI * 2; const f = mesh(new T.SphereGeometry(0.09, 8, 6), M([0xE24B4A, 0xF29425, 0x7A3FA0][i % 3], { f: false }), Math.cos(a) * 0.62, rr(-0.2, 0.6), Math.sin(a) * 0.62); hide(f); t.userData.crown.add(f); fruits.push(f); } });
    const dg = G(); for (let i = 0; i < 26; i++) { const f = P.flower([0xED93B1, 0xFAC775, 0xAFA9EC, 0xF0997B, 0xFFFFFF][i % 5], 0.35); f.position.set(rr(-3.3, 3.3), 1.85, rr(-2.9, -0.2)); dg.add(f); }
    for (let i = 0; i < 12; i++) { const t = P.tree(rr(1, 1.6), 0, i); const a = rr(0.2, Math.PI - 0.2); t.position.set(Math.cos(a) * rr(10, 16), 0, -Math.sin(a) * rr(8, 14) - 3); dg.add(t); } g.add(W.merge(dg));
    const fl = []; for (let i = 0; i < 30; i++) { const f = P.flower([0xED93B1, 0xFAC775, 0xAFA9EC, 0xF0997B][i % 4], rr(0.35, 0.55)); f.position.set(rr(-7, 7), 0, rr(1.6, 6) * (i % 2 ? 1 : -1) * 0 + rr(1.4, 2.4) + (i % 3) * 1.5); if (Math.abs(f.position.z - 3.2) < 0.8) f.position.z += 1.2; hide(f); g.add(f); fl.push(f); }
    const sp = W.sparkles(80, [14, 6, 8], 0xFFF1C2, 0.18, 0.5); sp.visible = false; g.add(sp); const rays = P.rays(0xFFF1C2, 6, 10); rays.position.set(0, 0, -3); rays.visible = false; g.add(rays);
    return { update: () => {}, page: cue => {
      if (cue === 'garden') { W.camTo(V(0, 4.6, 11), V(0, 1.6, -1), 1.6, 0.25); }
      if (cue === 'rivers') { W.camTo(V(1.2, 0.7, 4.6), V(0, 0.7, -0.6), 1.8, 0.1); }
      if (cue === 'fruit') { fruits.forEach((f, i) => pop(f, 0.4, 0.2 + i * 0.06)); W.camTo(V(0, 3.4, 5.6), V(0, 2.4, -1.6), 1.6, 0.12); }
      if (cue === 'forever') { fruits.forEach(f => f.scale.setScalar(1)); sp.visible = true; rays.visible = true; W.camTo(V(0, 5, 12), V(0, 2, -1), 2, 0.25); }
      if (cue === 'kind') { fruits.forEach(f => f.scale.setScalar(1)); sp.visible = true; fl.forEach((f, i) => pop(f, 0.5, i * 0.06)); W.wait(1.2, () => W.celebrate(V(0, 2.6, 2), 120)); W.camTo(V(0, 3.6, 10), V(0, 1.2, 1), 1.6, 0.2); }
    } };
  };

  ST.sky = g => {
    W.setSky('day', 0.01); const cl = clouds(g, 10, 18, [5, 10], [1.2, 2.2]); const dg = G(); ground(dg, 0x93C973);
    for (let i = 0; i < 12; i++) { const t = P.tree(rr(1, 1.5), 0, i); const a = rr(0, Math.PI * 2); t.position.set(Math.cos(a) * rr(7, 12), 0, Math.sin(a) * rr(7, 12) - 3); dg.add(t); }
    for (let i = 0; i < 30; i++) { const f = P.flower([0xED93B1, 0xFAC775, 0xAFA9EC][i % 3], rr(0.3, 0.5)); f.position.set(rr(-6, 6), 0, rr(-4, 4)); dg.add(f); } g.add(W.merge(dg));
    const sun = P.sun(1.4), moon = P.crescent(0xFAC775, 1.2); g.add(sun, moon);
    const st = []; for (let i = 0; i < 20; i++) { const s = P.star(0xFFE7A0, 0.16); s.position.set(rr(-10, 10), rr(5, 11), rr(-12, -5)); hide(s); g.add(s); st.push(s); }
    const rays = P.rays(0xFFF1C2, 7, 12); rays.position.set(0, 0, -6); rays.visible = false; g.add(rays); const sp = W.sparkles(90, [16, 8, 10], 0xFFF1C2, 0.2, 1); sp.visible = false; g.add(sp);
    let ang = Math.PI * 0.5, target = Math.PI * 0.5, orbit = false;
    const place = () => { sun.position.set(Math.cos(ang) * 9, Math.sin(ang) * 7 + 1, -8); moon.position.set(Math.cos(ang + Math.PI) * 9, Math.sin(ang + Math.PI) * 7 + 1, -8); };
    return { update: (dt, t) => { cl(dt); if (orbit) ang += dt * 0.5; else ang += (target - ang) * Math.min(1, dt * 1.5); place(); sun.userData.rays.rotation.z = t * 0.3; st.forEach((s, i) => s.rotation.z = t + i); }, page: cue => {
      if (cue === 'sky') { orbit = false; target = Math.PI * 0.62; W.setSky('day', 1); st.forEach(hide); W.camTo(V(0, 1.2, 8), V(0, 5, -6), 1.8, 0.2); }
      if (cue === 'sun') { orbit = false; target = Math.PI * 0.5; W.setSky('day', 1); st.forEach(hide); W.camTo(V(0, 2.5, 6), V(0, 7, -8), 1.6, 0.15); }
      if (cue === 'moon') { orbit = false; target = Math.PI * 1.5; W.setSky('night', 2.5); st.forEach((s, i) => pop(s, 0.5, 1 + i * 0.05)); W.camTo(V(0, 2.5, 6), V(0, 7, -8), 1.6, 0.15); }
      if (cue === 'plan') { orbit = true; W.setSky('dusk', 1.5); st.forEach(full); W.camTo(V(0, 3, 14), V(0, 2.5, -8), 2, 0.2); }
      if (cue === 'light') { orbit = false; target = Math.PI * 0.55; W.setSky('golden', 2); rays.visible = true; sp.visible = true; W.wait(1.2, () => W.celebrate(V(0, 3, 0), 120)); W.camTo(V(0, 3, 11), V(0, 3, -6), 2, 0.2); }
    } };
  };


  // ----- animal stories -----
  const headTo = (o, dx, dz) => { o.rotation.y = Math.atan2(-dz, dx); };
  const flap = (b, t, sp = 14) => { const w = b.userData.wings; if (!w) return; const f = Math.sin(t * sp); w[0].rotation.x = -0.3 - f * 0.6; w[1].rotation.x = 0.3 + f * 0.6; };

  ST.ant = g => {
    W.setSky('day', 0.01); W.showEnv('meadow'); const cl = clouds(g, 6, 14, [4, 7]);
    const HX = 1.3, HZ = -0.2, HR = 1.0, HH = 0.6; const hill = P.anthill(1.1); hill.position.set(HX, 0, HZ); g.add(hill);
    const h2 = P.anthill(0.6); h2.position.set(-3.2, 0, -1.6); g.add(h2);
    const yAt = (x, z) => { const d = Math.hypot(x - HX, z - HZ); return d < HR ? (1 - d / HR) * HH : 0; };
    const pathAt = k => V(lerp(-4.6, HX, k), 0, HZ + 2.6 * (1 - k) * (1 - k) + Math.sin(k * 7) * 0.18 * (1 - k));
    const ants = []; for (let i = 0; i < 16; i++) { const a = P.ant(); a.scale.setScalar(0.3); g.add(a); ants.push({ o: a, k: i / 16 }); }
    const lead = P.ant(0x6B4430); lead.scale.setScalar(0.55); lead.position.set(-0.7, 0, 1.25); lead.rotation.y = -0.5; g.add(lead);
    const lg = W.glow(0xFFE7A0, 1.4, 0); lg.position.set(-0.7, 0.35, 1.25); g.add(lg);
    const army = G(); for (let i = 0; i < 7; i++) { const f = P.flag([0x1D9E75, 0xEF9F27, 0x7F77DD][i % 3]); f.position.set((i - 3) * 1.1, 0, (i % 2) * 0.9); army.add(f); }
    const dust = W.glow(0xF1E2C2, 7, 0.55); dust.position.set(0, 0.6, 0.5); army.add(dust); g.add(army);
    const birds = []; for (let i = 0; i < 6; i++) { const b = P.bird([0x42A5F5, 0xEF9F27, 0x66BB6A][i % 3]); b.scale.setScalar(0.45); g.add(b); birds.push(b); }
    const sp = W.sparkles(40, [6, 3, 4], 0xFFE7A0, 0.15, 0.6); sp.visible = false; g.add(sp);
    let hurry = false, speed = 0.05, armyX = -15, bird = false;
    const setArmy = x => { armyX = x; army.position.set(x, 0, -9); };
    setArmy(-15);
    return { update: (dt, t) => { cl(dt);
      ants.forEach(q => { q.k += dt * speed; if (q.k >= 1) { if (hurry) { q.k = 1; q.o.visible = false; return; } q.k -= 1; } q.o.visible = true;
        const p = pathAt(q.k), p2 = pathAt(Math.min(1, q.k + 0.01)); p.y = yAt(p.x, p.z); q.o.position.copy(p); headTo(q.o, p2.x - p.x, p2.z - p.z); q.o.scale.setScalar(q.k > 0.96 ? 0.3 * (1 - q.k) / 0.04 + 0.001 : 0.3); });
      lead.position.y = Math.abs(Math.sin(t * 6)) * 0.03;
      birds.forEach((b, i) => { b.visible = bird; if (!bird) return; const a = t * 0.35 + i * 1.05; b.position.set(armyX + 3 + Math.cos(a) * 3, 3.6 + (i % 2) * 0.6 + Math.sin(t * 2 + i) * 0.15, -7 + Math.sin(a) * 1.5); headTo(b, -Math.sin(a), Math.cos(a)); flap(b, t + i); }); },
      page: cue => {
        hurry = cue === 'safe' || cue === 'thank'; speed = hurry ? 0.16 : 0.05; bird = cue !== 'valley'; sp.visible = cue === 'thank'; lg.material.opacity = 0; W.setSky(cue === 'thank' ? 'golden' : 'day', 1);
        if (!hurry) ants.forEach((q, i) => { q.k = i / 16; q.o.visible = true; });
        if (cue === 'valley') { setArmy(-15); W.camTo(V(0.5, 4.2, 9.5), V(-0.8, 0.4, 0), 1.6, 0.2); }
        if (cue === 'march') { setArmy(-15); W.to({ get x() { return armyX; }, set x(v) { setArmy(v); } }, { x: -8 }, 5, E.inout); W.camTo(V(-1, 3.4, 8.5), V(-5, 1.2, -5), 1.8, 0.15); }
        if (cue === 'call') { setArmy(-8); W.to(lg.material, { opacity: 0.8 }, 0.8); lead.scale.setScalar(0.55); pop(lead, 0.5, 0.2); W.camTo(V(-0.3, 1.1, 3.3), V(-0.7, 0.25, 1.25), 1.6, 0.06); }
        if (cue === 'safe') { setArmy(-8); W.camTo(V(3.2, 2.4, 4.6), V(HX - 0.4, 0.4, HZ + 0.6), 1.6, 0.1); }
        if (cue === 'thank') { setArmy(-8); sp.position.set(-2, 0, -2); const h = W.icon('heart', '#E2536F', 0.6); h.position.set(-0.7, 0.9, 1.25); g.add(h); pop(h, 0.5); W.to(h.position, { y: 2.4 }, 3); W.wait(0.8, () => W.celebrate(V(0, 1.6, 0), 80)); W.camTo(V(0, 3.6, 9), V(-1.2, 0.8, -1), 1.8, 0.2); }
      } };
  };

  ST.hoopoe = g => {
    W.setSky('day', 0.01); W.showEnv('meadow'); const cl = clouds(g, 6, 14, [4, 7]);
    const perch = G(); perch.add(mesh(new T.CylinderGeometry(0.09, 0.1, 5.2, 10).rotateZ(PI / 2), M(0x7A5230), 0, 1.4, 0)); [-2.3, 2.3].forEach(x => perch.add(mesh(new T.CylinderGeometry(0.08, 0.1, 1.4, 8), M(0x6D4C41), x, 0.7, 0))); g.add(perch);
    const cols = [0x42A5F5, 0xEF5350, 0x66BB6A, 0xFFCA28, 0, 0xAB47BC, 0x26C6DA]; const xs = [-2.1, -1.4, -0.7, 0, 0.7, 1.4, 2.1];
    const flock = []; cols.forEach((c, i) => { if (i === 4) return; const b = P.bird(c); b.scale.setScalar(0.62); b.rotation.y = -PI / 2; b.position.set(xs[i], 1.68, 0); g.add(b); flock.push(b); });
    const GAP = V(0.7, 1.43, 0);
    const q = W.icon('q', '#D85A30', 0.55); q.position.set(GAP.x, 2.3, 0); hide(q); g.add(q);
    const hd = P.hoopoe(); hd.scale.setScalar(0.62); g.add(hd);
    const scroll = P.scroll(); scroll.scale.setScalar(0.9); scroll.position.set(0.1, 0.45, 0); hd.add(scroll);
    // Saba, far to the right
    const SX = 34; const sand = mesh(new T.CircleGeometry(60, 40).rotateX(-PI / 2), M(0xE6C892), SX, 0.02, -4, false); sand.visible = false; g.add(sand);
    const pal = P.palace(); pal.position.set(SX, 0, -6); g.add(pal);
    const ssun = P.sun(1.3); ssun.position.set(SX + 2.5, 5.2, -11); g.add(ssun); const srays = P.rays(0xFFE7A0, 6, 8); srays.position.set(SX + 2.5, 5.2, -11); g.add(srays);
    [[-4, -3], [4.5, -2], [-5, -7], [5.5, -8]].forEach((p, i) => { const pm = P.palm(0.9 + (i % 2) * 0.2); pm.position.set(SX + p[0], 0, p[1]); g.add(pm); });
    const sp = W.sparkles(60, [8, 5, 6], 0xFFF1C2, 0.18, 0.5); sp.position.set(SX, 0, -5); sp.visible = false; g.add(sp);
    let mode = 'away', fly = 0;
    const flyTo = (p, dur, done) => { mode = 'fly'; fly = 1; W.to(hd.position, { x: p.x, y: p.y, z: p.z }, dur, E.inout, 0, () => { fly = 0; done && done(); }); };
    return { update: (dt, t) => { cl(dt); flock.forEach((b, i) => { b.position.y = (b.userData.y0 || (b.userData.y0 = b.position.y)) + Math.abs(Math.sin(t * 2 + i)) * 0.04; });
      if (fly) { flap(hd, t, 16); } else if (hd.userData.wings) flap(hd, 0); if (mode === 'away') hd.visible = false; else hd.visible = true; },
      page: cue => {
        fly = 0; hide(q); sp.visible = false; scroll.visible = false; const saba = cue === 'sun' || cue === 'end'; sand.visible = saba; W.showEnv(saba ? null : 'meadow'); perch.visible = flock[0].visible = !saba; flock.forEach(b => { b.visible = !saba; }); W.setSky(cue === 'sun' ? 'golden' : 'day', 1); srays.visible = cue !== 'end'; ssun.visible = cue !== 'end';
        if (cue === 'count') { mode = 'away'; W.camTo(V(0, 2.2, 6.2), V(0, 1.5, 0), 1.6, 0.12); }
        if (cue === 'where') { mode = 'away'; pop(q, 0.6, 0.3); W.camTo(V(0.7, 2.0, 4.2), V(0.7, 1.6, 0), 1.4, 0.08); }
        if (cue === 'news') { mode = 'fly'; hd.position.set(14, 5, -6); hd.rotation.y = PI * 0.85; flyTo(GAP.clone().setY(1.5), 3.2, () => { mode = 'sit'; hd.rotation.y = -PI / 2; }); W.camTo(V(1.5, 2.4, 6.5), V(0.7, 1.6, 0), 1.6, 0.1); }
        if (cue === 'sun') { mode = 'sit'; hd.position.set(GAP.x, 1.5, 0); hd.rotation.y = -PI / 2; W.camTo(V(SX, 2.4, 2.6), V(SX + 0.6, 2.2, -7), 2.4, 0.12); }
        if (cue === 'letter') { mode = 'sit'; hd.position.set(GAP.x, 1.5, 0); hd.rotation.y = -PI / 2; scroll.visible = true; pop(scroll, 0.6, 0.3); W.wait(2.4, () => { hd.rotation.y = 0.5; flyTo(V(5.5, 3.4, -3), 5); }); W.camTo(V(2.6, 2.4, 6.2), V(1.8, 1.9, -0.6), 1.6, 0.1); }
        if (cue === 'end') { mode = 'sit'; hd.position.set(SX + 0.9, 1.31, -5.6); hd.rotation.y = -1.2; sp.visible = true; W.setSky('day', 1.2); W.wait(1, () => W.celebrate(V(SX, 2.4, -6), 100)); W.camTo(V(SX, 2.6, 2.2), V(SX, 1.6, -6), 2.4, 0.15); }
      } };
  };

  ST.camel = g => {
    W.setSky('desert', 0.01); ground(g, 0xE6C892); const cl = clouds(g, 5, 16, [6, 9]);
    [[-6, -7, 6, 4.5], [0, -10, 7.5, 5.5], [6.5, -7.5, 6, 4.2], [-12, -12, 7, 5], [12, -12, 6.5, 4.8]].forEach((m, i) => { const mt = P.mountain(m[2], m[3], [0xB98F62, 0xA97F55, 0xC49B6C][i % 3]); mt.position.set(m[0], 0, m[1]); g.add(mt);
      if (i < 3) for (let k = 0; k < 3; k++) { const y = 0.7 + (k % 2) * 1.2, d = G(mesh(new T.BoxGeometry(0.5, 0.75, 0.8), M(0x5A3E26), 0, 0, 0), mesh(new T.CylinderGeometry(0.25, 0.25, 0.8, 12).rotateX(PI / 2), M(0x5A3E26), 0, 0.37, 0)); d.position.set(m[0] + (k - 1) * 1.1, y, m[1] + m[3] * (1 - y / m[2]) * 0.9); g.add(d); } });
    const well = P.well(); well.position.set(1.6, 0, 0.2); g.add(well);
    const cam = P.camel(); cam.scale.setScalar(0.8); cam.position.set(-1.6, 0, 0.6); g.add(cam); hide(cam);
    const cg = W.glow(0xFFE7A0, 4, 0); cg.position.set(-1.6, 1.4, 0.6); g.add(cg);
    const sp = W.sparkles(40, [3, 3, 3], 0xFFE7A0, 0.16, 0.4); sp.position.set(-1.6, 0, 0.6); sp.visible = false; g.add(sp);
    const hearts = [0, 1, 2].map(i => { const h = W.icon('heart', '#E2536F', 0.45); h.position.set(-0.6 + i * 0.6, 2.6 + (i % 2) * 0.3, 0.6); hide(h); g.add(h); return h; });
    let drink = false;
    return { update: (dt, t) => { cl(dt); if (drink) { cam.rotation.z = -0.12 - Math.max(0, Math.sin(t * 2)) * 0.12; } else cam.rotation.z *= 0.9; if (sp.visible) sp.position.y = (t * 0.3) % 1; },
      page: cue => {
        drink = false; sp.visible = false; cg.material.opacity = 0; hearts.forEach(hide); W.setSky('desert', 1);
        const place = (x, ry) => { cam.position.set(x, 0, 0.6); cam.rotation.set(0, ry, 0); cg.position.x = x; sp.position.x = x; };
        if (cue === 'town') { hide(cam); W.camTo(V(0, 3.4, 10), V(0, 1.6, -6), 1.6, 0.2); }
        if (cue === 'sign') { place(-1.6, -0.3); pop(cam, 1.2, 0.4); W.to(cg.material, { opacity: 0.85 }, 1); W.wait(1.6, () => W.to(cg.material, { opacity: 0.25 }, 1.5)); sp.visible = true; W.camTo(V(-0.6, 2.4, 6.2), V(-1.3, 1.3, 0.4), 1.6, 0.1); }
        if (cue === 'drink') { full(cam); place(-1.6, 0); W.to(cam.position, { x: 0.5 }, 2.2, E.inout, 0, () => { drink = true; }); W.camTo(V(1.6, 2.2, 5.4), V(0.8, 1.0, 0.3), 1.6, 0.1); }
        if (cue === 'kind') { full(cam); place(0.5, 0); hearts.forEach((h, i) => { h.position.x = 0.0 + (i - 1) * 0.7; pop(h, 0.5, 0.2 + i * 0.25); }); W.camTo(V(0.4, 2.4, 6), V(0.2, 1.4, 0.4), 1.4, 0.1); }
        if (cue === 'end') { full(cam); place(0.5, 0); W.setSky('dusk', 1.2); W.to(cam.scale, { x: 0.001, y: 0.001, z: 0.001 }, 1.6, E.inout, 0.6); W.wait(2.6, () => { W.setSky('golden', 2); const h = W.icon('heart', '#E2536F', 0.6); h.position.set(0.3, 1.2, 0.6); g.add(h); pop(h, 0.6); W.to(h.position, { y: 2.6 }, 3); }); W.camTo(V(0, 3, 9), V(0, 1.4, -2), 2, 0.15); }
      } };
  };

  ST.whale = g => {
    W.setSky('day', 0.01);
    const sea = P.water(90, 90, 60, { amp: 0.12, deep: 0x0B4A8C, shallow: 0x2C8FD6 }); sea.position.y = 0; g.add(sea);
    const boat = P.sailboat(); boat.scale.setScalar(0.8); g.add(boat);
    const wh = P.whale(); wh.scale.setScalar(1.1); g.add(wh);
    const rc = P.raincloud(); rc.scale.setScalar(2.2); rc.position.set(-3, 3, -3); rc.visible = false; g.add(rc);
    const rain = P.rain(600, 20, 10); rain.visible = false; g.add(rain);
    const flash = W.glow(0xE3F2FD, 30, 0); flash.position.set(0, 8, -10); g.add(flash);
    const inner = W.glow(0xFFE7A0, 2.4, 0); g.add(inner);
    const isl = P.island(2.6, 0xE9D29C, false); isl.position.set(7, 0.22, -3); g.add(isl); const palm = P.palm(0.9); palm.position.set(8.2, 0.22, -3.8); g.add(palm);
    const gd = P.gourd(); gd.position.set(6.6, 0.22, -2.6); g.add(gd); hide(gd);
    const sp = W.sparkles(50, [6, 4, 5], 0xFFF1C2, 0.17, 0.5); sp.position.set(6, 0, -3); sp.visible = false; g.add(sp);
    const up = W.sparkles(30, [1, 3, 1], 0xFFE7A0, 0.13, 0.5); up.visible = false; g.add(up);
    const cl = clouds(g, 6, 18, [6, 9], [1.2, 2]);
    let storm = 0, wx = -6, wy = -2.5, wz = 0.6, swim = 0;
    return { update: (dt, t) => { cl(dt); if (rain.visible) rain.userData.fall(dt);
      boat.position.set(-2.4, 0.25 + Math.sin(t * (1.4 + storm)) * (0.06 + storm * 0.12), -0.5); boat.rotation.z = Math.sin(t * (1.2 + storm * 1.5)) * (0.04 + storm * 0.16);
      if (storm && Math.random() < 0.012) { flash.material.opacity = 0.7; } flash.material.opacity *= 0.85;
      wh.position.set(wx + Math.sin(t * 0.5) * swim, wy + Math.sin(t * 1.2) * 0.06, wz); wh.rotation.z = Math.sin(t * 1.2) * 0.04; if (wh.userData.tail) wh.userData.tail.rotation.y = Math.sin(t * 2.2) * 0.35;
      inner.position.set(wh.position.x, wh.position.y + 1.5, wh.position.z); up.position.set(wh.position.x, wh.position.y + 0.6, wh.position.z); if (up.visible) up.position.y += (t * 0.5) % 1.5; },
      page: cue => {
        storm = 0; rain.visible = false; rc.visible = false; inner.material.opacity = 0; up.visible = false; sp.visible = false; swim = 0;
        if (cue !== 'shore' && cue !== 'save') hide(gd); else full(gd);
        if (cue === 'ship') { W.setSky('day', 1); wx = -6; wy = -2.5; W.camTo(V(0.5, 2.4, 7.5), V(-2, 0.9, -0.5), 1.6, 0.15); }
        if (cue === 'storm') { W.setSky('night', 1.2); storm = 1; rain.visible = true; rain.material.opacity = 0.7; rc.visible = true; wx = -6; wy = -2.5; W.camTo(V(0.5, 2.6, 7.5), V(-2, 1.0, -0.5), 1.4, 0.25); }
        if (cue === 'whale') { W.setSky('dusk', 1); wx = 0.8; wy = -2.2; W.to({ get y() { return wy; }, set y(v) { wy = v; } }, { y: 0.15 }, 1.6, E.out, 0.3); swim = 0.4; W.camTo(V(2.6, 2.2, 6.5), V(0.5, 0.4, 0.4), 1.6, 0.1); }
        if (cue === 'dua') { W.setSky('night', 1.2); wx = 0.8; wy = 0.15; inner.material.opacity = 0.0; W.to(inner.material, { opacity: 0.9 }, 1.5, E.inout, 0.4); up.visible = true; W.camTo(V(3.0, 2.4, 6.6), V(0.8, 1.0, 0.6), 1.6, 0.06); }
        if (cue === 'shore') { W.setSky('dawn', 0.6); W.wait(1, () => W.setSky('day', 2)); wx = 2.6; wy = 0.15; wz = -0.6; pop(gd, 1.2, 1.2); W.camTo(V(4.2, 2.6, 6.2), V(6.4, 0.8, -2.6), 2, 0.1); }
        if (cue === 'save') { W.setSky('golden', 1); wx = 2.2; wy = 0.15; wz = 0.2; sp.visible = true; W.wait(0.8, () => W.celebrate(V(7, 1.8, -3), 100)); W.camTo(V(4, 3, 8), V(6, 1, -2.6), 1.8, 0.15); }
        if (cue !== 'shore' && cue !== 'save') wz = 0.6;
      } };
  };

  ST.bees = g => {
    W.setSky('day', 0.01); W.showEnv('meadow'); const cl = clouds(g, 6, 14, [4, 7]);
    const mt = P.mountain(5, 4, 0x9E8B74); mt.position.set(4.5, 0, -7); g.add(mt);
    const tree = P.tree(1.5, 0, 1); tree.position.set(-1.8, 0, -1); g.add(tree);
    const hv = P.hive(); hv.scale.setScalar(0.8); hv.position.set(-1.0, 1.75, -0.6); g.add(hv); hide(hv);
    const hv2 = P.hive(); hv2.scale.setScalar(0.9); hv2.position.set(3.6, 1.6, -5.2); hv2.rotation.y = -0.4; g.add(hv2); hide(hv2);
    const fl = G(); const FL = []; for (let i = 0; i < 22; i++) { const f = P.flower([0xED93B1, 0xFAC775, 0xAFA9EC, 0xF0997B, 0xFFFFFF][i % 5], rr(0.45, 0.65)); const a = i * 2.4, r = 1.2 + (i % 5) * 0.45; f.position.set(0.9 + Math.cos(a) * r, 0, 1.0 + Math.sin(a) * r * 0.6); fl.add(f); FL.push(f.position.clone().setY(0.55)); } g.add(W.merge(fl));
    const HP = V(-1.0, 1.6, -0.3); const bees = []; for (let i = 0; i < 8; i++) { const b = P.bee(); b.scale.setScalar(0.28); g.add(b); bees.push({ o: b, f: FL[(i * 3) % FL.length], ph: i * 0.8 }); }
    const honey = P.honey(); honey.scale.setScalar(0.6); honey.position.set(0.6, 0, 1.6); hide(honey); g.add(honey); const hg = W.glow(0xFFC94A, 2.4, 0); hg.position.set(0.6, 0.5, 1.6); g.add(hg);
    const rays = P.rays(0xFFF1C2, 5, 7); rays.position.set(-0.4, 0, -0.2); rays.visible = false; g.add(rays);
    const sp = W.sparkles(40, [4, 3, 3], 0xFFE7A0, 0.15, 0.5); sp.visible = false; g.add(sp);
    let reach = 0.1, show = 0;
    return { update: (dt, t) => { cl(dt); bees.forEach((q, i) => { q.o.visible = !!show; if (!show) return; const s = (Math.sin(t * 0.7 + q.ph) * 0.5 + 0.5) * reach; const p = HP.clone().lerp(q.f, s); p.y += Math.sin(s * PI) * 0.8 + Math.sin(t * 9 + i) * 0.05; p.x += Math.sin(t * 3 + i) * 0.12 * (1 - reach * 0.5); const p0 = q.o.position.clone(); q.o.position.copy(p); const d = p.clone().sub(p0); if (d.lengthSq() > 1e-6) headTo(q.o, d.x, d.z); flap(q.o, t + i, 40); }); },
      page: cue => {
        rays.visible = cue === 'tell'; sp.visible = cue === 'cure'; hg.material.opacity = 0; show = 1;
        if (cue === 'tell') { hide(hv); hide(hv2); hide(honey); reach = 0.05; W.camTo(V(0.4, 2.4, 6.6), V(-0.4, 1.3, 0), 1.6, 0.15); }
        if (cue === 'homes') { hide(honey); reach = 0.05; pop(hv, 0.8, 0.3); pop(hv2, 0.8, 1.0); W.camTo(V(2.4, 3.2, 7.5), V(1.0, 1.6, -3), 1.8, 0.12); }
        if (cue === 'flowers') { full(hv); full(hv2); hide(honey); reach = 0.1; W.to({ get r() { return reach; }, set r(v) { reach = v; } }, { r: 1 }, 2, E.inout); W.camTo(V(1.6, 1.8, 5.6), V(0.6, 0.6, 0.8), 1.6, 0.1); }
        if (cue === 'honey') { full(hv); full(hv2); reach = 1; pop(honey, 0.9, 0.3); W.to(hg.material, { opacity: 0.8 }, 1, E.out, 0.4); W.camTo(V(1.4, 1.9, 5.0), V(0.6, 0.7, 1.4), 1.6, 0.06); }
        if (cue === 'cure') { full(hv); full(hv2); full(honey); reach = 1; hg.material.opacity = 0.6; sp.position.set(0.6, 0, 1.6); const h = W.icon('heart', '#E2536F', 0.5); h.position.set(0.6, 1.3, 1.6); g.add(h); pop(h, 0.5); W.to(h.position, { y: 2.6 }, 3); W.wait(0.8, () => W.celebrate(V(0.6, 1.5, 1.6), 80)); W.camTo(V(1.0, 2.0, 5.4), V(0.4, 0.9, 1.2), 1.4, 0.1); }
      } };
  };

  ST.elephant = g => {
    W.setSky('golden', 0.01); ground(g, 0xDCC193); const cl = clouds(g, 5, 16, [6, 9]);
    for (let i = 0; i < 11; i++) { const a = PI * (0.92 + i * 0.116); const m = P.mountain(rr(3, 6), rr(3, 5), [0x9E7E5E, 0x8A6E52, 0xAE8E6C][i % 3]); m.position.set(Math.cos(a) * rr(15, 19), 0, Math.sin(a) * rr(12, 16) - 6); g.add(m); }
    const KP = V(2, 0, -6); const ka = P.kaaba(); ka.position.copy(KP); g.add(ka);
    const kg = W.glow(0xFFE7A0, 6, 0); kg.position.set(KP.x, 1.4, KP.z); g.add(kg); const rays = P.rays(0xFFF1C2, 5, 8); rays.position.copy(KP); rays.visible = false; g.add(rays);
    const army = G(); const el = P.elephant(); el.scale.setScalar(0.8); army.add(el); army.rotation.y = 0.915;
    const flags = []; for (let i = 0; i < 8; i++) { const f = P.flag([0x8E2B2B, 0x5D4037, 0x37474F][i % 3]); f.position.set(-1.4 - (i % 4) * 0.9, 0, -1.2 + Math.floor(i / 4) * 2.4 + (i % 2) * 0.3); army.add(f); flags.push(f); }
    const dust = W.glow(0xF1E2C2, 6, 0.5); dust.position.set(-2.2, 0.6, 0); army.add(dust); g.add(army);
    const birds = []; for (let i = 0; i < 14; i++) { const b = P.bird(i % 2 ? 0x455A64 : 0x37474F, 0xCFD8DC); b.scale.setScalar(0.42); const pb = P.pebble(); pb.position.set(0.12, -0.3, 0); pb.scale.setScalar(1.4); b.add(pb); b.visible = false; g.add(b); birds.push(b); }
    const pebs = []; for (let i = 0; i < 26; i++) { const p = P.pebble(); p.scale.setScalar(1.6); p.visible = false; g.add(p); pebs.push({ o: p, y: rr(0, 6), x: 0, z: 0 }); }
    const sp = W.sparkles(50, [4, 4, 4], 0xFFE7A0, 0.16, 0.5); sp.position.copy(KP); sp.visible = false; g.add(sp);
    let au = 0, birdMode = 0, stones = false, kneel = 0; const ctr = V();
    const setA = u => { au = u; army.position.set(lerp(-7, -3, u), 0, lerp(4, 0.5, u)); ctr.set(army.position.x - 0.98, 0, army.position.z + 1.26); };
    setA(0);
    return { update: (dt, t) => { cl(dt);
      el.position.y = -kneel * 0.35; el.rotation.z = kneel * 0.22; if (!kneel && army.userData.walk) el.position.y = Math.abs(Math.sin(t * 3)) * 0.05;
      birds.forEach((b, i) => { b.visible = birdMode > 0; if (!b.visible) return; const a = t * 0.7 + i / 14 * PI * 2, r = 1.6 + (i % 3) * 0.7, away = birdMode === 3;
        b.userData.p = b.userData.p || V(14, 7, -4); const tgt = away ? V(16 + Math.cos(a) * r, 8 + (i % 3), -12 + Math.sin(a) * r) : V(ctr.x + Math.cos(a) * r, 3.2 + (i % 3) * 0.5, ctr.z + Math.sin(a) * r * 0.6); b.userData.p.lerp(tgt, Math.min(1, dt * (away ? 0.5 : 1.4))); const d = tgt.clone().sub(b.position); b.position.copy(b.userData.p); headTo(b, d.x || 0.01, d.z); flap(b, t + i, 15); });
      pebs.forEach(q => { q.o.visible = stones; if (!stones) return; q.y -= dt * 4; if (q.y < 0.05) { q.y = rr(3.4, 4.4); q.x = ctr.x + rr(-2.2, 2.2); q.z = ctr.z + rr(-1.6, 1.6); } q.o.position.set(q.x, q.y, q.z); }); },
      page: cue => {
        stones = false; rays.visible = false; sp.visible = false; kg.material.opacity = 0; army.userData.walk = false; W.setSky(cue === 'birds' || cue === 'stones' ? 'dusk' : 'golden', 1);
        flags.forEach(f => { f.rotation.set(0, 0, 0); f.visible = true; }); army.visible = true;
        if (cue === 'army') { kneel = 0; birdMode = 0; setA(0); army.userData.walk = true; W.to({ get u() { return au; }, set u(v) { setA(v); } }, { u: 1 }, 5, E.inout, 0, () => { army.userData.walk = false; }); W.camTo(V(-9, 3.2, 9), V(-0.5, 1, -2.75), 1.8, 0.15); }
        if (cue === 'stop') { setA(1); birdMode = 0; kneel = 0; W.to({ get k() { return kneel; }, set k(v) { kneel = v; } }, { k: 1 }, 1.2, E.inout, 0.5); W.camTo(V(0.8, 2.1, -0.4), V(-3, 0.9, 0.5), 1.6, 0.08); }
        if (cue === 'birds') { setA(1); kneel = 1; birdMode = 1; birds.forEach(b => { b.userData.p = V(14 + rr(0, 4), 7 + rr(0, 2), -6 + rr(-2, 2)); b.position.copy(b.userData.p); }); W.camTo(V(-9.5, 3.8, 10), V(-2.5, 2.4, -0.5), 1.8, 0.12); }
        if (cue === 'stones') { setA(1); kneel = 1; birdMode = 1; stones = true; flags.forEach((f, i) => W.to(f.rotation, { z: (i % 2 ? 1 : -1) * 1.45 }, 0.6, E.out, 1.0 + i * 0.25)); W.camTo(V(-8.5, 3.0, 8.5), V(-3.6, 1.4, 1.4), 1.6, 0.12); }
        if (cue === 'safe') { setA(1); birdMode = 3; army.visible = false; rays.visible = true; sp.visible = true; W.to(kg.material, { opacity: 0.6 }, 1.2); W.wait(1, () => W.celebrate(V(KP.x, 2.4, KP.z), 100)); W.camTo(V(-0.6, 3.4, 3.6), V(KP.x, 1.5, KP.z), 1.8, 0.12); }
      } };
  };

  ST.manna = g => {
    W.setSky('desert', 0.01); ground(g, 0xE6C892);
    for (let i = 0; i < 12; i++) { const d = mesh(new T.SphereGeometry(rr(3, 7), 14, 8), M([0xE0BE85, 0xD9B47A, 0xEACB96][i % 3]), rr(-26, 26), -rr(1.6, 3), rr(-30, -6), false); d.scale.y = 0.35; g.add(d); }
    const sun = P.sun(1.6); sun.position.set(3, 9, -16); g.add(sun); const heat = W.glow(0xFFD58A, 14, 0.5); heat.position.set(3, 9, -16); g.add(heat);
    [[-3, -2.4], [-1.2, -3.2], [1.0, -2.6], [3, -3.4]].forEach((q, i) => { const tn = G(mesh(new T.ConeGeometry(0.9, 1.3, 6), M([0xF4EBDD, 0xD9B07A, 0xE8D3A8][i % 3], { f: true }), 0, 0.65, 0), mesh(new T.BoxGeometry(0.3, 0.55, 0.05), M(0x6D4C41), 0, 0.28, 0.72)); tn.position.set(q[0], 0, q[1]); tn.rotation.y = rr(-0.3, 0.3); g.add(tn); });
    const bushes = [[-2.2, 0.4], [-0.4, 1.2], [1.6, 0.6], [2.8, -0.6], [-3.4, -0.6]].map(q => { const b = P.bush(0.55, 0x7CB342); b.position.set(q[0], 0, q[1]); g.add(b); return b; });
    const dots = []; const dg = new T.SphereGeometry(0.05, 8, 6), dm = M(0xFFFBEF, { e: 0xFFF3D0, ei: 0.3 }); bushes.forEach(b => { for (let i = 0; i < 9; i++) { const d = mesh(dg, dm, b.position.x + rr(-0.45, 0.45), rr(0.35, 0.75), b.position.z + rr(-0.35, 0.35)); hide(d); g.add(d); dots.push(d); } });
    const shade = mesh(new T.CircleGeometry(4.5, 32).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: 0x5A4A30, transparent: true, opacity: 0, depthWrite: false }), 0, 0.03, -1); g.add(shade);
    const big = []; for (let i = 0; i < 3; i++) { const c = P.cloud(2.2 - i * 0.3); c.position.set(-18 - i * 3, 5.5 + i * 0.5, -1.5 + i); g.add(c); big.push(c); }
    const qs = []; for (let i = 0; i < 6; i++) { const q = P.quail(); q.scale.setScalar(0.6); q.visible = false; g.add(q); qs.push({ o: q, home: V(-2.5 + i * 1.0, 0, 1.4 + (i % 2) * 0.7) }); }
    let land = 0;
    const lab = W.label('اَلْحَمْدُ لِلّٰهِ', { h: 0.72, border: '#EF9F27', color: '#5A3200' }); lab.position.set(0, 2.6, 0); hide(lab); g.add(lab);
    return { update: (dt, t) => { qs.forEach((q, i) => { q.o.visible = land > 0; if (!q.o.visible) return; const k = Math.min(1, land); const p = q.home.clone(); p.y = (1 - k) * (6 + i * 0.6); p.x += (1 - k) * (3 - i); q.o.position.copy(p); q.o.rotation.y = 0.6 - i * 0.3; const pk = k >= 1 ? Math.max(0, Math.sin(t * 2.6 + i * 2.1)) : 0; q.o.rotation.z = -pk * pk * 0.5; if (k < 1) flap(q.o, t + i, 18); else q.o.userData.wings.forEach(w => { w.rotation.x = 0; }); }); },
      page: cue => {
        hide(lab); const shaded = cue !== 'desert'; big.forEach((c, i) => { c.position.x = shaded ? c.position.x : -18 - i * 3; });
        if (shaded) { big.forEach((c, i) => W.to(c.position, { x: -2 + i * 2.6 }, cue === 'shade' ? 3 : 0.01, E.inout)); W.to(shade.material, { opacity: 0.22 }, cue === 'shade' ? 3 : 0.01); W.to(heat.material, { opacity: 0.12 }, 1.5); }
        else { shade.material.opacity = 0; heat.material.opacity = 0.5; }
        if (cue === 'desert' || cue === 'shade') { dots.forEach(hide); land = 0; }
        if (cue === 'desert') { W.setSky('desert', 1); W.camTo(V(0, 3.6, 9.5), V(0, 1.4, -2), 1.6, 0.25); }
        if (cue === 'shade') { W.setSky('desert', 1); W.camTo(V(0, 3.0, 8.5), V(0, 2.2, -1.5), 1.8, 0.15); }
        if (cue === 'food') { W.setSky('desert', 1); dots.forEach((d, i) => pop(d, 0.4, 0.2 + i * 0.03)); land = 0; W.to({ get k() { return land; }, set k(v) { land = v; } }, { k: 1 }, 3, E.out, 0.6); W.camTo(V(0.4, 2.4, 6.8), V(-0.2, 0.8, 0.6), 1.6, 0.12); }
        if (cue === 'eat' || cue === 'thanks') { dots.forEach(full); land = 1; }
        if (cue === 'eat') { W.setSky('desert', 1); W.camTo(V(-0.4, 1.4, 4.6), V(-0.4, 0.4, 1.2), 1.6, 0.08); }
        if (cue === 'thanks') { W.setSky('golden', 1.2); pop(lab, 0.7, 0.3); W.wait(1, () => W.celebrate(V(0, 2.2, 0), 90)); W.camTo(V(0, 2.8, 7.5), V(0, 1.4, 0), 1.6, 0.15); }
      } };
  };

  ST.spider = g => {
    W.setSky('dawn', 0.01); W.showEnv('meadow'); const cl = clouds(g, 6, 14, [4, 7]);
    const wood = M(0x6D4C41); const fr = G(mesh(new T.CylinderGeometry(0.09, 0.12, 3.4, 8), wood, -1.6, 1.7, 0), mesh(new T.CylinderGeometry(0.09, 0.12, 3.4, 8), wood, 1.6, 1.7, 0)); const top = mesh(new T.CylinderGeometry(0.07, 0.07, 3.6, 8).rotateZ(PI / 2 + 0.06), wood, 0, 3.2, 0); fr.add(top); g.add(fr);
    [-1.6, 1.6].forEach(x => { for (let i = 0; i < 3; i++) { const lf = P.leaf(); lf.scale.setScalar(0.25); lf.position.set(x + (i - 1) * 0.15, 3.0 + i * 0.12, 0.1); g.add(lf); } });
    const web = P.web(1.35); web.position.set(0, 1.75, 0); g.add(web); hide(web);
    const spd = P.spider(); spd.scale.setScalar(0.32); spd.rotation.x = PI / 2; spd.position.set(0, 1.75, 0.08); g.add(spd);
    const wind = P.wind(); wind.scale.setScalar(1.2); wind.position.set(-1.2, 0.5, 1.1); wind.visible = false; g.add(wind);
    const leaves = []; for (let i = 0; i < 6; i++) { const l = P.leaf(); l.scale.setScalar(0.2); l.visible = false; g.add(l); leaves.push(l); }
    const rays = P.rays(0xFFF1C2, 6, 9); rays.position.set(0, 0, -1); rays.visible = false; g.add(rays);
    const sp = W.sparkles(50, [5, 4, 3], 0xFFE7A0, 0.16, 0.5); sp.visible = false; g.add(sp);
    let mode = 'spin', blow = 0;
    return { update: (dt, t) => { cl(dt);
      if (mode === 'spin') { const a = t * 1.6, r = 0.15 + 0.5 * (0.5 + 0.5 * Math.sin(t * 0.7)); spd.position.set(Math.cos(a) * r, 1.75 + Math.sin(a) * r, 0.08); spd.rotation.y = a + PI / 2; } else if (mode === 'sit') { spd.position.set(0, 1.75 + Math.sin(t * 2) * 0.02, 0.08); }
      web.rotation.x = Math.sin(t * 5) * 0.25 * blow; web.rotation.y = Math.sin(t * 3.3) * 0.3 * blow; web.position.x = Math.sin(t * 4) * 0.12 * blow; if (mode !== 'spin') spd.position.x += web.position.x;
      leaves.forEach((l, i) => { l.visible = blow > 0; if (!blow) return; const k = ((t * 0.5 + i / 6) % 1); l.position.set(-4 + k * 8, 0.6 + i * 0.4 + Math.sin(k * 8 + i) * 0.3, 0.6 + (i % 2) * 0.6); l.rotation.set(t * 3 + i, t * 2, i); }); },
      page: cue => {
        wind.visible = cue === 'wind'; blow = cue === 'wind' ? 1 : 0; rays.visible = cue === 'allah'; sp.visible = cue === 'allah'; web.material.opacity = 0.85; web.scale.set(1, 1, 1); W.setSky(cue === 'allah' ? 'golden' : 'day', 1.2);
        if (cue === 'build') { mode = 'spin'; hide(web); W.to(web.scale, { x: 1, y: 1, z: 1 }, 4, E.inout, 0.3); W.camTo(V(0.6, 2.2, 5.2), V(0, 1.8, 0), 1.6, 0.1); }
        if (cue === 'web') { mode = 'sit'; full(web); const s = W.sparkles(24, [2.6, 2.6, 0.5], 0xFFFFFF, 0.12, 0.4); s.position.set(0, 0.5, 0.2); g.add(s); W.camTo(V(0.3, 1.9, 3.6), V(0, 1.75, 0), 1.4, 0.06); }
        if (cue === 'wind') { mode = 'sit'; full(web); W.camTo(V(1.0, 2.1, 5.6), V(0, 1.6, 0), 1.4, 0.15); }
        if (cue === 'weak') { mode = 'sit'; full(web); web.scale.set(1, 0.7, 1); web.material.opacity = 0.4; W.camTo(V(-0.6, 1.9, 4.2), V(0, 1.7, 0), 1.4, 0.08); }
        if (cue === 'allah') { mode = 'sit'; full(web); web.scale.set(1, 0.7, 1); web.material.opacity = 0.4; W.wait(0.8, () => W.celebrate(V(0, 2.4, 0), 90)); W.camTo(V(0, 3, 8), V(0, 2, 0), 1.8, 0.2); }
      } };
  };

  function story(id) {
    const st = STORY[id]; W.clear(); const g = W.begin('day', 0.01); const ctl = ST[st.set](g); const anim = animator(g);
    W.onUpdate((dt, t) => { anim(dt, t); ENV.tick(dt); ctl.update && ctl.update(dt, t); });
    return { page: i => { const p = st.pages[i]; W.killScoped(); if (p) ctl.page(p.cue, i); } };
  }

  return { full, word, thumb, hasPhoto: id => !!PHOTO[lookOf(id)], bubble: id => !!(PHOTO[id] && PHOTO[id].bub),   // the picture has the phrase in a speech bubble (10 Dec)
    garden, story, R, animator, clouds, pop, hide, petals, ground, stage, ENV, get flowers() { return gardenFlowers; } };
})();
