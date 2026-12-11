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
  const mode = () => 'off';                          // 5 Dec: Say it removed (see say() below)
  const PRIZES = [['🦋', 'butterfly'], ['🌈', 'rainbow'], ['🪁', 'kite'], ['🎈', 'balloon'], ['🌻', 'sunflower'], ['🌷', 'tulip'], ['⭐', 'star'], ['🍄', 'mushroom'], ['🌙', 'moon'], ['🌸', 'blossom'], ['🎏', 'flag'], ['🏵️', 'rosette']];

  // 5 Dec: the parent: "Please remove repeat options that kids have to read the word from every game". The Say it card
  // (A and B above: the microphone sheet and the grown-up ✓ after a right answer, a word lesson, a spelled word, a story
  // page and a sentence) is gone everywhere, and so is its Parent corner setting. say() now just goes on at once, so the
  // places that called it need no change. Think first (C) and the first-try streak (D) stay.
  function say(o, done) { return done && done(); }
  function micOff() { }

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
  // 11 Dec, the parent: "you are giving reward frequently. not do that. and in maths table if kid complete 1 table then give
  // reward". The "5 in a row!" prize popped up in the middle of games (twice in one times table), so the streak is off: no 🔥 pill,
  // no prize. Garden prizes now come for finishing something (a times table: award() from maths.js). STREAK = true brings it back.
  const STREAK = false;
  let dirty = false;   // a wrong tap since the last right answer: the next right answer is not "first time"
  const S = () => (D().fire = D().fire || { n: 0 });
  function no() { if (STREAK) { const s = S(); if (s.n) { s.n = 0; App.save(); pill(0, true); } } dirty = true; think(); }
  function yes() {
    if (dirty) { dirty = false; return; } if (!STREAK) return;
    const s = S(); s.n++; App.save(); pill(s.n);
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
  function award() { const P = (D().prizes = D().prizes || []), pz = PRIZES[P.length % PRIZES.length]; P.push(pz[0]); App.save(); return pz; }
  // the prizes on the home page: they float in the sky above the garden (the same size all the time)
  const SPOTS = [[8, 20], [82, 16], [30, 10], [62, 24], [16, 34], [88, 32], [46, 18], [72, 8], [24, 26], [56, 33], [4, 10], [92, 22]];
  function gardenHTML() { const P = D().prizes || []; if (!P.length) return '';
    return `<div class="pz-layer">${P.slice(-SPOTS.length).map((e, i) => `<span style="left:${SPOTS[i][0]}%;top:${SPOTS[i][1]}%;animation-delay:${(i * 0.7) % 4}s">${e}</span>`).join('')}</div>`; }

  return { say, think, unthink, no, yes, award, gardenHTML, mode, micOff };
})();
