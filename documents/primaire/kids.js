/* Révisions du primaire : outils communs (voix, petits sons, confettis). Rien n'est enregistré, rien n'est envoyé. */
const K = (() => {
  const slug = t => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  let cur = null, ctx = null;
  /* Voix : fichiers audio enregistrés à l'avance (audio/<texte>.mp3) ; sinon, la voix du navigateur. */
  function say(t, slow){
    if (cur) { cur.pause(); cur = null; }
    if (window.speechSynthesis) speechSynthesis.cancel();
    const a = new Audio('audio/' + slug(t) + '.mp3');
    a.playbackRate = slow ? .75 : 1; cur = a;
    return a.play().catch(() => tts(t, slow));
  }
  function tts(t, slow){
    if (!window.speechSynthesis) return;
    const u = new SpeechSynthesisUtterance(t), v = speechSynthesis.getVoices().find(v => /^en[-_]/i.test(v.lang));
    if (v) u.voice = v; u.lang = 'en-US'; u.rate = slow ? .7 : .9; speechSynthesis.speak(u);
  }
  /* dit plusieurs phrases l'une après l'autre */
  async function sayAll(list, gap){
    for (const t of list) {
      await new Promise(ok => { say(t); const a = cur; if (!a) return setTimeout(ok, 900); a.onended = () => setTimeout(ok, gap || 250); a.onerror = () => setTimeout(ok, 900); });
    }
  }
  const ac = () => { if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e) {} } if (ctx && ctx.state === 'suspended') ctx.resume(); return ctx; };
  /* petits sons fabriqués dans le navigateur (pas de fichier) */
  function tone(freqs, dur, type){
    const c = ac(); if (!c) return; const t0 = c.currentTime;
    freqs.forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(); o.type = type || 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t0 + i * dur); g.gain.linearRampToValueAtTime(.18, t0 + i * dur + .02); g.gain.exponentialRampToValueAtTime(.001, t0 + (i + 1) * dur + .15);
      o.connect(g); g.connect(c.destination); o.start(t0 + i * dur); o.stop(t0 + (i + 1) * dur + .2); });
  }
  const yay = () => tone([523, 659, 784, 1047], .09, 'triangle');
  const oops = () => tone([330, 262], .14, 'sine');
  function pop(){
    const c = ac(); if (!c) return; const n = c.createBufferSource(), b = c.createBuffer(1, c.sampleRate * .12, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
    const g = c.createGain(); g.gain.value = .5; n.buffer = b; n.connect(g); g.connect(c.destination); n.start();
  }
  function confetti(n){
    const E = ['🎉', '⭐', '🌈', '🎈', '✨', '💖', '🍭'];
    for (let i = 0; i < (n || 26); i++) { const s = document.createElement('span'); s.className = 'conf'; s.textContent = E[i % E.length];
      s.style.left = Math.random() * 100 + 'vw'; s.style.animationDuration = 1.6 + Math.random() * 1.6 + 's'; s.style.animationDelay = Math.random() * .4 + 's';
      document.body.appendChild(s); setTimeout(() => s.remove(), 3800); }
  }
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const PRAISE = ['Well done!', 'Great job!', 'Super!', 'Excellent!', 'Fantastic!'];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  /* onglets + plein écran */
  function tabs(show){
    const bs = [...document.querySelectorAll('.tabs [data-t]')];
    bs.forEach(b => b.addEventListener('click', () => { bs.forEach(x => x.classList.toggle('on', x === b)); show(b.dataset.t); }));
    bs[0].click();
    const f = document.getElementById('full');
    if (f) f.addEventListener('click', () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen && document.documentElement.requestFullscreen());
  }
  /* écran de fin d'un jeu */
  function end(box, again){
    confetti(40); yay(); say(pick(['Well done!', 'Fantastic!', 'Great job!']));
    box.innerHTML = `<div class="end"><div class="big">🏆</div><h2>${pick(['Well done!', 'Fantastic!', 'Great job!'])}</h2><p class="fr">Bravo, tu as tout fini !</p><div class="stars">⭐⭐⭐</div><button type="button" class="next" id="again">🔁 Play again</button></div>`;
    box.querySelector('#again').addEventListener('click', again);
  }
  const dots = (n, i) => `<div class="dots">${Array.from({length: n}, (_, k) => `<i class="${k < i ? 'done' : k === i ? 'cur' : ''}"></i>`).join('')}</div>`;
  return {say, sayAll, yay, oops, pop, confetti, shuffle, pick, PRAISE, esc, tabs, end, dots, slug};
})();
