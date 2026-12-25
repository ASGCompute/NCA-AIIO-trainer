// share.js: share an achievement to social networks as a picture with the ASG Academy logo.
// The card is drawn in code on a canvas (works offline, nothing is uploaded), in the size each network expects:
//   story  1080×1920  Instagram/Facebook Stories, TikTok, Reels, Snapchat, WhatsApp Status
//   post   1080×1350  Instagram and Facebook feed, Threads, LinkedIn on a phone
//   square 1080×1080  Telegram, WhatsApp, X, any chat
//   wide   1200×630   X, LinkedIn and Facebook link posts on a computer
// Sharing order: the iOS app's native share sheet (Capacitor Share + Filesystem), then the Web Share API with the image file,
// then a fallback: save the picture and open the network's own share page with the text and link.
// The card names the person's own result and says "unofficial practice": it never claims an official NVIDIA or AMD certification
// and never shows a vendor logo.
//
// API (window.SHARE):
//   SHARE.open(o)   o = { kind, eyebrow, big, unit, title, sub, text }  -> opens the preview sheet
//   SHARE.icon      the share icon as SVG
//   SHARE.draw(canvas, o, format)  draws a card (used by tests and the preview)
//   SHARE.attach({ mascot, toast, now })  set by app.js; SHARE.now('streak:30') opens the card for an achievement
(function () {
  const PUBLIC = 'https://asgcompute.github.io/NCA-AIIO-trainer/';
  const ASG_D = 'M 205.38 0.00 L 0.00 265.00 L 70.85 265.00 L 205.38 91.42 L 339.90 265.00 L 410.75 265.00 Z M 725.50 5.00 L 725.50 61.00 L 506.90 61.00 C 487.90 61.00 479.90 69.00 479.90 83.00 C 479.90 97.00 488.90 105.00 507.90 105.00 L 635.50 105.00 C 694.50 105.00 725.50 133.00 725.50 184.00 C 725.50 235.00 692.50 265.00 633.50 265.00 L 423.90 265.00 L 380.50 209.00 L 633.50 209.00 C 657.50 209.00 669.50 201.00 669.50 185.00 C 669.50 168.00 658.50 161.00 635.50 161.00 L 507.90 161.00 C 452.90 161.00 423.90 133.00 423.90 83.00 C 423.90 34.00 454.90 5.00 506.90 5.00 L 725.50 5.00 Z M 1047.84 5.00 L 1047.84 61.00 L 872.84 61.00 C 821.84 61.00 794.84 89.00 794.84 135.00 C 794.84 181.00 822.84 209.00 872.84 209.00 L 991.84 209.00 L 991.84 160.00 L 893.84 160.00 L 893.84 107.00 L 1047.84 107.00 L 1047.84 265.00 L 872.84 265.00 C 789.84 265.00 738.84 214.00 738.84 135.00 C 738.84 56.00 789.84 5.00 872.84 5.00 L 1047.84 5.00 Z';
  const C = { bg: '#080808', ink: '#F4F0E8', stone: '#B5ADA5', graphite: '#5E5850', orange: '#FF6A13', line: '#2e2a26' };
  const FORMATS = {
    story: { w: 1080, h: 1920, label: 'Сторис', nets: 'Instagram · TikTok · Facebook' },
    post: { w: 1080, h: 1350, label: 'Пост', nets: 'Instagram · Facebook · LinkedIn' },
    square: { w: 1080, h: 1080, label: 'Квадрат', nets: 'Telegram · WhatsApp · X' },
    wide: { w: 1200, h: 630, label: 'Ссылка', nets: 'X · LinkedIn · Facebook' },
  };
  const T = {
    en: { 'Поделиться': 'Share', 'Поделиться достижением': 'Share your achievement', 'Сторис': 'Story', 'Пост': 'Post', 'Квадрат': 'Square', 'Ссылка': 'Wide',
      'Сохранить картинку': 'Save image', 'Скопировать ссылку': 'Copy link', 'Ссылка скопирована': 'Link copied', 'Картинка сохранена': 'Image saved',
      'Закрыть': 'Close', 'Неофициальная подготовка': 'Unofficial practice', 'Сохрани картинку и добавь её в пост': 'Save the image, then add it to your post',
      'Размер для соцсети': 'Size for the network' },
    es: { 'Поделиться': 'Compartir', 'Поделиться достижением': 'Comparte tu logro', 'Сторис': 'Historia', 'Пост': 'Post', 'Квадрат': 'Cuadrado', 'Ссылка': 'Ancho',
      'Сохранить картинку': 'Guardar imagen', 'Скопировать ссылку': 'Copiar enlace', 'Ссылка скопирована': 'Enlace copiado', 'Картинка сохранена': 'Imagen guardada',
      'Закрыть': 'Cerrar', 'Неофициальная подготовка': 'Preparación no oficial', 'Сохрани картинку и добавь её в пост': 'Guarda la imagen y añádela a tu publicación',
      'Размер для соцсети': 'Tamaño para la red' },
  };
  const lang = typeof LANG !== 'undefined' ? LANG : 'en';
  if (T[lang] && typeof DICT !== 'undefined') Object.assign(DICT, T[lang]);
  const t = (k, ...a) => (typeof tr === 'function' ? tr(k, ...a) : k);
  // The app hands in its mascot drawing, its toast and its achievement builder (app.js lives in its own closure).
  const host = {};
  const native = () => !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 8 5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>';

  // Link back to the app; utm tags tell which achievement and size brought a visitor (the page ignores them).
  const link = (kind, fmt) => PUBLIC + '?utm_source=share&utm_medium=' + (fmt || 'social') + '&utm_campaign=' + encodeURIComponent(kind || 'achievement');

  // Tensor (the mascot) in its cheering pose, as a stand-alone picture: the app hides the other faces with CSS.
  let mascotImg = null;
  function mascot() {
    if (mascotImg) return mascotImg;
    if (typeof host.mascot !== 'function') return Promise.resolve(null);
    let s = host.mascot('cheer', 240);
    s = s.replace(/<g class="e-(normal|sad|sleep)"[\s\S]*?<\/g>/g, '').replace(/<path class="m-(normal|sad)"[^>]*\/>/g, '').replace(/<text class="zzz"[\s\S]*?<\/text>/, '')
      .replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
    mascotImg = new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); });
    return mascotImg;
  }
  // A picture passed as an SVG string (o.scene, e.g. the built Factory stage) replaces the mascot on the card.
  function svgImg(svg) {
    const s = svg.replace(/^<svg ([^>]*)>/, '<svg xmlns="http://www.w3.org/2000/svg" width="824" height="632" $1><style>text{font-family:Arial,Helvetica,sans-serif}</style>');
    return new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); });
  }
  const fontsReady = () => (document.fonts && document.fonts.load ? Promise.all(['700 80px Inter', '600 40px Inter', '400 30px Inter', '400 30px "DejaVu Sans Mono"'].map(f => document.fonts.load(f).catch(() => {}))) : Promise.resolve());

  // Letter-spaced text without ctx.letterSpacing (not in every Safari).
  function spaced(ctx, s, x, y, sp) { for (const ch of s) { ctx.fillText(ch, x, y); x += ctx.measureText(ch).width + sp; } return x; }
  const spacedW = (ctx, s, sp) => [...s].reduce((w, ch) => w + ctx.measureText(ch).width + sp, 0) - sp;
  function wrap(ctx, s, maxW, maxLines) {
    const words = String(s || '').split(/\s+/).filter(Boolean), lines = [];
    let cur = '';
    for (const w of words) { const nx = cur ? cur + ' ' + w : w; if (ctx.measureText(nx).width <= maxW || !cur) cur = nx; else { lines.push(cur); cur = w; } }
    if (cur) lines.push(cur);
    if (lines.length > maxLines) { lines.length = maxLines; let l = lines[maxLines - 1]; while (l && ctx.measureText(l + '…').width > maxW) l = l.slice(0, -1); lines[maxLines - 1] = l.replace(/\s+$/, '') + '…'; }
    return lines;
  }
  // The ASG mark (master path from the brand kit, never redrawn) with "ACADEMY" beside it.
  function logo(ctx, x, y, h) {
    const s = h / 265;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = C.orange; ctx.fill(new Path2D(ASG_D)); ctx.restore();
    const fs = Math.round(h * 0.46);
    ctx.font = '600 ' + fs + 'px Inter, Arial, sans-serif'; ctx.fillStyle = C.ink; ctx.textBaseline = 'alphabetic';
    const end = spaced(ctx, 'ACADEMY', x + 1047.84 * s + h * 0.32, y + h, fs * 0.2);
    return end;
  }
  const fit = (ctx, s, weight, size, maxW, family) => { let fs = size; do { ctx.font = weight + ' ' + fs + 'px ' + (family || 'Inter, Arial, sans-serif'); if (ctx.measureText(s).width <= maxW) break; fs -= 4; } while (fs > 20); return fs; };

  function draw(cv, o, format, img) {
    const F = FORMATS[format] || FORMATS.story, W = F.w, H = F.h;
    cv.width = W; cv.height = H;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    const wide = W / H > 1.4, p = Math.round((wide ? 0.056 : 0.074) * W), u = Math.min(W, H * 1.05) / 1080;
    // Stories and TikTok cover the top and bottom ~13% with their own buttons: keep the logo and the link out of those zones.
    const pt = format === 'story' ? Math.round(H * 0.11) : p, pb = format === 'story' ? Math.round(H * 0.12) : p;
    // header: logo left, date right
    const lh = Math.round((wide ? 50 : 58) * (wide ? 1 : W / 1080));
    logo(ctx, p, pt, lh);
    const date = new Date().toLocaleDateString(typeof LOCALE !== 'undefined' ? LOCALE : undefined, { day: 'numeric', month: 'short', year: 'numeric' });
    ctx.font = '400 ' + Math.round(26 * (wide ? 1 : W / 1080)) + 'px "DejaVu Sans Mono", monospace'; ctx.fillStyle = C.stone; ctx.textAlign = 'right';
    if (!o.noDate) ctx.fillText(date, W - p, pt + lh);
    ctx.textAlign = 'left';
    // footer: course and link
    const fs = Math.round((wide ? 24 : 30) * (wide ? 1 : W / 1080)), fy = H - pb;
    ctx.fillStyle = C.line; ctx.fillRect(p, fy - fs * 3.2, W - 2 * p, 2);
    ctx.font = '600 ' + fs + 'px Inter, Arial, sans-serif'; ctx.fillStyle = C.ink;
    const course = o.course || '';
    ctx.fillText(wrap(ctx, course, W - 2 * p, 1)[0] || '', p, fy - fs * 1.55);
    const foot = t('Неофициальная подготовка') + ' · ' + PUBLIC.replace(/^https:\/\//, '').replace(/\/$/, '');
    fit(ctx, foot, '400', Math.round(fs * 0.86), W - 2 * p, '"DejaVu Sans Mono", monospace'); ctx.fillStyle = C.stone;
    ctx.fillText(foot, p, fy);
    // the achievement itself fills the middle
    const top = pt + lh, bottom = fy - fs * 3.2;
    const textW = wide ? W * 0.62 - p : W - 2 * p;
    const bigS = String(o.big == null ? '' : o.big);
    let bigFs = fit(ctx, bigS, '700', Math.round((wide ? 190 : format === 'story' ? 330 : format === 'post' ? 270 : 230) * u), textW * 0.8);
    const eyFs = Math.round((wide ? 26 : 34) * u), tiFs = Math.round((wide ? 50 : format === 'story' ? 80 : 68) * (bigS ? 1 : 1.35) * u), suFs = Math.round((wide ? 28 : 38) * u);
    ctx.font = '700 ' + tiFs + 'px Inter, Arial, sans-serif'; const tl = wrap(ctx, o.title, textW, wide ? 2 : 3);
    ctx.font = '400 ' + suFs + 'px Inter, Arial, sans-serif'; const sl = o.sub ? wrap(ctx, o.sub, textW, 2) : [];
    const ar = img && img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 120 / 132, scene = ar > 1;
    if (scene && !wide) bigFs = Math.round(bigFs * (format === 'story' ? 0.8 : 0.62));
    let mh = img && !wide && scene ? Math.round(Math.min((W - 2 * p) / ar, (bottom - top) * (format === 'story' ? 0.56 : format === 'post' ? 0.46 : 0.38))) : img && !wide ? Math.round((format === 'story' ? 330 : format === 'post' ? 240 : 170) * (bigS ? 1 : 1.5) * u) : 0;
    const gap = 0.45;
    let blockH = (mh ? mh + 40 * u : 0) + eyFs * 1.8 + (bigS ? bigFs * 0.95 : 0) + tl.length * tiFs * 1.15 + tiFs * gap + sl.length * suFs * 1.35 + (sl.length ? suFs * 0.6 : 0);
    // A tall picture never pushes the text into the footer: it shrinks to fit the space left.
    const room = bottom - top - 60 * u;
    if (mh && blockH > room) { const cut = Math.min(mh * 0.6, blockH - room); mh -= cut; blockH -= cut; }
    let y = wide ? top + (bottom - top - blockH) / 2 + 10 : top + (bottom - top - blockH) * 0.5;
    if (mh) { ctx.drawImage(img, scene ? p : p - mh * 0.08, y, mh * ar, mh); y += mh + 40 * u; }
    ctx.font = '400 ' + eyFs + 'px "DejaVu Sans Mono", monospace'; ctx.fillStyle = C.orange;
    spaced(ctx, String(o.eyebrow || '').toUpperCase(), p, y + eyFs, eyFs * 0.12); y += eyFs * 1.8;
    if (bigS) {
      ctx.font = '700 ' + bigFs + 'px Inter, Arial, sans-serif'; ctx.fillStyle = C.ink;
      y += bigFs * 0.78; const bw = ctx.measureText(bigS).width; ctx.fillText(bigS, p - bigFs * 0.03, y);
      if (o.unit) { const uf = Math.round(bigFs * 0.22); ctx.font = '600 ' + uf + 'px Inter, Arial, sans-serif'; ctx.fillStyle = C.orange; ctx.fillText(o.unit, p + bw + uf * 0.4, y); }
      y += bigFs * 0.17;
    }
    ctx.font = '700 ' + tiFs + 'px Inter, Arial, sans-serif'; ctx.fillStyle = C.ink;
    tl.forEach(l => { y += tiFs * 1.15; ctx.fillText(l, p, y); }); y += tiFs * gap;
    ctx.font = '400 ' + suFs + 'px Inter, Arial, sans-serif'; ctx.fillStyle = C.stone;
    sl.forEach(l => { y += suFs * 1.35; ctx.fillText(l, p, y); });
    if (wide && img) { let h2 = Math.round((bottom - top) * 0.92); if (h2 * ar > W * 0.42) h2 = W * 0.42 / ar; ctx.drawImage(img, W - p - h2 * ar, top + (bottom - top - h2) / 2 + 6, h2 * ar, h2); }
    // one orange stroke on the left edge, the brand's only accent
    ctx.fillStyle = C.orange; ctx.fillRect(0, 0, Math.max(8, Math.round(W * 0.009)), H);
    return cv;
  }
  const toBlob = cv => new Promise(res => cv.toBlob ? cv.toBlob(b => res(b), 'image/png') : res(null));
  const blobToB64 = b => new Promise(res => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.readAsDataURL(b); });

  // Each network's own share page, for browsers without a share sheet (desktop Firefox, Linux).
  const NETS = [
    ['X', (u, s) => 'https://x.com/intent/post?text=' + encodeURIComponent(s) + '&url=' + encodeURIComponent(u)],
    ['LinkedIn', u => 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(u)],
    ['Facebook', u => 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(u)],
    ['Telegram', (u, s) => 'https://t.me/share/url?url=' + encodeURIComponent(u) + '&text=' + encodeURIComponent(s)],
    ['WhatsApp', (u, s) => 'https://wa.me/?text=' + encodeURIComponent(s + ' ' + u)],
  ];

  let openEl = null;
  function close() { if (!openEl) return; const w = openEl; openEl = null; document.removeEventListener('keydown', onKey, true); w.classList.add('out'); setTimeout(() => w.remove(), 200); }
  function onKey(e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } }
  const say = m => { if (host.toast) host.toast(m); };
  const fx = (k, v) => { if (window.FX) { if (k === 'play') FX.play(v); else FX.haptic(v); } };

  function open(o) {
    if (openEl) close();
    const canNativeShare = native() && window.Capacitor.Plugins && window.Capacitor.Plugins.Share;
    const webShare = !!navigator.share;
    let fmt = 'story';
    try { const f = localStorage.getItem('aiio-share-fmt'); if (FORMATS[f]) fmt = f; } catch (e) {}
    const w = document.createElement('div');
    w.className = 'shr'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-label', t('Поделиться достижением'));
    w.innerHTML = `<div class="shr-in">
      <div class="shr-head"><h3>${t('Поделиться достижением')}</h3><button class="shr-x" type="button" aria-label="${t('Закрыть')}">✕</button></div>
      <div class="shr-pv"><canvas aria-label="${t('Поделиться достижением')}"></canvas></div>
      <div class="shr-fmt" role="radiogroup" aria-label="${t('Размер для соцсети')}">${Object.keys(FORMATS).map(k => `<button type="button" role="radio" data-f="${k}"><b>${t(FORMATS[k].label)}</b><small>${FORMATS[k].nets}</small></button>`).join('')}</div>
      ${canNativeShare || webShare ? `<button class="btn" type="button" data-go>${ICON}${t('Поделиться')}</button>` : `<p class="muted small">${t('Сохрани картинку и добавь её в пост')}</p><div class="shr-nets">${NETS.map(([n]) => `<button type="button" class="btn dark sm" data-net="${n}">${n}</button>`).join('')}</div>`}
      <div class="shr-row"><button class="btn dark sm" type="button" data-save>${t('Сохранить картинку')}</button><button class="btn dark sm" type="button" data-copy>${t('Скопировать ссылку')}</button></div>
    </div>`;
    document.body.appendChild(w); openEl = w;
    document.addEventListener('keydown', onKey, true);
    const cv = w.querySelector('canvas');
    let blob = null, file = null, ready = null;
    const name = () => 'asg-academy-' + (o.kind || 'achievement') + '-' + fmt + '.png';
    const render = () => {
      w.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.f === fmt)));
      const F = FORMATS[fmt]; cv.style.aspectRatio = F.w + ' / ' + F.h;
      blob = file = null;
      ready = Promise.all([fontsReady(), o.scene ? svgImg(o.scene).then(im => im || mascot()) : mascot()]).then(([, img]) => { draw(cv, o, fmt, img); return toBlob(cv); }).then(b => {
        blob = b; try { file = b && typeof File === 'function' ? new File([b], name(), { type: 'image/png' }) : null; } catch (e) { file = null; }
      });
    };
    render();
    const text = () => (o.text || o.title) + ' ' + link(o.kind, fmt);
    const save = () => ready.then(() => { if (!blob) return; const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name(); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); say(t('Картинка сохранена')); });
    const counted = how => { if (typeof AB !== 'undefined' && AB.goal) AB.goal('share'); fx('play', 'coin'); fx('haptic', 'success'); };
    w.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) { if (e.target === w) close(); return; }
      if (b.classList.contains('shr-x')) return close();
      if (b.dataset.f) { fmt = b.dataset.f; try { localStorage.setItem('aiio-share-fmt', fmt); } catch (er) {} fx('play', 'tap'); return render(); }
      if (b.hasAttribute('data-copy')) { try { await navigator.clipboard.writeText(link(o.kind, fmt)); say(t('Ссылка скопирована')); } catch (er) {} return; }
      if (b.hasAttribute('data-save')) return save();
      if (b.dataset.net) { const n = NETS.find(x => x[0] === b.dataset.net); save(); window.open(n[1](link(o.kind, fmt), o.text || o.title), '_blank', 'noopener'); counted(); return; }
      if (b.hasAttribute('data-go')) {
        // The file must be ready before the tap: Safari only opens the share sheet straight from a user gesture.
        if (!file && !canNativeShare) await ready;
        try {
          if (canNativeShare) {
            await ready;
            const P = window.Capacitor.Plugins, FS = P.Filesystem;
            let files;
            if (FS && blob) { const r = await FS.writeFile({ path: name(), data: await blobToB64(blob), directory: 'CACHE' }); files = [r.uri]; }
            // The PNG lives in the app's cache only while the share sheet is open, then it is deleted.
            try { await P.Share.share(Object.assign({ title: o.title, text: o.text || o.title, url: link(o.kind, fmt), dialogTitle: t('Поделиться достижением') }, files ? { files } : {})); }
            finally { if (files) FS.deleteFile({ path: name(), directory: 'CACHE' }).catch(() => {}); }
          } else if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
            // The link goes inside the text: with a file attached, several apps drop a separate url field.
            await navigator.share({ files: [file], title: o.title, text: text() });
          } else {
            await navigator.share({ title: o.title, text: o.text || o.title, url: link(o.kind, fmt) });
          }
          counted(); close();
        } catch (er) { if (er && er.name !== 'AbortError') save(); }
      }
    });
    setTimeout(() => { const g = w.querySelector('[data-go]') || w.querySelector('[data-save]'); if (g) g.focus({ preventScroll: true }); }, 60);
  }

  window.SHARE = { open, draw, icon: ICON, formats: FORMATS, link, attach: h => Object.assign(host, h), now: a => host.now && host.now(a) };
})();
