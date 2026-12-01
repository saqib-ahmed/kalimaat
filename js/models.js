// Kalimaat models: friendly low-poly things, animals and people. Living beings have no eyes or mouths.
(() => {
  const { T, P, M, G, mesh, rnd, rr, jitter, shade } = W;
  const PI = Math.PI;
  const sph = (r, c, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, o = {}) => { const m = mesh(new T.SphereGeometry(r, 20, 16), M(c, Object.assign({ f: false, r: 0.65 }, o)), x, y, z); m.scale.set(sx, sy, sz); return m; };
  const lsph = (r, c, x = 0, y = 0, z = 0, o = {}) => mesh(new T.IcosahedronGeometry(r, 1), M(c, Object.assign({ r: 0.95 }, o)), x, y, z);
  const cyl = (rt, rb, h, c, x = 0, y = 0, z = 0, o = {}, seg = 14) => mesh(new T.CylinderGeometry(rt, rb, h, seg), M(c, Object.assign({ f: false, r: 0.65 }, o)), x, y, z);
  const box = (w, h, d, c, x = 0, y = 0, z = 0, o = {}) => mesh(new T.BoxGeometry(w, h, d), M(c, Object.assign({ r: 0.7 }, o)), x, y, z);
  const cone = (r, h, c, x = 0, y = 0, z = 0, o = {}, seg = 14) => mesh(new T.ConeGeometry(r, h, seg), M(c, Object.assign({ f: false }, o)), x, y, z);
  const tube = (pts, r, c, o = {}) => mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), 28, r, 10, false), M(c, Object.assign({ f: false, r: 0.7 }, o)));
  const tor = (R0, r, c, x = 0, y = 0, z = 0, arc = PI * 2, o = {}) => mesh(new T.TorusGeometry(R0, r, 12, 32, arc), M(c, Object.assign({ f: false }, o)), x, y, z);
  const rot = (m, x = 0, y = 0, z = 0) => { m.rotation.set(x, y, z); return m; };
  function rbox(w, h, d, rad, c, o = {}) { const s = new T.Shape(), x = -w / 2 + rad, y = -h / 2 + rad, ww = w - 2 * rad, hh = h - 2 * rad, r2 = Math.min(rad, ww / 2, hh / 2) * 0.999;
    s.moveTo(x + r2, y); s.lineTo(x + ww - r2, y); s.quadraticCurveTo(x + ww, y, x + ww, y + r2); s.lineTo(x + ww, y + hh - r2); s.quadraticCurveTo(x + ww, y + hh, x + ww - r2, y + hh); s.lineTo(x + r2, y + hh); s.quadraticCurveTo(x, y + hh, x, y + hh - r2); s.lineTo(x, y + r2); s.quadraticCurveTo(x, y, x + r2, y);
    const geo = new T.ExtrudeGeometry(s, { depth: Math.max(0.01, d - 2 * rad), bevelEnabled: true, bevelThickness: rad, bevelSize: rad, bevelSegments: 3, curveSegments: 6 }); geo.center(); return mesh(geo, M(c, Object.assign({ f: false, r: 0.6 }, o))); }
  function lathe(pts, c, o = {}, seg = 24) { return mesh(new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), seg), M(c, Object.assign({ f: false, r: 0.55 }, o))); }
  function extr(shape, depth, c, o = {}, bevel = 0.03) { const geo = new T.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 20 }); geo.center(); return mesh(geo, M(c, Object.assign({ f: false, r: 0.6 }, o))); }
  const SKIN = 0xE3B386;
  P._h = { sph, lsph, cyl, box, cone, tube, tor, rot, rbox, lathe, extr };

  // ---------- toys & simple things ----------
  P.box = (color = 0xF06292, open = false, rib = 0xFFD54F) => {
    const g = G(); const bm = M(color, { r: 0.55 }), rm = M(rib, { r: 0.5 });
    if (!open) {
      g.add(mesh(new T.BoxGeometry(0.9, 0.72, 0.9), bm, 0, 0.36, 0)); g.add(mesh(new T.BoxGeometry(0.92, 0.73, 0.16), rm, 0, 0.36, 0)); g.add(mesh(new T.BoxGeometry(0.16, 0.73, 0.92), rm, 0, 0.36, 0));
      const lm = M(color, { r: 0.55 }); lm.color.multiplyScalar(0.8);
      const lid = G(mesh(new T.BoxGeometry(1.0, 0.17, 1.0), lm), mesh(new T.BoxGeometry(1.02, 0.18, 0.17), rm), mesh(new T.BoxGeometry(0.17, 0.18, 1.02), rm));
      [-1, 1].forEach(k => { const b = mesh(new T.TorusGeometry(0.1, 0.035, 8, 16), rm, k * 0.1, 0.14, 0); b.rotation.y = PI / 2; b.rotation.x = k * 0.5; lid.add(b); });
      lid.position.y = 0.8; g.add(lid); g.userData.lid = lid; g.userData.top = 0.89;
    } else {
      g.add(mesh(new T.BoxGeometry(0.9, 0.06, 0.9), bm, 0, 0.03, 0));
      [[0, 0.4, 0.42, 0.9, 0.06], [0, 0.4, -0.42, 0.9, 0.06], [0.42, 0.4, 0, 0.06, 0.9], [-0.42, 0.4, 0, 0.06, 0.9]].forEach(w => g.add(mesh(new T.BoxGeometry(w[3], 0.74, w[4]), bm, w[0], w[1], w[2])));
      g.add(mesh(new T.BoxGeometry(0.16, 0.75, 0.92), rm, 0, 0.4, 0)); g.userData.top = 0.77; g.userData.floor = 0.06;
    }
    return g;
  };
  P.ball = (r = 0.3, cols = [0xE53935, 0xFFFFFF, 0x1E88E5, 0xFFD600, 0x43A047, 0xFFFFFF]) => {
    const geo = new T.SphereGeometry(r, 28, 18).toNonIndexed(); const p = geo.attributes.position; const c = new Float32Array(p.count * 3); const col = new T.Color();
    for (let i = 0; i < p.count; i += 3) { const x = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3, y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3, z = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3;
      const k = Math.abs(y) > r * 0.9 ? 1 : Math.floor((Math.atan2(z, x) + PI) / (PI * 2) * 6) % 6; col.set(cols[k]); for (let j = 0; j < 3; j++) c.set([col.r, col.g, col.b], (i + j) * 3); }
    geo.setAttribute('color', new T.BufferAttribute(c, 3)); geo.computeVertexNormals();
    const m = mesh(geo, M(0xffffff, { vc: true, f: false, r: 0.35 })); m.userData.r = r; return m;
  };
  P.table = (color = 0xD39B5B) => { const g = G(); g.add(rot(rbox(1.8, 1.05, 0.1, 0.04, color), PI / 2, 0, 0)); g.children[0].position.y = 0.86; [[-0.75, -0.4], [0.75, -0.4], [-0.75, 0.4], [0.75, 0.4]].forEach(q => g.add(cyl(0.05, 0.065, 0.84, shade(color, 0.8), q[0], 0.42, q[1]))); g.userData.top = 0.91; return g; };
  P.cupU = (color = 0x7E57C2) => { const g = G(); const m = M(color, { side: T.DoubleSide, f: false, r: 0.5 }); g.add(mesh(new T.CylinderGeometry(0.28, 0.38, 0.62, 24, 1, true), m, 0, 0.31, 0)); const t = mesh(new T.CircleGeometry(0.28, 24), m, 0, 0.62, 0); t.rotation.x = -PI / 2; g.add(t); const b = tor(0.38, 0.03, 0xFFFFFF, 0, 0.02, 0); b.rotation.x = PI / 2; g.add(b); return g; };
  P.book = (color = 0x1E88E5) => { const g = G(); g.add(mesh(new T.BoxGeometry(1.3, 0.06, 0.92), M(color), 0, 0.03, 0));
    [-1, 1].forEach(k => { const pg = mesh(new T.BoxGeometry(0.6, 0.07, 0.84), M(0xFFFDF5), k * 0.31, 0.09, 0); pg.rotation.z = -k * 0.12; g.add(pg); for (let i = 0; i < 4; i++) { const ln = mesh(new T.BoxGeometry(0.42, 0.005, 0.03), M(0x90A4AE), k * 0.31, 0.135, -0.25 + i * 0.16, false); ln.rotation.z = -k * 0.12; g.add(ln); } }); return g; };
  function crescentShape() { const d = 0.62, th = Math.acos(d / 2); const s = new T.Shape(); s.absarc(0, 0, 1, th, PI * 2 - th, false); s.absarc(d, 0, 1, PI * 2 - (PI - th), PI - th, true); return s; }
  P.crescent = (color = 0xFFD54F, s = 1) => { const geo = new T.ExtrudeGeometry(crescentShape(), { depth: 0.22, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3, curveSegments: 32 }); geo.center();
    const m = mesh(geo, M(color, { e: color, ei: 0.55, f: false, r: 0.5 })); m.scale.setScalar(s); m.rotation.z = 0.35; return G(m, W.glow(0xFFE9A8, 3.4 * s, 0.4)); };
  P.star = (color = 0xFFD54F, s = 0.3, pts = 5) => { const sh = new T.Shape(); for (let i = 0; i < pts * 2; i++) { const a = i / (pts * 2) * PI * 2 + PI / 2, r = i % 2 ? 0.45 : 1; i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); } sh.closePath();
    const geo = new T.ExtrudeGeometry(sh, { depth: 0.28, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.1, bevelSegments: 2 }); geo.center(); const m = mesh(geo, M(color, { e: color, ei: 0.45, r: 0.4 })); m.scale.setScalar(s); return m; };
  P.sun = (s = 1) => { const g = G(); g.add(mesh(new T.IcosahedronGeometry(0.75, 3), M(0xFFC93C, { e: 0xFFB020, ei: 1.1, f: false }), 0, 0, 0, false));
    const rays = G(); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; const r = mesh(new T.ConeGeometry(0.13, 0.48, 6), M(0xFFD54F, { e: 0xFFB300, ei: 0.9 }), Math.cos(a) * 1.08, Math.sin(a) * 1.08, 0, false); r.rotation.z = a - PI / 2; rays.add(r); }
    g.add(rays, W.glow(0xFFD27A, 4.4, 0.7)); g.userData.rays = rays; g.scale.setScalar(s); return g; };
  P.figure = (kind = 'boy', col) => {
    const g = G(); const skin = M(SKIN, { f: false, r: 0.6 });
    if (kind === 'girl' || kind === 'woman') {
      const big = kind === 'woman', c = col || (big ? 0x7E57C2 : 0xF06292), hj = big ? 0x4A2C82 : 0xC2185B, s = big ? 1.22 : 1;
      g.add(mesh(new T.CylinderGeometry(0.17 * s, 0.46 * s, 1.0 * s, 20), M(c, { f: false }), 0, 0.5 * s, 0));
      g.add(mesh(new T.SphereGeometry(0.31 * s, 20, 16), M(hj, { f: false }), 0, 1.2 * s, 0));
      g.add(mesh(new T.CylinderGeometry(0.3 * s, 0.4 * s, 0.24 * s, 20), M(hj, { f: false }), 0, 0.98 * s, 0));
      const face = mesh(new T.SphereGeometry(0.22 * s, 20, 16), skin, 0, 1.2 * s, 0.11 * s); face.scale.set(0.95, 1.05, 0.9); g.add(face);
      [-1, 1].forEach(k => { const a = mesh(new T.CylinderGeometry(0.065 * s, 0.075 * s, 0.52 * s, 10), M(c, { f: false }), k * 0.3 * s, 0.66 * s, 0); a.rotation.z = k * 0.3; g.add(a); g.add(mesh(new T.SphereGeometry(0.07 * s, 10, 8), skin, k * 0.38 * s, 0.42 * s, 0)); });
    } else {
      const big = kind === 'man', c = col || (big ? 0xECEFF1 : 0x1E88E5), s = big ? 1.22 : 1;
      if (big) g.add(mesh(new T.CylinderGeometry(0.27 * s, 0.35 * s, 0.6 * s, 20), M(0x37474F, { f: false }), 0, 0.73 * s, 0));
      g.add(mesh(new T.CylinderGeometry(0.24 * s, 0.34 * s, 0.98 * s, 20), M(c, { f: false }), 0, 0.5 * s, 0));
      [-1, 1].forEach(k => g.add(mesh(new T.CylinderGeometry(0.09 * s, 0.1 * s, 0.12 * s, 10), M(0x5D4037), k * 0.12 * s, 0.04 * s, 0)));
      g.add(mesh(new T.SphereGeometry(0.25 * s, 20, 16), skin, 0, 1.18 * s, 0));
      g.add(mesh(new T.SphereGeometry(0.258 * s, 20, 10, 0, PI * 2, 0, PI * 0.42), M(0xFFFFFF, { f: false }), 0, 1.2 * s, 0));
      [-1, 1].forEach(k => { const a = mesh(new T.CylinderGeometry(0.065 * s, 0.075 * s, 0.54 * s, 10), M(c, { f: false }), k * 0.31 * s, 0.66 * s, 0); a.rotation.z = k * 0.28; g.add(a); g.add(mesh(new T.SphereGeometry(0.07 * s, 10, 8), skin, k * 0.39 * s, 0.4 * s, 0)); });
    }
    return g;
  };
  P.flag = (color = 0xE53935) => { const g = G(); g.add(cyl(0.035, 0.04, 1.6, 0xECEFF1, 0, 0.8, 0)); g.add(sph(0.07, 0xFFD54F, 0, 1.63, 0)); const sh = new T.Shape(); sh.moveTo(0, 0); sh.lineTo(0.75, -0.22); sh.lineTo(0, -0.45); sh.closePath(); const f = mesh(new T.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: false }), M(color, { side: T.DoubleSide }), 0.03, 1.55, 0); g.add(f); g.userData.cloth = f; return g; };
  P.mountain = (h = 3, r = 2.4, color = 0x8D9AA3, snow = false) => { const g = G(); g.add(mesh(jitter(new T.ConeGeometry(r, h, 9, 4), 0.35), M(color), 0, h / 2, 0)); if (snow) g.add(mesh(new T.ConeGeometry(r * 0.3, h * 0.27, 9), M(0xFFFFFF), 0, h * 0.885, 0)); return g; };
  P.stone = () => { const g = G(); [[0, 0.32, 0, 0.45], [0.6, 0.2, 0.2, 0.3], [-0.5, 0.18, 0.25, 0.26]].forEach((q, i) => { const r = P.rock(q[3], [0x9E9A92, 0x8D8A82, 0xB0ABA2][i]); r.position.set(q[0], q[1], q[2]); r.scale.y *= 0.8; g.add(r); }); return g; };
  P.ark = () => {
    const g = G(); const s = new T.Shape(); s.moveTo(-1.6, 0.45); s.quadraticCurveTo(-1.35, -0.3, -0.9, -0.38); s.lineTo(0.9, -0.38); s.quadraticCurveTo(1.35, -0.3, 1.6, 0.45); s.lineTo(-1.6, 0.45);
    const hull = new T.ExtrudeGeometry(s, { depth: 1.1, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 1 }); hull.translate(0, 0, -0.55); g.add(mesh(hull, M(0x9A6233)));
    [0.05, 0.28].forEach(y => g.add(box(3.0, 0.05, 1.24, 0x6E431F, 0, y, 0))); g.add(box(3.0, 0.08, 1.05, 0xB57B43, 0, 0.5, 0)); g.add(box(1.7, 0.72, 0.85, 0xC99158, 0, 0.9, 0));
    const roof = mesh(new T.ConeGeometry(1.2, 0.55, 4), M(0x7A4A22), 0, 1.53, 0); roof.rotation.y = PI / 4; roof.scale.set(1.45, 1, 0.78); g.add(roof);
    const wm = M(0x5C3A1E, { e: 0xFFC860, ei: 0 }); g.userData.win = wm; [-0.5, 0, 0.5].forEach(x => g.add(mesh(new T.BoxGeometry(0.22, 0.22, 0.04), wm, x, 0.95, 0.44, false))); return g;
  };
  P.kaaba = () => { const g = G(); g.add(box(1.6, 1.8, 1.6, 0x1A1A1A, 0, 0.9, 0, { r: 0.55 })); const gold = M(0xE9B949, { m: 0.6, r: 0.35, e: 0x6B4A10, ei: 0.4 }); g.add(mesh(new T.BoxGeometry(1.63, 0.16, 1.63), gold, 0, 1.38, 0)); g.add(mesh(new T.BoxGeometry(0.42, 0.72, 0.04), gold, 0.3, 0.75, 0.81)); return g; };
  P.dome = () => { const g = G(); g.add(cyl(1.25, 1.25, 1.0, 0x3E7CC9, 0, 0.5, 0, { f: true }, 8)); g.add(cyl(1.27, 1.27, 0.12, 0xFFFFFF, 0, 1.04, 0, { f: true }, 8)); g.add(cyl(0.62, 0.62, 0.35, 0x5B93D6, 0, 1.27, 0)); g.add(mesh(new T.SphereGeometry(0.66, 24, 14, 0, PI * 2, 0, PI / 2), M(0xF2C14E, { m: 0.7, r: 0.3, e: 0x7A5410, ei: 0.35, f: false }), 0, 1.44, 0)); g.add(cyl(0.02, 0.02, 0.35, 0xF2C14E, 0, 2.25, 0, { m: 0.7 })); return g; };
  P.house = (w = 1, h = 0.8, color = 0xF4EBDD) => G(box(w, h, w * 0.9, color, 0, h / 2, 0), box(0.2, 0.3, 0.02, 0x7A5A3A, 0, 0.15, w * 0.45 + 0.01));
  P.mihrab = () => {
    const g = G(); const outer = new T.Shape(); outer.moveTo(-0.95, 0); outer.lineTo(-0.95, 1.9); outer.absarc(0, 1.9, 0.95, PI, 0, true); outer.lineTo(0.95, 0); outer.closePath();
    const hole = new T.Path(); hole.moveTo(-0.62, 0); hole.lineTo(-0.62, 1.75); hole.absarc(0, 1.75, 0.62, PI, 0, true); hole.lineTo(0.62, 0); hole.closePath(); outer.holes.push(hole);
    g.add(mesh(new T.ExtrudeGeometry(outer, { depth: 0.22, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 1, curveSegments: 20 }), M(0x26A69A), 0, 0, 0));
    const inner = new T.Shape(); inner.moveTo(-0.62, 0); inner.lineTo(-0.62, 1.75); inner.absarc(0, 1.75, 0.62, PI, 0, true); inner.lineTo(0.62, 0); inner.closePath();
    g.add(mesh(new T.ShapeGeometry(inner, 20), M(0x00695C), 0, 0, 0.02)); return g;
  };
  P.lamp = () => { const g = G(); g.add(cyl(0.01, 0.01, 0.8, 0xB8860B, 0, 0.4, 0)); g.add(sph(0.17, 0xFFD27A, 0, -0.05, 0, 1, 1, 1, { e: 0xFFB030, ei: 1.2 })); g.add(cone(0.14, 0.18, 0xB8860B, 0, 0.13, 0, { m: 0.6 })); const gl = W.glow(0xFFCF70, 2.2, 0.7); gl.position.y = -0.05; g.add(gl); g.userData.glow = gl; return g; };
  P.lantern = () => { const g = G(); const gold = M(0xD9A536, { m: 0.65, r: 0.3 }); g.add(mesh(new T.CylinderGeometry(0.32, 0.36, 0.1, 8), gold, 0, 0.05, 0)); g.add(mesh(new T.CylinderGeometry(0.26, 0.3, 0.72, 8), M(0xFFE3A0, { e: 0xFFC040, ei: 1.2, t: true, o: 0.92 }), 0, 0.46, 0, false));
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; g.add(mesh(new T.BoxGeometry(0.03, 0.74, 0.03), gold, Math.cos(a) * 0.29, 0.46, Math.sin(a) * 0.29)); }
    g.add(mesh(new T.ConeGeometry(0.36, 0.34, 8), gold, 0, 0.99, 0)); g.add(mesh(new T.TorusGeometry(0.09, 0.025, 8, 16), gold, 0, 1.22, 0)); const gl = W.glow(0xFFD070, 3, 0.75); gl.position.y = 0.46; g.add(gl); g.userData.glow = gl; return g; };
  P.staff = () => { const g = G(); g.add(cyl(0.04, 0.05, 2.1, 0x8B5A2B, 0, 1.05, 0)); g.add(tor(0.16, 0.042, 0x8B5A2B, -0.16, 2.1, 0, PI)); return g; };
  P.fire = (s = 1) => { const g = G(); const fl = [];
    [[0, 0xFF6D00, 0.34, 0.95], [0.12, 0xFFA000, 0.25, 0.7], [-0.1, 0xFFD54F, 0.18, 0.52]].forEach(q => { const f = cone(q[2], q[3], q[1], q[0], q[3] / 2, 0, { e: q[1], ei: 1.6 }); f.castShadow = false; fl.push(f); g.add(f); });
    const gl = W.glow(0xFF9A3C, 3.2, 0.85); gl.position.y = 0.4; g.add(gl);
    g.userData.flick = t => fl.forEach((f, i) => f.scale.set(1, 0.85 + 0.25 * Math.sin(t * (9 + i * 3) + i), 1)); g.scale.setScalar(s); return g; };
  P.campfire = () => { const g = G(); for (let i = 0; i < 4; i++) { const l = cyl(0.08, 0.09, 0.9, 0x6D4C41, 0, 0, 0); l.rotation.x = PI / 2; const lg = G(l); lg.position.y = 0.1; lg.rotation.y = i * PI / 4; g.add(lg); }
    for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; const r = P.rock(0.14, 0x8D8A82); r.position.set(Math.cos(a) * 0.6, 0.08, Math.sin(a) * 0.6); g.add(r); } const f = P.fire(0.9); f.position.y = 0.1; g.add(f); g.userData.flick = f.userData.flick; return g; };
  P.fruit = (kind = 'apple') => {
    if (kind === 'grapes') { const g = G(); const m = M(0x6A2C91, { f: false, r: 0.3 }); [[0, 0], [0.12, 0], [-0.12, 0], [0.06, -0.11], [-0.06, -0.11], [0, -0.21], [0.12, 0.1], [-0.12, 0.1], [0, 0.1]].forEach(q => g.add(mesh(new T.SphereGeometry(0.075, 10, 8), m, q[0], q[1] + 0.3, (W.rnd() - .5) * 0.08))); return g; }
    if (kind === 'date') { const d = sph(0.08, 0x5D2A0C, 0, 0.08, 0, 1, 0.7, 1.7, { r: 0.3 }); return G(d); }
    if (kind === 'pom') return G(sph(0.17, 0xC62828, 0, 0.17, 0, 1, 1, 1, { r: 0.4 }), cone(0.06, 0.08, 0x8E1B1B, 0, 0.36, 0));
    if (kind === 'orange') return G(sph(0.16, 0xFB8C00, 0, 0.16, 0, 1, 1, 1, { r: 0.6 }));
    return G(sph(0.16, 0xE53935, 0, 0.16, 0, 1, 0.92, 1, { r: 0.35 }), cyl(0.012, 0.012, 0.1, 0x6B4A1E, 0, 0.32, 0), sph(0.05, 0x43A047, 0.05, 0.33, 0, 1.4, 0.4, 0.8));
  };
  P.plate = () => cyl(0.55, 0.45, 0.06, 0xFFFFFF, 0, 0.03, 0, { r: 0.25 }, 32);
  P.seed = () => G(sph(0.12, 0x8B5A2B, 0, 0.1, 0, 0.8, 1.2, 0.8));
  P.sprout = () => { const g = G(cyl(0.03, 0.04, 0.5, 0x3E8E25, 0, 0.25, 0)); [-1, 1].forEach(k => { const l = sph(0.13, 0x7CB342, k * 0.12, 0.5, 0, 1.3, 0.3, 0.7); l.rotation.z = k * 0.4; g.add(l); }); return g; };
  P.globe = (r = 0.9) => {
    const geo = new T.IcosahedronGeometry(r, 4).toNonIndexed(); const p = geo.attributes.position; const c = new Float32Array(p.count * 3); const col = new T.Color();
    for (let i = 0; i < p.count; i += 3) { const x = p.getX(i) / r, y = p.getY(i) / r, z = p.getZ(i) / r; const n = Math.sin(x * 4.1 + 1) * Math.cos(y * 3.7) + Math.sin(z * 4.7 + y * 2); col.set(Math.abs(y) > 0.86 ? 0xFFFFFF : n > 0.35 ? 0x4CAF50 : n > 0.2 ? 0xD4C17A : 0x1E88E5); for (let j = 0; j < 3; j++) c.set([col.r, col.g, col.b], (i + j) * 3); }
    geo.setAttribute('color', new T.BufferAttribute(c, 3)); geo.computeVertexNormals(); return mesh(geo, M(0xffffff, { vc: true, r: 0.5 }));
  };
  P.island = (r = 2.6, grass = 0x6DB33C, flowers = true) => {
    const g = G(); g.add(mesh(new T.CylinderGeometry(r, r * 0.97, 0.36, 40), M(grass, { f: false, r: 0.95 }), 0, -0.18, 0));
    const dirt = mesh(jitter(new T.ConeGeometry(r * 0.96, r * 1.25, 12, 3), 0.25), M(0x8D5A34), 0, -0.36 - r * 0.62, 0); dirt.rotation.x = PI; g.add(dirt);
    if (flowers) for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2 + rr(-0.1, 0.1), d = r * rr(0.8, 0.93); const f = P.flower(W.PETALS[i % 7], rr(0.22, 0.32)); f.position.set(Math.cos(a) * d, 0, Math.sin(a) * d); f.rotation.y = rnd() * 6; g.add(f); }
    return W.merge(g);
  };
  P.river = (pts, w = 1.4, o = {}) => { const curve = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p[0], 0, p[1]))); const N = 80, pos = [], idx = [];
    for (let i = 0; i <= N; i++) { const t = i / N, p = curve.getPoint(t), tg = curve.getTangent(t), nx = -tg.z, nz = tg.x; pos.push(p.x + nx * w / 2, 0, p.z + nz * w / 2, p.x - nx * w / 2, 0, p.z - nz * w / 2); if (i < N) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } }
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals(); const m = new T.Mesh(geo, W.waterMat(Object.assign({ amp: 0.01 }, o))); m.renderOrder = 2; m.material.side = T.DoubleSide; return m; };
  P.fountain = (emitters, color = 0x9FD4FF) => {
    const n = 700; const pos = new Float32Array(n * 3), vel = new Float32Array(n * 3), life = new Float32Array(n);
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    const mat = new T.PointsMaterial({ size: 0.16, map: W.glowTex, color, transparent: true, depthWrite: false, opacity: 0.95 }); mat.toneMapped = false; const pts = new T.Points(geo, mat); pts.frustumCulled = false;
    for (let i = 0; i < n; i++) life[i] = -rnd() * 1.4; pts.userData.on = false; pts.userData.str = 1;
    pts.userData.step = dt => { for (let i = 0; i < n; i++) { const o = i * 3; life[i] -= dt; if (life[i] <= 0) { if (!pts.userData.on) { pos[o + 1] = -50; continue; } const e = emitters[i % emitters.length]; pos[o] = e.x; pos[o + 1] = e.y; pos[o + 2] = e.z; const s = pts.userData.str; vel[o] = e.dx * 1.6 * s + (rnd() - .5) * 0.3; vel[o + 1] = rr(2.6, 3.4) * s; vel[o + 2] = e.dz * 1.6 * s + (rnd() - .5) * 0.3; life[i] = rr(0.9, 1.3); } else { vel[o + 1] -= 6.5 * dt; pos[o] += vel[o] * dt; pos[o + 1] += vel[o + 1] * dt; pos[o + 2] += vel[o + 2] * dt; if (pos[o + 1] < 0.05) { pos[o + 1] = 0.05; vel[o + 1] *= -0.2; } } } geo.attributes.position.needsUpdate = true; };
    return pts;
  };
  P.arch = (color = 0xC7A27A) => { const sh = new T.Shape(); sh.moveTo(-0.8, 0); sh.lineTo(-0.8, 1.4); sh.absarc(0, 1.4, 0.8, PI, 0, true); sh.lineTo(0.8, 0); sh.closePath(); const h = new T.Path(); h.moveTo(-0.55, 0); h.lineTo(-0.55, 1.35); h.absarc(0, 1.35, 0.55, PI, 0, true); h.lineTo(0.55, 0); h.closePath(); sh.holes.push(h); return mesh(new T.ExtrudeGeometry(sh, { depth: 0.25, bevelEnabled: false, curveSegments: 16 }), M(color)); };

  // ---------- animals (no eyes) ----------
  const legs = (g, c, pts, h, r, y0 = 0, hoof) => pts.forEach(q => { g.add(cyl(r, r * 0.9, h, c, q[0], y0 + h / 2, q[1])); if (hoof) g.add(cyl(r * 1.05, r * 1.05, 0.09, hoof, q[0], y0 + 0.045, q[1])); });
  P.elephant = () => { const g = G(), c = 0x7F8C98, d = 0x6C7884;
    g.add(sph(0.72, c, 0, 1.15, 0, 1.32, 1, 0.95)); g.add(sph(0.46, c, 0.98, 1.5, 0, 1, 1, 0.95));
    [1, -1].forEach(k => { const e = sph(0.44, 0x93A0AC, 0.76, 1.52, k * 0.4, 0.22, 1.05, 0.95); e.rotation.y = k * 0.35; g.add(e); });
    g.add(tube([[1.3, 1.42, 0], [1.56, 1.12, 0], [1.62, 0.72, 0], [1.78, 0.45, 0]], 0.13, c));
    [1, -1].forEach(k => g.add(rot(cone(0.055, 0.42, 0xFFF8E7, 1.3, 1.12, k * 0.17), 0, 0, -2.0)));
    legs(g, d, [[0.48, 0.3], [0.48, -0.3], [-0.48, 0.3], [-0.48, -0.3]], 0.8, 0.21, 0, 0xD7CCC8);
    g.add(tube([[-0.93, 1.25, 0], [-1.1, 1.0, 0], [-1.13, 0.75, 0]], 0.04, d)); return g; };
  P.camel = () => { const g = G(), c = 0xCB9A5C, d = 0xA77B44;
    g.add(sph(0.55, c, 0, 1.45, 0, 1.5, 0.82, 0.78)); g.add(sph(0.36, c, -0.05, 1.86, 0, 1.15, 0.95, 0.85));
    g.add(tube([[0.7, 1.5, 0], [0.98, 1.86, 0], [1.08, 2.22, 0]], 0.14, c)); g.add(sph(0.2, c, 1.25, 2.27, 0, 1.75, 0.85, 0.8)); g.add(sph(0.08, d, 1.5, 2.22, 0, 1, 0.8, 1.1));
    [1, -1].forEach(k => g.add(cone(0.05, 0.12, d, 1.12, 2.44, k * 0.09)));
    legs(g, d, [[0.55, 0.22], [0.55, -0.22], [-0.52, 0.22], [-0.52, -0.22]], 1.15, 0.07);
    g.add(tube([[-0.8, 1.5, 0], [-0.95, 1.25, 0], [-0.95, 1.0, 0]], 0.035, d)); return g; };
  P.cow = () => { const g = G(), w = 0xF7F4EE, b = 0x2B2B2B, pk = 0xF3B0A8;
    g.add(sph(0.6, w, 0, 1.05, 0, 1.45, 0.82, 0.85));
    [[0.25, 1.32, 0.38, 0.22], [-0.38, 1.05, 0.48, 0.24], [-0.55, 1.28, -0.36, 0.2], [0.42, 0.98, -0.46, 0.2], [-0.05, 1.46, 0.05, 0.2]].forEach(q => g.add(sph(q[3], b, q[0], q[1], q[2], 1.2, 0.8, 0.7)));
    g.add(sph(0.32, w, 0.98, 1.32, 0, 1.15, 0.95, 0.85)); g.add(sph(0.22, pk, 1.24, 1.2, 0, 0.9, 0.75, 1.1));
    [1, -1].forEach(k => { g.add(rot(cone(0.045, 0.24, 0xEDE3C8, 0.92, 1.64, k * 0.2), k * -0.6, 0, 0)); g.add(rot(sph(0.12, w, 0.84, 1.46, k * 0.33, 0.5, 0.35, 1), 0, 0, 0.2)); });
    legs(g, w, [[0.5, 0.28], [0.5, -0.28], [-0.5, 0.28], [-0.5, -0.28]], 0.65, 0.1, 0, b);
    g.add(sph(0.16, pk, -0.15, 0.62, 0, 1.2, 0.7, 1)); g.add(tube([[-0.86, 1.2, 0], [-1.0, 0.95, 0], [-1.0, 0.65, 0]], 0.03, w)); g.add(sph(0.07, b, -1.0, 0.6, 0, 1, 1.4, 1)); return g; };
  P.sheep = () => { const g = G(), wool = 0xF7F3E8, dk = 0x3C3C3C;
    const body = G(); [[0, 0, 0, 0.42], [0.32, 0.05, 0.12, 0.33], [-0.32, 0.05, -0.1, 0.34], [0.15, 0.25, -0.18, 0.3], [-0.15, 0.25, 0.2, 0.3], [0.3, -0.1, -0.22, 0.28], [-0.3, -0.08, 0.24, 0.28], [0, 0.3, 0, 0.3], [0.32, 0.15, 0.25, 0.25], [-0.35, 0.18, -0.25, 0.25]].forEach(q => body.add(lsph(q[3], wool, q[0], q[1], q[2])));
    body.position.y = 1.0; g.add(body); g.add(sph(0.22, dk, 0.64, 1.12, 0, 1.35, 0.95, 0.85)); g.add(lsph(0.15, wool, 0.55, 1.32, 0));
    [1, -1].forEach(k => g.add(rot(sph(0.09, dk, 0.52, 1.2, k * 0.2, 1.4, 0.4, 0.8), k * 0.4, 0, 0)));
    legs(g, dk, [[0.3, 0.2], [0.3, -0.2], [-0.3, 0.2], [-0.3, -0.2]], 0.6, 0.06); g.add(lsph(0.12, wool, -0.58, 1.05, 0)); return g; };
  P.horse = () => { const g = G(), c = 0x8B5A2B, d = 0x3B2414;
    g.add(sph(0.55, c, 0, 1.3, 0, 1.55, 0.8, 0.72)); g.add(tube([[0.65, 1.45, 0], [0.9, 1.82, 0], [1.02, 2.07, 0]], 0.2, c));
    g.add(rot(sph(0.2, c, 1.24, 1.98, 0, 1.8, 0.85, 0.75), 0, 0, -0.75)); g.add(tube([[0.6, 1.72, 0], [0.84, 2.03, 0], [0.96, 2.3, 0]], 0.07, d));
    [1, -1].forEach(k => g.add(cone(0.05, 0.15, c, 1.05, 2.34, k * 0.07)));
    legs(g, c, [[0.62, 0.18], [0.62, -0.18], [-0.6, 0.18], [-0.6, -0.18]], 1.0, 0.075, 0, d);
    g.add(tube([[-0.82, 1.45, 0], [-1.05, 1.15, 0], [-1.08, 0.75, 0]], 0.07, d)); return g; };
  P.lion = () => { const g = G(), c = 0xE3A84C, m = 0xB4621E, d = 0x8A4A16;
    g.add(sph(0.5, c, -0.12, 1.0, 0, 1.5, 0.8, 0.75));
    const mane = G(); for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; mane.add(lsph(0.2, i % 2 ? m : 0xC97A2C, 0, Math.sin(a) * 0.38, Math.cos(a) * 0.38)); } mane.add(lsph(0.36, m, -0.08, 0, 0)); mane.position.set(0.72, 1.35, 0); g.add(mane);
    g.add(sph(0.29, c, 0.92, 1.32, 0)); g.add(sph(0.15, 0xF5D7A6, 1.16, 1.24, 0, 1, 0.8, 1.15)); g.add(sph(0.05, 0x5A3A2A, 1.3, 1.29, 0));
    [1, -1].forEach(k => g.add(sph(0.08, c, 0.84, 1.62, k * 0.2)));
    legs(g, c, [[0.42, 0.22], [0.42, -0.22], [-0.62, 0.22], [-0.62, -0.22]], 0.65, 0.12);
    g.add(tube([[-0.84, 1.1, 0], [-1.15, 1.2, 0], [-1.3, 1.45, 0]], 0.04, c)); g.add(lsph(0.1, d, -1.32, 1.5, 0)); return g; };
  P.cat = (c = 0xF0A04B) => { const g = G(), l = 0xFFF1DC;
    g.add(sph(0.42, c, 0, 0.55, 0, 0.85, 1.15, 0.8)); g.add(sph(0.25, l, 0.04, 0.66, 0.24, 1, 1.2, 0.6)); g.add(sph(0.32, c, 0, 1.22, 0.05, 1.1, 0.95, 0.95));
    [1, -1].forEach(k => { g.add(rot(cone(0.11, 0.25, c, k * 0.17, 1.5, 0.02), 0, 0, -k * 0.28)); g.add(rot(cone(0.06, 0.15, 0xF8BBD0, k * 0.17, 1.48, 0.07), 0, 0, -k * 0.28)); g.add(cyl(0.07, 0.07, 0.45, c, k * 0.14, 0.23, 0.25)); g.add(sph(0.08, l, k * 0.14, 0.04, 0.31, 1, 0.6, 1.3)); });
    g.add(sph(0.12, l, 0, 1.12, 0.3, 1.35, 0.8, 0.8)); g.add(sph(0.035, 0xF48FB1, 0, 1.19, 0.4));
    [[0.08, 1.48], [-0.08, 1.48], [0, 1.5]].forEach(q => g.add(rot(box(0.04, 0.16, 0.02, shade(c, 0.75), q[0], q[1] - 0.02, 0.2), -0.5, 0, 0)));
    g.add(tube([[-0.3, 0.15, -0.2], [-0.58, 0.12, 0.1], [-0.45, 0.12, 0.42], [-0.2, 0.12, 0.52]], 0.06, c)); return g; };
  P.dog = () => { const g = G(), c = 0xB07A45, l = 0xEACBA4, d = 0x5A3A22;
    g.add(sph(0.45, c, 0, 0.85, 0, 1.45, 0.8, 0.75)); g.add(sph(0.3, l, 0.25, 0.72, 0, 1.2, 0.7, 0.7));
    g.add(sph(0.28, c, 0.72, 1.25, 0)); g.add(sph(0.15, l, 0.98, 1.17, 0, 1.4, 0.8, 0.85)); g.add(sph(0.06, 0x222222, 1.19, 1.22, 0));
    [1, -1].forEach(k => g.add(rot(sph(0.13, d, 0.64, 1.22, k * 0.25, 0.55, 1.3, 0.45), k * 0.25, 0, 0)));
    legs(g, c, [[0.42, 0.2], [0.42, -0.2], [-0.42, 0.2], [-0.42, -0.2]], 0.55, 0.08);
    const tail = tube([[-0.62, 0.95, 0], [-0.85, 1.2, 0], [-0.85, 1.45, 0]], 0.05, c); g.add(tail); g.userData.tail = tail; return g; };
  P.bird = (c = 0x42A5F5, b = 0xFFE0B2) => { const g = G(); const wc = shade(c, 0.78);
    g.add(sph(0.3, c, 0, 0, 0, 1.3, 1, 1)); g.add(sph(0.24, b, 0.08, -0.08, 0, 1.1, 0.85, 0.9)); g.add(sph(0.21, c, 0.36, 0.22, 0));
    g.add(rot(cone(0.065, 0.2, 0xFFA000, 0.62, 0.21, 0), 0, 0, -PI / 2));
    const wL = G(sph(0.3, wc, 0, 0, 0.3, 0.95, 0.1, 1.0)), wR = G(sph(0.3, wc, 0, 0, -0.3, 0.95, 0.1, 1.0)); wL.position.set(-0.04, 0.12, 0.1); wR.position.set(-0.04, 0.12, -0.1); g.add(wL, wR); g.userData.wings = [wL, wR];
    const tl = rot(cone(0.16, 0.36, wc, -0.48, 0.06, 0), 0, 0, PI / 2); tl.scale.z = 0.35; g.add(tl); return g; };
  P.crow = () => { const g = G(), k = 0x23262E, s = { r: 0.35, m: 0.25 };
    g.add(sph(0.32, k, 0, 0.72, 0, 1.3, 1, 0.9, s)); g.add(sph(0.21, k, 0.38, 0.98, 0, 1, 1, 1, s)); g.add(rot(cone(0.07, 0.26, 0x44474F, 0.66, 0.97, 0), 0, 0, -PI / 2));
    g.add(rot(sph(0.28, 0x2E3440, -0.05, 0.8, 0.22, 1.2, 0.35, 0.5, s), 0.3, 0, 0)); g.add(rot(sph(0.28, 0x2E3440, -0.05, 0.8, -0.22, 1.2, 0.35, 0.5, s), -0.3, 0, 0));
    const tl = rot(cone(0.15, 0.42, k, -0.52, 0.66, 0), 0, 0, PI / 2 + 0.3); tl.scale.z = 0.35; g.add(tl);
    [1, -1].forEach(z => { g.add(cyl(0.02, 0.02, 0.42, 0x44474F, 0.02, 0.22, z * 0.1)); g.add(box(0.16, 0.02, 0.05, 0x44474F, 0.07, 0.01, z * 0.1)); }); return g; };
  P.hoopoe = () => { const g = G();
    g.add(sph(0.32, 0xE8935A, 0, 0.72, 0, 1.25, 1, 0.9)); g.add(sph(0.2, 0xE8935A, 0.36, 1.02, 0));
    const crest = G(); for (let i = 0; i < 6; i++) { const a = -0.9 + i * 0.36; const f = rot(cone(0.05, 0.38, 0xE8935A, Math.sin(a) * 0.18, 0.18 + Math.cos(a) * 0.1, 0), 0, 0, -a); crest.add(f); crest.add(sph(0.04, 0x222222, Math.sin(a) * 0.36, 0.36 + Math.cos(a) * 0.12, 0)); } crest.position.set(0.3, 1.12, 0); g.add(crest);
    g.add(rot(tube([[0.54, 1.0, 0], [0.78, 0.95, 0], [0.95, 0.86, 0]], 0.022, 0x3A3A3A), 0, 0, 0));
    [1, -1].forEach(z => { const w = G(); for (let i = 0; i < 4; i++) w.add(sph(0.12, i % 2 ? 0xFFFFFF : 0x222222, -0.15 + i * 0.08, 0, 0, 0.5, 0.25, 0.25)); w.position.set(-0.05, 0.78, z * 0.26); g.add(w); });
    const tl = rot(cone(0.13, 0.36, 0x222222, -0.5, 0.68, 0), 0, 0, PI / 2 + 0.2); tl.scale.z = 0.35; g.add(tl);
    [1, -1].forEach(z => g.add(cyl(0.02, 0.02, 0.42, 0x6D4C41, 0.02, 0.22, z * 0.1))); return g; };
  P.fish = (c = 0xFF8F2C, f = 0xFFC266) => { const g = G();
    g.add(sph(0.42, c, 0, 0, 0, 1.5, 0.95, 0.55));
    [[0.22, 0.38], [-0.18, 0.36]].forEach(q => { const r = tor(q[1], 0.045, 0xFFFFFF, q[0], 0, 0); r.scale.set(0.55, 1, 1); r.rotation.y = PI / 2; g.add(r); });
    const ts = new T.Shape(); ts.moveTo(0, 0); ts.lineTo(-0.5, 0.4); ts.quadraticCurveTo(-0.38, 0, -0.5, -0.4); ts.closePath(); const tl = extr(ts, 0.05, f); tl.position.x = -0.78; g.add(tl);
    const ds = new T.Shape(); ds.moveTo(-0.25, 0); ds.quadraticCurveTo(0, 0.32, 0.2, 0); ds.closePath(); const df = extr(ds, 0.04, f); df.position.set(0, 0.42, 0); g.add(df);
    [1, -1].forEach(k => g.add(rot(sph(0.12, f, 0.22, -0.12, k * 0.22, 1.2, 0.3, 0.6), k * 0.5, 0, -0.3))); return g; };
  P.whale = () => { const g = G(), c = 0x3F6FB5, b = 0xDCE7F5;
    g.add(sph(0.7, c, 0, 0, 0, 1.9, 0.9, 0.95)); g.add(sph(0.6, b, 0.2, -0.22, 0, 1.75, 0.6, 0.85));
    const tail = G(); [1, -1].forEach(k => tail.add(rot(sph(0.32, c, -0.1, 0, k * 0.3, 1.2, 0.18, 0.7), 0, k * 0.5, 0))); tail.position.set(-1.45, 0.35, 0); tail.rotation.z = 0.5; g.add(tail);
    g.add(rot(cyl(0.18, 0.06, 0.5, c, -1.1, 0.12, 0), 0, 0, PI / 2 + 0.4)); [1, -1].forEach(k => g.add(rot(sph(0.25, c, 0.45, -0.35, k * 0.6, 1.2, 0.15, 0.5), k * 0.6, 0, -0.3))); g.userData.tail = tail; return g; };
  P.ant = (c = 0x3B2A22) => { const g = G();
    g.add(sph(0.26, c, -0.42, 0.38, 0, 1.35, 1, 1, { r: 0.35 })); g.add(sph(0.13, c, -0.05, 0.38, 0, 1.4, 0.9, 0.9, { r: 0.35 })); g.add(sph(0.16, c, 0.25, 0.44, 0, 1.1, 1, 1, { r: 0.35 }));
    [-0.15, -0.05, 0.05].forEach((x, i) => [1, -1].forEach(k => g.add(tube([[x, 0.36, k * 0.06], [x + (i - 1) * 0.12, 0.46, k * 0.3], [x + (i - 1) * 0.25, 0.0, k * 0.45]], 0.022, c))));
    [1, -1].forEach(k => g.add(tube([[0.32, 0.54, k * 0.05], [0.45, 0.78, k * 0.14], [0.6, 0.84, k * 0.2]], 0.016, c))); return g; };
  P.bee = () => { const g = G(), y = 0xFFC928, k = 0x2B2B2B;
    g.add(sph(0.32, y, 0, 0, 0, 1.45, 1, 1)); [[-0.12, 0.31], [0.13, 0.3], [-0.34, 0.24]].forEach(q => { const r = tor(q[1], 0.06, k, q[0], 0, 0); r.rotation.y = PI / 2; g.add(r); });
    g.add(sph(0.19, k, 0.5, 0.03, 0)); g.add(rot(cone(0.05, 0.15, k, -0.52, 0, 0), 0, 0, PI / 2));
    const wL = G(sph(0.24, 0xE3F2FD, 0, 0.0, 0.2, 0.55, 0.1, 1.0, { t: true, o: 0.7 })), wR = G(sph(0.24, 0xE3F2FD, 0, 0.0, -0.2, 0.55, 0.1, 1.0, { t: true, o: 0.7 })); wL.position.set(-0.04, 0.3, 0.06); wR.position.set(-0.04, 0.3, -0.06); g.add(wL, wR); g.userData.wings = [wL, wR];
    [1, -1].forEach(z => g.add(tube([[0.58, 0.15, z * 0.06], [0.68, 0.38, z * 0.14], [0.78, 0.44, z * 0.18]], 0.015, k))); return g; };
  P.spider = () => { const g = G(), k = 0x2A2A2A;
    g.add(sph(0.34, k, -0.22, 0.58, 0, 1.1, 1, 1, { r: 0.4 })); g.add(sph(0.2, k, 0.2, 0.52, 0, 1, 1, 1, { r: 0.4 })); g.add(sph(0.1, 0xE53935, -0.25, 0.9, 0, 1.2, 0.4, 0.9));
    [-0.3, -0.1, 0.1, 0.3].forEach(dx => [1, -1].forEach(z => g.add(tube([[0.02, 0.52, z * 0.1], [dx * 1.2, 0.95, z * 0.48], [dx * 2.0, 0.0, z * 0.78]], 0.028, k)))); return g; };
  P.web = (r = 1.6) => { const pts = []; const N = 12, rings = 6; for (let i = 0; i < N; i++) { const a = i / N * PI * 2; pts.push(0, 0, 0, Math.cos(a) * r, Math.sin(a) * r, 0); }
    for (let j = 1; j <= rings; j++) { const rr2 = r * j / rings; for (let i = 0; i < N; i++) { const a = i / N * PI * 2, b = (i + 1) / N * PI * 2; pts.push(Math.cos(a) * rr2, Math.sin(a) * rr2, 0, Math.cos(b) * rr2, Math.sin(b) * rr2, 0); } }
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pts, 3)); const m = new T.LineBasicMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0.85 }); m.toneMapped = false; return new T.LineSegments(geo, m); };

  // ---------- body ----------
  P.hand = () => { const g = G(), s = SKIN;
    g.add(sph(0.45, s, 0, 1.0, 0, 0.95, 1.05, 0.34));
    [[-0.27, 0.4, 0.12], [-0.09, 0.5, 0.04], [0.09, 0.48, -0.04], [0.27, 0.38, -0.12]].forEach(q => { const f = G(cyl(0.085, 0.09, q[1], s, 0, q[1] / 2, 0), sph(0.085, s, 0, q[1], 0)); f.position.set(q[0], 1.38, 0); f.rotation.z = q[2]; g.add(f); });
    const th = G(cyl(0.095, 0.1, 0.38, s, 0, 0.19, 0), sph(0.095, s, 0, 0.38, 0)); th.position.set(-0.4, 0.9, 0.04); th.rotation.z = 0.95; g.add(th);
    g.add(cyl(0.3, 0.32, 0.48, s, 0, 0.42, 0)); g.add(cyl(0.36, 0.38, 0.34, 0x42A5F5, 0, 0.17, 0)); return g; };
  P.foot = () => { const g = G(), s = SKIN; g.add(sph(0.3, s, 0, 0.2, 0, 0.8, 0.55, 1.5)); [[-0.16, 0.42, 0.09], [-0.06, 0.48, 0.08], [0.04, 0.47, 0.07], [0.13, 0.43, 0.065], [0.2, 0.36, 0.06]].forEach(q => g.add(sph(q[2], s, q[0], 0.18, q[1])));
    g.add(cyl(0.18, 0.2, 0.7, s, -0.02, 0.6, -0.22)); g.add(cyl(0.24, 0.24, 0.25, 0x5C6BC0, -0.02, 0.98, -0.22));
    for (let i = 0; i < 3; i++) { const fp = W.blob(0.18); fp.scale.set(0.7, 1.3, 1); fp.position.set(1 + (i % 2) * 0.35, 0.013, 0.6 - i * 0.7); g.add(fp); } return g; };
  P.heart = () => { const hs = new T.Shape(); hs.moveTo(0, -0.9); hs.bezierCurveTo(-1.25, -0.1, -0.95, 0.95, 0, 0.42); hs.bezierCurveTo(0.95, 0.95, 1.25, -0.1, 0, -0.9); return extr(hs, 0.35, 0xE53935, { r: 0.35 }, 0.14); };

  // ---------- home ----------
  P.cottage = () => { const g = G();
    g.add(box(1.7, 1.15, 1.35, 0xFFF3E0, 0, 0.575, 0)); const rs = new T.Shape(); rs.moveTo(-1.02, 0); rs.lineTo(1.02, 0); rs.lineTo(0, 0.82); rs.closePath(); const roof = extr(rs, 1.5, 0xD84315, { f: true }, 0.04); roof.position.y = 1.55; g.add(roof);
    g.add(box(0.2, 0.45, 0.2, 0x8D6E63, 0.5, 1.85, -0.2)); g.add(box(0.4, 0.72, 0.05, 0x6D4C41, 0, 0.36, 0.69)); g.add(sph(0.03, 0xFFD54F, 0.12, 0.38, 0.72));
    [-0.55, 0.55].forEach(x => { g.add(box(0.42, 0.4, 0.05, 0xFFFFFF, x, 0.72, 0.69)); g.add(box(0.34, 0.32, 0.06, 0x90CAF9, x, 0.72, 0.7, { e: 0x1E5A8C, ei: 0.25, r: 0.2 })); g.add(box(0.03, 0.34, 0.07, 0xFFFFFF, x, 0.72, 0.71)); g.add(box(0.36, 0.03, 0.07, 0xFFFFFF, x, 0.72, 0.71)); });
    for (let i = 0; i < 4; i++) { const st = cyl(0.12, 0.12, 0.04, 0xBDBDBD, 0.05 * (i % 2), 0.02, 0.95 + i * 0.32, { f: true }, 7); g.add(st); } return g; };
  P.door = () => { const g = G(); g.add(box(2.2, 2.3, 0.25, 0xFFF3E0, 0, 1.15, -0.05));
    g.add(box(1.0, 1.75, 0.12, 0x8D5A34, 0, 0.88, 0.09)); [[0.95, 0.35], [0.95, -0.35]].forEach(() => {}); [[0, 1.2], [0, 0.5]].forEach(q => g.add(box(0.75, 0.55, 0.04, 0x6D4426, q[0], q[1], 0.16)));
    g.add(box(1.16, 0.1, 0.18, 0x5D3A1E, 0, 1.8, 0.09)); [-0.55, 0.55].forEach(x => g.add(box(0.1, 1.85, 0.18, 0x5D3A1E, x, 0.92, 0.09))); g.add(sph(0.06, 0xFFD54F, 0.36, 0.88, 0.2, 1, 1, 1, { m: 0.7, r: 0.3 })); return g; };
  P.windowW = () => { const g = G(); g.add(box(2.2, 2.0, 0.22, 0xFFE0B2, 0, 1.0, -0.05));
    g.add(box(1.1, 1.0, 0.06, 0x90CAF9, 0, 1.15, 0.08, { e: 0x1E5A8C, ei: 0.2, r: 0.15 })); [[0, 1.67, 1.26, 0.1], [0, 0.63, 1.26, 0.1]].forEach(q => g.add(box(q[2], q[3], 0.12, 0xFFFFFF, q[0], q[1], 0.1))); [-0.6, 0.6, 0].forEach(x => g.add(box(0.08, 1.1, 0.12, 0xFFFFFF, x, 1.15, 0.1))); g.add(box(1.2, 0.07, 0.12, 0xFFFFFF, 0, 1.15, 0.1));
    [-0.75, 0.75].forEach(x => g.add(box(0.28, 1.25, 0.06, 0xF48FB1, x, 1.12, 0.16))); g.add(box(1.4, 0.08, 0.3, 0xFFFFFF, 0, 0.58, 0.2)); const pot = cyl(0.13, 0.1, 0.18, 0xD84315, 0.25, 0.71, 0.22); g.add(pot); const fl = P.flower(0xFFD54F, 0.35); fl.position.set(0.25, 0.78, 0.22); g.add(fl); return g; };
  P.bed = () => { const g = G(); g.add(box(1.3, 0.3, 2.0, 0xA1662F, 0, 0.3, 0)); g.add(box(1.36, 0.9, 0.12, 0x8D5A2B, 0, 0.6, -1.0)); g.add(box(1.36, 0.5, 0.1, 0x8D5A2B, 0, 0.4, 1.0));
    g.add(rot(rbox(1.2, 0.2, 1.9, 0.06, 0xFFFFFF), 0, 0, 0)); g.children[3].position.set(0, 0.55, 0); g.add(rbox(1.24, 0.12, 1.25, 0.05, 0x42A5F5)); g.children[4].position.set(0, 0.66, 0.32); g.add(rbox(0.75, 0.16, 0.42, 0.07, 0xFFFFFF)); g.children[5].position.set(0, 0.72, -0.68);
    [-0.6, 0.6].forEach(x => [-0.95, 0.95].forEach(z => g.add(cyl(0.05, 0.05, 0.16, 0x6D4426, x, 0.08, z)))); return g; };
  P.chair = () => { const g = G(), c = 0xC77B3B; g.add(rbox(0.9, 0.1, 0.85, 0.03, c)); g.children[0].position.y = 0.72;
    [[-0.38, -0.36], [0.38, -0.36], [-0.38, 0.36], [0.38, 0.36]].forEach(q => g.add(cyl(0.045, 0.05, 0.72, shade(c, 0.8), q[0], 0.36, q[1])));
    [-0.38, 0.38].forEach(x => g.add(cyl(0.045, 0.045, 0.85, shade(c, 0.8), x, 1.15, -0.37))); [1.0, 1.25, 1.5].forEach(y => g.add(box(0.8, 0.09, 0.05, c, 0, y, -0.37))); return g; };
  P.mug = () => { const g = G(); g.add(cyl(0.34, 0.3, 0.7, 0x4FC3F7, 0, 0.35, 0, {}, 28)); g.add(cyl(0.29, 0.29, 0.02, 0x8D5524, 0, 0.66, 0, {}, 28)); g.add(rot(tor(0.18, 0.05, 0x4FC3F7, 0.34, 0.36, 0, PI), 0, 0, -PI / 2));
    const steam = G(); for (let i = 0; i < 3; i++) steam.add(sph(0.08, 0xFFFFFF, (i - 1) * 0.12, 0.85 + i * 0.12, 0, 1, 1, 1, { t: true, o: 0.6 })); g.add(steam); g.userData.steam = steam; return g; };
  P.key = () => { const g = G(), c = 0xF4C542, o = { m: 0.75, r: 0.25 }; const ring = tor(0.32, 0.08, c, -0.75, 0, 0, PI * 2, o); g.add(ring); g.add(rot(cyl(0.07, 0.07, 1.4, c, 0.25, 0, 0, o), 0, 0, PI / 2)); [[0.75, 0.16], [0.55, 0.12], [0.88, 0.1]].forEach(q => g.add(box(0.09, q[1] * 2, 0.08, c, q[0], -q[1], 0, o))); g.rotation.z = 0.25; return g; };
  P.clock = () => { const g = G(); g.add(rot(cyl(0.9, 0.9, 0.15, 0xFFFFFF, 0, 0, 0, { r: 0.4 }, 40), PI / 2, 0, 0)); g.add(tor(0.92, 0.09, 0xE53935, 0, 0, 0.02));
    for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; g.add(rot(box(0.05, i % 3 ? 0.1 : 0.18, 0.03, 0x37474F, Math.sin(a) * 0.72, Math.cos(a) * 0.72, 0.09), 0, 0, -a)); }
    const hh = G(box(0.07, 0.45, 0.03, 0x263238, 0, 0.2, 0)), mm = G(box(0.05, 0.65, 0.03, 0x263238, 0, 0.3, 0)); hh.position.z = 0.11; mm.position.z = 0.13; g.add(hh, mm, sph(0.07, 0xE53935, 0, 0, 0.15)); g.userData.hands = [hh, mm]; return g; };
  // ---------- food ----------
  P.naan = () => { const g = G(); [0, 1].forEach(i => { const n = sph(0.62, i ? 0xE8B566 : 0xF0C27A, 0.1 * i, 0.08 + i * 0.1, -0.1 * i, 1, 0.13, 0.9, { r: 0.85 }); g.add(n); for (let j = 0; j < 9; j++) { const a = W.rnd() * PI * 2, r = W.rr(0.1, 0.45); g.add(sph(0.06, 0x9A5B23, Math.cos(a) * r + 0.1 * i, 0.155 + i * 0.1, Math.sin(a) * r * 0.9 - 0.1 * i, 1.2, 0.25, 1)); } }); return g; };
  P.milk = () => { const g = G(); const glass = cyl(0.3, 0.26, 0.8, 0xE3F2FD, 0, 0.4, 0, { t: true, o: 0.35, r: 0.1 }, 28); g.add(glass); g.add(cyl(0.27, 0.235, 0.66, 0xFFFFFF, 0, 0.34, 0, { r: 0.5 }, 28));
    const b = G(cyl(0.28, 0.28, 0.9, 0xFFFFFF, 0, 0.45, 0, { r: 0.4 }, 24), cyl(0.12, 0.28, 0.25, 0xFFFFFF, 0, 1.02, 0, { r: 0.4 }, 24), cyl(0.13, 0.13, 0.14, 0x1E88E5, 0, 1.2, 0), cyl(0.285, 0.285, 0.3, 0x42A5F5, 0, 0.5, 0, {}, 24)); b.position.set(-0.75, 0, -0.25); g.add(b); return g; };
  P.honey = () => { const g = G(); g.add(cyl(0.4, 0.42, 0.8, 0xF2A20C, 0, 0.42, 0, { t: true, o: 0.88, e: 0x7A4A00, ei: 0.35, r: 0.15 }, 28)); g.add(cyl(0.44, 0.44, 0.14, 0xD84315, 0, 0.89, 0, {}, 28)); g.add(sph(0.47, 0xE57373, 0, 0.93, 0, 1, 0.22, 1));
    const comb = G(); [[0, 0], [0.34, 0], [0.17, 0.3], [-0.17, 0.3], [0.51, 0.3]].forEach(q => { const h = cyl(0.19, 0.19, 0.16, 0xFFB300, q[0], 0.08, q[1], { f: true, e: 0x6A3A00, ei: 0.2 }, 6); h.rotation.y = PI / 6; comb.add(h); }); comb.position.set(0.55, 0, 0.45); g.add(comb);
    const dip = G(rot(cyl(0.03, 0.03, 1.0, 0x8D6E63, 0, 0.5, 0), 0, 0, 0), sph(0.12, 0xF2A20C, 0, 0, 0, 1, 1.3, 1, { e: 0x7A4A00, ei: 0.3 })); dip.position.set(0.1, 0.9, 0.1); dip.rotation.z = -0.5; g.add(dip); return g; };
  P.eggs = () => { const g = G(); const nest = tor(0.55, 0.18, 0x8D6E63, 0, 0.16, 0, PI * 2, { f: true }); nest.rotation.x = PI / 2; nest.scale.z = 0.8; g.add(nest); g.add(cyl(0.5, 0.4, 0.1, 0x795548, 0, 0.06, 0)); [[0, 0.32, 0], [0.22, 0.3, 0.12], [-0.2, 0.3, 0.1], [0.05, 0.3, -0.2]].forEach((q, i) => g.add(sph(0.17, i % 2 ? 0xFFF8E1 : 0xF5E1C8, q[0], q[1], q[2], 1, 1.3, 1, { r: 0.4 }))); return g; };
  P.dates = () => { const g = G(P.plate()); for (let i = 0; i < 9; i++) { const d = P.fruit('date'); const a = i / 9 * PI * 2 + 0.3, r = i < 7 ? 0.3 : 0.05; d.position.set(Math.cos(a) * r, 0.05 + (i > 6 ? 0.08 : 0), Math.sin(a) * r); d.rotation.y = a; d.scale.setScalar(1.6); g.add(d); } return g; };
  // ---------- fruits ----------
  P.apple = () => { const g = G(sph(0.5, 0xE53935, 0, 0.5, 0, 1, 0.92, 1, { r: 0.3 }), cyl(0.025, 0.03, 0.22, 0x6B4A1E, 0, 1.0, 0), rot(sph(0.13, 0x43A047, 0.13, 1.02, 0, 1.4, 0.35, 0.8), 0, 0, -0.4)); return g; };
  P.banana = () => { const g = G(); for (let b = 0; b < 3; b++) { const geo = new T.CylinderGeometry(0.13, 0.13, 1.3, 10, 20); const p = geo.attributes.position; const Rr = 1.0;
      for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const t = (y + 0.65) / 1.3, tap = 0.3 + 0.7 * Math.pow(Math.sin(t * PI), 0.55); x *= tap; z *= tap; const th = (t - 0.5) * 1.3; p.setXYZ(i, (Rr + x) * Math.sin(th), Rr - (Rr + x) * Math.cos(th), z); }
      geo.computeVertexNormals(); const m = mesh(geo, M(0xFFD93B, { f: false, r: 0.45 })); m.position.set(0, 0.2, (b - 1) * 0.2); m.rotation.x = (b - 1) * 0.25; g.add(m); }
    g.add(cyl(0.05, 0.06, 0.2, 0x6B8E23, -0.62, 0.48, 0)); g.add(sph(0.06, 0x5D4037, 0.62, 0.42, 0)); return g; };
  P.grapes = () => { const g = G(); const m = M(0x7B1FA2, { f: false, r: 0.25 }); for (let row = 0; row < 6; row++) { const n = Math.max(1, 5 - row); for (let i = 0; i < n; i++) { const a = i / n * PI * 2 + row; const r = n > 1 ? 0.12 + (5 - row) * 0.02 : 0; g.add(mesh(new T.SphereGeometry(0.12, 12, 10), m, Math.cos(a) * r, 1.1 - row * 0.17, Math.sin(a) * r)); } }
    g.add(cyl(0.02, 0.025, 0.25, 0x6B4A1E, 0, 1.33, 0)); g.add(rot(sph(0.25, 0x43A047, 0.2, 1.38, 0, 1.2, 0.12, 0.9), 0, 0, -0.4)); return g; };
  P.pomegranate = () => { const g = G(sph(0.45, 0xC62828, -0.35, 0.45, 0, 1, 1, 1, { r: 0.35 }), cone(0.12, 0.16, 0x8E1B1B, -0.35, 0.94, 0, {}, 6));
    const half = G(mesh(new T.SphereGeometry(0.4, 24, 14, 0, PI * 2, 0, PI / 2), M(0xC62828, { f: false, r: 0.35 })), rot(cyl(0.38, 0.38, 0.02, 0xF8BBD0, 0, 0.01, 0, {}, 28), 0, 0, 0));
    for (let i = 0; i < 26; i++) { const a = W.rnd() * PI * 2, r = W.rr(0, 0.32); half.add(sph(0.04, 0xB71C1C, Math.cos(a) * r, 0.03, Math.sin(a) * r, 1, 1, 1, { r: 0.2 })); } half.rotation.x = -1.2; half.position.set(0.45, 0.38, 0.1); g.add(half); return g; };
  P.fig = () => { const g = G(); const pts = [[0, 0], [0.22, 0.04], [0.36, 0.18], [0.38, 0.36], [0.28, 0.58], [0.12, 0.74], [0.05, 0.86], [0, 0.88]];
    [[-0.3, 0, 0x6A2C70], [0.35, 0.05, 0x7B3B80]].forEach(q => { const f = lathe(pts, q[2]); f.position.set(q[0], 0, q[1]); f.rotation.z = q[0] > 0 ? -0.2 : 0.15; g.add(f); g.add(cyl(0.02, 0.025, 0.12, 0x6B4A1E, q[0] + (q[0] > 0 ? 0.17 : -0.13), 0.9, q[1])); });
    g.add(rot(sph(0.35, 0x388E3C, 0, 0.05, -0.4, 1.2, 0.08, 0.9), 0, 0.3, 0)); return g; };
  P.olive = () => { const g = G(); g.add(tube([[-1.0, 0.6, 0], [-0.3, 0.75, 0.05], [0.4, 0.7, -0.05], [1.0, 0.85, 0]], 0.04, 0x6D5A3A));
    for (let i = 0; i < 9; i++) { const t = -0.9 + i * 0.22; const k = i % 2 ? 1 : -1; g.add(rot(sph(0.17, 0x7E9A50, t, 0.72 + k * 0.12, k * 0.05, 1.5, 0.18, 0.4), 0, 0, k * 0.6)); }
    [[-0.6, 0.5, 0x4E6B2E], [-0.1, 0.55, 0x3D2B45], [0.35, 0.5, 0x4E6B2E], [0.75, 0.62, 0x3D2B45], [0.1, 0.48, 0x556B2F]].forEach(q => g.add(sph(0.1, q[2], q[0], q[1], 0.06, 1, 1.35, 1, { r: 0.25 }))); return g; };
  P.orange = () => G(sph(0.48, 0xFB8C00, 0, 0.48, 0, 1, 0.96, 1, { r: 0.7 }), sph(0.05, 0x6B8E23, 0, 0.94, 0), rot(sph(0.14, 0x43A047, 0.12, 0.98, 0, 1.4, 0.3, 0.8), 0, 0, -0.4));
  P.watermelon = () => { const g = G(); const geo = new T.SphereGeometry(0.62, 32, 20).toNonIndexed(); const p = geo.attributes.position; const c = new Float32Array(p.count * 3); const col = new T.Color();
    for (let i = 0; i < p.count; i += 3) { const x = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3, z = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3; const a = Math.atan2(z, x); col.set(Math.sin(a * 9) > 0.35 ? 0x1B5E20 : 0x43A047); for (let j = 0; j < 3; j++) c.set([col.r, col.g, col.b], (i + j) * 3); }
    geo.setAttribute('color', new T.BufferAttribute(c, 3)); geo.computeVertexNormals(); const wm = mesh(geo, M(0xffffff, { vc: true, f: false, r: 0.4 }), -0.35, 0.5, 0); wm.scale.set(1.25, 0.85, 0.95); g.add(wm);
    const sl = G(mesh(new T.CylinderGeometry(0.55, 0.55, 0.16, 20, 1, false, 0, PI / 2.6), M(0x2E7D32, { f: false })), mesh(new T.CylinderGeometry(0.5, 0.5, 0.17, 20, 1, false, 0, PI / 2.6), M(0xEF5350, { f: false, r: 0.5 })));
    for (let i = 0; i < 6; i++) { const a = 0.15 + i * 0.12, r = 0.3 + (i % 2) * 0.1; sl.add(sph(0.025, 0x212121, Math.sin(a) * r, 0.09, Math.cos(a) * r, 1, 0.5, 1.6)); } sl.rotation.set(-PI / 2 + 0.25, 0, 0.2); sl.position.set(0.6, 0.35, 0.3); g.add(sl); return g; };
  P.mango = () => { const g = G(); const pts = [[0, 0], [0.25, 0.05], [0.42, 0.2], [0.46, 0.42], [0.4, 0.66], [0.26, 0.85], [0.1, 0.95], [0, 0.97]]; const m = lathe(pts, 0xFFB300, { r: 0.4 }); m.scale.set(1, 1, 0.8); m.rotation.z = -0.35; m.position.y = 0.05; g.add(m);
    g.add(sph(0.18, 0x7CB342, 0.28, 0.82, 0, 1, 0.6, 0.8)); g.add(cyl(0.02, 0.025, 0.12, 0x6B4A1E, 0.33, 1.0, 0)); g.add(rot(sph(0.24, 0x2E7D32, 0.55, 1.04, 0, 1.6, 0.12, 0.6), 0, 0, -0.5)); return g; };
  // ---------- plants & nature ----------
  P.leaf = () => { const s = new T.Shape(); s.moveTo(0, -1); s.quadraticCurveTo(0.75, -0.25, 0, 1); s.quadraticCurveTo(-0.75, -0.25, 0, -1); const g = G(extr(s, 0.04, 0x43A047, { r: 0.5 }, 0.02), box(0.035, 1.9, 0.07, 0x2E7D32, 0, 0, 0));
    for (let i = 0; i < 4; i++) { [1, -1].forEach(k => g.add(rot(box(0.3, 0.025, 0.07, 0x2E7D32, k * 0.13, -0.5 + i * 0.35, 0), 0, 0, k * 0.6))); } g.add(cyl(0.03, 0.03, 0.4, 0x5D4037, 0, -1.15, 0)); g.rotation.set(-0.5, 0, -0.4); return g; };
  P.raincloud = () => { const g = G(); const c = P.cloud(1.5); c.position.y = 2.5; c.traverse(o => { if (o.material) { o.material.color.set(0xB0BEC5); o.material.emissiveIntensity = 0.05; } }); g.add(c); const r = P.rain(150, 2.4, 2.6); r.position.y = 0.0; g.add(r); g.add(P.pool(0.9)); return g; };
  P.wind = () => { const g = G(); const m = new T.MeshBasicMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0.85 }); m.toneMapped = false;
    [0, 1, 2].forEach(i => { const pts = []; for (let j = 0; j <= 40; j++) { const t = j / 40; const a = t * PI * 2.2; const r = 0.15 + t * 0.55; pts.push(new T.Vector3(-1.4 + t * 2.4, 1.1 + i * 0.45 + Math.sin(a) * r * 0.5, Math.cos(a) * r * 0.5)); } const tb = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 60, 0.035, 6), m); g.add(tb); });
    const leaves = []; for (let i = 0; i < 7; i++) { const l = rot(sph(0.12, [0x7CB342, 0xFFA000, 0xE64A19][i % 3], 0, 0, 0, 1.4, 0.15, 0.7), 0, 0, 0); g.add(l); leaves.push(l); } g.userData.leaves = leaves; return g; };
  P.sea = () => { const g = G(); const w = P.water(14, 10, 60, { amp: 0.1, deep: 0x0D47A1, shallow: 0x29B6F6 }); g.add(w); const boat = P.sailboat(); boat.scale.setScalar(0.55); boat.position.set(1.5, 0.1, -2.5); g.add(boat); g.userData.boat = boat; return g; };
  P.sailboat = () => { const g = G(); const s = new T.Shape(); s.moveTo(-1.1, 0.3); s.quadraticCurveTo(-0.9, -0.3, -0.5, -0.32); s.lineTo(0.6, -0.32); s.quadraticCurveTo(1.0, -0.25, 1.2, 0.3); s.closePath(); const h = extr(s, 0.7, 0xA1662F, { f: true }, 0.04); g.add(h);
    g.add(box(2.2, 0.06, 0.65, 0xD7A86E, 0.05, 0.28, 0)); g.add(cyl(0.04, 0.05, 2.2, 0x6D4C41, 0, 1.35, 0)); const ss = new T.Shape(); ss.moveTo(0, 0); ss.lineTo(0, 1.7); ss.lineTo(1.0, 0.1); ss.closePath(); const sail = extr(ss, 0.03, 0xFFFFFF, { side: T.DoubleSide }, 0); sail.position.set(0.5, 1.25, 0); g.add(sail);
    const fs = new T.Shape(); fs.moveTo(0, 0); fs.lineTo(0.35, -0.1); fs.lineTo(0, -0.2); fs.closePath(); const fl = extr(fs, 0.02, 0xE53935, {}, 0); fl.position.set(0.17, 2.4, 0); g.add(fl); return g; };
  P.car = () => { const g = G(); const body = rbox(2.1, 0.55, 1.05, 0.15, 0xE53935, { r: 0.35, m: 0.2 }); body.position.y = 0.55; g.add(body); const cab = rbox(1.15, 0.55, 0.95, 0.14, 0xE53935, { r: 0.35, m: 0.2 }); cab.position.set(-0.1, 1.0, 0); g.add(cab);
    [[0.25, 0.5], [-0.45, 0.5]].forEach(q => { g.add(box(0.48, 0.36, 0.02, 0xBBDEFB, q[0] - 0.1, 1.02, 0.49, { e: 0x2A5A8A, ei: 0.25, r: 0.1 })); g.add(box(0.48, 0.36, 0.02, 0xBBDEFB, q[0] - 0.1, 1.02, -0.49, { e: 0x2A5A8A, ei: 0.25, r: 0.1 })); });
    g.add(box(0.02, 0.36, 0.78, 0xBBDEFB, 0.48, 1.02, 0, { e: 0x2A5A8A, ei: 0.25 })); [[0.7, 0.5], [-0.7, 0.5], [0.7, -0.5], [-0.7, -0.5]].forEach(q => { const w = rot(cyl(0.26, 0.26, 0.2, 0x212121, q[0], 0.28, q[1], { r: 0.8 }, 20), PI / 2, 0, 0); g.add(w); g.add(rot(cyl(0.12, 0.12, 0.22, 0xCFD8DC, q[0], 0.28, q[1], { m: 0.6, r: 0.3 }, 16), PI / 2, 0, 0)); });
    [0.3, -0.3].forEach(z => g.add(sph(0.08, 0xFFF59D, 1.05, 0.62, z, 0.5, 1, 1, { e: 0xFFEE58, ei: 0.8 }))); return g; };
  P.plane = () => { const g = G(); g.add(rot(cyl(0.32, 0.26, 2.4, 0xFFFFFF, 0, 0, 0, { r: 0.35 }, 24), 0, 0, PI / 2)); g.add(sph(0.32, 0xFFFFFF, 1.2, 0, 0, 1.2, 1, 1, { r: 0.35 })); g.add(rot(cone(0.26, 0.6, 0xFFFFFF, -1.48, 0.06, 0, { r: 0.35 }, 24), 0, 0, PI / 2));
    g.add(rot(rbox(0.7, 0.07, 3.0, 0.03, 0x1E88E5), 0, 0, 0)); g.children[3].position.set(0.1, -0.08, 0); g.add(rbox(0.35, 0.05, 1.1, 0.02, 0x1E88E5)); g.children[4].position.set(-1.45, 0.12, 0); const fin = rbox(0.45, 0.6, 0.06, 0.02, 0x1E88E5); fin.position.set(-1.45, 0.42, 0); g.add(fin);
    for (let i = 0; i < 6; i++) [1, -1].forEach(k => g.add(sph(0.05, 0x263238, 0.75 - i * 0.28, 0.08, k * 0.3, 1, 1, 0.3))); g.add(rot(cyl(0.33, 0.33, 0.08, 0x1E88E5, 0.2, 0, 0, {}, 24), 0, 0, PI / 2)); return g; };
  P.masjid = () => { const g = G(); g.add(box(2.4, 1.1, 1.6, 0xFAFAFA, 0, 0.55, 0)); g.add(box(2.5, 0.1, 1.7, 0x26A69A, 0, 1.12, 0)); g.add(cyl(0.55, 0.6, 0.3, 0xFAFAFA, 0, 1.3, 0)); g.add(mesh(new T.SphereGeometry(0.62, 28, 16, 0, PI * 2, 0, PI / 2), M(0x26A69A, { f: false, r: 0.35 }), 0, 1.42, 0)); g.add(cyl(0.025, 0.025, 0.3, 0xFFD54F, 0, 2.15, 0, { m: 0.7 }));
    const cr = P.crescent(0xFFD54F, 0.1); cr.position.set(0, 2.35, 0); g.add(cr);
    const min = G(cyl(0.18, 0.22, 2.6, 0xFAFAFA, 0, 1.3, 0), tor(0.22, 0.05, 0x26A69A, 0, 2.0, 0), sph(0.2, 0x26A69A, 0, 2.62, 0), cone(0.04, 0.3, 0xFFD54F, 0, 2.9, 0)); min.children[1].rotation.x = PI / 2; min.position.set(1.55, 0, -0.4); g.add(min);
    const ds = new T.Shape(); ds.moveTo(-0.28, 0); ds.lineTo(-0.28, 0.5); ds.absarc(0, 0.5, 0.28, PI, 0, true); ds.lineTo(0.28, 0); ds.closePath(); const door = mesh(new T.ShapeGeometry(ds, 16), M(0x00695C), 0, 0, 0.81); g.add(door);
    [-0.8, 0.8].forEach(x => { const w = mesh(new T.ShapeGeometry(ds, 16), M(0x4DB6AC), x, 0.45, 0.81); w.scale.setScalar(0.55); g.add(w); }); return g; };
  P.quran = () => { const g = G(); [1, -1].forEach(k => { const b = box(0.08, 1.0, 1.0, 0x8D5A34, 0, 0.42, 0); b.rotation.z = k * 0.55; g.add(b); });
    const bk = G(); [-1, 1].forEach(k => { const cv = box(0.62, 0.05, 0.85, 0x1B5E20, k * 0.33, 0, 0); cv.rotation.z = -k * 0.38; bk.add(cv); const pg = box(0.56, 0.06, 0.78, 0xFFF8E1, k * 0.31, 0.04, 0); pg.rotation.z = -k * 0.38; bk.add(pg); for (let i = 0; i < 5; i++) { const ln = box(0.38, 0.004, 0.025, 0x5D4037, k * 0.31, 0.075, -0.25 + i * 0.12, { r: 0.9 }); ln.rotation.z = -k * 0.38; bk.add(ln); } bk.add(rot(box(0.5, 0.02, 0.06, 0xFFD54F, k * 0.32, 0.04, 0.4), 0, 0, -k * 0.38)); }); bk.position.y = 0.88; g.add(bk); return g; };
  P.pencil = () => { const g = G(); g.add(rot(cyl(0.12, 0.12, 1.7, 0xFFC107, 0, 0, 0, { f: true }, 6), 0, 0, PI / 2)); g.add(rot(cone(0.12, 0.35, 0xF5D0A0, 1.02, 0, 0, { f: true }, 6), 0, 0, -PI / 2)); g.add(rot(cone(0.045, 0.13, 0x37474F, 1.16, 0, 0), 0, 0, -PI / 2)); g.add(rot(cyl(0.125, 0.125, 0.16, 0xB0BEC5, -0.93, 0, 0, { m: 0.6, r: 0.3 }), 0, 0, PI / 2)); g.add(rot(cyl(0.12, 0.12, 0.22, 0xF48FB1, -1.12, 0, 0), 0, 0, PI / 2)); g.rotation.z = 0.5; g.position.y = 0.9; return G(g); };
  P.bag = () => { const g = G(); const b = rbox(1.1, 1.35, 0.55, 0.2, 0xE53935); b.position.y = 0.75; g.add(b); const pk = rbox(0.8, 0.5, 0.2, 0.1, 0xC62828); pk.position.set(0, 0.5, 0.33); g.add(pk); g.add(box(0.6, 0.03, 0.03, 0xFFD54F, 0, 0.72, 0.44));
    const hd = tor(0.18, 0.04, 0x8E1B1B, 0, 1.46, 0, PI); g.add(hd); [-0.3, 0.3].forEach(x => { const s = tor(0.45, 0.05, 0x37474F, x, 0.8, -0.3, PI); s.rotation.set(0, PI / 2, PI / 2); g.add(s); }); return g; };
  P.paint = (c) => { const g = G(); const s = new T.Shape(); for (let i = 0; i <= 24; i++) { const a = i / 24 * PI * 2, r = 0.9 + Math.sin(a * 5) * 0.12 + Math.sin(a * 3 + 1) * 0.08; i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } const m = extr(s, 0.06, c, { r: 0.25 }, 0.03); m.rotation.x = -PI / 2; m.position.y = 0.05; g.add(m); return g; };
  // ---------- story extras (no eyes) ----------
  P.quail = () => { const g = G(), c = 0x9C7650, l = 0xE2C79A, d = 0x6E5236;
    g.add(sph(0.34, c, 0, 0.5, 0, 1.2, 0.95, 1)); g.add(sph(0.27, l, 0.12, 0.42, 0, 1.05, 0.85, 0.9)); g.add(sph(0.17, c, 0.38, 0.8, 0));
    g.add(rot(cone(0.045, 0.12, 0x4A3A2A, 0.58, 0.78, 0), 0, 0, -PI / 2));
    for (let i = 0; i < 16; i++) { const th = PI * (0.55 + ((i * 0.618) % 1) * 0.9) * (i % 2 ? 1 : -1), ph = 0.3 + ((i * 0.37) % 1) * 0.9; g.add(sph(0.034, 0xD8C29C, -0.04 + Math.sin(ph) * Math.cos(th) * 0.4, 0.5 + Math.cos(ph) * 0.32, Math.sin(ph) * Math.sin(th) * 0.34, 1.6, 0.6, 1)); }
    const wL = G(sph(0.24, d, 0, 0, 0.05, 1.15, 0.45, 0.4)), wR = G(sph(0.24, d, 0, 0, -0.05, 1.15, 0.45, 0.4)); wL.position.set(-0.08, 0.58, 0.25); wR.position.set(-0.08, 0.58, -0.25); g.add(wL, wR); g.userData.wings = [wL, wR];
    const tl = rot(cone(0.1, 0.22, d, -0.45, 0.58, 0), 0, 0, PI / 2 + 0.5); tl.scale.z = 0.5; g.add(tl);
    [1, -1].forEach(z => g.add(cyl(0.018, 0.018, 0.24, 0xC98B5A, 0.04, 0.12, z * 0.1))); return g; };
  // a snake made of beads so it can wriggle cheaply; g.userData.wave(t, amp, rise)
  P.snake = (c = 0x5E8F32, belly = 0xB9C97A) => { const g = G(), dk = shade(c, 0.7), N = 34, seg = [];
    for (let i = 0; i < N; i++) { const k = i / (N - 1), r = 0.035 + 0.095 * Math.sin(k * PI * 0.82 + 0.12); const b = sph(r, c, 0, r, 0, 1.2, 1, 1); b.userData.r = r; if (i % 3 === 1 && k > 0.1 && k < 0.92) b.add(sph(r * 0.55, dk, 0, r * 0.62, 0, 0.9, 0.45, 0.9)); g.add(b); seg.push(b); }
    const head = G(sph(0.11, c, 0.06, 0, 0, 1.55, 0.72, 1.05)); head.add(sph(0.08, belly, 0.06, -0.03, 0, 1.4, 0.5, 0.95)); head.add(tube([[0.2, -0.02, 0], [0.3, -0.02, 0], [0.36, -0.02, 0.03]], 0.008, 0xE53935)); g.add(head);
    const wave = (t, amp = 1, rise = 0) => { for (let i = 0; i < N; i++) { const k = i / (N - 1), b = seg[i]; b.position.set(-1.05 + i * 0.065, b.userData.r + (rise ? rise * Math.max(0, (k - 0.72) / 0.28) ** 2 : 0), Math.sin(i * 0.36 - t * 5) * 0.2 * amp * (0.35 + k * 0.65) * (rise ? 1 - Math.max(0, k - 0.72) * 3 : 1)); }
      const L = seg[N - 1]; head.position.set(L.position.x + 0.1, L.position.y + 0.02, L.position.z); head.rotation.y = -Math.cos((N - 1) * 0.36 - t * 5) * 0.4 * amp; };
    wave(0, 0.6); g.userData.wave = wave; return g; };
  P.hive = () => { const g = G(), c = 0xE0A23A;
    g.add(sph(0.44, c, 0, 0, 0, 1, 1.25, 1, { r: 0.8 })); for (let j = 0; j < 5; j++) { const y = -0.42 + j * 0.2, r = 0.44 * Math.sqrt(Math.max(0.05, 1 - (y / 0.56) ** 2)); const t = tor(r, 0.05, shade(c, 0.85), 0, y, 0); t.rotation.x = PI / 2; g.add(t); }
    g.add(rot(cyl(0.1, 0.1, 0.03, 0x3B2A16, 0, -0.18, 0.43, {}, 16), PI / 2, 0, 0)); g.add(cyl(0.03, 0.03, 0.3, 0x6D4C41, 0, 0.66, 0)); return g; };
  P.gourd = () => { const g = G();
    for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2; const st = tube([[0, 0, 0], [Math.cos(a) * 0.4, 0.5 + (i % 2) * 0.25, Math.sin(a) * 0.4], [Math.cos(a) * 0.7, 0.8 + (i % 3) * 0.2, Math.sin(a) * 0.7]], 0.025, 0x558B2F); g.add(st);
      const lf = sph(0.32, i % 2 ? 0x43A047 : 0x388E3C, Math.cos(a) * 0.75, 0.95 + (i % 3) * 0.2, Math.sin(a) * 0.75, 1, 0.14, 0.85); lf.rotation.set(0.3 * Math.sin(a), -a, 0.3 * Math.cos(a)); g.add(lf); }
    [[0.35, 0.22, 0.2], [-0.3, 0.2, -0.25]].forEach(q => g.add(sph(0.18, 0xC5D86D, q[0], q[1], q[2], 1, 1.35, 1))); return g; };
  P.scroll = () => { const g = G(); g.add(box(0.7, 0.5, 0.02, 0xFBF3DF)); [0.27, -0.27].forEach(y => g.add(rot(cyl(0.045, 0.045, 0.78, 0xE9D9B4, 0, y, 0), 0, 0, PI / 2))); g.add(rot(cyl(0.07, 0.07, 0.03, 0xC62828, 0, -0.05, 0.02), PI / 2, 0, 0)); return g; };
  P.anthill = (s = 1) => { const g = G(); g.add(mesh(jitter(new T.ConeGeometry(0.9 * s, 0.55 * s, 14, 3), 0.05), M(0xC49A62), 0, 0.27 * s, 0)); g.add(cyl(0.13 * s, 0.13 * s, 0.02, 0x2E2116, 0, 0.55 * s, 0)); return g; };
  P.palace = () => { const g = G(), c = 0xE8D5B0, d = 0xC8AE84;
    g.add(box(2.4, 1.2, 1.2, c, 0, 0.6, 0)); g.add(box(2.6, 0.12, 1.35, d, 0, 1.25, 0)); [-1.2, 1.2].forEach(x => { g.add(cyl(0.28, 0.32, 2, c, x, 1, 0)); g.add(cone(0.34, 0.5, 0xB07A3A, x, 2.25, 0)); });
    g.add(sph(0.55, 0xD9B26A, 0, 1.3, 0, 1, 0.9, 1)); g.add(box(0.5, 0.7, 0.05, 0x5D4037, 0, 0.35, 0.61)); [-0.7, 0.7].forEach(x => g.add(box(0.3, 0.35, 0.05, 0x5D4037, x, 0.75, 0.61))); return g; };
  P.pebble = () => mesh(new T.DodecahedronGeometry(0.06, 0), M(0x8D5B3A), 0, 0, 0);
  P.well = () => { const g = G(); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; g.add(rot(box(0.34, 0.4, 0.2, [0x9E8B74, 0x8C7A64][i % 2], Math.cos(a) * 0.62, 0.2, Math.sin(a) * 0.62), 0, -a, 0)); }
    const w = mesh(new T.CircleGeometry(0.55, 24).rotateX(-PI / 2), M(0x3FA9E0, { r: 0.2, e: 0x0B4A8C, ei: 0.3 }), 0, 0.3, 0); g.add(w); return g; };
})();
