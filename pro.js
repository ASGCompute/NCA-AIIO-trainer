// AIIO Path Pro: paywall, Stripe Checkout and license key. Self-contained, so the app shell only calls
//   PRO.has(feature)        -> may the user use this now? (always true while ENFORCE is false)
//   PRO.open(feature)       -> show the plans screen
//   PRO.profileCard()       -> HTML for the Profile screen ('' until billing is configured)
// The billing service is in billing/ (see billing/README.md). Nothing here changes the app until API is set.
// Sends pending A/B counters before the page leaves for Stripe (ab.js loads after this file).
const AB_FLUSH = () => (typeof AB !== 'undefined' ? Promise.race([AB.flush(), new Promise(r => setTimeout(r, 800))]) : Promise.resolve());
const PRO = (() => {
  const BRAND = 'ASG Academy';
  const SERVER = 'https://asg-aiio-billing.fly.dev';
  // Stripe is in test mode for now. Until LIVE is true the Pro screen shows only on devices opened once with ?pro_test=1
  // (?pro_test=0 hides it again), so regular users see no change.
  const LIVE = false;
  const ENFORCE = false;     // gates apply only when true (turn on together with LIVE)
  // In the iOS app consumer purchases must go through Apple (App Review 3.1.1): there we show no prices or checkout,
  // only the license key field, which team seats bought by a company may use (3.1.3(c)).
  const NATIVE = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  const API = (() => {
    try {
      const q = new URLSearchParams(location.search).get('pro_test');
      if (q === '1') localStorage.setItem('aiio-pro-test', '1');
      if (q === '0') localStorage.removeItem('aiio-pro-test');
      return LIVE || localStorage.getItem('aiio-pro-test') === '1' ? SERVER : '';
    } catch (e) { return LIVE ? SERVER : ''; }
  })();
  const FREE = new Set(['content', 'quiz', 'lesson']);
  const GRACE = 7 * 86400e3; // works offline this long after the last successful check
  const RECHECK = 12 * 3600e3;
  const KEY = 'aiio-pro';
  const L = typeof LANG === 'string' ? LANG : 'en';
  const T = {
    title: { en: BRAND + ' Pro', ru: BRAND + ' Pro', es: BRAND + ' Pro' },
    sub: { en: 'Everything you need to pass, for less than a retake.', ru: 'Всё, чтобы сдать с первого раза. Дешевле пересдачи.', es: 'Todo para aprobar a la primera, por menos que repetir el examen.' },
    f1: { en: 'Unlimited hearts', ru: 'Безлимитные сердца', es: 'Corazones ilimitados' },
    f2: { en: 'Full mock exams with domain breakdown', ru: 'Полные пробные экзамены с разбором по разделам', es: 'Exámenes de prueba completos con desglose por dominio' },
    f3: { en: 'All courses: NVIDIA, AMD, data center build', ru: 'Все курсы: NVIDIA, AMD, строительство ЦОД', es: 'Todos los cursos: NVIDIA, AMD, construcción de centros de datos' },
    f4: { en: 'Progress sync and your own AI tutor (MCP)', ru: 'Синхронизация прогресса и свой ИИ-репетитор (MCP)', es: 'Sincronización y tu propio tutor de IA (MCP)' },
    monthly: { en: 'Monthly', ru: 'Месяц', es: 'Mensual' },
    pass90: { en: 'Exam Pass · 90 days', ru: 'Exam Pass · 90 дней', es: 'Exam Pass · 90 días' },
    lifetime: { en: 'Lifetime', ru: 'Навсегда', es: 'De por vida' },
    per_month: { en: '/ month', ru: '/ мес', es: '/ mes' },
    once: { en: 'one payment', ru: 'один платёж', es: 'un pago' },
    best: { en: 'Best for one exam', ru: 'Лучше для одного экзамена', es: 'Ideal para un examen' },
    buy: { en: 'Continue to payment', ru: 'Перейти к оплате', es: 'Ir al pago' },
    have_key: { en: 'I have a license key', ru: 'У меня есть ключ', es: 'Tengo una clave' },
    key_ph: { en: 'Paste your license key', ru: 'Вставь ключ лицензии', es: 'Pega tu clave de licencia' },
    apply: { en: 'Activate', ru: 'Активировать', es: 'Activar' },
    later: { en: 'Not now', ru: 'Не сейчас', es: 'Ahora no' },
    active: { en: 'Pro is active', ru: 'Pro активен', es: 'Pro activo' },
    until: { en: 'until', ru: 'до', es: 'hasta' },
    forever: { en: 'forever', ru: 'навсегда', es: 'para siempre' },
    agree: { en: 'By paying you agree to the', ru: 'Оплачивая, вы соглашаетесь с', es: 'Al pagar aceptas los' },
    terms: { en: 'Terms', ru: 'условиями', es: 'Términos' },
    privacy: { en: 'Privacy', ru: 'Конфиденциальность', es: 'Privacidad' },
    refunds: { en: 'Refunds', ru: 'Возвраты', es: 'Reembolsos' },
    manage: { en: 'Manage subscription', ru: 'Управлять подпиской', es: 'Gestionar suscripción' },
    copy: { en: 'Copy license key', ru: 'Скопировать ключ', es: 'Copiar clave' },
    copied: { en: 'Key copied. Keep it to restore Pro on another device.', ru: 'Ключ скопирован. Сохрани его, чтобы включить Pro на другом устройстве.', es: 'Clave copiada. Guárdala para activar Pro en otro dispositivo.' },
    thanks: { en: 'Thank you! Pro is on.', ru: 'Спасибо! Pro включён.', es: '¡Gracias! Pro activado.' },
    wait: { en: 'Confirming payment…', ru: 'Подтверждаем оплату…', es: 'Confirmando el pago…' },
    fail: { en: 'Could not reach the payment server. Try again in a minute.', ru: 'Не удалось связаться с сервером оплаты. Попробуй через минуту.', es: 'No se pudo contactar con el servidor de pago. Inténtalo en un minuto.' },
    bad_key: { en: 'This key is not valid or has expired.', ru: 'Ключ неверный или истёк.', es: 'La clave no es válida o ha caducado.' },
    locked: { en: 'This is part of Pro', ru: 'Это часть Pro', es: 'Esto es parte de Pro' },
    secure: { en: 'Secure payment by Stripe. Cancel any time.', ru: 'Безопасная оплата через Stripe. Отменить можно в любой момент.', es: 'Pago seguro con Stripe. Cancela cuando quieras.' },
    team: { en: 'Team', ru: 'Команда', es: 'Equipo' },
    team_note: { en: 'For companies: keys for employees, pay by card or invoice', ru: 'Для компаний: ключи сотрудникам, оплата картой или по счёту', es: 'Para empresas: claves para empleados, pago con tarjeta o factura' },
    per_seat: { en: '/ seat / year', ru: '/ место в год', es: '/ plaza / año' },
    seats: { en: 'Seats', ru: 'Мест', es: 'Plazas' },
    team_admin: { en: 'Your team', ru: 'Твоя команда', es: 'Tu equipo' },
    used: { en: 'Seats in use: {0} of {1}', ru: 'Занято мест: {0} из {1}', es: 'Plazas en uso: {0} de {1}' },
    name_ph: { en: 'Employee name', ru: 'Имя сотрудника', es: 'Nombre del empleado' },
    issue: { en: 'Create key', ru: 'Выдать ключ', es: 'Crear clave' },
    revoke: { en: 'Revoke', ru: 'Отозвать', es: 'Revocar' },
    member_key: { en: 'Send this key to {0}. They paste it under “I have a license key”.', ru: 'Отправь этот ключ: {0}. Сотрудник вставит его в «У меня есть ключ».', es: 'Envía esta clave a {0}. La pegará en «Tengo una clave».' },
    full: { en: 'All seats are in use. Add seats in “Manage subscription” or revoke a key.', ru: 'Все места заняты. Добавь места в «Управлять подпиской» или отзови ключ.', es: 'Todas las plazas están en uso. Añade plazas o revoca una clave.' },
    teams: { en: 'Training a team? Write to us for seats and invoices.', ru: 'Обучаешь команду? Напиши нам: места и оплата по счёту.', es: '¿Formas a un equipo? Escríbenos: licencias y factura.' },
  };
  const CSS = `#pro-sheet{position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.72);display:grid;align-items:end;justify-items:center;padding:12px;padding-bottom:calc(12px + env(safe-area-inset-bottom))}
#pro-sheet .pro-card{width:min(480px,100%);max-height:92vh;overflow:auto;background:var(--surface,#121212);border:1px solid var(--line-2,#3d3d3d);border-radius:20px;padding:20px;display:grid;gap:12px}
.pro-legal a{color:inherit;text-decoration:underline}
#pro-sheet h2{margin:0}#pro-sheet p{margin:0}.pro-lock{color:var(--gold,#ffc800);font-weight:700}
.pro-feats{margin:0;padding:0;list-style:none;display:grid;gap:6px}.pro-feats li::before{content:"✓ ";color:var(--green,#FF6A13);font-weight:800}
.pro-plans{display:grid;gap:8px}.pro-plan{display:grid;grid-template-columns:1fr auto;align-items:center;gap:2px 10px;text-align:left;background:var(--surface-2,#1b1b1b);color:inherit;border:2px solid var(--line,#2c2c2c);border-radius:14px;padding:12px 14px;font:inherit;cursor:pointer}
.pro-plan.on{border-color:var(--green,#FF6A13)}.pro-price{grid-row:1/3;grid-column:2;font-weight:800;text-align:right}.pro-price small{display:block;font-weight:500;color:var(--muted,#9a9a9a)}
.pro-seats{display:flex;align-items:center;justify-content:space-between;gap:10px;font-weight:700}.pro-seats input,.pro-row2 input{width:96px;padding:10px;border-radius:10px;border:1px solid var(--line-2,#3d3d3d);background:var(--bg,#050505);color:inherit;font:inherit}
.pro-team{display:grid;gap:8px;border-top:1px solid var(--line,#2c2c2c);padding-top:12px}.pro-team h3{margin:0}.pro-row2{display:flex;gap:8px}.pro-row2 input{flex:1;width:auto}.pro-newkey textarea{width:100%;box-sizing:border-box;border-radius:10px;background:var(--bg,#050505);color:inherit;border:1px solid var(--green,#FF6A13);font:12px ui-monospace,monospace;padding:8px}
.pro-members{list-style:none;margin:0;padding:0;display:grid;gap:6px}.pro-members li{display:flex;justify-content:space-between;align-items:center;gap:8px}
.pro-best{font-size:.75rem;color:var(--green,#FF6A13);font-weight:700}.pro-key summary{cursor:pointer;color:var(--muted,#9a9a9a)}.pro-key-in,.pro-key input{width:100%;box-sizing:border-box;margin:8px 0;padding:10px;border-radius:10px;border:1px solid var(--line-2,#3d3d3d);background:var(--bg,#050505);color:inherit;font:inherit}`;
  (function () { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); })();
  const t = k => (T[k] && (T[k][L] || T[k].en)) || k;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const store = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  let st = load();
  let plans = null;
  let host = {}; // set by app.js: { toast, refresh }

  const active = () => !!(st.token && st.pro && (!st.until || st.until * 1000 > Date.now()) && Date.now() - (st.checked || 0) < GRACE);
  const has = feature => !ENFORCE || FREE.has(feature) || active();

  async function api(path, opts) {
    const r = await fetch(API + path, opts);
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(j.error || r.status), { code: j.error, status: r.status });
    return j;
  }
  async function check(token) {
    const j = await api(`/entitlement?feature=mock_exam&course=${encodeURIComponent(localStorage.getItem('aiio-course') || 'aiio')}`, { headers: { authorization: 'Bearer ' + token } });
    st = Object.assign({}, st.token === token ? st : {}, { token, pro: !!j.ok, plan: j.ok ? j.plan : 'free', role: j.role || null, until: j.until || null, checked: Date.now(), reason: j.reason || null });
    store(st);
    return st.pro;
  }
  const money = (a, c) => { try { return new Intl.NumberFormat(typeof LOCALE === 'string' ? LOCALE : 'en-US', { style: 'currency', currency: c.toUpperCase() }).format(a / 100); } catch (e) { return (a / 100).toFixed(2) + ' ' + c.toUpperCase(); } };

  function close() { const o = document.getElementById('pro-sheet'); if (o) o.remove(); }
  function sheet(html) {
    close();
    const o = document.createElement('div');
    o.id = 'pro-sheet'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', t('title'));
    o.innerHTML = `<div class="pro-card">${html}</div>`;
    o.addEventListener('click', e => { if (e.target === o || e.target.closest('[data-pro-close]')) close(); });
    document.body.appendChild(o);
    const f = o.querySelector('button, input'); if (f) f.focus();
    return o;
  }
  const note = msg => { const n = document.querySelector('#pro-sheet .pro-note'); if (n) n.textContent = msg; else if (host.toast) host.toast(msg); };

  const goal = g => { try { if (typeof AB !== 'undefined') AB.goal(g); } catch (e) {} };
  async function open(feature) {
    if (!API) return;
    if (active()) return openActive();
    if (NATIVE) return openKeyOnly();
    goal('paywall');
    const o = sheet(`<h2>${t('title')}</h2>${feature && !FREE.has(feature) ? `<p class="pro-lock">${t('locked')}</p>` : ''}<p class="muted">${t('sub')}</p>
      <ul class="pro-feats">${['f1', 'f2', 'f3', 'f4'].map(k => `<li>${t(k)}</li>`).join('')}</ul>
      <div class="pro-plans" role="radiogroup">${t('wait')}</div>
      <button class="btn" data-pro-buy disabled>${t('buy')}</button>
      <p class="pro-note muted small" aria-live="polite"></p>
      <details class="pro-key"><summary>${t('have_key')}</summary><input id="pro-key-in" autocomplete="off" spellcheck="false" placeholder="${t('key_ph')}"><button class="btn sm dark" data-pro-key>${t('apply')}</button></details>
      <p class="muted small">${t('secure')} ${t('teams')}</p>
      <p class="muted small pro-legal">${t('agree')} <a href="./legal/terms.html#${L}" target="_blank" rel="noopener">${t('terms')}</a>. <a href="./legal/privacy.html#${L}" target="_blank" rel="noopener">${t('privacy')}</a> · <a href="./legal/refunds.html#${L}" target="_blank" rel="noopener">${t('refunds')}</a></p>
      <button class="btn dark" data-pro-close>${t('later')}</button>`);
    try {
      if (!plans) plans = (await api('/plans')).plans;
      let pick = plans.some(p => p.id === 'pass90') ? 'pass90' : plans[0] && plans[0].id;
      let seats = 5;
      const box = o.querySelector('.pro-plans');
      const draw = () => {
        box.innerHTML = plans.map(p => `<button role="radio" aria-checked="${p.id === pick}" class="pro-plan${p.id === pick ? ' on' : ''}" data-plan="${p.id}"><b>${t(p.id)}</b>${p.id === 'pass90' ? `<span class="pro-best">${t('best')}</span>` : p.id === 'team' ? `<span class="pro-best">${t('team_note')}</span>` : ''}<span class="pro-price">${money(p.amount, p.currency)} <small>${p.interval === 'year' ? t('per_seat') : p.interval ? t('per_month') : t('once')}</small></span></button>`).join('')
          + (pick === 'team' ? `<label class="pro-seats">${t('seats')} <input id="pro-seats" type="number" inputmode="numeric" min="2" max="500" value="${seats}"></label>` : '');
        const si = box.querySelector('#pro-seats'); if (si) si.addEventListener('input', () => { seats = Math.min(500, Math.max(2, Math.floor(+si.value) || 2)); });
      };
      draw();
      box.addEventListener('click', e => { const b = e.target.closest('[data-plan]'); if (b) { pick = b.dataset.plan; draw(); } });
      const buy = o.querySelector('[data-pro-buy]');
      buy.disabled = !pick;
      buy.addEventListener('click', async () => {
        buy.disabled = true; note(t('wait'));
        try { const j = await api('/checkout', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ plan: pick, seats, lang: L, course: localStorage.getItem('aiio-course') || 'aiio' }) }); goal('checkout'); await AB_FLUSH(); location.href = j.url; }
        catch (e) { buy.disabled = false; note(t('fail')); }
      });
    } catch (e) { o.querySelector('.pro-plans').textContent = t('fail'); }
    o.querySelector('[data-pro-key]').addEventListener('click', async () => {
      const k = o.querySelector('#pro-key-in').value.trim();
      if (!k) return;
      try { if (await check(k)) { close(); done(t('thanks')); } else note(t('bad_key')); } catch (e) { note(t('fail')); }
    });
  }

  function openKeyOnly() {
    const o = sheet(`<h2>${t('title')}</h2><p class="muted">${t('have_key')}</p>
      <input id="pro-key-in" class="pro-key-in" autocomplete="off" spellcheck="false" placeholder="${t('key_ph')}"><button class="btn" data-pro-key>${t('apply')}</button>
      <p class="pro-note muted small" aria-live="polite"></p><button class="btn dark" data-pro-close>${t('later')}</button>`);
    o.querySelector('[data-pro-key]').addEventListener('click', async () => {
      const k = o.querySelector('#pro-key-in').value.trim();
      if (!k) return;
      try { if (await check(k)) { close(); done(t('thanks')); } else note(t('bad_key')); } catch (e) { note(t('fail')); }
    });
  }

  function openActive() {
    const until = st.until ? new Date(st.until * 1000).toLocaleDateString(typeof LOCALE === 'string' ? LOCALE : undefined) : null;
    const o = sheet(`<h2>${t('active')}</h2><p class="muted">${esc(t(st.plan))} · ${until ? t('until') + ' ' + esc(until) : t('forever')}</p>
      ${st.role === 'admin' ? `<div class="pro-team"><h3>${t('team_admin')}</h3><p class="muted small pro-used"></p><div class="pro-row2"><input id="pro-name" maxlength="40" placeholder="${t('name_ph')}"><button class="btn sm" data-pro-issue>${t('issue')}</button></div><div class="pro-newkey" hidden></div><ul class="pro-members"></ul></div>` : ''}
      ${!NATIVE && (st.plan === 'monthly' || st.plan === 'team') ? `<button class="btn" data-pro-portal>${t('manage')}</button>` : ''}
      <button class="btn dark" data-pro-copy>${t('copy')}</button><p class="pro-note muted small" aria-live="polite"></p>
      <button class="btn dark" data-pro-close>${t('later')}</button>`);
    o.querySelector('[data-pro-copy]').addEventListener('click', () => { (navigator.clipboard ? navigator.clipboard.writeText(st.token) : Promise.reject()).then(() => note(t('copied')), () => note(st.token)); });
    if (st.role === 'admin') team(o);
    const p = o.querySelector('[data-pro-portal]');
    if (p) p.addEventListener('click', async () => { try { const j = await api('/portal', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ token: st.token }) }); location.href = j.url; } catch (e) { note(t('fail')); } });
  }

  // Team admin: seats in use, create a key for an employee, revoke one. Names live only on this device.
  function team(o) {
    const post = (path, body) => api(path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(Object.assign({ token: st.token }, body)) });
    const fmt = (s, ...a) => s.replace(/\{(\d+)\}/g, (m, i) => a[i]);
    const draw = v => {
      o.querySelector('.pro-used').textContent = fmt(t('used'), v.used, v.seats);
      const off = new Set(v.revoked);
      o.querySelector('.pro-members').innerHTML = (st.members || []).filter(m => !off.has(m.seat)).map(m => `<li><span>${esc(m.label || '#' + m.seat)}</span><button class="btn sm dark" data-pro-revoke="${m.seat}">${t('revoke')}</button></li>`).join('');
    };
    post('/team').then(draw, () => note(t('fail')));
    o.addEventListener('click', async e => {
      const rv = e.target.closest('[data-pro-revoke]');
      if (rv) { try { draw(await post('/team/revoke', { seat: +rv.dataset.proRevoke })); } catch (err) { note(t('fail')); } return; }
      if (!e.target.closest('[data-pro-issue]')) return;
      const label = o.querySelector('#pro-name').value.trim();
      try {
        const j = await post('/team/seat', { label });
        st.members = (st.members || []).concat({ seat: j.seat, label: j.label }); store(st);
        const box = o.querySelector('.pro-newkey'); box.hidden = false;
        box.innerHTML = `<p class="small">${esc(fmt(t('member_key'), j.label || '#' + j.seat))}</p><textarea readonly rows="3"></textarea>`;
        box.querySelector('textarea').value = j.token; box.querySelector('textarea').select();
        o.querySelector('#pro-name').value = '';
        draw(j);
      } catch (err) { note(err.code === 'seats_full' ? t('full') : t('fail')); }
    });
  }

  function done(msg) { if (msg === t('thanks')) goal('pro'); if (host.toast) host.toast(msg); if (host.refresh) host.refresh(); }

  function profileCard() {
    if (!API) return '';
    const on = active();
    return `<button class="prac pro-row" data-pro-open style="margin-bottom:12px;width:100%"><span class="ic" style="background:var(--green)">★</span><span><h3>${on ? t('active') : t('title')}</h3><span class="muted small">${on ? esc(t(st.plan)) : t('sub')}</span></span><span></span></button>`;
  }

  // Back from Stripe Checkout (?pro_session=cs_...), or a #pro link (from the MCP server's upgradeUrl).
  async function boot() {
    document.addEventListener('click', e => { if (e.target.closest('[data-pro-open]')) { e.preventDefault(); open(); } });
    if (!API) return;
    const q = new URLSearchParams(location.search);
    const sid = q.get('pro_session');
    if (sid) {
      history.replaceState(null, '', location.pathname);
      for (let i = 0; i < 5; i++) {
        try {
          const j = await api('/claim?session_id=' + encodeURIComponent(sid));
          st = { token: j.token, pro: j.pro, plan: j.plan, role: j.role, until: j.until, checked: Date.now() }; store(st);
          return done(t('thanks'));
        } catch (e) { if (e.status !== 402) break; await new Promise(r => setTimeout(r, 1500)); }
      }
      return note(t('fail'));
    }
    if (location.hash === '#pro') { history.replaceState(null, '', location.pathname); setTimeout(() => open(), 300); }
    if (st.token && navigator.onLine !== false && Date.now() - (st.checked || 0) > RECHECK) check(st.token).catch(() => {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  return { native: NATIVE, attach: h => { host = h || {}; }, has, open, profileCard, active, get state() { return Object.assign({}, st); }, get enabled() { return !!API; } };
})();
