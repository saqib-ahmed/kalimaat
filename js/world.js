// Kalimaat 3D engine: color-managed renderer, sky, water, grass, terrain, camera, tweens and base props.
const W = (() => {
  const T = THREE;
  // Treat every hex/CSS color as sRGB and store it linear, so lighting looks rich instead of washed out.
  const _setHex = T.Color.prototype.setHex, _setStyle = T.Color.prototype.setStyle;
  T.Color.prototype.setHex = function (h) { _setHex.call(this, h); return this.convertSRGBToLinear(); };
  T.Color.prototype.setStyle = function (s) { _setStyle.call(this, s); if (/^#/.test(s) || /^rgb/.test(s)) this.convertSRGBToLinear(); return this; };
  const srgb = hex => new T.Color().setRGB(((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255);

  let R, S, C, clock, root, setG = null, setU = null, setToken = 0, envG = null;
  let tweens = [], globalUpd = [];
  let shift = 0, fitK = 1, quality = 'auto';
  // ---------- performance tiers ----------
  // dpr: max pixel ratio, px: max rendered pixels, fps/idle: frame caps, grass: share of field grass drawn
  const TIERS = {
    high: { name: 'high', dpr: 1.5, px: 2.0e6, shadows: true, shadowSize: 1024, fps: 60, idle: 30, grass: 1, aa: true },
    low: { name: 'low', dpr: 1.0, px: 0.62e6, shadows: false, shadowSize: 512, fps: 30, idle: 15, grass: 0.35, aa: false }
  };
  const perf = { tier: TIERS.high, scale: 1, shadows: true, fps: 60, idle: 30, grassK: 1, gpu: '', weak: false, lastInput: 0, awake: false, hold: 0, win: [], good: 0, frames: 0, rendered: 0, ratio: 1 };
  const grassSet = new Set();
  function detectGPU() {
    let name = '';
    try { const cv = document.createElement('canvas'); const gl = cv.getContext('webgl') || cv.getContext('experimental-webgl'); if (gl) { const ext = gl.getExtension('WEBGL_debug_renderer_info'); name = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)); const lose = gl.getExtension('WEBGL_lose_context'); lose && lose.loseContext(); } } catch (e) {}
    const weak = /Intel|HD Graphics|Iris|GMA|Mali-(4|T|G[1-5]\d\b)|Adreno[^0-9]*[1-5]\d\d\b|PowerVR|SwiftShader|llvmpipe|Software|Mesa|Radeon (HD|R[5-7] )|GeForce (GT |\d{3}M)|Apple A(\d|1[0-2])\b/i.test(name);
    const fewCores = (navigator.hardwareConcurrency || 4) <= 2, lowMem = navigator.deviceMemory && navigator.deviceMemory <= 2;
    perf.gpu = name; perf.weak = weak || fewCores || !!lowMem;
  }
  const resolveTier = q => (q === 'high' ? TIERS.high : q === 'low' ? TIERS.low : (perf.weak ? TIERS.low : TIERS.high));
  const timeU = { value: 0 };
  const waters = new Set();
  const cam = { p: new T.Vector3(0, 4, 9), l: new T.Vector3(0, 0.6, 0), rp: new T.Vector3(0, 4, 9), rl: new T.Vector3(0, 0.6, 0), sway: 0.25 };
  let hemi, dir, skyMat, stars, glowTex, shadowTex;
  const sky = { top: new T.Color(), bot: new T.Color(), fog: new T.Color(), sunC: new T.Color(), hemi: 1, dir: 1, stars: 0 };
  const SKIES = {
    day: { top: 0x2F86E0, bot: 0xBFE3FF, fog: 0xC9E6FF, sun: 0xFFF2D0, hemi: 0.95, dir: 2.6, stars: 0 },
    dawn: { top: 0x4C78C8, bot: 0xFFC78F, fog: 0xFFD7AE, sun: 0xFFB070, hemi: 0.8, dir: 2.0, stars: 0.25 },
    night: { top: 0x04102A, bot: 0x173464, fog: 0x0F2246, sun: 0x9DB8FF, hemi: 0.45, dir: 0.75, stars: 1 },
    desert: { top: 0x3E8EE0, bot: 0xFFE2AA, fog: 0xF7DFB2, sun: 0xFFF0C8, hemi: 0.8, dir: 2.2, stars: 0 },
    dusk: { top: 0x2C3580, bot: 0xF29A5E, fog: 0xD99068, sun: 0xFF9A60, hemi: 0.6, dir: 1.4, stars: 0.5 },
    golden: { top: 0x4D93E8, bot: 0xFFE7B0, fog: 0xFFEBC4, sun: 0xFFE2A0, hemi: 1.0, dir: 2.5, stars: 0 },
    room: { top: 0xF2DFB8, bot: 0xF5E2BC, fog: 0xF2DDB2, sun: 0xFFF0D0, hemi: 1.1, dir: 1.6, stars: 0 }
  };

  // ---------- random & noise ----------
  let seed = 7;
  const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const rr = (a, b) => a + (b - a) * rnd();
  const hash = (x, y, z) => { const s = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453; return s - Math.floor(s); };
  const h2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  function noise2(x, y) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi; const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = h2(xi, yi), b = h2(xi + 1, yi), c = h2(xi, yi + 1), d = h2(xi + 1, yi + 1); return (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v) * 2 - 1; }

  // ---------- tweens ----------
  const E = {
    lin: k => k, out: k => 1 - Math.pow(1 - k, 3), in: k => k * k * k,
    inout: k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2,
    back: k => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); },
    bounce: k => { const n = 7.5625, d = 2.75; if (k < 1 / d) return n * k * k; if (k < 2 / d) return n * (k -= 1.5 / d) * k + .75; if (k < 2.5 / d) return n * (k -= 2.25 / d) * k + .9375; return n * (k -= 2.625 / d) * k + .984375; }
  };
  function tween(o) { o.t = -(o.delay || 0); o.scope = o.global ? -1 : setToken; tweens.push(o); return o; }
  function to(tg, props, dur = 1, ease = E.out, delay = 0, done, global) {
    const from = {}; let st = false;
    return tween({ dur, delay, ease, global, done, update: k => { if (!st) { st = true; for (const p in props) from[p] = tg[p]; } for (const p in props) tg[p] = from[p] + (props[p] - from[p]) * k; } });
  }
  function wait(sec, fn) { return tween({ dur: sec, update: () => {}, done: fn }); }
  function stepTweens(dt) { for (let i = tweens.length - 1; i >= 0; i--) { const o = tweens[i]; if (!o) continue; o.t += dt; if (o.t < 0) continue; const k = Math.min(1, o.t / o.dur); o.update((o.ease || E.out)(k)); if (k >= 1) { const j = tweens.indexOf(o); if (j >= 0) tweens.splice(j, 1); o.done && o.done(); } } }
  function cancel(tw) { const i = tweens.indexOf(tw); if (i >= 0) tweens.splice(i, 1); }
  function killScoped() { tweens = tweens.filter(t => t.scope === -1); }

  // ---------- helpers ----------
  function M(c, o = {}) {
    return new T.MeshStandardMaterial({ color: c, roughness: o.r ?? 0.78, metalness: o.m ?? 0, flatShading: o.f ?? true,
      emissive: o.e ?? 0x000000, emissiveIntensity: o.ei ?? 1, transparent: !!o.t, opacity: o.o ?? 1,
      side: o.side ?? T.FrontSide, vertexColors: !!o.vc, depthWrite: o.dw ?? true });
  }
  function B(c, o = {}) { const m = new T.MeshBasicMaterial({ color: c, transparent: true, opacity: o.o ?? 1, blending: o.add ? T.AdditiveBlending : T.NormalBlending, depthWrite: false, side: o.side ?? T.FrontSide, map: o.map || null }); m.toneMapped = false; return m; }
  function mesh(g, m, x = 0, y = 0, z = 0, sh = true) { const me = new T.Mesh(g, m); me.position.set(x, y, z); me.castShadow = sh; me.receiveShadow = true; return me; }
  function G(...ch) { const g = new T.Group(); ch.forEach(c => c && g.add(c)); return g; }
  function jitter(geo, a) { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); p.setXYZ(i, x + (hash(x, y, z) - .5) * a, y + (hash(y, z, x) - .5) * a, z + (hash(z, x, y) - .5) * a); } geo.computeVertexNormals(); return geo; }
  function dispose(o) { o.traverse(c => { if (c.geometry) c.geometry.dispose(); if (c.material) (Array.isArray(c.material) ? c.material : [c.material]).forEach(m => { if (m.map && !m.map._keep) m.map.dispose(); m.dispose(); }); }); }
  function shade(hex, k) { const r = Math.min(255, ((hex >> 16) & 255) * k), g = Math.min(255, ((hex >> 8) & 255) * k), b = Math.min(255, (hex & 255) * k); return (r << 16) | (g << 8) | b; }
  function mixHex(a, b, k) { const f = (s) => [(a >> s) & 255, (b >> s) & 255]; const c = s => { const [x, y] = f(s); return Math.round(x + (y - x) * k); }; return (c(16) << 16) | (c(8) << 8) | c(0); }
  function canvasTex(cv) { const t = new T.CanvasTexture(cv); t.encoding = T.sRGBEncoding; t.anisotropy = 4; return t; }
  function makeGlowTex() { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x = cv.getContext('2d'); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,0.7)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = new T.CanvasTexture(cv); t._keep = true; return t; }
  function makeShadowTex() { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x = cv.getContext('2d'); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,0.5)'); g.addColorStop(0.6, 'rgba(0,0,0,0.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = new T.CanvasTexture(cv); t._keep = true; return t; }
  function blob(r = 1) { const m = new T.Mesh(new T.PlaneGeometry(r * 2, r * 2), new T.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })); m.material.toneMapped = false; m.rotation.x = -Math.PI / 2; m.position.y = 0.012; m.renderOrder = 1; return m; }

  // merge static meshes into a few draw calls
  function merge(g) {
    g.updateMatrixWorld(true); const inv = new T.Matrix4().copy(g.matrixWorld).invert(); const buckets = new Map(), keep = [], mats = new Set();
    g.traverse(o => {
      if (o === g) return; if (!o.isMesh) { if (o.isSprite || o.isPoints) keep.push(o); return; }
      const m = o.material; if (Array.isArray(m) || m.map || m.transparent || !m.isMeshStandardMaterial || o.isInstancedMesh || o.userData.nomerge) { keep.push(o); return; }
      mats.add(m); const key = [m.color.getHex(), m.emissive.getHex(), m.emissiveIntensity, m.flatShading, m.roughness, m.metalness, m.side, m.vertexColors].join('|');
      const geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inv, o.matrixWorld));
      if (!buckets.has(key)) buckets.set(key, { m, geos: [] }); buckets.get(key).geos.push(geo);
    });
    const out = new T.Group(); out.position.copy(g.position); out.quaternion.copy(g.quaternion); out.scale.copy(g.scale); const used = new Set();
    buckets.forEach(({ m, geos }) => { let n = 0; geos.forEach(x => n += x.attributes.position.count); const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3); const col = m.vertexColors ? new Float32Array(n * 3) : null; let k = 0;
      geos.forEach(x => { pos.set(x.attributes.position.array, k * 3); if (x.attributes.normal) nor.set(x.attributes.normal.array, k * 3); if (col && x.attributes.color) col.set(x.attributes.color.array, k * 3); k += x.attributes.position.count; x.dispose(); });
      const bg = new T.BufferGeometry(); bg.setAttribute('position', new T.BufferAttribute(pos, 3)); bg.setAttribute('normal', new T.BufferAttribute(nor, 3)); if (col) bg.setAttribute('color', new T.BufferAttribute(col, 3)); bg.computeBoundingSphere();
      const me = new T.Mesh(bg, m); me.castShadow = true; me.receiveShadow = true; out.add(me); used.add(m); });
    keep.forEach(o => { o.updateMatrixWorld(true); const mm = new T.Matrix4().multiplyMatrices(inv, o.matrixWorld); o.parent && o.parent.remove(o); mm.decompose(o.position, o.quaternion, o.scale); out.add(o); });
    g.traverse(o => { if (o.isMesh && o.geometry && !keep.includes(o)) o.geometry.dispose(); }); mats.forEach(m => { if (!used.has(m)) m.dispose(); });
    return out;
  }

  // ---------- sprites ----------
  function glow(color, size = 1, opacity = 0.8) { const m = new T.SpriteMaterial({ map: glowTex, color, transparent: true, opacity, blending: T.AdditiveBlending, depthWrite: false }); m.toneMapped = false; const s = new T.Sprite(m); s.scale.set(size, size, 1); return s; }
  function canvasSprite(w, h, draw, height = 0.6) {
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'); draw(x, w, h);
    const m = new T.SpriteMaterial({ map: canvasTex(cv), transparent: true, depthWrite: false, depthTest: false }); m.toneMapped = false;
    const s = new T.Sprite(m); s.renderOrder = 5; s.scale.set(height * w / h, height, 1); return s;
  }
  function rrect(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
  const AR_FONT = '"AlQalam", "Amiri", serif';
  function label(text, o = {}) {
    const ar = /[؀-ۿ]/.test(text);
    const font = o.font || (ar ? `120px ${AR_FONT}` : '700 92px "Baloo 2", sans-serif');
    const mc = document.createElement('canvas').getContext('2d'); mc.font = font; const tw = Math.ceil(mc.measureText(text).width);
    const h = ar ? 230 : 190, w = Math.max(220, tw + 110);
    return canvasSprite(w, h, (x) => {
      rrect(x, 8, 8, w - 16, h - 16, (h - 16) / 2); x.fillStyle = o.bg || '#ffffff'; x.fill(); x.lineWidth = 12; x.strokeStyle = o.border || '#0F6E56'; x.stroke();
      x.font = font; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; if (ar) x.direction = 'rtl'; x.fillStyle = o.color || '#04342C';
      x.fillText(text, w / 2, ar ? h * 0.66 : h * 0.66);
    }, o.h || 0.55);
  }
  function icon(kind, color = '#EF9F27', size = 0.7) {
    return canvasSprite(256, 256, (x) => {
      x.lineCap = 'round'; x.lineJoin = 'round';
      if (kind !== 'heart') { x.beginPath(); x.arc(128, 128, 112, 0, Math.PI * 2); x.fillStyle = '#ffffff'; x.fill(); x.lineWidth = 16; x.strokeStyle = color; x.stroke(); }
      x.fillStyle = color; x.strokeStyle = color;
      if (kind === 'q') { x.font = '800 180px "Baloo 2", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', 128, 140); }
      else if (kind === 'check') { x.lineWidth = 34; x.beginPath(); x.moveTo(72, 132); x.lineTo(112, 172); x.lineTo(186, 90); x.stroke(); }
      else if (kind === 'x') { x.lineWidth = 34; x.beginPath(); x.moveTo(84, 84); x.lineTo(172, 172); x.moveTo(172, 84); x.lineTo(84, 172); x.stroke(); }
      else if (kind === 'plus') { x.lineWidth = 34; x.beginPath(); x.moveTo(128, 70); x.lineTo(128, 186); x.moveTo(70, 128); x.lineTo(186, 128); x.stroke(); }
      else if (kind === 'heart') { x.beginPath(); x.moveTo(128, 222); x.bezierCurveTo(10, 140, 30, 30, 128, 80); x.bezierCurveTo(226, 30, 246, 140, 128, 222); x.fill(); }
      else if (kind === 'arrowR') { x.lineWidth = 30; x.beginPath(); x.moveTo(66, 128); x.lineTo(186, 128); x.moveTo(140, 82); x.lineTo(186, 128); x.lineTo(140, 174); x.stroke(); }
      else { x.font = (/[؀-ۿ]/.test(kind) ? '150px ' + AR_FONT : '800 150px "Baloo 2", sans-serif'); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(kind, 128, 140); }
    }, size);
  }
  function sparkles(n = 40, box = [3, 2, 3], color = 0xFFE7A0, size = 0.16, y0 = 0.4) {
    const pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos[i * 3] = (rnd() - .5) * box[0]; pos[i * 3 + 1] = y0 + rnd() * box[1]; pos[i * 3 + 2] = (rnd() - .5) * box[2]; }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3));
    const m = new T.PointsMaterial({ size, map: glowTex, color, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0.9 }); m.toneMapped = false;
    const p = new T.Points(g, m); p.userData.tw = (t) => { m.opacity = 0.55 + 0.4 * Math.sin(t * 3); m.size = size * (0.85 + 0.25 * Math.sin(t * 2.3)); p.rotation.y = t * 0.08; }; return p;
  }

  // ---------- shaders: sky, water ----------
  const SKY_VS = 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }';
  const SKY_FS = `uniform vec3 top; uniform vec3 bot; uniform vec3 sunDir; uniform vec3 sunC; varying vec3 vP;
    void main(){ vec3 d = normalize(vP); float h = d.y; float t = clamp(h * 1.15 + 0.12, 0.0, 1.0);
      vec3 c = mix(bot, top, pow(t, 0.7));
      c = mix(c, bot * 1.12, exp(-abs(h - 0.02) * 16.0) * 0.55);
      float s = max(dot(d, normalize(sunDir)), 0.0);
      c += sunC * (pow(s, 900.0) * 3.0 + pow(s, 40.0) * 0.35 + pow(s, 6.0) * 0.12);
      gl_FragColor = vec4(pow(max(c, vec3(0.0)), vec3(1.0 / 2.2)), 1.0); }`;
  const WATER_VS = `#include <fog_pars_vertex>
    uniform float uTime; uniform float uAmp; varying vec3 vW;
    void main(){ vec4 w = modelMatrix * vec4(position, 1.0);
      w.y += (sin(w.x * 0.9 + uTime * 1.2) * 0.6 + sin(w.z * 1.3 + uTime * 1.6) * 0.4 + sin((w.x + w.z) * 2.3 + uTime * 2.1) * 0.25) * uAmp;
      vW = w.xyz; vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }`;
  const WATER_FS = `#include <fog_pars_fragment>
    uniform float uTime; uniform float uAmp; uniform float uOpacity; uniform vec3 uDeep; uniform vec3 uShallow; uniform vec3 uSky; uniform vec3 uSun; uniform vec4 uFoam; varying vec3 vW;
    void main(){ vec2 p = vW.xz; float t = uTime;
      float dx = (cos(p.x * 0.9 + t * 1.2) * 0.54 + cos((p.x + p.y) * 2.3 + t * 2.1) * 0.575) * uAmp * 3.0;
      float dz = (cos(p.y * 1.3 + t * 1.6) * 0.52 + cos((p.x + p.y) * 2.3 + t * 2.1) * 0.575) * uAmp * 3.0;
      dx += sin(p.x * 3.1 + p.y * 2.3 + t * 1.6) * 0.05 + sin(p.x * 7.3 - p.y * 5.1 - t * 2.2) * 0.025;
      dz += cos(p.y * 3.7 - p.x * 1.9 + t * 1.4) * 0.05 + cos(p.y * 8.1 + p.x * 4.3 + t * 2.0) * 0.025;
      vec3 n = normalize(vec3(-dx, 1.0, -dz)); vec3 v = normalize(cameraPosition - vW);
      float fr = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 3.0);
      vec3 col = mix(uShallow, uDeep, clamp(0.2 + 0.45 * (1.0 - v.y) + dx * 0.25, 0.0, 1.0));
      col = mix(col, uSky, clamp(fr * 0.7, 0.0, 0.7));
      vec3 r = reflect(-normalize(uSun), n); float sp = pow(max(dot(r, v), 0.0), 120.0);
      col += vec3(1.0, 0.96, 0.85) * sp * 2.2;
      float gl = smoothstep(0.96, 1.0, sin(p.x * 17.0 + p.y * 5.0 + t * 2.4) * sin(p.y * 15.0 - p.x * 4.0 - t * 1.9)); col += gl * 0.25;
      if (uFoam.w > 0.5) { float d = length(p - uFoam.xy); float f = smoothstep(uFoam.z - 0.7, uFoam.z - 0.05, d); f *= 0.55 + 0.45 * sin(d * 16.0 - t * 2.2); col = mix(col, vec3(1.0), clamp(f, 0.0, 1.0) * 0.75); }
      gl_FragColor = vec4(pow(max(col, vec3(0.0)), vec3(1.0 / 2.2)), uOpacity);
      #include <fog_fragment>
    }`;
  function waterMat(o = {}) {
    const u = T.UniformsUtils.merge([T.UniformsLib.fog, { uTime: { value: 0 }, uAmp: { value: o.amp ?? 0.04 }, uOpacity: { value: o.opacity ?? 0.92 },
      uDeep: { value: new T.Color(o.deep ?? 0x1C7FD6) }, uShallow: { value: new T.Color(o.shallow ?? 0x5CCBF2) }, uSky: { value: new T.Color(o.skyc ?? 0xBFE3FF) },
      uSun: { value: new T.Vector3(0.45, 0.75, 0.5) }, uFoam: { value: new T.Vector4(o.cx || 0, o.cz || 0, o.r || 0, o.r ? 1 : 0) } }]);
    u.uTime = timeU;
    const m = new T.ShaderMaterial({ uniforms: u, vertexShader: WATER_VS, fragmentShader: WATER_FS, transparent: true, fog: true });
    waters.add(m); return m;
  }

  // ---------- grass blades (one draw call, swaying in the wind) ----------
  function grass({ count = 6000, radius = 24, inner = 0, h = () => 0, skip = () => false, cols = [0x6CBF3A, 0x7DCB45, 0x8FD452, 0x74C23E, 0x9CD95E], height = 0.24 } = {}) {
    const Wd = 0.05, H = height;
    const pos = [-Wd, 0, 0, Wd, 0, 0, -Wd * 0.8, H * 0.38, 0.012, Wd * 0.8, H * 0.38, 0.012, -Wd * 0.45, H * 0.72, 0.035, Wd * 0.45, H * 0.72, 0.035, 0, H, 0.07];
    const shadeV = [0.6, 0.6, 0.8, 0.8, 0.95, 0.95, 1.08];
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new T.Float32BufferAttribute(new Array(7).fill(0).flatMap(() => [0, 1, 0]), 3));
    geo.setAttribute('color', new T.Float32BufferAttribute(shadeV.flatMap(v => [v, v, v]), 3)); geo.setIndex([0, 1, 2, 2, 1, 3, 2, 3, 4, 4, 3, 5, 4, 5, 6]);
    const mat = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide });
    mat.onBeforeCompile = sh => { sh.uniforms.uTime = timeU; sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec3 ip = vec3(instanceMatrix[3][0], 0.0, instanceMatrix[3][2]);
      #else
        vec3 ip = vec3(0.0);
      #endif
      float k = position.y * position.y * 5.5;
      transformed.x += sin(uTime * 1.6 + ip.x * 0.45 + ip.z * 0.3) * 0.07 * k;
      transformed.z += cos(uTime * 1.25 + ip.z * 0.4 + ip.x * 0.2) * 0.04 * k;`); };
    mat.customProgramCacheKey = () => 'grass-v2';
    const im = new T.InstancedMesh(geo, mat, count); const d = new T.Object3D(); const col = new T.Color(); let n = 0, tries = 0;
    while (n < count && tries < count * 4) { tries++; const a = rnd() * Math.PI * 2, r = Math.sqrt(rr(inner * inner, radius * radius)); const x = Math.cos(a) * r, z = Math.sin(a) * r; if (skip(x, z)) continue;
      d.position.set(x, h(x, z) - 0.02, z); d.rotation.set(rr(-0.15, 0.15), rnd() * Math.PI * 2, rr(-0.15, 0.15)); const s = rr(0.7, 1.2); d.scale.set(s, s * rr(0.7, 1.25), s); d.updateMatrix(); im.setMatrixAt(n, d.matrix);
      col.set(cols[Math.floor(rnd() * cols.length)]); im.setColorAt(n, col); n++; }
    im.count = n; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
    im.frustumCulled = false; im.receiveShadow = true; im.castShadow = false;
    if (n >= 2000) { im.userData.max = n; grassSet.add(im); im.count = Math.max(1, Math.round(n * perf.grassK)); }
    return im;
  }

  // ---------- terrain ----------
  const PAL = {
    meadow: { a: 0x4E9A2E, b: 0x6DB33C, c: 0x8CC64E, sand: 0xE3CF94, rock: 0x8F9AA1, snow: 0xF4F7FA, far: 0x6E9A4C },
    desert: { a: 0xE2BE7C, b: 0xEAC98A, c: 0xF2D7A0, sand: 0xEED9A6, rock: 0xB98E5E, snow: 0xD8B581, far: 0xC9A06A },
    night: { a: 0x7A5E3E, b: 0x8C6E4A, c: 0x9C7C56, sand: 0x8C6E4A, rock: 0x5E4C3A, snow: 0x6E5A44, far: 0x5A4836 },
    valley: { a: 0x506B37, b: 0x5E7A40, c: 0x6E8A4A, sand: 0x8A7A58, rock: 0x6A5A48, snow: 0x7C6A55, far: 0x4E5A3C }
  };
  function terrain({ size = 260, seg = 120, flat = 6, pal = 'meadow', lake = null, hills = 1, mount = true } = {}) {
    const P0 = PAL[pal] || PAL.meadow;
    const H = (x, z) => { const d = Math.hypot(x, z); let h = (noise2(x * 0.045, z * 0.045) * 2.0 + noise2(x * 0.13, z * 0.13) * 0.5 + 0.6) * hills; h *= sstep(flat, flat + 12, d);
      if (mount) h += Math.pow(Math.max(0, d - 55) / 38, 1.7) * 13 * (0.65 + 0.35 * noise2(x * 0.035 + 5, z * 0.035));
      if (lake) { const ld = Math.hypot(x - lake.x, z - lake.z); const k = 1 - sstep(lake.r * 0.75, lake.r * 1.35, ld); h = h * (1 - k) + (-0.65) * k; }
      return h; };
    const geo = new T.PlaneGeometry(size, size, seg, seg); geo.rotateX(-Math.PI / 2);
    const p = geo.attributes.position; const cols = new Float32Array(p.count * 3); const c = new T.Color(), c2 = new T.Color();
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); const y = H(x, z); p.setY(i, y);
      const n = noise2(x * 0.09 + 3, z * 0.09) * 0.5 + 0.5, n2 = noise2(x * 0.5, z * 0.5) * 0.5 + 0.5;
      c.set(n < 0.5 ? mixHex(P0.a, P0.b, n * 2) : mixHex(P0.b, P0.c, (n - 0.5) * 2)); c2.set(P0.a); c.lerp(c2, n2 * 0.18);
      if (lake) { const ld = Math.hypot(x - lake.x, z - lake.z); const s = 1 - sstep(lake.r * 1.05, lake.r * 1.45, ld); if (s > 0) c.lerp(c2.set(P0.sand), s); }
      if (y > 3.5) c.lerp(c2.set(P0.far), Math.min(1, (y - 3.5) / 3)); if (y > 7) c.lerp(c2.set(P0.rock), Math.min(1, (y - 7) / 3)); if (y > 13) c.lerp(c2.set(P0.snow), Math.min(1, (y - 13) / 2));
      cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b; }
    geo.setAttribute('color', new T.BufferAttribute(cols, 3)); geo.computeVertexNormals();
    const m = mesh(geo, new T.MeshLambertMaterial({ vertexColors: true }), 0, 0, 0, false); m.receiveShadow = true; m.userData.nomerge = true;
    return { mesh: m, h: H };
  }

  // ---------- base props (more in models.js) ----------
  const P = {};
  const PETALS = [0xF06292, 0xFFD54F, 0xBA68C8, 0xFF8A65, 0xFFFFFF, 0x64B5F6, 0xFF5252];
  P.flower = (color = 0xF06292, s = 1, center = 0xFFC107, lo = false) => {
    const g = G(); const green = M(0x3E8E25, { f: false }); const sw = lo ? 6 : 10, sh = lo ? 4 : 8;
    g.add(mesh(new T.CylinderGeometry(0.03, 0.045, 1, lo ? 4 : 6), green, 0, 0.5, 0));
    [-1, 1].forEach(k => { const l = mesh(new T.SphereGeometry(0.16, lo ? 5 : 8, lo ? 3 : 6), M(0x4CAF50), k * 0.13, 0.32 + (k > 0 ? 0.14 : 0), 0); l.scale.set(1.4, 0.22, 0.6); l.rotation.z = k * 0.55; g.add(l); });
    const head = G(); head.position.y = 1.0; const pm = M(color, { f: false, r: 0.6 });
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; const pt = mesh(new T.SphereGeometry(0.16, sw, sh), pm, Math.cos(a) * 0.19, 0, Math.sin(a) * 0.19); pt.scale.set(1.05, 0.32, 0.6); pt.rotation.y = -a; head.add(pt); }
    head.add(mesh(new T.SphereGeometry(0.11, sw, sh), M(center, { f: false }), 0, 0.05, 0));
    head.rotation.x = 0.3; g.add(head); g.userData.head = head; g.scale.setScalar(s); return g;
  };
  P.bud = (s = 1) => { const g = G(); g.add(mesh(new T.CylinderGeometry(0.03, 0.045, 0.7, 6), M(0x3E8E25), 0, 0.35, 0)); const b = mesh(new T.SphereGeometry(0.11, 8, 6), M(0x8BC34A), 0, 0.76, 0); b.scale.set(1, 1.6, 1); g.add(b); g.scale.setScalar(s); return g; };
  P.tree = (s = 1, fruit = 0, tone = 0) => {
    const g = G(); const greens = [[0x2E7D32, 0x43A047, 0x66BB6A], [0x388E3C, 0x4CAF50, 0x7CB342], [0x2F7A2A, 0x46A13A, 0x8BC34A]][tone % 3];
    const tr = mesh(new T.CylinderGeometry(0.1, 0.18, 1.3, 7), M(0x7A4A24), 0, 0.65, 0); g.add(tr);
    const c = G(); c.position.y = 1.55;
    [[0, 0.1, 0, 0.75, 0], [0.48, -0.12, 0.15, 0.55, 1], [-0.46, -0.08, -0.1, 0.58, 1], [0.08, 0.55, -0.05, 0.52, 2], [-0.1, -0.05, 0.45, 0.5, 2]].forEach(q => c.add(mesh(new T.IcosahedronGeometry(q[3], 1), M(greens[q[4]], { r: 0.9 }), q[0], q[1], q[2])));
    if (fruit) { const fm = M(fruit, { f: false, r: 0.4 }); for (let i = 0; i < 11; i++) { const a = rnd() * Math.PI * 2, y = rr(-0.25, 0.55); c.add(mesh(new T.SphereGeometry(0.085, 8, 6), fm, Math.cos(a) * 0.68, y, Math.sin(a) * 0.68)); } }
    g.add(c); g.userData.crown = c; g.scale.setScalar(s); return g;
  };
  P.pine = (s = 1) => { const g = G(); g.add(mesh(new T.CylinderGeometry(0.08, 0.13, 0.8, 6), M(0x6D4423), 0, 0.4, 0)); [[0.85, 1.1, 0.75], [0.68, 0.95, 1.35], [0.48, 0.8, 1.9]].forEach((q, i) => g.add(mesh(new T.ConeGeometry(q[0], q[1], 8), M([0x1F6B35, 0x24793C, 0x2E8B45][i]), 0, q[2], 0))); g.scale.setScalar(s); return g; };
  P.bush = (s = 1, c = 0x43A047) => { const g = G(); [[0, 0.3, 0, 0.42], [0.35, 0.22, 0.1, 0.32], [-0.33, 0.22, -0.05, 0.34]].forEach(q => g.add(mesh(new T.IcosahedronGeometry(q[3], 1), M(c, { r: 0.9 }), q[0], q[1], q[2]))); g.scale.setScalar(s); return g; };
  P.palm = (s = 1) => {
    const g = G(); const tm = M(0x9C6B3A); let x = 0, y = 0;
    for (let i = 0; i < 6; i++) { const seg = mesh(new T.CylinderGeometry(0.09 - i * 0.006, 0.11 - i * 0.006, 0.42, 6), tm, x, y + 0.21, 0); seg.rotation.z = -0.08 * i; g.add(seg); x += 0.035 * i; y += 0.4; }
    const top = G(); top.position.set(x, y, 0); const lm = M(0x2E8B2E);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const lf = mesh(new T.ConeGeometry(0.15, 1.4, 4), lm); lf.scale.set(1, 1, 0.22); lf.position.set(Math.cos(a) * 0.52, -0.12, Math.sin(a) * 0.52); lf.rotation.set(Math.sin(a) * 1.95, 0, -Math.cos(a) * 1.95); top.add(lf); }
    for (let i = 0; i < 6; i++) top.add(mesh(new T.SphereGeometry(0.07, 6, 5), M(0x7B3F12), Math.cos(i) * 0.13, -0.17, Math.sin(i) * 0.13));
    g.add(top); g.scale.setScalar(s); return g;
  };
  P.rock = (s = 1, color = 0x9E9A92) => { const m = mesh(jitter(new T.DodecahedronGeometry(1, 1), 0.28), M(color), 0, 0, 0); m.scale.setScalar(s); return m; };
  P.cloud = (s = 1) => { const g = G(); const m = M(0xFFFFFF, { f: false, r: 1, e: 0xFFFFFF, ei: 0.18 }); [[0, 0, 0, 0.62], [0.62, -0.12, 0.05, 0.46], [-0.62, -0.14, 0, 0.44], [0.25, 0.3, -0.05, 0.44], [-0.25, 0.24, 0.08, 0.4]].forEach(q => { const sp = mesh(new T.SphereGeometry(q[3], 14, 10), m, q[0], q[1], q[2], false); sp.scale.y = 0.85; g.add(sp); }); g.scale.setScalar(s); return g; };
  P.ring = (r = 0.8, color = 0xFFC93C) => { const m = new T.Mesh(new T.RingGeometry(r * 0.8, r, 48), B(color, { add: true, o: 0.75, side: T.DoubleSide })); m.rotation.x = -Math.PI / 2; m.position.y = 0.03; m.userData.pulse = t => { m.material.opacity = 0.45 + 0.35 * Math.sin(t * 3); m.scale.setScalar(1 + 0.05 * Math.sin(t * 3)); }; return m; };
  P.arrow = (color = 0xEF9F27, len = 0.8) => { const g = G(); const m = M(color, { e: color, ei: 0.25 }); g.add(mesh(new T.CylinderGeometry(0.07, 0.07, len, 8), m, 0, len / 2 + 0.25, 0)); const c = mesh(new T.ConeGeometry(0.2, 0.32, 10), m, 0, 0.16, 0); c.rotation.x = Math.PI; g.add(c); return g; };
  P.water = (w = 4, d = 4, seg = 48, o = {}, circle = false) => {
    const geo = circle ? new T.CircleGeometry(w, 64) : new T.PlaneGeometry(w, d, seg, seg); geo.rotateX(-Math.PI / 2);
    const m = new T.Mesh(geo, waterMat(o)); m.receiveShadow = false; m.renderOrder = 2; m.userData.wave = () => {}; return m;
  };
  P.pool = (r = 1, o = {}) => P.water(r, 0, 0, Object.assign({ amp: 0.015 }, o), true);
  P.rain = (n = 500, area = 14, h = 9) => {
    const pos = new Float32Array(n * 6); const sp = []; for (let i = 0; i < n; i++) { const x = (rnd() - .5) * area, y = rnd() * h, z = (rnd() - .5) * area; pos.set([x, y, z, x - 0.03, y - 0.35, z], i * 6); sp.push(rr(7, 11)); }
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    const l = new T.LineSegments(geo, new T.LineBasicMaterial({ color: 0xCFE6FF, transparent: true, opacity: 0.75 }));
    l.userData.fall = dt => { const p = geo.attributes.position.array; for (let i = 0; i < n; i++) { const o = i * 6; let y = p[o + 1] - sp[i] * dt; if (y < -1) y += h; p[o + 1] = y; p[o + 4] = y - 0.35; } geo.attributes.position.needsUpdate = true; };
    return l;
  };
  P.rays = (color = 0xFFE7A0, n = 5, h = 6) => { const g = G(); for (let i = 0; i < n; i++) { const c = new T.Mesh(new T.ConeGeometry(0.6 + i * 0.15, h, 16, 1, true), B(color, { add: true, o: 0.08, side: T.DoubleSide })); c.position.set((i - n / 2) * 0.7, h / 2, (i % 2) * 0.4); c.rotation.z = (i - n / 2) * 0.08; g.add(c); } g.userData.tw = t => g.children.forEach((c, i) => c.material.opacity = 0.06 + 0.05 * Math.sin(t * 1.5 + i)); return g; };

  // ---------- confetti ----------
  function celebrate(at, n = 140) {
    const geo = new T.PlaneGeometry(0.09, 0.15); const mat = new T.MeshBasicMaterial({ side: T.DoubleSide }); mat.toneMapped = false;
    const im = new T.InstancedMesh(geo, mat, n); const cols = [0xF06292, 0xFFD54F, 0x4DD0E1, 0xBA68C8, 0xFF8A65, 0x64B5F6, 0x9CCC65]; const col = new T.Color();
    const fwd = new T.Vector3(); C.getWorldDirection(fwd); const c0 = at ? at.clone() : C.position.clone().add(fwd.multiplyScalar(4.5));
    const ps = []; for (let i = 0; i < n; i++) { col.set(cols[i % cols.length]); im.setColorAt(i, col); ps.push({ p: c0.clone().add(new T.Vector3((rnd() - .5) * 0.6, (rnd() - .5) * 0.3, (rnd() - .5) * 0.6)), v: new T.Vector3((rnd() - .5) * 5, rr(3, 6.5), (rnd() - .5) * 5), r: new T.Euler(rnd() * 6, rnd() * 6, rnd() * 6), s: rr(0.7, 1.3) }); }
    im.instanceColor.needsUpdate = true; im.frustumCulled = false; root.add(im); let life = 0; const dm = new T.Object3D();
    globalUpd.push(dt => { life += dt; ps.forEach((q, i) => { q.v.y -= 6 * dt; q.v.multiplyScalar(0.985); q.p.addScaledVector(q.v, dt); q.r.x += dt * 5; q.r.y += dt * 4; dm.position.copy(q.p); dm.rotation.copy(q.r); dm.scale.setScalar(q.s * Math.max(0, 1 - Math.max(0, life - 2) / 0.8)); dm.updateMatrix(); im.setMatrixAt(i, dm.matrix); }); im.instanceMatrix.needsUpdate = true; if (life > 2.8) { root.remove(im); geo.dispose(); mat.dispose(); return false; } return true; });
  }

  // ---------- sky & lights ----------
  let skyTw = null, camTw = null;
  function buildSky() {
    skyMat = new T.ShaderMaterial({ uniforms: { top: { value: sky.top }, bot: { value: sky.bot }, sunDir: { value: new T.Vector3(0.4, 0.5, -0.75) }, sunC: { value: sky.sunC } }, depthWrite: false, side: T.BackSide, fog: false, vertexShader: SKY_VS, fragmentShader: SKY_FS });
    const s = new T.Mesh(new T.SphereGeometry(400, 32, 16), skyMat); s.renderOrder = -1; root.add(s); skyMesh = s;
    const n = 900, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = rnd() * Math.PI * 2, y = rr(0.05, 1), r = Math.sqrt(1 - y * y); pos.set([Math.cos(a) * r * 300, y * 300, Math.sin(a) * r * 300], i * 3); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3));
    const sm = new T.PointsMaterial({ size: 2.4, sizeAttenuation: false, color: 0xFFFFFF, transparent: true, opacity: 0, depthWrite: false, fog: false }); sm.toneMapped = false;
    stars = new T.Points(g, sm); root.add(stars);
  }
  function setSky(name, dur = 1.2) {
    if (skyTw) cancel(skyTw); const k = SKIES[name] || SKIES.day;
    const f0 = { t: sky.top.clone(), b: sky.bot.clone(), f: sky.fog.clone(), s: sky.sunC.clone(), h: sky.hemi, d: sky.dir, st: sky.stars };
    const tT = new T.Color(k.top), tB = new T.Color(k.bot), tF = new T.Color(k.fog), tS = new T.Color(k.sun);
    skyTw = tween({ dur: Math.max(0.01, dur), global: true, ease: E.inout, update: e => { sky.top.copy(f0.t).lerp(tT, e); sky.bot.copy(f0.b).lerp(tB, e); sky.fog.copy(f0.f).lerp(tF, e); sky.sunC.copy(f0.s).lerp(tS, e); sky.hemi = f0.h + (k.hemi - f0.h) * e; sky.dir = f0.d + (k.dir - f0.d) * e; sky.stars = f0.st + (k.stars - f0.st) * e; applySky(); } });
  }
  function applySky() {
    S.fog.color.copy(sky.fog).convertLinearToSRGB(); hemi.intensity = sky.hemi; dir.intensity = sky.dir; dir.color.copy(sky.sunC); stars.material.opacity = sky.stars;
    hemi.color.copy(sky.top).lerp(new T.Color(0xffffff), 0.55);
    waters.forEach(m => { m.uniforms.uSky.value.copy(sky.bot).lerp(sky.top, 0.35); });
  }
  function setSunDir(x, y, z) { dir.position.set(x * 20, y * 20, z * 20); skyMat.uniforms.sunDir.value.set(x, y, z).normalize(); waters.forEach(m => m.uniforms.uSun.value.set(x, y, z).normalize()); }

  // ---------- core ----------
  function init(canvas) {
    detectGPU(); const t0 = resolveTier(quality);
    R = new T.WebGLRenderer({ canvas, antialias: t0.aa, stencil: false, alpha: true, powerPreference: 'default' }); R.setClearColor(0x000000, 0);
    R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.shadowMap.autoUpdate = false;
    const mark = () => { perf.lastInput = performance.now(); };
    ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(ev => window.addEventListener(ev, mark, { passive: true, capture: true }));
    window.addEventListener('pointermove', e => { if (e.buttons || e.pointerType === 'touch') mark(); }, { passive: true, capture: true });
    perf.lastInput = performance.now();
    S = new T.Scene(); S.fog = new T.Fog(0xC9E6FF, 40, 210);
    C = new T.PerspectiveCamera(45, 1, 0.1, 900);
    root = new T.Group(); S.add(root); glowTex = makeGlowTex(); shadowTex = makeShadowTex();
    hemi = new T.HemisphereLight(0xffffff, 0x5E7F3A, 1.0); S.add(hemi);
    dir = new T.DirectionalLight(0xFFF2D0, 2.6); dir.castShadow = true; dir.shadow.mapSize.set(1024, 1024);
    const sc = dir.shadow.camera; sc.left = sc.bottom = -16; sc.right = sc.top = 16; sc.near = 1; sc.far = 60; dir.shadow.bias = -0.0006; dir.shadow.normalBias = 0.025; dir.shadow.radius = 3;
    S.add(dir); S.add(dir.target);
    buildSky(); setSunDir(0.45, 0.7, 0.55); setSky('day', 0.01); stepTweens(0.02); clock = new T.Clock();
    setQuality(quality); window.addEventListener('resize', resize); resize(); loop();
  }
  function setQuality(q) {
    quality = q || 'auto'; if (!R) return; const t = resolveTier(quality);
    perf.tier = t; perf.scale = 1; perf.fps = t.fps; perf.idle = t.idle; perf.grassK = t.grass; perf.good = 0; perf.win = [];
    setShadows(t.shadows, t.shadowSize); applyGrass(); resize();
  }
  function setShadows(on, size) {
    perf.shadows = on; R.shadowMap.enabled = on; dir.castShadow = on;
    if (size && dir.shadow.mapSize.x !== size) { dir.shadow.mapSize.set(size, size); if (dir.shadow.map) { dir.shadow.map.dispose(); dir.shadow.map = null; } }
    R.shadowMap.needsUpdate = true;
  }
  function applyGrass() { grassSet.forEach(im => { let o = im; while (o.parent) o = o.parent; if (o !== S) { grassSet.delete(im); return; } im.count = Math.max(1, Math.round(im.userData.max * perf.grassK)); }); }
  function applyRes() {
    const w = window.innerWidth, h = window.innerHeight, t = perf.tier;
    const r = Math.max(0.55, Math.min(window.devicePixelRatio || 1, t.dpr, Math.sqrt(t.px / Math.max(1, w * h))) * perf.scale);
    perf.ratio = Math.round(r * 100) / 100; R.setPixelRatio(perf.ratio); R.setSize(w, h, false); perf.hold = performance.now() + 1500; perf.win = [];
  }
  // adaptive quality: if frames come too slowly, step the load down; recover resolution slowly when there is headroom
  function degrade() {
    if (perf.scale > 0.76) perf.scale -= 0.125;
    else if (perf.shadows) setShadows(false);
    else if (perf.grassK > 0.36) { perf.grassK = 0.35; applyGrass(); }
    else if (perf.scale > 0.56) perf.scale -= 0.1;
    else if (perf.fps > 30) { perf.fps = 30; perf.idle = Math.min(perf.idle, 15); }
    else if (perf.fps > 24) { perf.fps = 24; perf.idle = 12; }
    else return;
    perf.good = 0; applyRes();
  }
  function measure(iv, cap) {
    const now = performance.now(); if (now < perf.hold || iv > 1500) return;
    perf.win.push(iv); const sum = perf.win.reduce((a, b) => a + b, 0);
    if (perf.win.length < Math.max(30, cap * 1.5) && !(sum > 2000 && perf.win.length >= 4)) return;
    const avg = sum / perf.win.length, target = 1000 / cap; perf.win = []; perf.avg = Math.round(avg * 10) / 10;
    if (avg > target * 1.3 && avg > 19) { degrade(); if (avg > target * 2) degrade(); }
    else if (avg < target * 1.08) { if (++perf.good >= 8 && perf.scale < 1) { perf.scale = Math.min(1, perf.scale + 0.1); perf.good = 0; applyRes(); } }
  }
  function awake(on) { perf.awake = !!on; if (on) perf.lastInput = performance.now(); }
  function resize() { const w = window.innerWidth, h = window.innerHeight; applyRes(); C.aspect = w / h; const a = w / h; fitK = a < 1 ? Math.min(1.75, Math.max(1, 0.68 / a)) : 1; applyShift(); C.updateProjectionMatrix(); if (subject && region) refit(0); else camTo(cam.rp, cam.rl, 0); }
  function applyShift() { const w = window.innerWidth, h = window.innerHeight; if (shift) C.setViewOffset(w, h, 0, h * shift, w, h); else C.clearViewOffset(); C.updateProjectionMatrix(); }
  function setShift(s) { shift = s; if (C) applyShift(); }
  // ----- auto-framing: keep the word's 3D picture fully inside the free space between the header and the card -----
  let subject = null, region = null;
  function fitSubject(obj, p, l) { subject = { obj, dir: p.clone().sub(l).normalize() }; if (region) refit(0); }
  function setRegion(top, bottom, dur = 0.8) {
    region = { top: Math.max(0, top), bottom: Math.min(1, Math.max(top + 0.15, bottom)) };
    setShift(0.5 - (region.top + region.bottom) / 2);
    if (subject) refit(dur);
  }
  function refit(dur = 0.8) {
    if (!subject || !region || !C) return;
    subject.obj.updateMatrixWorld(true);
    const box = new T.Box3();
    subject.obj.traverse(o => { if (!o.visible || o.userData.noFit) return; if (o.isMesh || o.isSprite) { const b = new T.Box3().setFromObject(o); if (o.isSprite) { const c = o.getWorldPosition(new T.Vector3()); const ws = o.getWorldScale(new T.Vector3()); c.x += (0.5 - o.center.x) * ws.x; c.y += (0.5 - o.center.y) * ws.y; b.setFromCenterAndSize(c, new T.Vector3(ws.x, ws.y, 0.01)); } box.union(b); } });
    if (box.isEmpty()) return;
    const c = box.getCenter(new T.Vector3()), size = box.getSize(new T.Vector3());
    const t = Math.tan(T.MathUtils.degToRad(C.fov / 2)), hf = region.bottom - region.top;
    const el = Math.asin(Math.min(0.95, Math.abs(subject.dir.y)));
    const hProj = size.y * Math.cos(el) + size.z * Math.sin(el), wProj = Math.max(size.x, size.z * 0.5);
    const d = Math.max((hProj / 2) / (hf * t) * 1.06, (wProj / 2) / (C.aspect * t * 0.9), 3.4);
    camTo(c.clone().add(subject.dir.clone().multiplyScalar(d / fitK)), c, dur);
  }
  function camTo(p, l, dur = 1.2, sway) {
    cam.rp.copy(p); cam.rl.copy(l); if (sway !== undefined) cam.sway = sway;
    const tp = l.clone().add(p.clone().sub(l).multiplyScalar(fitK));
    if (camTw) cancel(camTw);
    if (!dur) { cam.p.copy(tp); cam.l.copy(l); return; }
    const p0 = cam.p.clone(), l0 = cam.l.clone();
    camTw = tween({ dur, global: true, ease: E.inout, update: e => { cam.p.copy(p0).lerp(tp, e); cam.l.copy(l0).lerp(l, e); } });
  }
  const V = (x, y, z) => new T.Vector3(x, y, z);
  let elapsed = 0, running = true, lastT = 0, shadowTick = 0;
  function loop(now) {
    requestAnimationFrame(loop); if (!running) return;
    now = now || performance.now();
    // frame cap: full rate while the child is interacting or something is animating, a calm rate when idle
    const busy = perf.awake || tweens.length > 0 || globalUpd.length > 0 || now - perf.lastInput < 5000;
    const focused = !document.hasFocus || document.hasFocus() || now - perf.lastInput < 5000;
    const cap = busy && focused ? perf.fps : perf.idle;
    const iv = now - lastT;
    if (lastT && iv < 1000 / cap - 2.5) return;
    lastT = now; perf.frames++;
    if (busy && focused) measure(iv, cap); else perf.win = [];
    const dt = Math.min(0.1, clock.getDelta()); elapsed += dt; timeU.value = elapsed;
    stepTweens(dt);
    for (let i = globalUpd.length - 1; i >= 0; i--) if (globalUpd[i](dt, elapsed) === false) globalUpd.splice(i, 1);
    if (setU) setU(dt, elapsed);
    const sw = cam.sway; C.position.set(cam.p.x + Math.sin(elapsed * 0.25) * sw, cam.p.y + Math.sin(elapsed * 0.31) * sw * 0.35, cam.p.z);
    C.lookAt(cam.l); if (stars.material.opacity > 0.01) stars.rotation.y = elapsed * 0.004; stars.visible = !flat && stars.material.opacity > 0.01;
    if (perf.shadows && (shadowTick++ % 2 === 0 || cap <= 30)) R.shadowMap.needsUpdate = true;
    R.render(S, C);
    if (post) post.update();
  }
  document.addEventListener('visibilitychange', () => { running = !document.hidden; clock.getDelta(); lastT = 0; perf.hold = performance.now() + 1500; perf.win = []; });

  // a screen-space overlay that follows the 3D scene (e.g. the sharp HD picture on the stage)
  let post = null;
  function setPost(p) { if (post && post !== p) post.dispose(); post = p; }
  function clear() { if (post) { post.dispose(); post = null; } if (setG) { root.remove(setG); setG.traverse(o => { if (o.material && waters.has(o.material)) waters.delete(o.material); }); dispose(setG); } setToken++; tweens = tweens.filter(t => t.scope === -1); setG = null; setU = null; }
  function begin(skyName = 'day', dur = 1.0, env = null) { clear(); subject = null; region = null; perf.awake = false; perf.hold = performance.now() + 1500; perf.win = []; if (R) R.shadowMap.needsUpdate = true; seed = 7; setG = new T.Group(); root.add(setG); setSky(skyName, dur); setFlat(env === 'flat'); showEnv(env === 'flat' ? null : env); return setG; }
  // flat mode: no sky, ground or grass; the canvas is see-through and a light picture background (bg.js) shows behind it
  let flat = false, flatHook = null, skyMesh = null;
  function setFlat(on) { flat = on; if (skyMesh) skyMesh.visible = !on; if (S && S.fog) { S.fog.near = on ? 5000 : 40; S.fog.far = on ? 9000 : 210; } if (flatHook) flatHook(on); }
  function onFlat(fn) { flatHook = fn; }
  function onUpdate(fn) { setU = fn; }
  // persistent environment (built once, reused by many screens)
  const envs = {};
  function defineEnv(name, build) { envs[name] = { build, g: null }; }
  function showEnv(name) { for (const k in envs) if (envs[k].g) envs[k].g.visible = false; envG = null; if (!name || !envs[name]) return null; const e = envs[name]; if (!e.g) { const s0 = seed; seed = 99; e.g = e.build(); seed = s0; root.add(e.g); } e.g.visible = true; envG = e.g; return e.g; }
  const raycaster = new T.Raycaster(), ndc = new T.Vector2();
  function pick(cx, cy) {
    if (!setG) return null; ndc.set(cx / window.innerWidth * 2 - 1, -(cy / window.innerHeight) * 2 + 1); raycaster.setFromCamera(ndc, C);
    const hit = raycaster.intersectObject(setG, true).find(h => { let o = h.object; while (o) { if (o.userData.pick) return true; o = o.parent; } return false; });
    if (!hit) return null; let o = hit.object; while (o && !o.userData.pick) o = o.parent; return { data: o.userData.pick, obj: o, point: hit.point };
  }
  function project(v) { const p = v.clone().project(C); return { x: (p.x + 1) / 2 * window.innerWidth, y: (1 - p.y) / 2 * window.innerHeight }; }

  return { onFlat, get flat() { return flat; }, merge, killScoped, T, E, P, M, B, G, mesh, rnd, rr, V, tween, to, wait, init, setQuality, setShift, setRegion, fitSubject, setPost, awake, perf, camTo, setSky, setSunDir, begin, clear, onUpdate, celebrate, glow, label, icon, sparkles, pick, project, dispose, jitter, shade, mixHex, noise2, sstep, grass, terrain, waterMat, blob, defineEnv, showEnv, canvasTex, srgb, AR_FONT, PETALS,
    get scene() { return S; }, get camera() { return C; }, get renderer() { return R; }, get group() { return setG; }, get time() { return elapsed; }, get glowTex() { return glowTex; }, get quality() { return quality; } };
})();
