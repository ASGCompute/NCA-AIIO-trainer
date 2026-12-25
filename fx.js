// fx.js: shared sound, haptics and motion for ASG Academy (lessons, rewards, the Factory map, the Pro sheet).
// Everything is generated in code: sounds are Web Audio synthesis (no audio files to download, works offline),
// motion is the Web Animations API plus one canvas layer for particles. Respects prefers-reduced-motion and
// the person's own switches (sound, vibration, calm motion), which are device settings kept in localStorage 'aiio-fx'.
//
// API (window.FX):
//   FX.play(name, opts)    tap select tab ok bad combo done coin gem level streak unlock build chest heart tick whoosh goal notify
//                          opts.step raises the pitch (combo count), opts.vol scales the volume
//   FX.haptic(kind)        light | success | error | heavy
//   FX.burst(x, y, opts)   particle burst at viewport point; opts { n, colors, speed, shape:'spark'|'dot'|'star', spread, up }
//   FX.burstAt(el, opts)   the same from the centre of an element
//   FX.float(el, text, cls) a short label that rises from an element and fades ("+10 XP")
//   FX.flyTo(from, to, html, n, onEach) tokens that arc from one element to another; the target pops as each lands
//   FX.pop(el) FX.shake(el) FX.glow(el)  one-shot element accents
//   FX.celebrate(o)        full-screen moment: { kind, title, sub, badge (html), btn, sound, share, shareLabel, shareIcon } -> Promise resolved on close
//                          share (a function) adds one quiet "Share" link under the button; it opens over the moment
//   FX.meter(el, from, to) animate a .meter fill from one fraction to another
//   FX.calm() true when motion should be reduced; FX.prefs; FX.set(key, value)
(function () {
  const LSK = 'aiio-fx';
  const prefs = { haptics: true, motion: 'full' };
  try { Object.assign(prefs, JSON.parse(localStorage.getItem(LSK) || '{}')); } catch (e) {}
  let soundOn = true;
  const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const calm = () => mq.matches || prefs.motion === 'calm';
  const native = () => !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  const applyMotion = () => document.documentElement.classList.toggle('calm', calm());
  applyMotion();
  if (mq.addEventListener) mq.addEventListener('change', applyMotion);

  // ── audio ──
  let ctx = null, master = null, wet = null, lastAt = {};
  function audio() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume().catch(() => {}); return ctx; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18; comp.knee.value = 12; comp.ratio.value = 4; comp.attack.value = 0.003; comp.release.value = 0.15;
    master = ctx.createGain(); master.gain.value = 0.9;
    master.connect(comp); comp.connect(ctx.destination);
    // A short filtered echo gives the bells some air without a reverb file.
    const d = ctx.createDelay(0.5), fb = ctx.createGain(), lp = ctx.createBiquadFilter();
    d.delayTime.value = 0.11; fb.gain.value = 0.28; lp.type = 'lowpass'; lp.frequency.value = 3200;
    wet = ctx.createGain(); wet.gain.value = 0.22;
    wet.connect(d); d.connect(lp); lp.connect(fb); fb.connect(d); lp.connect(master);
    return ctx;
  }
  // iOS and Chrome start audio only inside a user gesture: wake the context on the first touch.
  const unlock = () => { if (soundOn) { const c = audio(); if (c && c.state === 'suspended') c.resume().catch(() => {}); } };
  ['pointerdown', 'keydown', 'touchend'].forEach(ev => document.addEventListener(ev, unlock, { capture: true, passive: true }));

  // One voice: oscillator (or two, slightly detuned) through an envelope, optional pitch glide.
  function tone(f, at, dur, o = {}) {
    const c = ctx, t = c.currentTime + at, v = (o.vol || 0.1) * (o.k || 1);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + (o.a || 0.006));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(master); if (o.wet !== false) g.connect(wet);
    const oscs = (o.det ? [-o.det, o.det] : [0]).map(dt => {
      const os = c.createOscillator(); os.type = o.type || 'sine'; os.frequency.setValueAtTime(f, t); os.detune.value = dt;
      if (o.to) os.frequency.exponentialRampToValueAtTime(o.to, t + (o.glide || dur));
      os.connect(g); os.start(t); os.stop(t + dur + 0.05); return os;
    });
    // A bell: add a quiet partial a twelfth above that dies fast.
    if (o.bell) { const os = c.createOscillator(), g2 = c.createGain(); os.frequency.value = f * 3; g2.gain.setValueAtTime(v * 0.25, t); g2.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.35); os.connect(g2); g2.connect(master); os.start(t); os.stop(t + dur); }
    return oscs;
  }
  let noiseBuf = null;
  function noise(at, dur, o = {}) {
    const c = ctx, t = c.currentTime + at;
    if (!noiseBuf) { noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = noiseBuf; f.type = o.type || 'bandpass'; f.frequency.setValueAtTime(o.f || 2000, t); f.Q.value = o.q || 1;
    if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + dur);
    const v = (o.vol || 0.05) * (o.k || 1);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + (o.a || 0.004)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(master); if (o.wet) g.connect(wet);
    s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
  }
  // Notes of a major pentatonic scale from A4: combos climb it, so a long run of right answers sounds like it is building.
  const PENTA = [0, 2, 4, 7, 9];
  const note = (i, base = 440) => base * Math.pow(2, (PENTA[((i % 5) + 5) % 5] + 12 * Math.floor(i / 5)) / 12);
  const SOUNDS = {
    tap: k => noise(0, 0.035, { f: 3800, q: 2.5, vol: 0.2, k }),
    select: k => { tone(1046, 0, 0.07, { vol: 0.07, k, wet: false }); noise(0, 0.02, { f: 5000, q: 3, vol: 0.12, k }); },
    tab: k => { tone(784, 0, 0.06, { vol: 0.06, k, wet: false }); tone(1175, 0.03, 0.08, { vol: 0.05, k, wet: false }); },
    ok: (k, o) => { const s = Math.min(o.step || 0, 12); tone(note(s + 5, 440), 0, 0.18, { vol: 0.09, k, bell: true }); tone(note(s + 7, 440), 0.075, 0.32, { vol: 0.1, k, bell: true }); },
    combo: (k, o) => { const s = Math.min(o.step || 3, 15); [0, 2, 4].forEach((d, i) => tone(note(s + 5 + d, 440), i * 0.06, 0.3, { vol: 0.075, k, bell: true })); noise(0.05, 0.25, { f: 6000, to: 9000, q: 0.8, vol: 0.02, k, wet: true }); },
    bad: k => { tone(233, 0, 0.16, { type: 'triangle', vol: 0.11, k, to: 196, wet: false }); tone(175, 0.1, 0.26, { type: 'triangle', vol: 0.1, k, to: 147, wet: false }); },
    heart: k => { tone(659, 0, 0.12, { vol: 0.06, k, to: 494 }); tone(392, 0.09, 0.3, { vol: 0.06, k, to: 330 }); noise(0.02, 0.12, { f: 2500, q: 4, vol: 0.03, k }); },
    done: k => { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.085, 0.28, { vol: 0.085, k, bell: true })); [523, 659, 784].forEach(f => tone(f, 0.36, 0.9, { type: 'triangle', vol: 0.035, k, det: 6 })); noise(0.34, 0.6, { f: 7000, to: 11000, q: 0.7, vol: 0.02, k, wet: true }); },
    level: k => { [392, 523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.07, 0.3, { vol: 0.08, k, bell: true })); [523, 659, 784, 1046].forEach(f => tone(f, 0.45, 1.3, { type: 'triangle', vol: 0.035, k, det: 7 })); tone(131, 0.45, 0.9, { vol: 0.08, k }); noise(0.4, 1, { f: 8000, to: 12000, q: 0.6, vol: 0.025, k, wet: true }); },
    goal: k => { [659, 784, 988, 1318].forEach((f, i) => tone(f, i * 0.07, 0.34, { vol: 0.08, k, bell: true })); noise(0.25, 0.5, { f: 7000, q: 0.7, vol: 0.02, k, wet: true }); },
    streak: k => { noise(0, 0.5, { type: 'lowpass', f: 400, to: 3000, q: 0.8, vol: 0.06, k }); for (let i = 0; i < 8; i++) noise(0.1 + Math.random() * 0.5, 0.02, { f: 2500 + Math.random() * 3000, q: 6, vol: 0.03, k }); tone(392, 0.25, 0.4, { vol: 0.07, k, bell: true }); tone(587, 0.33, 0.6, { vol: 0.08, k, bell: true }); },
    coin: k => { tone(1318, 0, 0.08, { type: 'square', vol: 0.04, k, wet: false }); tone(1760, 0.06, 0.22, { type: 'square', vol: 0.04, k }); },
    gem: k => { tone(1568, 0, 0.12, { vol: 0.05, k, bell: true }); tone(2093, 0.05, 0.25, { vol: 0.05, k, bell: true }); },
    chest: k => { for (let i = 0; i < 5; i++) noise(i * 0.045, 0.03, { f: 1200 + i * 200, q: 5, vol: 0.05, k }); [784, 988, 1175, 1568, 1976].forEach((f, i) => tone(f, 0.25 + i * 0.05, 0.3, { vol: 0.06, k, bell: true })); },
    unlock: k => { tone(330, 0, 0.35, { type: 'triangle', vol: 0.06, k, to: 880, glide: 0.3 }); tone(1318, 0.3, 0.5, { vol: 0.08, k, bell: true }); tone(1760, 0.38, 0.6, { vol: 0.06, k, bell: true }); },
    build: k => { tone(110, 0, 0.25, { vol: 0.14, k, to: 55, wet: false }); noise(0, 0.08, { f: 900, q: 2, vol: 0.07, k }); noise(0.14, 0.05, { f: 3200, q: 8, vol: 0.05, k }); tone(1568, 0.16, 0.35, { vol: 0.05, k, bell: true }); },
    tick: k => noise(0, 0.025, { f: 6000, q: 4, vol: 0.22, k }),
    whoosh: k => noise(0, 0.28, { f: 400, to: 4000, q: 1.2, vol: 0.18, k }),
    notify: k => { tone(988, 0, 0.18, { vol: 0.07, k, bell: true }); tone(1318, 0.12, 0.35, { vol: 0.07, k, bell: true }); },
  };
  function play(name, o = {}) {
    if (!soundOn || !SOUNDS[name]) return;
    // The same sound twice within 40 ms (two handlers for one tap) plays once.
    const now = performance.now(); if (now - (lastAt[name] || 0) < 40) return; lastAt[name] = now;
    try { if (!audio()) return; SOUNDS[name](o.vol || 1, o); } catch (e) {}
  }

  // ── haptics ──
  const VIB = { light: 8, select: 6, success: [12, 40, 18], error: [40, 50, 40], heavy: 30 };
  function haptic(kind = 'light') {
    if (!prefs.haptics) return;
    const HP = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Haptics;
    if (native() && HP) {
      // native.js already taps lightly on every button: only the outcome feedback is added here.
      if (kind === 'success') HP.notification({ type: 'SUCCESS' }).catch(() => {});
      else if (kind === 'error') HP.notification({ type: 'ERROR' }).catch(() => {});
      else if (kind === 'heavy') HP.impact({ style: 'HEAVY' }).catch(() => {});
      return;
    }
    try { navigator.vibrate && navigator.vibrate(VIB[kind] || 8); } catch (e) {}
  }

  // ── particles: one fixed canvas, any number of bursts ──
  let cv = null, cx = null, parts = [], running = false;
  const COLORS = ['#FF6A13', '#FFA067', '#F4F0E8', '#FFC800', '#3DD68C'];
  function layer() {
    if (cv) return;
    cv = document.createElement('canvas'); cv.className = 'fx-layer'; cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv); cx = cv.getContext('2d'); size();
    addEventListener('resize', size);
  }
  function size() { if (!cv) return; const d = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); }
  function burst(x, y, o = {}) {
    if (calm()) return;
    layer();
    const n = o.n || 18, cols = o.colors || COLORS, sp = o.speed || 6, shape = o.shape || 'spark', spread = o.spread || Math.PI * 2, up = o.up ? -Math.PI / 2 : 0;
    for (let i = 0; i < n; i++) {
      const a = up + (spread >= 6.28 ? Math.random() * spread : (Math.random() - 0.5) * spread), v = sp * (0.45 + Math.random() * 0.75);
      parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: 34 + Math.random() * 26, r: (o.size || 3) * (0.6 + Math.random() * 0.8), c: cols[i % cols.length], s: shape, rot: Math.random() * 6, g: o.gravity === undefined ? 0.16 : o.gravity });
    }
    if (!running) { running = true; requestAnimationFrame(frame); }
  }
  function frame() {
    cx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter(p => p.life < p.max);
    parts.forEach(p => {
      p.life++; p.vx *= 0.96; p.vy = p.vy * 0.96 + p.g; p.x += p.vx; p.y += p.vy; p.rot += 0.2;
      const k = 1 - p.life / p.max; cx.globalAlpha = Math.min(1, k * 1.6); cx.fillStyle = p.c; cx.strokeStyle = p.c;
      if (p.s === 'spark') { cx.lineWidth = p.r * 0.7; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x - p.vx * 2.2, p.y - p.vy * 2.2); cx.stroke(); }
      else if (p.s === 'star') { cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? p.r * 0.4 : p.r * 1.3, a = i * Math.PI / 4; cx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } cx.fill(); cx.restore(); }
      else { cx.beginPath(); cx.arc(p.x, p.y, p.r * k + 0.5, 0, 6.29); cx.fill(); }
    });
    cx.globalAlpha = 1;
    if (parts.length) requestAnimationFrame(frame); else { running = false; cx.clearRect(0, 0, innerWidth, innerHeight); }
  }
  const centre = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const burstAt = (el, o) => { if (el) { const [x, y] = centre(el); burst(x, y, o); } };

  // ── element accents ──
  const anim = (el, kf, o) => (el && el.animate && !calm() ? el.animate(kf, Object.assign({ duration: 420, easing: 'cubic-bezier(.2,.9,.3,1.3)' }, o)) : null);
  const pop = el => anim(el, [{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 380 });
  const shake = el => anim(el, [{ transform: 'translateX(0)' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(2px)' }, { transform: 'translateX(0)' }], { duration: 380, easing: 'ease-out' });
  const glow = el => anim(el, [{ boxShadow: '0 0 0 0 rgba(255,106,19,.0)' }, { boxShadow: '0 0 0 8px rgba(255,106,19,.35)' }, { boxShadow: '0 0 0 14px rgba(255,106,19,0)' }], { duration: 700, easing: 'ease-out' });
  function float(el, text, cls = '') {
    if (!el || calm()) return;
    const [x, y] = centre(el), f = document.createElement('div');
    f.className = 'fx-float ' + cls; f.textContent = text; f.style.left = x + 'px'; f.style.top = y + 'px'; f.setAttribute('aria-hidden', 'true');
    document.body.appendChild(f);
    const a = f.animate([{ transform: 'translate(-50%,-50%) scale(.6)', opacity: 0 }, { transform: 'translate(-50%,-110%) scale(1.1)', opacity: 1, offset: 0.25 }, { transform: 'translate(-50%,-260%) scale(1)', opacity: 0 }], { duration: 1100, easing: 'cubic-bezier(.2,.8,.3,1)' });
    a.onfinish = () => f.remove();
  }
  function flyTo(from, to, html, n = 5, onEach) {
    if (!from || !to) return Promise.resolve();
    if (calm()) { onEach && onEach(n - 1, true); return Promise.resolve(); }
    const [x0, y0] = centre(from), [x1, y1] = centre(to);
    const all = [];
    for (let i = 0; i < n; i++) {
      const t = document.createElement('div'); t.className = 'fx-token'; t.innerHTML = html; t.setAttribute('aria-hidden', 'true');
      t.style.left = x0 + 'px'; t.style.top = y0 + 'px'; document.body.appendChild(t);
      const jx = (Math.random() - 0.5) * 80, jy = -60 - Math.random() * 70;
      const a = t.animate([
        { transform: 'translate(-50%,-50%) scale(.4)', opacity: 0 },
        { transform: `translate(calc(-50% + ${jx}px), calc(-50% + ${jy}px)) scale(1.15)`, opacity: 1, offset: 0.3 },
        { transform: `translate(calc(-50% + ${x1 - x0}px), calc(-50% + ${y1 - y0}px)) scale(.55)`, opacity: 0.9 },
      ], { duration: 720 + i * 70, delay: i * 70, easing: 'cubic-bezier(.5,0,.6,1)', fill: 'backwards' });
      all.push(new Promise(res => { a.onfinish = () => { t.remove(); pop(to); onEach && onEach(i, i === n - 1); res(); }; }));
    }
    return Promise.all(all);
  }
  function meter(el, from, to, dur = 900) {
    if (!el) return;
    const pct = v => Math.max(0, Math.min(1, v)) * 100 + '%';
    if (calm() || !el.animate) { el.style.width = pct(to); return; }
    el.style.width = pct(to);
    el.animate([{ width: pct(from) }, { width: pct(to) }], { duration: dur, delay: 250, easing: 'cubic-bezier(.3,.9,.3,1)', fill: 'backwards' });
  }

  // ── full-screen moment (level up, daily goal, streak milestone, course finished) ──
  let open = null;
  function celebrate(o) {
    if (open) open.close();
    return new Promise(res => {
      const w = document.createElement('div');
      w.className = 'fx-cele kind-' + (o.kind || 'level'); w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-label', o.title || '');
      w.innerHTML = `<div class="fx-rays" aria-hidden="true"></div><div class="fx-cele-in"><div class="fx-badge">${o.badge || ''}</div><h2></h2>${o.sub ? '<p></p>' : ''}<button class="btn" type="button"></button>${o.share ? '<button class="fx-share" type="button" data-fxshare></button>' : ''}</div>`;
      w.querySelector('h2').textContent = o.title || '';
      if (o.sub) w.querySelector('p').textContent = o.sub;
      const b = w.querySelector('.btn'); b.textContent = o.btn || 'OK';
      const sh = w.querySelector('[data-fxshare]');
      if (sh) { sh.innerHTML = (o.shareIcon || '') + '<span></span>'; sh.querySelector('span').textContent = o.shareLabel || 'Share'; sh.addEventListener('click', e => { e.stopPropagation(); play('tap'); o.share(); }); }
      const prevFocus = document.activeElement;
      const close = () => { if (!w.isConnected) return; open = null; w.classList.add('out'); setTimeout(() => w.remove(), calm() ? 0 : 260); document.removeEventListener('keydown', key, true); if (prevFocus && prevFocus.focus) prevFocus.focus({ preventScroll: true }); res(); };
      const key = e => { if (document.querySelector('.shr')) return; if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); close(); } };
      b.addEventListener('click', e => { e.stopPropagation(); play('tap'); close(); });
      document.addEventListener('keydown', key, true);
      document.body.appendChild(w); open = { close };
      setTimeout(() => b.focus({ preventScroll: true }), 50);
      play(o.sound || 'level'); haptic('success');
      if (!calm()) {
        const badge = w.querySelector('.fx-badge');
        setTimeout(() => { burstAt(badge, { n: 46, speed: 11, shape: 'star', size: 4 }); burstAt(badge, { n: 30, speed: 7, shape: 'spark' }); }, 220);
        setTimeout(() => burstAt(badge, { n: 26, speed: 9, shape: 'dot', size: 3.5 }), 620);
      }
    });
  }

  function set(k, v) { prefs[k] = v; try { localStorage.setItem(LSK, JSON.stringify(prefs)); } catch (e) {} applyMotion(); }
  window.FX = { play, haptic, burst, burstAt, float, flyTo, pop, shake, glow, meter, celebrate, calm, prefs, set,
    setSound: on => { soundOn = !!on; }, get sound() { return soundOn; }, sounds: Object.keys(SOUNDS) };
})();
