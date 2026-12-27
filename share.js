// share.js: share an achievement to social networks as a picture with the ASG Academy logo.
// The card is drawn in code on a canvas (works offline, nothing is uploaded), in the size each network expects:
//   story  1080×1920  Instagram/Facebook Stories, TikTok, Reels, Snapchat, WhatsApp Status
//   post   1080×1350  Instagram and Facebook feed, Threads, LinkedIn on a phone
//   square 1080×1080  Telegram, WhatsApp, X, any chat
//   wide   1200×630   X, LinkedIn and Facebook link posts on a computer
// Sharing order: the iOS app's native share sheet (Capacitor Share + Filesystem), then the Web Share API with the image file,
// then a fallback: save the picture and open the network's own share page with the text and link.
// The card names the person's own result ("practice exam", never a certificate): it never claims an official NVIDIA or AMD
// certification and never shows a vendor logo. The picture stays clean: logo, result, course; the link goes in the post text.
//
// API (window.SHARE):
//   SHARE.open(o)   o = { kind, eyebrow, big, unit, title, sub, text }  -> opens the preview sheet
//   SHARE.icon      the share icon as SVG
//   SHARE.draw(canvas, o, format)  draws a card (used by tests and the preview)
//   SHARE.attach({ mascot, toast, now })  set by app.js; SHARE.now('streak:30') opens the card for an achievement
(function () {
  const PUBLIC = 'https://learn.asgcompute.com/';
  const ASG_D = 'M 205.38 0.00 L 0.00 265.00 L 70.85 265.00 L 205.38 91.42 L 339.90 265.00 L 410.75 265.00 Z M 725.50 5.00 L 725.50 61.00 L 506.90 61.00 C 487.90 61.00 479.90 69.00 479.90 83.00 C 479.90 97.00 488.90 105.00 507.90 105.00 L 635.50 105.00 C 694.50 105.00 725.50 133.00 725.50 184.00 C 725.50 235.00 692.50 265.00 633.50 265.00 L 423.90 265.00 L 380.50 209.00 L 633.50 209.00 C 657.50 209.00 669.50 201.00 669.50 185.00 C 669.50 168.00 658.50 161.00 635.50 161.00 L 507.90 161.00 C 452.90 161.00 423.90 133.00 423.90 83.00 C 423.90 34.00 454.90 5.00 506.90 5.00 L 725.50 5.00 Z M 1047.84 5.00 L 1047.84 61.00 L 872.84 61.00 C 821.84 61.00 794.84 89.00 794.84 135.00 C 794.84 181.00 822.84 209.00 872.84 209.00 L 991.84 209.00 L 991.84 160.00 L 893.84 160.00 L 893.84 107.00 L 1047.84 107.00 L 1047.84 265.00 L 872.84 265.00 C 789.84 265.00 738.84 214.00 738.84 135.00 C 738.84 56.00 789.84 5.00 872.84 5.00 L 1047.84 5.00 Z';
  const C = { bg: '#080808', ink: '#F4F0E8', stone: '#B5ADA5', graphite: '#5E5850', orange: '#FF6A13', line: '#2e2a26' };
  const FORMATS = {
    story: { w: 1080, h: 1920, label: 'Сторис', ratio: '9:16' },
    post: { w: 1080, h: 1350, label: 'Пост', ratio: '4:5' },
    square: { w: 1080, h: 1080, label: 'Квадрат', ratio: '1:1' },
    wide: { w: 1200, h: 630, label: 'Ссылка', ratio: '1.91:1' },
  };
  const T = {
    en: { 'Поделиться': 'Share', 'Поделиться достижением': 'Share your achievement', 'Сторис': 'Story', 'Пост': 'Post', 'Квадрат': 'Square', 'Ссылка': 'Wide',
      'Сохранить картинку': 'Save image', 'Скопировать ссылку': 'Copy link', 'Ссылка скопирована': 'Link copied', 'Картинка сохранена': 'Image saved',
      'Закрыть': 'Close', 'Сохрани картинку и добавь её в пост': 'Save the image, then add it to your post',
      'Размер для соцсети': 'Size for the network' },
    pt: {
      "Поделиться": "Compartilhar",
      "Поделиться достижением": "Compartilhe sua conquista",
      "Сторис": "História",
      "Пост": "Postar",
      "Квадрат": "Square",
      "Ссылка": "Wide",
      "Сохранить картинку": "Salvar imagem",
      "Скопировать ссылку": "Copiar link",
      "Ссылка скопирована": "Link copiado",
      "Картинка сохранена": "Imagem salva",
      "Закрыть": "Fechar",
      "Сохрани картинку и добавь её в пост": "Salve a imagem e depois adicione-a ao seu post",
      "Размер для соцсети": "Tamanho da rede"
    },
    ar: {
      "Поделиться": "مشاركة",
      "Поделиться достижением": "شارك إنجازك",
      "Сторис": "القصة",
      "Пост": "المنشور",
      "Квадрат": "المربع",
      "Ссылка": "واسع",
      "Сохранить картинку": "حفظ الصورة",
      "Скопировать ссылку": "نسخ الرابط",
      "Ссылка скопирована": "تم نسخ الرابط",
      "Картинка сохранена": "الصورة محفوظة",
      "Закрыть": "إغلاق",
      "Сохрани картинку и добавь её в пост": "احفظ الصورة، ثم أضفها إلى منشورك",
      "Размер для соцсети": "حجم الشبكة"
    },
    id: {
      "Поделиться": "Bagikan",
      "Поделиться достижением": "Bagikan pencapaian Anda",
      "Сторис": "Cerita",
      "Пост": "Posting",
      "Квадрат": "Persegi",
      "Ссылка": "Lebar",
      "Сохранить картинку": "Simpan gambar",
      "Скопировать ссылку": "Salin tautan",
      "Ссылка скопирована": "Tautan disalin",
      "Картинка сохранена": "Gambar disimpan",
      "Закрыть": "Tutup",
      "Сохрани картинку и добавь её в пост": "Simpan gambarnya, lalu tambahkan ke postingan Anda",
      "Размер для соцсети": "Ukuran untuk jaringan"
    },
    es: { 'Поделиться': 'Compartir', 'Поделиться достижением': 'Comparte tu logro', 'Сторис': 'Historia', 'Пост': 'Post', 'Квадрат': 'Cuadrado', 'Ссылка': 'Ancho',
      'Сохранить картинку': 'Guardar imagen', 'Скопировать ссылку': 'Copiar enlace', 'Ссылка скопирована': 'Enlace copiado', 'Картинка сохранена': 'Imagen guardada',
      'Закрыть': 'Cerrar', 'Сохрани картинку и добавь её в пост': 'Guarda la imagen y añádela a tu publicación',
      'Размер для соцсети': 'Tamaño para la red' },
    vi: { 'Поделиться': 'Chia sẻ', 'Поделиться достижением': 'Chia sẻ thành tích', 'Сторис': 'Story', 'Пост': 'Bài đăng', 'Квадрат': 'Vuông', 'Ссылка': 'Rộng',
      'Сохранить картинку': 'Lưu ảnh', 'Скопировать ссылку': 'Sao chép liên kết', 'Ссылка скопирована': 'Đã sao chép liên kết', 'Картинка сохранена': 'Đã lưu ảnh',
      'Закрыть': 'Đóng', 'Сохрани картинку и добавь её в пост': 'Lưu ảnh rồi thêm vào bài đăng',
      'Размер для соцсети': 'Kích thước cho mạng xã hội' },
  };
  const lang = typeof LANG !== 'undefined' ? LANG : 'en';
  if (T[lang] && typeof DICT !== 'undefined') Object.assign(DICT, T[lang]);
  const t = (k, ...a) => (typeof tr === 'function' ? tr(k, ...a) : k);
  // The app hands in its mascot drawing, its toast and its achievement builder (app.js lives in its own closure).
  const host = {};
  const native = () => !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  const SAVE_I = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>';
  const LINK_I = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>';
  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 8 5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>';

  // Link back to the app; utm tags tell which achievement and size brought a visitor (the page ignores them).
  const link = (kind, fmt) => PUBLIC + '?utm_source=share&utm_medium=' + (fmt || 'social') + '&utm_campaign=' + encodeURIComponent(kind || 'achievement');

  // Tensor (the mascot) in its cheering pose, as a stand-alone picture: the app hides the other faces with CSS.
  let mascotImg = null;
  function mascot() {
    if (mascotImg) return mascotImg;
    if (typeof host.mascot !== 'function') return Promise.resolve(null);
    let s = host.mascot('cheer', 240);
    s = s.replace(/<g class="(f f-(?!cheer)[a-z]+|steam)"[\s\S]*?<\/g>/g, '').replace(/<text class="zzz"[\s\S]*?<\/text>/, '')
      .replace('<circle class="ant ball" cx="60" cy="9.68" r="5.5" fill="#FF6A13"/>', '<circle class="ant ball" cx="60" cy="9.68" r="5.5" fill="#2BE07A"/>').replace('<circle class="ant halo" cx="60" cy="9.68" r="9.4" fill="#FF6A13" opacity=".22"/>', '<circle class="ant halo" cx="60" cy="9.68" r="9.4" fill="#2BE07A" opacity=".3"/>')
      .replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
    // An SVG drawn as an image cannot load the external body file, so the body is inlined as a data: URL first.
    const load = svg => new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
    const body = s.match(/href="(icons\/tensor-body\.webp)"/);
    mascotImg = (body ? fetch(body[1]).then(r => r.ok ? r.blob() : Promise.reject(new Error('body'))).then(b => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = rej; fr.readAsDataURL(b); })).then(d => s.split(body[1]).join(d)).catch(() => s) : Promise.resolve(s)).then(load);
    return mascotImg;
  }
  // A picture passed as an SVG string (o.scene, e.g. the built Factory stage) replaces the mascot on the card.
  // A 3D illustration passed as an image URL (o.art, the Factory stage picture).
  function pngImg(src) {
    return new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
  }
  function svgImg(svg) {
    // Labels inside the scene are for the app; on a card they collide with the building, so they are dropped.
    svg = svg.replace(/<text[\s\S]*?<\/text>/g, '');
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

  const logoW = h => (1047.84 / 265) * h + h * 0.32 + 7 * h * 0.46 * 0.95;
  // Seeded random so the same achievement always gets the same confetti.
  const rng = seed => { let x = 0; for (const c of String(seed)) x = (x * 31 + c.charCodeAt(0)) | 0; x = x || 7; return () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return ((x >>> 0) % 10000) / 10000; }; };
  // Flat confetti (brand colours, no gradients) burst around the hero.
  // Party confetti: soft round dots, rounded paper strips and curly streamers in a few friendly colours around the accent.
  // Calm, premium celebration: two thin orbit rings and a few four-point sparkles and dots on them (no random squiggles).
  function sparkle(ctx, x, y, r) { ctx.beginPath(); ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r); ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r); ctx.fill(); }
  function orbit(ctx, cx, cy, R, seed, box, accent) {
    const r = rng(seed);
    ctx.save();
    [1.32, 1.62].forEach((k, i) => { ctx.strokeStyle = i ? 'rgba(255,255,255,.06)' : hexA(accent, 0.22); ctx.lineWidth = Math.max(1.5, R * 0.008); ctx.setLineDash(i ? [R * 0.02, R * 0.05] : []); ctx.beginPath(); ctx.arc(cx, cy, R * k, 0, Math.PI * 2); ctx.stroke(); });
    ctx.setLineDash([]);
    const n = 16;
    for (let i = 0; i < n; i++) {
      const k = i % 2 ? 1.62 : 1.32, a = (i / n) * Math.PI * 2 + r() * 0.35 - 0.6, x = cx + Math.cos(a) * R * k, y = cy + Math.sin(a) * R * k;
      if (x < box[0] || x > box[2] || y < box[1] || y > box[3]) continue;
      const big = r() < 0.35, col = r() < 0.6 ? accent : '#F4F0E8';
      ctx.fillStyle = col; ctx.globalAlpha = big ? 1 : 0.7;
      if (big) { ctx.shadowColor = hexA(col, 0.8); ctx.shadowBlur = R * 0.08; sparkle(ctx, x, y, R * (0.05 + r() * 0.03)); ctx.shadowBlur = 0; }
      else { ctx.beginPath(); ctx.arc(x, y, R * (0.012 + r() * 0.012), 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.restore();
  }
  const hexA = (h, a) => { const n = parseInt(h.slice(1), 16); return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; };
  function confetti(ctx, cx, cy, R, n, seed, box, accent) {
    const r = rng(seed), cols = [accent, accent, accent, '#F4F0E8', '#FFC800', '#FF8A45', '#5EC8FF', '#B78CFF', '#3DDC97'];
    for (let i = 0; i < n; i++) {
      const a = r() * Math.PI * 2, d = R * (1.15 + Math.pow(r(), 0.8) * 0.95), x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.88;
      if (x < box[0] || x > box[2] || y < box[1] || y > box[3]) { r(); r(); r(); continue; }
      const sz = R * (0.028 + r() * 0.04), k = r(), col = cols[Math.floor(r() * cols.length)];
      ctx.save(); ctx.translate(x, y); ctx.rotate(r() * Math.PI * 2); ctx.globalAlpha = 0.75 + r() * 0.25;
      ctx.fillStyle = col; ctx.strokeStyle = col;
      if (k < 0.34) { ctx.beginPath(); ctx.arc(0, 0, sz * 0.55, 0, Math.PI * 2); ctx.fill(); }
      else if (k < 0.66) { ctx.beginPath(); (ctx.roundRect ? ctx.roundRect(-sz, -sz * 0.32, sz * 2, sz * 0.64, sz * 0.3) : ctx.rect(-sz, -sz * 0.32, sz * 2, sz * 0.64)); ctx.fill(); }
      else { ctx.lineWidth = sz * 0.42; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-sz * 1.4, 0); ctx.bezierCurveTo(-sz * 0.7, -sz * 1.1, sz * 0.1, sz * 1.1, sz * 0.8, 0); ctx.quadraticCurveTo(sz * 1.2, -sz * 0.6, sz * 1.5, -sz * 0.2); ctx.stroke(); }
      ctx.restore();
    }
  }
  // Each kind of achievement has its own accent, so a feed of cards is not all orange.
  const ACCENT = { streak: '#FFB020', exam: '#3DDC97', level: '#5EC8FF', unit: '#B78CFF', badge: '#FFC800', path: '#3DDC97', lesson: '#5EC8FF', fac: '#FF6A13' };
  const accentOf = o => ACCENT[o.kind] || C.orange;
  const STAR = 'm12 2.5 2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.2l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z';
  // The medal: a progress ring with the number (or a star) inside.
  function medal(ctx, cx, cy, R, o) {
    const lw = R * 0.11, f = Math.max(0, Math.min(1, o.ring == null ? 1 : o.ring));
    const ac = accentOf(o);
    const disc = ctx.createRadialGradient(cx, cy - R * 0.3, R * 0.1, cx, cy, R);
    disc.addColorStop(0, '#1d1b18'); disc.addColorStop(1, '#0e0d0c');
    ctx.save(); ctx.shadowColor = hexA(ac, 0.35); ctx.shadowBlur = R * 0.35;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fillStyle = disc; ctx.fill(); ctx.restore();
    ctx.lineWidth = lw; ctx.strokeStyle = C.line; ctx.beginPath(); ctx.arc(cx, cy, R - lw / 2, 0, Math.PI * 2); ctx.stroke();
    ctx.save(); ctx.shadowColor = hexA(ac, 0.7); ctx.shadowBlur = lw * 1.2;
    ctx.strokeStyle = ac; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, R - lw / 2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0.001, f)); ctx.stroke(); ctx.restore(); ctx.lineCap = 'butt';
    // tick marks on the inner edge
    ctx.strokeStyle = '#2a2622'; ctx.lineWidth = Math.max(2, R * 0.012);
    for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, r1 = R - lw * 1.55, r2 = r1 - (i % 5 ? R * 0.03 : R * 0.06); ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2); ctx.stroke(); }
    const bigS = String(o.big == null ? '' : o.big);
    ctx.textAlign = 'center';
    if (bigS) {
      const fs = fit(ctx, bigS, '700', Math.round(R * (bigS.length > 2 ? 0.78 : 0.95)), R * 1.35);
      ctx.font = '700 ' + fs + 'px Inter, Arial, sans-serif'; ctx.fillStyle = C.ink; ctx.fillText(bigS, cx, cy + fs * (o.unit ? 0.24 : 0.36));
      if (o.unit) { const u = String(o.unit).toUpperCase(), uf = Math.round(R * 0.15); ctx.font = '600 ' + uf + 'px Inter, Arial, sans-serif'; let ufs = uf; while (ufs > 12 && spacedW(ctx, u, ufs * 0.16) > R * 1.2) { ufs -= 2; ctx.font = '600 ' + ufs + 'px Inter, Arial, sans-serif'; } ctx.fillStyle = ac; ctx.textAlign = 'left'; const uw = spacedW(ctx, u, ufs * 0.16); spaced(ctx, u, cx - uw / 2, cy + fs * 0.24 + ufs * 1.7, ufs * 0.16); ctx.textAlign = 'center'; }
    } else {
      const s = R * 0.05; ctx.save(); ctx.translate(cx - 12 * s, cy - 12.5 * s); ctx.scale(s, s); ctx.fillStyle = accentOf(o); ctx.fill(new Path2D(STAR)); ctx.restore();
    }
    ctx.textAlign = 'left';
  }
  function centered(ctx, lines, cx, y, lh) { ctx.textAlign = 'center'; lines.forEach(l => { y += lh; ctx.fillText(l, cx, y); }); ctx.textAlign = 'left'; return y; }

  // Chip and footer labels on the card are English, like the Design reference cards.
  const t2 = k => k;
  // Dark ASG background: charcoal gradient, an orange glow behind the picture and a faint grid.
  function cardBackground(ctx, W, H, fac) {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#161616'); g.addColorStop(0.55, fac ? '#141414' : '#111317'); g.addColorStop(1, fac ? '#101012' : '#0c0d10');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const wide = W / H > 1.4, gx = wide ? W * 0.8 : W * 0.5, gy = wide ? H * 0.5 : H * 0.4, R = Math.max(W, H) * 0.55;
    const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, R);
    glow.addColorStop(0, 'rgba(255,106,19,.22)'); glow.addColorStop(1, 'rgba(255,106,19,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
    const step = Math.round(48 * (wide ? H / 630 : W / 1080));
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.032)'; ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += step) { ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); ctx.stroke(); }
    for (let y = 0; y <= H; y += step) { ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); ctx.stroke(); }
    ctx.restore();
    const m = Math.round(22 * (wide ? H / 630 : W / 1080));
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 2; ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(m, m, W - 2 * m, H - 2 * m, m * 1.2); else ctx.rect(m, m, W - 2 * m, H - 2 * m);
    ctx.stroke(); ctx.restore();
    // Orange accent line along the bottom edge.
    const bl = ctx.createLinearGradient(0, 0, W, 0);
    bl.addColorStop(0, '#FF6A13'); bl.addColorStop(0.4, '#FF8A3D'); bl.addColorStop(1, 'rgba(255,106,19,0)');
    ctx.fillStyle = bl; ctx.fillRect(0, H - Math.max(4, Math.round(H * 0.005)), W, Math.max(4, Math.round(H * 0.005)));
  }
  function chip(ctx, label, right, cy, fs) {
    ctx.save(); ctx.font = '600 ' + fs + 'px Inter, Arial, sans-serif';
    const up = label.toUpperCase(), tw = spacedW(ctx, up, fs * 0.14), padx = fs * 1.1, h = fs * 2.3, dot = fs * 0.28;
    const w = tw + padx * 2 + dot * 2 + fs * 0.6, x = right - w, y = cy - h / 2;
    ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, h / 2); else ctx.rect(x, y, w, h);
    ctx.fillStyle = 'rgba(255,106,19,.10)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,106,19,.45)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = C.orange; ctx.beginPath(); ctx.arc(x + padx + dot, cy, dot, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FF8A3D'; ctx.textBaseline = 'middle';
    spaced(ctx, up, x + padx + dot * 2 + fs * 0.6, cy, fs * 0.14);
    ctx.restore(); ctx.textBaseline = 'alphabetic';
  }
  // Soft edges for a 3D illustration, so its dark backdrop melts into the card.
  function faded(img, sw, sh) {
    const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(sw)); c.height = Math.max(1, Math.round(sh));
    const x = c.getContext('2d');
    x.drawImage(img, 0, 0, c.width, c.height);
    x.globalCompositeOperation = 'destination-in';
    const g = x.createRadialGradient(c.width * 0.52, c.height * 0.5, 0, c.width * 0.52, c.height * 0.5, Math.max(c.width, c.height) * 0.62);
    g.addColorStop(0, '#000'); g.addColorStop(0.55, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.save(); x.translate(0, 0); x.scale(1, c.height / c.width * (c.width / c.height)); x.restore();
    x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
    return c;
  }
  function draw(cv, o, format, img) {
    const F = FORMATS[format] || FORMATS.story, W = F.w, H = F.h;
    cv.width = W; cv.height = H;
    const ctx = cv.getContext('2d');
    ctx.textBaseline = 'alphabetic';
    const fac = o.kind === 'fac';
    cardBackground(ctx, W, H, fac);
    const wide = W / H > 1.4, s = wide ? H / 630 : W / 1080, p = Math.round((wide ? 64 : 80) * s);
    const ar = img && img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 120 / 132, scene = ar > 1 || (o.kind === 'fac' && !!o.art && !!img);
    // Stories and TikTok cover the top and bottom with their own buttons: keep the logo and the link out of those zones.
    const pt = format === 'story' ? Math.round(H * 0.1) : p, pb = format === 'story' ? Math.round(H * 0.11) : p;
    const cx = W / 2;
    // ── logo, large and centred (the brand is on every card) ──
    const lh = Math.round((wide ? 54 : format === 'story' ? 80 : 66) * s);
    if (wide) logo(ctx, p, pt, lh); else logo(ctx, cx - logoW(lh) / 2, pt, lh);
    // Factory cards carry the "AI Factory build" chip at the top right, as on the Design reference card.
    if (fac && wide) chip(ctx, t2('AI Factory build'), W - p, pt + lh / 2, Math.round(22 * s));
    // ── footer: only the course, small and quiet (no site address or call to action on the picture; the link goes in the post text) ──
    const ff = Math.round((wide ? 22 : format === 'story' ? 30 : 26) * s);
    const course = String(o.course || '').toUpperCase();
    ctx.font = '400 ' + ff + 'px "DejaVu Sans Mono", monospace';
    let cfs = ff; while (cfs > 14 && spacedW(ctx, course, cfs * 0.1) > W - 2 * p) { cfs -= 1; ctx.font = '400 ' + cfs + 'px "DejaVu Sans Mono", monospace'; }
    ctx.fillStyle = C.stone; const cw = spacedW(ctx, course, cfs * 0.1); spaced(ctx, course, wide ? p : cx - cw / 2, H - pb, cfs * 0.1);
    const top = pt + lh + (wide ? 20 : 50) * s, bottom = H - pb - ff * (wide ? 2.2 : 3);
    // ── text block sizes ──
    const textW = wide ? W * 0.5 - p : W - 2 * p;
    const eyFs = Math.round((wide ? 22 : 28) * s); let tiFs = Math.round((wide ? 52 : format === 'story' ? 84 : format === 'post' ? 74 : 66) * s); const suFs = Math.round((wide ? 26 : format === 'story' ? 42 : 36) * s);
    // Long titles shrink (down to 60%) until they fit their lines, so nothing is cut or overflows.
    const maxL = wide ? 2 : format === 'story' ? 3 : 2;
    let tl; for (let k = 0; k < 12; k++) { ctx.font = '700 ' + tiFs + 'px Inter, Arial, sans-serif'; tl = wrap(ctx, o.title, textW, 99); if (tl.length <= maxL || k === 11) break; tiFs = Math.round(tiFs * 0.94); }
    if (tl.length > maxL) tl = wrap(ctx, o.title, textW, maxL);
    ctx.font = '400 ' + suFs + 'px Inter, Arial, sans-serif'; const sl = o.sub ? wrap(ctx, o.sub, textW, 2) : [];
    const textH = eyFs * 2.9 + tl.length * tiFs * 1.12 + (sl.length ? suFs * 0.7 + sl.length * suFs * 1.35 : 0);
    // ── hero: the medal (or the Factory picture) with confetti and Tensor cheering beside it ──
    let heroH = wide ? bottom - top : Math.max(160 * s, bottom - top - textH - 50 * s);
    let hx, hy, R;
    if (wide) { R = Math.min(heroH * 0.42, W * 0.17); hx = W - p - R * 1.35; hy = top + heroH / 2; }
    else { R = Math.min(heroH * 0.40, W * 0.3); hx = cx; hy = top + heroH / 2; }
    // Confetti stays inside the hero area, never over the logo or the text.
    const cbox = wide ? [W * 0.56, top - 10 * s, W - 24 * s, bottom] : [24 * s, top - 10 * s, W - 24 * s, top + heroH + 10 * s];
    if (scene && img) {
      let sw = wide ? W * 0.46 : W - 2 * p, sh = sw / ar; if (sh > heroH) { sh = heroH; sw = sh * ar; }
      const sx = wide ? W - p - sw : cx - sw / 2, sy = hy - sh / 2;
      
      if (o.art) ctx.drawImage(faded(img, sw, sh), sx, sy, sw, sh); else ctx.drawImage(img, sx, sy, sw, sh);
      if (o.big) { // GPU count badge on the picture
        const bf = Math.round((wide ? 40 : 56) * s), label = o.big + ' ' + (o.unit || ''); ctx.font = '700 ' + bf + 'px Inter, Arial, sans-serif';
        const bw = ctx.measureText(label).width + bf * 1.1, bh = bf * 1.6, bx = sx + sw - bw, by = sy + sh - bh;
        ctx.fillStyle = C.orange; ctx.beginPath(); (ctx.roundRect ? ctx.roundRect(bx, by, bw, bh, bh / 2) : ctx.rect(bx, by, bw, bh)); ctx.fill();
        ctx.fillStyle = C.bg; ctx.textAlign = 'center'; ctx.fillText(label, bx + bw / 2, by + bh / 2 + bf * 0.36); ctx.textAlign = 'left';
      }
    } else {
      orbit(ctx, hx, hy, R, o.kind + o.title, cbox, accentOf(o));
      medal(ctx, hx, hy, R, o);
      if (img) { const mh = R * 0.62, mw = mh * ar; ctx.drawImage(img, hx + R * 0.72, hy + R * 0.98 - mh, mw, mh); }
    }
    // ── text: eyebrow, motivating headline, sub ──
    const ey = String(o.eyebrow || '').toUpperCase();
    // The eyebrow is a small outlined pill in the achievement's colour.
    const pill = (x0, yTop, center) => {
      ctx.font = '600 ' + eyFs + 'px Inter, Arial, sans-serif';
      const tw = spacedW(ctx, ey, eyFs * 0.14), h = eyFs * 2.1, w = tw + eyFs * 2, x = center ? x0 - w / 2 : x0;
      ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, yTop, w, h, h / 2); else ctx.rect(x, yTop, w, h);
      ctx.fillStyle = hexA(accentOf(o), 0.12); ctx.fill(); ctx.strokeStyle = hexA(accentOf(o), 0.5); ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = accentOf(o); spaced(ctx, ey, x + eyFs, yTop + h / 2 + eyFs * 0.36, eyFs * 0.14);
      return h;
    };
    let y;
    if (wide) {
      y = top + (bottom - top - textH) / 2;
      y += pill(p, y, false) + eyFs * 0.8;
      ctx.font = '700 ' + tiFs + 'px Inter, Arial, sans-serif'; ctx.fillStyle = C.ink; tl.forEach(l => { y += tiFs * 1.12; ctx.fillText(l, p, y); });
      if (sl.length) { y += suFs * 0.7; ctx.font = '400 ' + suFs + 'px Inter, Arial, sans-serif'; ctx.fillStyle = C.stone; sl.forEach(l => { y += suFs * 1.35; ctx.fillText(l, p, y); }); }
    } else {
      y = top + heroH + 30 * s + Math.max(0, (bottom - top - heroH - 30 * s - textH) / 2);
      y += pill(cx, y, true) + eyFs * 0.8;
      ctx.font = '700 ' + tiFs + 'px Inter, Arial, sans-serif'; ctx.fillStyle = C.ink; y = centered(ctx, tl, cx, y, tiFs * 1.12);
      if (sl.length) { y += suFs * 0.7; ctx.font = '400 ' + suFs + 'px Inter, Arial, sans-serif'; ctx.fillStyle = C.stone; centered(ctx, sl, cx, y, suFs * 1.35); }
    }
    if (false) { const date = new Date().toLocaleDateString(typeof LOCALE !== 'undefined' ? LOCALE : undefined, { day: 'numeric', month: 'short', year: 'numeric' }); ctx.font = '400 ' + Math.round(22 * s) + 'px "DejaVu Sans Mono", monospace'; ctx.fillStyle = C.stone; ctx.textAlign = 'right'; ctx.fillText(date, W - p, pt + lh); ctx.textAlign = 'left'; }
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
  function close() { if (!openEl) return; const w = openEl; openEl = null; if (w._off) w._off(); document.removeEventListener('keydown', onKey, true); w.classList.add('out'); setTimeout(() => w.remove(), 200); }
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
      <div class="shr-fmt" role="radiogroup" aria-label="${t('Размер для соцсети')}">${Object.keys(FORMATS).map(k => `<button type="button" role="radio" data-f="${k}"><i class="shr-ratio shr-r-${k}" aria-hidden="true"></i><b>${t(FORMATS[k].label)}</b><small>${FORMATS[k].ratio}</small></button>`).join('')}</div>
      ${canNativeShare || webShare ? `<button class="btn" type="button" data-go>${ICON}${t('Поделиться')}</button>` : `<p class="muted small">${t('Сохрани картинку и добавь её в пост')}</p><div class="shr-nets">${NETS.map(([n]) => `<button type="button" class="shr-sec" data-net="${n}">${n}</button>`).join('')}</div>`}
      <div class="shr-row"><button class="shr-sec" type="button" data-save>${SAVE_I}<span>${t('Сохранить картинку')}</span></button><button class="shr-sec" type="button" data-copy>${LINK_I}<span>${t('Скопировать ссылку')}</span></button></div>
    </div>`;
    document.body.appendChild(w); openEl = w;
    document.addEventListener('keydown', onKey, true);
    const cv = w.querySelector('canvas');
    let blob = null, file = null, ready = null;
    const name = () => 'asg-academy-' + (o.kind || 'achievement') + '-' + fmt + '.png';
    // The preview is sized in pixels from its box: CSS max-height on a canvas is not honoured the same way in every
    // WebView (in the iOS app the canvas grew to its full 1080 px width and covered the buttons).
    const pv = w.querySelector('.shr-pv');
    const fitPreview = () => {
      const F = FORMATS[fmt], bw = pv.clientWidth, bh = pv.clientHeight;
      if (!bw || !bh) return;
      let cw = bw, ch = bw * F.h / F.w; if (ch > bh) { ch = bh; cw = bh * F.w / F.h; }
      cv.style.width = Math.floor(cw) + 'px'; cv.style.height = Math.floor(ch) + 'px';
    };
    const onResize = () => fitPreview();
    window.addEventListener('resize', onResize); w._off = () => window.removeEventListener('resize', onResize);
    const render = () => {
      w.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.f === fmt)));
      fitPreview();
      blob = file = null;
      ready = Promise.all([fontsReady(), o.art ? pngImg(o.art).then(im => im || (o.scene ? svgImg(o.scene).then(x => x || mascot()) : mascot())) : o.scene ? svgImg(o.scene).then(im => im || mascot()) : mascot()]).then(([, img]) => { draw(cv, o, fmt, img); return toBlob(cv); }).then(b => {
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
