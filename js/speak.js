// ================= SAY IT, THINK FIRST AND THE FIRST-TRY STREAK (25 Nov) =================
// The parent: "in this app kid continuously clicking if he know or not know. is there any reward idea that kid speak the
// word and then go next". Shown 4 IDEA pictures (shots/speak_ideas.jpg); the parent chose all four, in every place offered
// (word lessons, after right answers in games, spelling, stories and sentences):
//  A  🎤 he taps the microphone and says the word; 5 stars light up while he speaks (the app only hears THAT he spoke, it
//     does not check the word; the app itself still never speaks);
//  B  a grown-up can always tap "✓ He said it" (and the card is only that when there is no microphone, or in the setting);
//  C  a wrong tap locks the answers for 3 seconds: "Think first 🤔";
//  D  right the first time in a row: every 5 in a row wins a prize for his garden (shown on the home page).
// Parent corner: "Say it" (Microphone / Grown-up ✓ / Off) and "Think first" (On / Off).
const Speak = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const D = () => App.D;
  const mode = () => D().set.say || 'mic';          // 'mic' | 'grown' | 'off'
  const PRIZES = [['🦋', 'butterfly'], ['🌈', 'rainbow'], ['🪁', 'kite'], ['🎈', 'balloon'], ['🌻', 'sunflower'], ['🌷', 'tulip'], ['⭐', 'star'], ['🍄', 'mushroom'], ['🌙', 'moon'], ['🌸', 'blossom'], ['🎏', 'flag'], ['🏵️', 'rosette']];
  let micBlocked = false;                             // the browser or the page said no to the microphone: grown-up ✓ only, until the page reloads

  // ---------------- microphone: how loud, frame by frame ----------------
  let ctx = null, stream = null, an = null, srcN = null, raf = 0;
  async function micOn() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('nomic');
    stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') await ctx.resume();
    srcN = ctx.createMediaStreamSource(stream); an = ctx.createAnalyser(); an.fftSize = 1024; srcN.connect(an);
  }
  function micOff() { cancelAnimationFrame(raf); raf = 0; try { srcN && srcN.disconnect(); } catch (e) { } srcN = null; if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; }
  const level = buf => { an.getFloatTimeDomainData(buf); let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i]; return Math.sqrt(s / buf.length); };

  // ---------------- the Say it card ----------------
  // o: { ar, en, ur, lang ('ar' | 'en'), pic (img src), tag }
  function cardHTML(o) {
    const big = o.lang === 'ar' ? `<div class="sy-w ar">${o.ar}</div>` : `<div class="sy-w en">${o.en}</div>`;
    const mean = o.lang === 'ar' ? [o.en, o.ur && !App.noUrdu() ? `<span class="ur">${o.ur}</span>` : ''].filter(Boolean).join(' · ') : (o.ar ? `<span class="ar">${o.ar}</span>` : '');
    const m = mode() === 'mic' && !micBlocked;
    return `<span class="sy-tag">🗣️ ${o.tag || (m ? 'Say it!' : 'Say it to Ammi or Abbu')}</span>${o.pic ? `<div class="sy-pic"><img src="${o.pic}" alt=""></div>` : ''}${big}${mean ? `<div class="sy-m">${mean}</div>` : ''}
      ${m ? `<div class="sy-say" id="syq">Tap 🎤 and say it out loud</div><button class="sy-mic" id="sym" aria-label="Microphone">🎤</button>
        <div class="sy-meter" id="syt">${'<i>⭐</i>'.repeat(5)}</div>
        <button class="sy-gp" id="syg">👨‍👩‍👦 Grown-up: ✓ He said it</button>`
      : `<div class="sy-say">Say the word out loud 👄</div><div class="sy-gpt">👨‍👩‍👦 For the grown-up: did he say it?</div>
        <div class="sy-row"><button class="sy-b w" id="sya">🔁 Say it again</button><button class="sy-b g" id="syg">✓ Yes! ⭐</button></div>`}`;
  }
  function bindCard(root, o, done) {
    let finished = false;
    const finish = how => {
      if (finished) return; finished = true; micOff();
      const r = ($('#sym', root) || $('#syg', root)).getBoundingClientRect(); App.flyStar(r.left + r.width / 2, r.top); App.addStars(1); App.save();
      Sound.good(); W.celebrate(undefined, 40);
      const q = $('#syq', root) || $('.sy-say', root); if (q) q.innerHTML = how === 'mic' ? 'Great talking! 🎉' : 'Well said! 🎉';
      $$('button', root).forEach(b => b.disabled = true);
      setTimeout(() => done && done(), 900);
    };
    const g = $('#syg', root); if (g) App.tap(g, () => finish('grown'));
    const a = $('#sya', root); if (a) App.tap(a, () => { Sound.pop(); a.classList.remove('wrong'); void a.offsetWidth; a.classList.add('wrong'); const s = $('.sy-say', root); s.innerHTML = 'Say it once more 👄'; });
    const mic = $('#sym', root); if (!mic) return;
    const stars = $$('#syt i', root), q = $('#syq', root);
    let listening = false, voiced = 0, lit = 0;   // kept between taps of 🎤: the stars he already lit stay lit
    const start = async () => {
      if (listening || finished) return; listening = true; mic.classList.add('on'); q.innerHTML = 'Opening the microphone…';
      try { await micOn(); }
      catch (e) {   // no microphone here (or "no" to the question): the grown-up check instead
        micBlocked = true; listening = false; mic.classList.remove('on'); if (!root.isConnected || finished) return;
        q.innerHTML = 'The microphone is off. Say it to Ammi or Abbu 👄'; mic.style.display = 'none'; $('#syt', root).style.display = 'none'; g.classList.add('big'); return;
      }
      if (!root.isConnected || finished) return micOff();
      q.innerHTML = 'I am listening… 👂';
      const buf = new Float32Array(an.fftSize); let t0 = performance.now(), last = t0, floor = 1;
      const NEED = 0.6;   // seconds of voice for all 5 stars: about one clearly spoken word, or a short word said twice
      const loop = now => {
        if (!root.isConnected || finished) return micOff();
        const dt = Math.min(0.1, (now - last) / 1000); last = now;
        const v = level(buf);
        if (now - t0 < 300) floor = Math.min(floor, v || 1);                       // the quiet of the room, for the first moment
        const thr = Math.max(0.02, Math.min(floor, 0.05) * 2.6);
        if (v > thr && now - t0 > 120) voiced += dt;
        const n = Math.min(5, Math.floor(voiced / NEED * 5 + 0.0001));
        while (lit < n) { stars[lit].classList.add('on'); lit++; Sound.pop(); }
        mic.style.setProperty('--lv', Math.min(1, v / (thr * 4)).toFixed(2));
        if (lit >= 5) return finish('mic');
        if (now - t0 > 9000) { micOff(); listening = false; mic.classList.remove('on'); q.innerHTML = lit ? 'A bit louder! Tap 🎤 again' : 'I did not hear you. Tap 🎤 and say it'; return; }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    };
    App.tap(mic, start);
  }
  // a sheet over the screen (games, spelling, stories, sentences); the picture is in the card, so what is behind does not matter
  function say(o, done) {
    if (mode() === 'off' || !o || !(o.ar || o.en)) return done && done();
    const ov = document.createElement('div'); ov.className = 'sy-ov'; ov.innerHTML = `<div class="sy-card card${o.lang === 'ar' ? ' sy-ar' : ''}">${cardHTML(o)}</div>`;
    document.body.appendChild(ov);
    let gone = false; const close = () => { if (gone) return; gone = true; ov.remove(); window.removeEventListener('popstate', close); micOff(); };
    window.addEventListener('popstate', close);   // phone back: the sheet goes with the page
    bindCard(ov, o, () => { close(); done && done(); });
  }

  // ---------------- C: think first ----------------
  let thinkT = 0;
  function think() {
    if (D().set.think === false) return;
    let ov = $('#think'); if (!ov) { ov = document.createElement('div'); ov.id = 'think'; ov.innerHTML = `<div class="th-pill"><span class="th-ring"><b id="thn">3</b></span>Think first 🤔 Look again</div>`; document.body.appendChild(ov); }
    ov.classList.remove('on'); void ov.offsetWidth; ov.classList.add('on'); document.body.classList.add('thinking');
    let n = 3; $('#thn', ov).textContent = n; clearInterval(thinkT);
    thinkT = setInterval(() => { n--; if (n > 0) { $('#thn', ov).textContent = n; return; } clearInterval(thinkT); ov.classList.remove('on'); document.body.classList.remove('thinking'); }, 1000);
  }
  function unthink() { clearInterval(thinkT); const ov = $('#think'); if (ov) ov.classList.remove('on'); document.body.classList.remove('thinking'); }

  // ---------------- D: the first-try streak ----------------
  let dirty = false;   // a wrong tap since the last right answer: the next right answer is not "first time"
  const S = () => (D().fire = D().fire || { n: 0 });
  function no() { const s = S(); if (s.n) { s.n = 0; App.save(); pill(0, true); } dirty = true; think(); }
  function yes() {
    const s = S(); if (dirty) { dirty = false; return; }
    s.n++; App.save(); pill(s.n);
    if (s.n % 5 === 0) setTimeout(() => prize(s.n), 700);
  }
  function pill(n, broke) {
    let p = $('#firep'); if (!p) { p = document.createElement('div'); p.id = 'firep'; document.body.appendChild(p); }
    const k = n % 5 || (n ? 5 : 0);
    // 30 Nov: it sat over the middle of the screen and covered Catch the word's panel; now it sits in the top bar, left of the ⭐ chip
    p.innerHTML = broke ? '🔥 0' : `🔥 <b>${k}</b><small>/5</small>`; p.classList.toggle('broke', !!broke);
    const scs = [...document.querySelectorAll('.scr .chip.star')], sc = scs[scs.length - 1];
    if (sc) { const r = sc.getBoundingClientRect(); p.style.top = r.top + 'px'; p.style.height = r.height + 'px'; p.style.right = (innerWidth - r.left + 8) + 'px'; p.style.left = 'auto';
      // a narrow phone: if it would cover the page title, it goes just under the ⭐ chip instead
      const tcs = [...document.querySelectorAll('.scr .title-chip')], tc = tcs[tcs.length - 1], pw = p.getBoundingClientRect().width || 80;
      if (tc && innerWidth - (innerWidth - r.left + 8) - pw < tc.getBoundingClientRect().right + 6) { p.style.top = (r.bottom + 6) + 'px'; p.style.right = (innerWidth - r.right) + 'px'; } }
    else { p.style.top = ''; p.style.height = ''; p.style.right = ''; p.style.left = ''; }
    p.classList.remove('on'); void p.offsetWidth; p.classList.add('on'); clearTimeout(p._t); p._t = setTimeout(() => p.classList.remove('on'), broke ? 1400 : 1800);
  }
  function prize(n) {
    const P = (D().prizes = D().prizes || []), pz = PRIZES[P.length % PRIZES.length]; P.push(pz[0]); App.save();
    Sound.win(); W.celebrate(undefined, 120);
    const ov = document.createElement('div'); ov.className = 'sy-ov pz';
    ov.innerHTML = `<div class="card pz-card"><div class="pz-t">${n} in a row! 🎉</div><div class="pz-e">${pz[0]}</div><div class="pz-s">You won a <b>${pz[1]}</b> for your garden!</div>
      <div class="pz-all">${P.slice(-8).map(x => `<span>${x}</span>`).join('')}</div><button class="btn green" id="pzok"><span class="bl"><b>Yay!</b></span></button></div>`;
    document.body.appendChild(ov); App.tap($('#pzok', ov), () => ov.remove()); window.addEventListener('popstate', () => ov.remove(), { once: true });
  }
  // the prizes on the home page: they float in the sky above the garden (the same size all the time)
  const SPOTS = [[8, 20], [82, 16], [30, 10], [62, 24], [16, 34], [88, 32], [46, 18], [72, 8], [24, 26], [56, 33], [4, 10], [92, 22]];
  function gardenHTML() { const P = D().prizes || []; if (!P.length) return '';
    return `<div class="pz-layer">${P.slice(-SPOTS.length).map((e, i) => `<span style="left:${SPOTS[i][0]}%;top:${SPOTS[i][1]}%;animation-delay:${(i * 0.7) % 4}s">${e}</span>`).join('')}</div>`; }

  return { say, cardHTML, bindCard, think, unthink, no, yes, gardenHTML, mode, micOff };
})();
