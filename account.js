// ASG Academy account in the app: sign in with Google or an email code, and progress in every course syncs across
// devices and with the AI tutor connector (Claude, ChatGPT, ...). Self-contained: Settings mounts accountPanel().
// The panel appears only once the server reports a sign-in method (so this ships before email/Google are set up).
(() => {
'use strict';
// A local copy of the app (localhost) may point at a local server for testing: localStorage 'asg-api'.
const API = (() => { try { if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && localStorage.getItem('asg-api')) return localStorage.getItem('asg-api'); } catch (e) {} return 'https://asg-academy-mcp.fly.dev'; })();
const KEY = 'asg-account';
const T = {
  en: { 'Аккаунт': 'Account', 'Войди, чтобы прогресс сохранялся на всех устройствах и в ИИ-ассистентах.': 'Sign in to keep your progress on every device and in your AI assistants.', 'Войти': 'Sign in', 'Войти через Google': 'Continue with Google', 'или': 'or', 'Почта': 'Email', 'Получить код': 'Get a code', 'Код из письма': 'Code from the email', 'Мы отправили код на {0}': 'We sent a code to {0}', 'Другая почта': 'Use another email', 'Синхронизировано {0}': 'Synced {0}', 'ещё не синхронизировано': 'not synced yet', 'Синхронизировать': 'Sync now', 'Выйти': 'Sign out', 'Удалить аккаунт': 'Delete account', 'Точно удалить? Прогресс на сервере и подключения ассистентов будут стёрты. Нажми ещё раз': 'Delete for sure? Server progress and assistant connections will be erased. Tap again', 'Аккаунт удалён': 'Account deleted', 'Подключены: {0}': 'Connected: {0}', 'Отключить ассистентов': 'Disconnect assistants', 'Прогресс синхронизирован': 'Progress synced', 'Вход выполнен': 'Signed in', 'Закрыть': 'Close', 'Продолжая, ты принимаешь <a href="{0}">Условия</a> и <a href="{1}">Политику конфиденциальности</a>.': 'By continuing you accept the <a href="{0}">Terms</a> and <a href="{1}">Privacy Policy</a>.', err: { bad_email: 'Check the email address.', too_many: 'Too many attempts. Try again in an hour.', mail_failed: 'Could not send the email. Try again.', mail_off: 'Email sign-in is not available yet.', expired: 'The code expired. Get a new one.', wrong_code: 'Wrong code.', net: 'No connection. Try again.' } },
    pt: {
      "Аккаунт": "Conta",
      "Войди, чтобы прогресс сохранялся на всех устройствах и в ИИ-ассистентах.": "Faça login para manter seu progresso em todos os dispositivos e em seus assistentes de IA.",
      "Войти": "Faça login",
      "Войти через Google": "Continue com o Google",
      "или": "ou",
      "Почта": "Email",
      "Получить код": "Obtenha um código",
      "Код из письма": "Código do e-mail",
      "Мы отправили код на {0}": "Enviamos um código para {0}",
      "Другая почта": "Use outro e-mail",
      "Синхронизировано {0}": "{0} sincronizado",
      "ещё не синхронизировано": "ainda não sincronizado",
      "Синхронизировать": "Sincronize agora",
      "Выйти": "Sair",
      "Удалить аккаунт": "Excluir conta",
      "Точно удалить? Прогресс на сервере и подключения ассистентов будут стёрты. Нажми ещё раз": "Delete com certeza? O progresso do servidor e as conexões do assistente serão apagados. Toque novamente",
      "Аккаунт удалён": "Conta deletada",
      "Подключены: {0}": "Conectado: {0}",
      "Отключить ассистентов": "Desconectar assistentes",
      "Прогресс синхронизирован": "Progresso sincronizado",
      "Вход выполнен": "Logado",
      "Закрыть": "Fechar",
      "Продолжая, ты принимаешь <a href=\"{0}\">Условия</a> и <a href=\"{1}\">Политику конфиденциальности</a>.": "Ao continuar, você aceita os <a href=\"{0}\">Termos</a> e a <a href=\"{1}\">Política de Privacidade</a>.",
      "err": { "bad_email": "Confira o endereço de e-mail.", "too_many": "Muitas tentativas. Tente de novo em uma hora.", "mail_failed": "Não foi possível enviar o e-mail. Tente de novo.", "mail_off": "O login por e-mail ainda não está disponível.", "expired": "O código expirou. Peça um novo.", "wrong_code": "Código incorreto.", "net": "Sem conexão. Tente de novo." }
    },
    ar: {
      "Аккаунт": "الحساب",
      "Войди, чтобы прогресс сохранялся на всех устройствах и в ИИ-ассистентах.": "سجل الدخول للاحتفاظ بتقدمك على كل جهاز وفي مساعديك الذكاء الاصطناعي.",
      "Войти": "تسجيل الدخول",
      "Войти через Google": "تابع مع جوجل",
      "или": "أو",
      "Почта": "البريد الإلكتروني",
      "Получить код": "احصل على رمز",
      "Код из письма": "كود من البريد الإلكتروني",
      "Мы отправили код на {0}": "أرسلنا رمزا إلى {0}",
      "Другая почта": "استخدم بريدا إلكترونيا آخر",
      "Синхронизировано {0}": "{0} متزامنة",
      "ещё не синхронизировано": "لم يتم مزامنته بعد",
      "Синхронизировать": "المزامنة الآن",
      "Выйти": "تسجيل الخروج",
      "Удалить аккаунт": "حذف الحساب",
      "Точно удалить? Прогресс на сервере и подключения ассистентов будут стёрты. Нажми ещё раз": "حذفها بالتأكيد؟ سيتم حذف تقدم الخادم واتصالات المساعد. اضغط مرة أخرى",
      "Аккаунт удалён": "الحساب محذف",
      "Подключены: {0}": "متصل: {0}",
      "Отключить ассистентов": "افصل المساعدين",
      "Прогресс синхронизирован": "تم مزامنة التقدم",
      "Вход выполнен": "تم تسجيل الدخول",
      "Закрыть": "إغلاق",
      "Продолжая, ты принимаешь <a href=\"{0}\">Условия</a> и <a href=\"{1}\">Политику конфиденциальности</a>.": "بالمتابعة فإنك تقبل <a href=\"{0}\">الشروط</a> و<a href=\"{1}\">سياسة الخصوصية</a>.",
      "err": { "bad_email": "تحقق من عنوان البريد الإلكتروني.", "too_many": "محاولات كثيرة. أعد المحاولة بعد ساعة.", "mail_failed": "تعذر إرسال البريد. حاول مرة أخرى.", "mail_off": "تسجيل الدخول بالبريد غير متاح بعد.", "expired": "انتهت صلاحية الرمز. اطلب رمزًا جديدًا.", "wrong_code": "الرمز غير صحيح.", "net": "لا يوجد اتصال. حاول مرة أخرى." }
    },
    id: {
      "Аккаунт": "Akun",
      "Войди, чтобы прогресс сохранялся на всех устройствах и в ИИ-ассистентах.": "Masuk untuk menjaga kemajuan Anda di setiap perangkat dan di asisten AI Anda.",
      "Войти": "Masuk",
      "Войти через Google": "Lanjutkan dengan Google",
      "или": "atau",
      "Почта": "Email",
      "Получить код": "Dapatkan kode",
      "Код из письма": "Kode dari email",
      "Мы отправили код на {0}": "Kami mengirimkan kode ke {0}",
      "Другая почта": "Gunakan email lain",
      "Синхронизировано {0}": "{0} yang Disinkronkan",
      "ещё не синхронизировано": "belum sinkron",
      "Синхронизировать": "Sinkronkan sekarang",
      "Выйти": "Keluar",
      "Удалить аккаунт": "Hapus akun",
      "Точно удалить? Прогресс на сервере и подключения ассистентов будут стёрты. Нажми ещё раз": "Sudah pasti hapus? Kemajuan server dan koneksi asisten akan dihapus. Ketuk lagi",
      "Аккаунт удалён": "Akun dihapus",
      "Подключены: {0}": "Terhubung: {0}",
      "Отключить ассистентов": "Putuskan sambungan asisten",
      "Прогресс синхронизирован": "Kemajuan disinkronkan",
      "Вход выполнен": "Masuk",
      "Закрыть": "Tutup",
      "Продолжая, ты принимаешь <a href=\"{0}\">Условия</a> и <a href=\"{1}\">Политику конфиденциальности</a>.": "Dengan melanjutkan, Anda menerima <a href=\"{0}\">Ketentuan</a> dan <a href=\"{1}\">Kebijakan Privasi</a>.",
      "err": { "bad_email": "Periksa alamat email.", "too_many": "Terlalu banyak percobaan. Coba lagi dalam satu jam.", "mail_failed": "Email tidak terkirim. Coba lagi.", "mail_off": "Masuk dengan email belum tersedia.", "expired": "Kode kedaluwarsa. Minta kode baru.", "wrong_code": "Kode salah.", "net": "Tidak ada koneksi. Coba lagi." }
    },
  es: { 'Аккаунт': 'Cuenta', 'Войди, чтобы прогресс сохранялся на всех устройствах и в ИИ-ассистентах.': 'Entra para guardar tu progreso en todos tus dispositivos y en tus asistentes de IA.', 'Войти': 'Entrar', 'Войти через Google': 'Continuar con Google', 'или': 'o', 'Почта': 'Correo', 'Получить код': 'Recibir código', 'Код из письма': 'Código del correo', 'Мы отправили код на {0}': 'Enviamos un código a {0}', 'Другая почта': 'Usar otro correo', 'Синхронизировано {0}': 'Sincronizado {0}', 'ещё не синхронизировано': 'aún sin sincronizar', 'Синхронизировать': 'Sincronizar', 'Выйти': 'Salir', 'Удалить аккаунт': 'Eliminar cuenta', 'Точно удалить? Прогресс на сервере и подключения ассистентов будут стёрты. Нажми ещё раз': '¿Eliminar seguro? Se borrarán el progreso en el servidor y las conexiones de asistentes. Toca otra vez', 'Аккаунт удалён': 'Cuenta eliminada', 'Подключены: {0}': 'Conectados: {0}', 'Отключить ассистентов': 'Desconectar asistentes', 'Прогресс синхронизирован': 'Progreso sincronizado', 'Вход выполнен': 'Sesión iniciada', 'Закрыть': 'Cerrar', 'Продолжая, ты принимаешь <a href="{0}">Условия</a> и <a href="{1}">Политику конфиденциальности</a>.': 'Al continuar aceptas los <a href="{0}">Términos</a> y la <a href="{1}">Política de privacidad</a>.', err: { bad_email: 'Revisa el correo.', too_many: 'Demasiados intentos. Prueba en una hora.', mail_failed: 'No se pudo enviar el correo.', mail_off: 'El acceso por correo aún no está disponible.', expired: 'El código caducó. Pide uno nuevo.', wrong_code: 'Código incorrecto.', net: 'Sin conexión. Inténtalo de nuevo.' } },
  ru: { err: { bad_email: 'Проверь адрес почты.', too_many: 'Слишком много попыток. Попробуй через час.', mail_failed: 'Не удалось отправить письмо.', mail_off: 'Вход по почте пока недоступен.', expired: 'Код устарел. Запроси новый.', wrong_code: 'Неверный код.', net: 'Нет связи. Попробуй ещё раз.' } },
  vi: { 'Аккаунт': 'Tài khoản', 'Войди, чтобы прогресс сохранялся на всех устройствах и в ИИ-ассистентах.': 'Đăng nhập để giữ tiến độ trên mọi thiết bị và trong trợ lý AI.', 'Войти': 'Đăng nhập', 'Войти через Google': 'Tiếp tục với Google', 'или': 'hoặc', 'Почта': 'Email', 'Получить код': 'Nhận mã', 'Код из письма': 'Mã trong email', 'Мы отправили код на {0}': 'Chúng tôi đã gửi mã tới {0}', 'Другая почта': 'Dùng email khác', 'Синхронизировано {0}': 'Đã đồng bộ {0}', 'ещё не синхронизировано': 'chưa đồng bộ', 'Синхронизировать': 'Đồng bộ ngay', 'Выйти': 'Đăng xuất', 'Удалить аккаунт': 'Xóa tài khoản', 'Точно удалить? Прогресс на сервере и подключения ассистентов будут стёрты. Нажми ещё раз': 'Xóa chắc chắn? Tiến độ trên máy chủ và kết nối trợ lý sẽ bị xóa. Chạm lần nữa', 'Аккаунт удалён': 'Đã xóa tài khoản', 'Подключены: {0}': 'Đã kết nối: {0}', 'Отключить ассистентов': 'Ngắt kết nối trợ lý', 'Прогресс синхронизирован': 'Đã đồng bộ tiến độ', 'Вход выполнен': 'Đã đăng nhập', 'Закрыть': 'Đóng', 'Продолжая, ты принимаешь <a href="{0}">Условия</a> и <a href="{1}">Политику конфиденциальности</a>.': 'Khi tiếp tục, bạn chấp nhận <a href="{0}">Điều khoản</a> và <a href="{1}">Chính sách bảo mật</a>.', err: { bad_email: 'Hãy kiểm tra địa chỉ email.', too_many: 'Quá nhiều lần thử. Hãy thử lại sau một giờ.', mail_failed: 'Không gửi được email. Hãy thử lại.', mail_off: 'Đăng nhập bằng email chưa khả dụng.', expired: 'Mã đã hết hạn. Hãy lấy mã mới.', wrong_code: 'Mã không đúng.', net: 'Mất kết nối. Hãy thử lại.' } },
};
const L = typeof LANG === 'string' && T[LANG] ? LANG : 'en';
const t = (s, ...a) => String((T[L] && T[L][s]) || s).replace(/\{(\d)\}/g, (_, i) => a[i]);
const terr = k => (T[L].err && T[L].err[k]) || T.en.err[k] || k;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const A = () => window.APP;
const toast = m => { const a = A(); if (a && a.toast) a.toast(m); };
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(acc)); } catch (e) {} };
let acc = load(), health = null, busy = false, delArm = 0;
const hashStr = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return h >>> 0; };
const courseKeys = () => (typeof COURSES === 'object' ? Object.keys(COURSES) : ['aiio']).map(c => [c, 'aiio-path-v2' + ((COURSES[c] && COURSES[c].ls) || '')]);

async function api(path, opts = {}) {
  try {
    const r = await fetch(API + path, { ...opts, headers: { 'Content-Type': 'application/json', ...(acc.token ? { Authorization: 'Bearer ' + acc.token } : {}), ...(opts.headers || {}) } });
    const j = await r.json().catch(() => ({}));
    if (r.status === 401 && acc.token) { acc = {}; store(); rerender(); }
    return { status: r.status, ...j };
  } catch (e) { return { ok: false, error: 'net' }; }
}
const rerender = () => { const a = A(); if (a && a.view === 'settings' && a.renderSettings) a.renderSettings(); };

// Send every course's local state; write back the merged result. Local edits made while the request ran win (next sync sends them).
async function sync({ quiet = true } = {}) {
  if (!acc.token || busy) return false;
  busy = true;
  try {
    acc.sums = acc.sums || {}; acc.t = acc.t || {};
    const sent = {}, states = {};
    for (const [c, k] of courseKeys()) {
      const raw = localStorage.getItem(k); if (!raw) continue;
      let o; try { o = JSON.parse(raw); } catch (e) { continue; }
      if (!o || !(o.onboarded || o.xp)) continue;
      const h = hashStr(raw); if (h !== acc.sums[c]) acc.t[c] = Date.now();
      o._t = acc.t[c] || 0; states[c] = o; sent[c] = raw;
    }
    let license; try { license = (JSON.parse(localStorage.getItem('aiio-pro')) || {}).token; } catch (e) {}
    const r = await api('/api/sync', { method: 'POST', body: JSON.stringify({ states, ...(license ? { license } : {}) }) });
    if (!r.ok) { if (!quiet) toast(terr(r.error || 'net')); return false; }
    let current = false;
    for (const [c, k] of courseKeys()) {
      const s = r.states && r.states[c]; if (!s) continue;
      const now = localStorage.getItem(k);
      if (now && sent[c] !== undefined && now !== sent[c]) continue; // changed meanwhile
      const ts = s._t || 0; delete s._t;
      const raw = JSON.stringify(s);
      if (raw !== now) { try { localStorage.setItem(k, raw); } catch (e) { continue; } if (typeof COURSE === 'string' && c === COURSE) current = true; }
      acc.sums[c] = hashStr(raw); acc.t[c] = ts;
    }
    if (r.license && !license) { try { localStorage.setItem('aiio-pro', JSON.stringify({ token: r.license })); } catch (e) {} current = true; }
    if (current && A() && A().sync) A().sync();
    acc.synced = Date.now(); store();
    if (!quiet) toast(t('Прогресс синхронизирован'));
    return current;
  } finally { busy = false; }
}
async function signedIn(r) {
  try { const u = r && r.user, via = u && Array.isArray(u.via) ? u.via : []; if (window.ASGAnalytics) ASGAnalytics.track(u && typeof u.created === 'number' && Date.now() - u.created < 10 * 60e3 ? 'signup' : 'login', { method: via.length === 1 ? via[0] : via.includes('google') ? 'google' : via[0] || 'unknown' }); } catch (e) {}
  acc = { token: r.token, email: r.user.email, user: r.user }; store();
  close(); toast(t('Вход выполнен'));
  if (await sync()) return location.reload(); // pick up progress from other devices
  rerender();
}

// ── sign-in sheet ──
function close() { const m = document.getElementById('acct-modal'); if (m) m.remove(); }
function open() {
  close();
  const legal = './';
  const m = document.createElement('div'); m.id = 'acct-modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
  // iOS app v1: email code only (Apple 4.8 would otherwise require Sign in with Apple; the web redirect also can't return into the app).
  const native = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  const g = !native && health && health.login && health.login.google, e = health && health.login && health.login.email;
  m.innerHTML = `<div class="acct-sheet"><button class="acct-x" data-acct="close" aria-label="${t('Закрыть')}">×</button><h2>${t('Войти')}</h2><p class="muted small">${t('Войди, чтобы прогресс сохранялся на всех устройствах и в ИИ-ассистентах.')}</p>
    ${g ? `<a class="btn acct-g" href="${API}/auth/google/start?app=1&lang=${L}&return=${encodeURIComponent(location.href.split('#')[0])}">${t('Войти через Google')}</a>${e ? `<div class="acct-or"><span>${t('или')}</span></div>` : ''}` : ''}
    ${e ? `<form data-acct-f1><label class="small muted">${t('Почта')}<input class="acct-in" type="email" autocomplete="email" required data-acct-email></label><button class="btn">${t('Получить код')}</button></form>
    <form data-acct-f2 hidden><p class="small muted" data-acct-sent></p><label class="small muted">${t('Код из письма')}<input class="acct-in" inputmode="numeric" autocomplete="one-time-code" maxlength="6" required data-acct-code></label><button class="btn">${t('Войти')}</button><button type="button" class="acct-link" data-acct="other">${t('Другая почта')}</button></form>` : ''}
    <p class="acct-err" data-acct-err></p>
    <p class="small muted">${t('Продолжая, ты принимаешь <a href="{0}">Условия</a> и <a href="{1}">Политику конфиденциальности</a>.', legal + 'legal/terms.html', legal + 'legal/privacy.html')}</p></div>`;
  document.body.appendChild(m);
  const em = m.querySelector('[data-acct-email]'); if (em) em.focus();
}
const err = k => { const e = document.querySelector('[data-acct-err]'); if (e) e.textContent = k ? terr(k) : ''; };

window.accountPanel = function accountPanel() {
  css();
  if (!acc.token && !(health && health.login && (health.login.email || health.login.google))) return '';
  const head = `<h2 class="set-h">${t('Аккаунт')}</h2>`;
  if (!acc.token) return head + `<div class="acct-card"><p class="muted small">${t('Войди, чтобы прогресс сохранялся на всех устройствах и в ИИ-ассистентах.')}</p><button class="btn" data-acct="open">${t('Войти')}</button></div>`;
  const when = acc.synced ? new Date(acc.synced).toLocaleString(L, { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' }) : '';
  const conns = (acc.user && acc.user.connections) || [];
  return head + `<div class="acct-card"><div class="acct-me"><span class="acct-av">${esc((acc.email || '?')[0].toUpperCase())}</span><span><b>${esc(acc.email || '')}</b><span class="muted small">${when ? t('Синхронизировано {0}', when) : t('ещё не синхронизировано')}</span></span></div>
    ${conns.length ? `<p class="small">${t('Подключены: {0}', esc(conns.join(', ')))} <button class="acct-link" data-acct="disconnect">${t('Отключить ассистентов')}</button></p>` : ''}
    <div class="acct-row"><button class="btn sm" data-acct="sync">${t('Синхронизировать')}</button><button class="btn sm dark" data-acct="logout">${t('Выйти')}</button></div>
    <button class="acct-link danger" data-acct="delete">${delArm > Date.now() ? t('Точно удалить? Прогресс на сервере и подключения ассистентов будут стёрты. Нажми ещё раз') : t('Удалить аккаунт')}</button></div>`;
};

document.addEventListener('click', async e => {
  const b = e.target.closest('[data-acct]'); if (!b) return;
  const k = b.dataset.acct;
  if (k === 'open') return open();
  if (k === 'close' || b.id === 'acct-modal') return close();
  if (k === 'other') { document.querySelector('[data-acct-f2]').hidden = true; document.querySelector('[data-acct-f1]').hidden = false; return err(); }
  if (k === 'sync') { const cur = await sync({ quiet: false }); const me = await api('/api/me'); if (me.ok) { acc.user = me.user; store(); } if (cur) return location.reload(); return rerender(); }
  if (k === 'logout') { await api('/api/logout', { method: 'POST' }); acc = {}; store(); return rerender(); }
  if (k === 'disconnect') { await api('/api/connections', { method: 'DELETE' }); if (acc.user) acc.user.connections = []; store(); return rerender(); }
  if (k === 'delete') {
    if (delArm < Date.now()) { delArm = Date.now() + 6000; return rerender(); }
    const r = await api('/api/me', { method: 'DELETE' }); if (r.ok) { acc = {}; store(); toast(t('Аккаунт удалён')); } return rerender();
  }
});
document.addEventListener('click', e => { if (e.target.id === 'acct-modal') close(); });
document.addEventListener('submit', async e => {
  const f = e.target;
  if (f.matches('[data-acct-f1]')) {
    e.preventDefault(); err(); f.querySelector('button').disabled = true;
    const email = f.querySelector('[data-acct-email]').value;
    const r = await api('/auth/email/start', { method: 'POST', body: JSON.stringify({ email, lang: L }) });
    f.querySelector('button').disabled = false;
    if (!r.ok) return err(r.error);
    f.hidden = true; const f2 = document.querySelector('[data-acct-f2]'); f2.hidden = false;
    f2.querySelector('[data-acct-sent]').textContent = t('Мы отправили код на {0}', email);
    if (r.devCode) f2.querySelector('[data-acct-code]').value = r.devCode;
    f2.querySelector('[data-acct-code]').focus();
  }
  if (f.matches('[data-acct-f2]')) {
    e.preventDefault(); err(); f.querySelector('button').disabled = true;
    const email = document.querySelector('[data-acct-email]').value, code = f.querySelector('[data-acct-code]').value;
    const r = await api('/auth/email/verify', { method: 'POST', body: JSON.stringify({ email, code }) });
    f.querySelector('button').disabled = false;
    if (!r.ok) return err(r.error);
    signedIn(r);
  }
});

let cssDone = false;
function css() {
  if (cssDone) return; cssDone = true;
  const s = document.createElement('style');
  s.textContent = `.acct-card{display:grid;gap:10px;padding:16px 18px;border-radius:var(--r,18px);background:var(--surface,#121212);border:1px solid var(--line,#2a2a2a)}
.acct-me{display:flex;gap:12px;align-items:center}.acct-me>span:last-child{display:grid;min-width:0}.acct-me b{overflow:hidden;text-overflow:ellipsis}
.acct-av{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--green,#76b900);color:var(--on-green,#050505);font-weight:900}
.acct-row{display:flex;gap:8px}.acct-row .btn{flex:1;width:auto}
.acct-link{background:none;border:0;padding:0;color:var(--green-l,#9be12a);font-weight:700;cursor:pointer;text-align:left}.acct-link.danger{color:var(--red,#ff6b6b);font-size:.86rem}
#acct-modal{position:fixed;inset:0;z-index:1000;display:grid;place-items:end center;background:#000a;padding:12px}
.acct-sheet{position:relative;width:100%;max-width:440px;display:grid;gap:10px;padding:22px 18px calc(18px + env(safe-area-inset-bottom));border-radius:22px;background:var(--surface,#121212);border:1px solid var(--line,#2a2a2a)}
.acct-sheet h2{margin:0}.acct-x{position:absolute;top:10px;right:12px;width:36px;height:36px;border-radius:10px;background:var(--surface-2,#1b1b1b);font-size:1.3rem;color:var(--ink,#fff)}
.acct-in{display:block;width:100%;margin-top:6px;padding:12px 14px;border-radius:12px;border:1px solid var(--line,#2a2a2a);background:var(--surface-2,#1b1b1b);color:var(--ink,#fff);font-size:16px}
.acct-sheet form{display:grid;gap:10px}.acct-g{background:#fff!important;color:#1f1f1f!important;text-decoration:none;text-align:center}
.acct-or{display:flex;align-items:center;gap:10px;color:var(--muted,#888);font-size:.8rem}.acct-or:before,.acct-or:after{content:"";flex:1;height:1px;background:var(--line,#2a2a2a)}
.acct-err{color:var(--red,#ff6b6b);margin:0;min-height:0}.acct-err:empty{display:none}`;
  document.head.appendChild(s);
}

// ── start-up: finish a Google sign-in, learn which methods are on, sync in the background ──
(async () => {
  const m = /[#&]acct=([\w-]+)/.exec(location.hash);
  if (m) {
    history.replaceState(null, '', location.pathname + location.search);
    const r = await api('/api/ticket', { method: 'POST', body: JSON.stringify({ ticket: m[1] }) });
    if (r.ok) return signedIn(r);
  }
  try { health = await fetch(API + '/health').then(r => r.json()); } catch (e) {}
  rerender();
  if (acc.token) { const me = await api('/api/me'); if (me.ok) { acc.user = me.user; store(); } await sync(); }
})();
document.addEventListener('visibilitychange', () => { if (acc.token && document.visibilityState === 'hidden') sync(); });
setInterval(() => { if (acc.token && document.visibilityState === 'visible') sync(); }, 5 * 60e3);
window.ACCOUNT = { sync, get signedIn() { return !!acc.token; } };
})();
