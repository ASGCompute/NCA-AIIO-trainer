// Telegram Bot API helpers and the study-reminder texts, matching the iOS / PWA reminder rules.
const APP_URL = 'https://learn.asgcompute.com';
const SEND_ON_MISSED = [0, 1, 2, 4, 7, 14, 30];

export function academyButton(lang = 'en') {
  const label = lang === 'ru' ? 'Открыть Академию' : lang === 'es' ? 'Abrir Academy' : lang === 'vi' ? 'Mở Academy' : 'Open Academy';
  return { inline_keyboard: [[{ text: label, web_app: { url: APP_URL } }]] };
}

export function reminderButtons(lang = 'en') {
  const open = academyButton(lang).inline_keyboard[0];
  const off = lang === 'ru' ? 'Выключить напоминания' : lang === 'es' ? 'Apagar recordatorios' : lang === 'vi' ? 'Tắt nhắc học' : 'Turn reminders off';
  return { inline_keyboard: [open, [{ text: off, callback_data: 'reminders_off' }]] };
}

export function langOf(code) {
  const c = String(code || 'en').toLowerCase();
  if (c.startsWith('ru')) return 'ru';
  if (c.startsWith('es')) return 'es';
  if (c.startsWith('vi')) return 'vi';
  return 'en';
}

const T = {
  en: {
    welcome: (name) => `Hi${name ? ' ' + name : ''}. ASG Academy is ready.\n\nShort daily lessons on GPUs, networks and AI data centers. Open the Academy inside Telegram and your progress stays with this account.`,
    help: 'Commands:\n/start — welcome and open Academy\n/open — open Academy\n/reminders — daily study and streak reminders\n/reminders on — turn reminders on\n/reminders off — turn reminders off\n/help — this list',
    open: 'Open ASG Academy:',
    remOn: (at) => `Reminders are on. I will write once a day at ${at}, only if today's lesson is still open.`,
    remOff: 'Reminders are off. Send /reminders on to turn them back on.',
    remStatus: (on, at) => on ? `Reminders are on, at ${at}.\n/reminders off to stop.\n/reminders 19:30 to change the time.` : 'Reminders are off.\n/reminders on to get one study reminder a day.',
    remTime: (at) => `Reminder time set to ${at}.`,
  },
  ru: {
    welcome: (name) => `Привет${name ? ', ' + name : ''}. ASG Academy готова.\n\nКороткие ежедневные уроки про GPU, сети и ИИ дата-центры. Открой Академию прямо в Telegram — прогресс сохранится за этим аккаунтом.`,
    help: 'Команды:\n/start — приветствие и открыть Академию\n/open — открыть Академию\n/reminders — ежедневные напоминания об учёбе и серии\n/reminders on — включить\n/reminders off — выключить\n/help — этот список',
    open: 'Открыть ASG Academy:',
    remOn: (at) => `Напоминания включены. Напишу раз в день в ${at}, только если сегодняшний урок ещё не пройден.`,
    remOff: 'Напоминания выключены. /reminders on — включить снова.',
    remStatus: (on, at) => on ? `Напоминания включены, в ${at}.\n/reminders off — выключить.\n/reminders 19:30 — сменить время.` : 'Напоминания выключены.\n/reminders on — одно напоминание в день.',
    remTime: (at) => `Время напоминания: ${at}.`,
  },
  es: {
    welcome: (name) => `Hola${name ? ' ' + name : ''}. ASG Academy está lista.\n\nLecciones cortas cada día sobre GPU, redes y centros de datos de IA. Abre Academy dentro de Telegram y el progreso queda en esta cuenta.`,
    help: 'Comandos:\n/start — bienvenida y abrir Academy\n/open — abrir Academy\n/reminders — recordatorios diarios de estudio y racha\n/reminders on — activar\n/reminders off — desactivar\n/help — esta lista',
    open: 'Abrir ASG Academy:',
    remOn: (at) => `Recordatorios activados. Escribiré una vez al día a las ${at}, solo si la lección de hoy sigue pendiente.`,
    remOff: 'Recordatorios desactivados. Envía /reminders on para volver a activarlos.',
    remStatus: (on, at) => on ? `Recordatorios activados, a las ${at}.\n/reminders off para parar.\n/reminders 19:30 para cambiar la hora.` : 'Recordatorios desactivados.\n/reminders on para un aviso de estudio al día.',
    remTime: (at) => `Hora del recordatorio: ${at}.`,
  },
  vi: {
    welcome: (name) => `Xin chào${name ? ' ' + name : ''}. ASG Academy đã sẵn sàng.\n\nBài học ngắn mỗi ngày về GPU, mạng và trung tâm dữ liệu AI. Mở Academy ngay trong Telegram, tiến độ sẽ gắn với tài khoản này.`,
    help: 'Lệnh:\n/start — chào và mở Academy\n/open — mở Academy\n/reminders — nhắc học và chuỗi ngày\n/reminders on — bật nhắc\n/reminders off — tắt nhắc\n/help — danh sách này',
    open: 'Mở ASG Academy:',
    remOn: (at) => `Đã bật nhắc học. Tôi sẽ nhắn một lần mỗi ngày lúc ${at}, chỉ khi bài hôm nay vẫn chưa xong.`,
    remOff: 'Đã tắt nhắc học. Gửi /reminders on để bật lại.',
    remStatus: (on, at) => on ? `Nhắc học đang bật, lúc ${at}.\n/reminders off để dừng.\n/reminders 19:30 để đổi giờ.` : 'Nhắc học đang tắt.\n/reminders on để nhận một lời nhắc mỗi ngày.',
    remTime: (at) => `Giờ nhắc học: ${at}.`,
  },
};

export const copy = lang => T[langOf(lang)] || T.en;

export function createTelegram({ token, fetchFn = globalThis.fetch, log = () => {} }) {
  const api = async (method, body) => {
    const r = await fetchFn('https://api.telegram.org/bot' + token + '/' + method, {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body),
    });
    const j = await r.json().catch(() => ({}));
    if (!j.ok) log('telegram ' + method + ' ' + (j.description || r.status));
    return j;
  };
  return {
    send: (chatId, text, extra = {}) => api('sendMessage', { chat_id: chatId, text, disable_web_page_preview: true, ...extra }),
    answer: (id, text) => api('answerCallbackQuery', { callback_query_id: id, ...(text ? { text } : {}) }),
    setWebhook: (url, secret) => api('setWebhook', { url, ...(secret ? { secret_token: secret } : {}), allowed_updates: ['message', 'callback_query'] }),
    setCommands: () => api('setMyCommands', { commands: [
      { command: 'start', description: 'Open ASG Academy' },
      { command: 'open', description: 'Open the Mini App' },
      { command: 'reminders', description: 'Daily study reminders' },
      { command: 'help', description: 'Command list' },
    ] }),
  };
}

export function localParts(now, tz) {
  try {
    const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: tz || 'UTC', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    const p = Object.fromEntries(fmt.formatToParts(now).map(x => [x.type, x.value]));
    return { day: `${p.year}-${p.month}-${p.day}`, hm: `${p.hour}:${p.minute}` };
  } catch (e) {
    const d = new Date(now);
    const pad = n => String(n).padStart(2, '0');
    return { day: d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()), hm: pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes()) };
  }
}

function daysBetween(a, b) {
  if (!a || !b) return 0;
  return Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 864e5);
}

export function reminderDue(user, now = Date.now()) {
  if (!user || !user.reminders || !user.reminders.on) return null;
  const { day, hm } = localParts(now, user.reminders.tz);
  if (user.reminders.lastSentDay === day) return null;
  if (hm < user.reminders.at) return null;
  const snap = user.progress && user.progress.snapshot || {};
  const courses = user.progress && user.progress.courses || {};
  const done = snap.day === day ? !!snap.done : Object.values(courses).some(s => s && s.activeDays && s.activeDays[day]);
  if (done) return { skip: true, day };
  const last = snap.lastDay || Object.values(courses).map(s => s && s.activeDays && Object.keys(s.activeDays).sort().pop()).filter(Boolean).sort().pop() || '';
  const missed = last ? Math.max(0, daysBetween(last, day) - 1) : 0;
  if (last && !SEND_ON_MISSED.includes(missed)) return { skip: true, day };
  const courseStreak = Math.max(0, ...Object.values(courses).map(s => s && s.streak && s.streak.count || 0));
  return { skip: false, day, missed, streak: missed === 0 ? (snap.streak || courseStreak || 0) : 0, due: snap.due || 0, topic: snap.topic || '', code: snap.code || '' };
}

export function reminderText(info, lang = 'en') {
  const L = langOf(lang);
  if (info.missed >= 3) {
    if (L === 'ru') return info.missed >= 14 ? 'Курс ждёт тебя. Короткое повторение на 5 минут вернёт ритм.' : `${info.missed} дн. без занятий. Один урок вернёт ритм.`;
    if (L === 'es') return info.missed >= 14 ? 'El curso te espera. Un repaso de 5 minutos recupera el ritmo.' : `${info.missed} días sin estudiar. Una lección recupera el ritmo.`;
    if (L === 'vi') return info.missed >= 14 ? 'Khóa học đang chờ bạn. Ôn 5 phút là lấy lại nhịp.' : `${info.missed} ngày chưa học. Một bài ngắn sẽ lấy lại nhịp.`;
    return info.missed >= 14 ? 'Your course is waiting. A 5-minute review brings the rhythm back.' : `${info.missed} days without a lesson. One short lesson brings the rhythm back.`;
  }
  if (info.streak >= 2) {
    if (L === 'ru') return `Серия: ${info.streak} дн. Один урок сегодня продлит её до ${info.streak + 1}.`;
    if (L === 'es') return `Racha: ${info.streak} días. Una lección hoy la alarga a ${info.streak + 1}.`;
    if (L === 'vi') return `Chuỗi: ${info.streak} ngày. Một bài hôm nay sẽ kéo lên ${info.streak + 1}.`;
    return `Streak: ${info.streak} days. One lesson today takes it to ${info.streak + 1}.`;
  }
  if (info.due >= 5) {
    if (L === 'ru') return `Пора повторить: ${info.due} вопросов. Память ещё держит их.`;
    if (L === 'es') return `Toca repasar: ${info.due} preguntas. La memoria aún las sostiene.`;
    if (L === 'vi') return `Đến lúc ôn: ${info.due} câu. Trí nhớ vẫn còn giữ chúng.`;
    return `Time to review: ${info.due} questions. Memory still holds them.`;
  }
  if (info.topic) {
    if (L === 'ru') return `Следующая тема: «${info.topic}». Займёт 5 минут.`;
    if (L === 'es') return `Siguiente tema: «${info.topic}». Unos 5 minutos.`;
    if (L === 'vi') return `Chủ đề tiếp theo: «${info.topic}». Khoảng 5 phút.`;
    return `Next topic: "${info.topic}". About 5 minutes.`;
  }
  if (L === 'ru') return 'Твои 5 минут. Один короткий урок сегодня.';
  if (L === 'es') return 'Tus 5 minutos. Una lección corta hoy.';
  if (L === 'vi') return '5 phút của bạn. Một bài ngắn hôm nay.';
  return 'Your 5 minutes. One short lesson today.';
}
