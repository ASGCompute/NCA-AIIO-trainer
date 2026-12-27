// Telegram Bot API helpers, HTML copy, keyboards, and study-reminder texts.
import { COURSES, progressStats } from './courses.mjs';

export const WEBAPP_URL = process.env.WEBAPP_URL || 'https://learn.asgcompute.com';
export const CHANNEL_URL = 'https://t.me/asg_academy';
export const MINI_APP_SHARE = 'https://t.me/asg_academy_bot/app';
export const OG_IMAGE = 'https://learn.asgcompute.com/icons/og-v3.png';
const SEND_ON_MISSED = [0, 1, 2, 4, 7, 14, 30];

export function langOf(code) {
  const c = String(code || 'en').toLowerCase();
  if (c.startsWith('ru')) return 'ru';
  if (c.startsWith('es')) return 'es';
  if (c.startsWith('vi')) return 'vi';
  if (c.startsWith('pt')) return 'pt';
  if (c.startsWith('ar')) return 'ar';
  if (c.startsWith('id')) return 'id';
  return 'en';
}

export function escapeHtml(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function sanitizeStartApp(raw) {
  const s = String(raw || '').trim().slice(0, 64);
  if (!s || !/^[A-Za-z0-9_-]+$/.test(s)) return '';
  return s;
}

export function webAppUrl(startapp = '', base = WEBAPP_URL) {
  const param = sanitizeStartApp(startapp);
  if (!param) return base;
  try {
    const u = new URL(base);
    u.searchParams.set('tgWebAppStartParam', param);
    u.searchParams.set('startapp', param);
    return u.toString();
  } catch (e) {
    return base;
  }
}

const BTN = {
  en: { open: '🚀 Open Academy', remOn: '🔔 Reminders: ON', remOff: '🔔 Reminders: OFF', channel: '📢 Channel', progress: '🏆 My Progress', help: '❓ Help', share: '📤 Share Award', cont: '🚀 Continue Learning' },
  ru: { open: '🚀 Открыть Академию', remOn: '🔔 Напоминания: ВКЛ', remOff: '🔔 Напоминания: ВЫКЛ', channel: '📢 Канал', progress: '🏆 Мой прогресс', help: '❓ Помощь', share: '📤 Поделиться', cont: '🚀 Продолжить учёбу' },
  es: { open: '🚀 Abrir Academy', remOn: '🔔 Avisos: ON', remOff: '🔔 Avisos: OFF', channel: '📢 Canal', progress: '🏆 Mi progreso', help: '❓ Ayuda', share: '📤 Compartir logro', cont: '🚀 Seguir aprendiendo' },
  vi: { open: '🚀 Mở Academy', remOn: '🔔 Nhắc học: BẬT', remOff: '🔔 Nhắc học: TẮT', channel: '📢 Kênh', progress: '🏆 Tiến độ của tôi', help: '❓ Trợ giúp', share: '📤 Chia sẻ thành tích', cont: '🚀 Học tiếp' },
  pt: { open: '🚀 Abrir Academy', remOn: '🔔 Lembretes: ON', remOff: '🔔 Lembretes: OFF', channel: '📢 Canal', progress: '🏆 Meu progresso', help: '❓ Ajuda', share: '📤 Compartilhar conquista', cont: '🚀 Continuar estudando' },
  ar: { open: '🚀 افتح الأكاديمية', remOn: '🔔 التذكير: تشغيل', remOff: '🔔 التذكير: إيقاف', channel: '📢 القناة', progress: '🏆 تقدّمي', help: '❓ مساعدة', share: '📤 مشاركة الإنجاز', cont: '🚀 متابعة التعلّم' },
  id: { open: '🚀 Buka Academy', remOn: '🔔 Pengingat: ON', remOff: '🔔 Pengingat: OFF', channel: '📢 Channel', progress: '🏆 Progres saya', help: '❓ Bantuan', share: '📤 Bagikan pencapaian', cont: '🚀 Lanjut belajar' },
};

const labels = lang => BTN[langOf(lang)] || BTN.en;

export function academyButton(lang = 'en', startapp = '', base = WEBAPP_URL) {
  return { inline_keyboard: [[{ text: labels(lang).open, web_app: { url: webAppUrl(startapp, base) } }]] };
}

export function reminderButtons(lang = 'en', startapp = '', base = WEBAPP_URL) {
  const open = academyButton(lang, startapp, base).inline_keyboard[0];
  const L = langOf(lang);
  const off = L === 'ru' ? 'Выключить напоминания' : L === 'es' ? 'Apagar recordatorios' : L === 'vi' ? 'Tắt nhắc học' : L === 'pt' ? 'Desligar lembretes' : L === 'ar' ? 'إيقاف التذكير' : L === 'id' ? 'Matikan pengingat' : 'Turn reminders off';
  return { inline_keyboard: [open, [{ text: off, callback_data: 'reminders_off' }]] };
}

export function startKeyboard(lang = 'en', remindersOn = false, startapp = '', base = WEBAPP_URL) {
  const L = labels(lang);
  return {
    inline_keyboard: [
      [{ text: L.open, web_app: { url: webAppUrl(startapp, base) } }],
      [
        { text: remindersOn ? L.remOn : L.remOff, callback_data: 'toggle_reminders' },
        { text: L.channel, url: CHANNEL_URL },
      ],
      [
        { text: L.progress, callback_data: 'my_progress' },
        { text: L.help, callback_data: 'show_help' },
      ],
    ],
  };
}

export function helpKeyboard(lang = 'en', remindersOn = false, startapp = '', base = WEBAPP_URL) {
  const L = labels(lang);
  return {
    inline_keyboard: [
      [{ text: L.open, web_app: { url: webAppUrl(startapp, base) } }],
      [
        { text: remindersOn ? L.remOn : L.remOff, callback_data: 'toggle_reminders' },
        { text: L.channel, url: CHANNEL_URL },
      ],
    ],
  };
}

export function awardShareUrl(lang, courseId) {
  const meta = COURSES[courseId] || COURSES.asgf;
  const L = langOf(lang);
  const text = L === 'ru'
    ? `Я прошёл курс ${meta.code} · ${meta.name} в ASG Academy 🏆 Короткие уроки про GPU, кластеры и дата-центры.`
    : L === 'es'
      ? `Terminé el curso ${meta.code} · ${meta.name} en ASG Academy 🏆 Lecciones cortas sobre GPU, clústeres y centros de datos.`
      : L === 'vi'
        ? `Tôi đã hoàn thành khóa ${meta.code} · ${meta.name} trên ASG Academy 🏆 Bài học ngắn về GPU, cụm máy và trung tâm dữ liệu.`
        : L === 'pt'
          ? `Concluí o curso ${meta.code} · ${meta.name} na ASG Academy 🏆 Lições curtas sobre GPU, clusters e data centers.`
          : L === 'ar'
            ? `أكملت دورة ${meta.code} · ${meta.name} في ASG Academy 🏆 دروس قصيرة عن وحدات GPU والعناقيد ومراكز البيانات.`
            : L === 'id'
              ? `Saya menyelesaikan kursus ${meta.code} · ${meta.name} di ASG Academy 🏆 Pelajaran singkat tentang GPU, cluster, dan pusat data.`
              : `I finished ${meta.code} · ${meta.name} in ASG Academy 🏆 Short lessons on GPUs, clusters and data centers.`;
  return 'https://t.me/share/url?url=' + encodeURIComponent(MINI_APP_SHARE) + '&text=' + encodeURIComponent(text);
}

export function awardKeyboard(lang = 'en', courseId = 'asgf', startapp = '', base = WEBAPP_URL) {
  const L = labels(lang);
  return {
    inline_keyboard: [
      [{ text: L.share, url: awardShareUrl(lang, courseId) }],
      [{ text: L.cont, web_app: { url: webAppUrl(startapp, base) } }],
    ],
  };
}

const T = {
  en: {
    welcome: (name) => `⚡️ <b>Hi${name ? ' ' + escapeHtml(name) : ''}!</b> Welcome to ASG Academy.\n\n🎯 Short daily lessons on GPUs, AI clusters and data centers.\n🚀 Interactive quizzes, with progress saved to this Telegram account.`,
    help: '<b>❓ ASG Academy help</b>\n\nOpen the Mini App for lessons and quizzes. Use the buttons below for reminders, the channel, or your progress.\n\n<code>/start</code> welcome\n<code>/open</code> open Academy\n<code>/reminders</code> daily study pings\n<code>/help</code> this note',
    open: '<b>🚀 ASG Academy</b>\nOpen the Mini App and pick up where you left off.',
    remOn: (at) => `Reminders are on. I will write once a day at ${at}, only if today's lesson is still open.`,
    remOff: 'Reminders are off. Send /reminders on to turn them back on.',
    remStatus: (on, at) => on ? `Reminders are on, at ${at}.\n/reminders off to stop.\n/reminders 19:30 to change the time.` : 'Reminders are off.\n/reminders on to get one study reminder a day.',
    remTime: (at) => `Reminder time set to ${at}.`,
    remOnShort: 'Reminders on',
    remOffShort: 'Reminders off',
    progressEmpty: '<b>🏆 My Progress</b>\n\nNo lessons yet. Open Academy and finish your first short lesson — XP and streak will show up here.',
    progress: (s) => `<b>🏆 My Progress</b>\n\n⭐️ XP: <b>${s.xp}</b>\n🔥 Streak: <b>${s.streak}</b> day${s.streak === 1 ? '' : 's'}\n📘 Lessons: <b>${s.lessons}</b>\n🎓 Courses completed: <b>${s.completed.length}</b>${s.completed.length ? '\n' + s.completed.map(id => '• ' + escapeHtml((COURSES[id] && COURSES[id].code) || id)).join('\n') : ''}`,
    award: (course, award, s) => `🏆 <b>Course complete!</b>\n\n<b>${escapeHtml(course.code)} · ${escapeHtml(course.name)}</b>\n🎖 Award: <b>${escapeHtml(award)}</b>\n\n⭐️ XP: <b>${s.xp}</b>\n🔥 Streak: <b>${s.streak}</b>\n\nShare the award, or keep going with the next lesson.`,
  },
  ru: {
    welcome: (name) => `⚡️ <b>Привет${name ? ', ' + escapeHtml(name) : ''}!</b> Это ASG Academy.\n\n🎯 Короткие ежедневные уроки про GPU, ИИ-кластеры и дата-центры.\n🚀 Интерактивные квизы, прогресс сохраняется за этим Telegram-аккаунтом.`,
    help: '<b>❓ Помощь ASG Academy</b>\n\nОткрой Mini App — там уроки и квизы. Кнопки ниже: напоминания, канал и прогресс.\n\n<code>/start</code> приветствие\n<code>/open</code> открыть Академию\n<code>/reminders</code> ежедневные напоминания\n<code>/help</code> эта справка',
    open: '<b>🚀 ASG Academy</b>\nОткрой Mini App и продолжи с того места, где остановился.',
    remOn: (at) => `Напоминания включены. Напишу раз в день в ${at}, только если сегодняшний урок ещё не пройден.`,
    remOff: 'Напоминания выключены. /reminders on — включить снова.',
    remStatus: (on, at) => on ? `Напоминания включены, в ${at}.\n/reminders off — выключить.\n/reminders 19:30 — сменить время.` : 'Напоминания выключены.\n/reminders on — одно напоминание в день.',
    remTime: (at) => `Время напоминания: ${at}.`,
    remOnShort: 'Напоминания включены',
    remOffShort: 'Напоминания выключены',
    progressEmpty: '<b>🏆 Мой прогресс</b>\n\nПока нет уроков. Открой Академию и пройди первый короткий урок — здесь появятся XP и серия.',
    progress: (s) => `<b>🏆 Мой прогресс</b>\n\n⭐️ XP: <b>${s.xp}</b>\n🔥 Серия: <b>${s.streak}</b> дн.\n📘 Уроки: <b>${s.lessons}</b>\n🎓 Курсов пройдено: <b>${s.completed.length}</b>${s.completed.length ? '\n' + s.completed.map(id => '• ' + escapeHtml((COURSES[id] && COURSES[id].code) || id)).join('\n') : ''}`,
    award: (course, award, s) => `🏆 <b>Курс пройден!</b>\n\n<b>${escapeHtml(course.code)} · ${escapeHtml(course.name)}</b>\n🎖 Награда: <b>${escapeHtml(award)}</b>\n\n⭐️ XP: <b>${s.xp}</b>\n🔥 Серия: <b>${s.streak}</b>\n\nПоделись наградой или продолжай следующий урок.`,
  },
  es: {
    welcome: (name) => `⚡️ <b>¡Hola${name ? ' ' + escapeHtml(name) : ''}!</b> Bienvenido a ASG Academy.\n\n🎯 Lecciones cortas cada día sobre GPU, clústeres de IA y centros de datos.\n🚀 Quizzes interactivos; el progreso queda en esta cuenta de Telegram.`,
    help: '<b>❓ Ayuda de ASG Academy</b>\n\nAbre la Mini App para lecciones y quizzes. Los botones de abajo: avisos, canal y progreso.\n\n<code>/start</code> bienvenida\n<code>/open</code> abrir Academy\n<code>/reminders</code> avisos diarios\n<code>/help</code> esta nota',
    open: '<b>🚀 ASG Academy</b>\nAbre la Mini App y sigue donde lo dejaste.',
    remOn: (at) => `Recordatorios activados. Escribiré una vez al día a las ${at}, solo si la lección de hoy sigue pendiente.`,
    remOff: 'Recordatorios desactivados. Envía /reminders on para volver a activarlos.',
    remStatus: (on, at) => on ? `Recordatorios activados, a las ${at}.\n/reminders off para parar.\n/reminders 19:30 para cambiar la hora.` : 'Recordatorios desactivados.\n/reminders on para un aviso de estudio al día.',
    remTime: (at) => `Hora del recordatorio: ${at}.`,
    remOnShort: 'Avisos activados',
    remOffShort: 'Avisos desactivados',
    progressEmpty: '<b>🏆 Mi progreso</b>\n\nAún no hay lecciones. Abre Academy y termina la primera lección corta: aquí verás XP y racha.',
    progress: (s) => `<b>🏆 Mi progreso</b>\n\n⭐️ XP: <b>${s.xp}</b>\n🔥 Racha: <b>${s.streak}</b> día${s.streak === 1 ? '' : 's'}\n📘 Lecciones: <b>${s.lessons}</b>\n🎓 Cursos terminados: <b>${s.completed.length}</b>${s.completed.length ? '\n' + s.completed.map(id => '• ' + escapeHtml((COURSES[id] && COURSES[id].code) || id)).join('\n') : ''}`,
    award: (course, award, s) => `🏆 <b>¡Curso completado!</b>\n\n<b>${escapeHtml(course.code)} · ${escapeHtml(course.name)}</b>\n🎖 Premio: <b>${escapeHtml(award)}</b>\n\n⭐️ XP: <b>${s.xp}</b>\n🔥 Racha: <b>${s.streak}</b>\n\nComparte el logro o sigue con la siguiente lección.`,
  },
  vi: {
    welcome: (name) => `⚡️ <b>Xin chào${name ? ' ' + escapeHtml(name) : ''}!</b> Chào mừng đến ASG Academy.\n\n🎯 Bài học ngắn mỗi ngày về GPU, cụm AI và trung tâm dữ liệu.\n🚀 Câu hỏi tương tác, tiến độ gắn với tài khoản Telegram này.`,
    help: '<b>❓ Trợ giúp ASG Academy</b>\n\nMở Mini App để học và làm bài. Các nút bên dưới: nhắc học, kênh và tiến độ.\n\n<code>/start</code> chào\n<code>/open</code> mở Academy\n<code>/reminders</code> nhắc học mỗi ngày\n<code>/help</code> ghi chú này',
    open: '<b>🚀 ASG Academy</b>\nMở Mini App và học tiếp từ chỗ bạn dừng.',
    remOn: (at) => `Đã bật nhắc học. Tôi sẽ nhắn một lần mỗi ngày lúc ${at}, chỉ khi bài hôm nay vẫn chưa xong.`,
    remOff: 'Đã tắt nhắc học. Gửi /reminders on để bật lại.',
    remStatus: (on, at) => on ? `Nhắc học đang bật, lúc ${at}.\n/reminders off để dừng.\n/reminders 19:30 để đổi giờ.` : 'Nhắc học đang tắt.\n/reminders on để nhận một lời nhắc mỗi ngày.',
    remTime: (at) => `Giờ nhắc học: ${at}.`,
    remOnShort: 'Đã bật nhắc học',
    remOffShort: 'Đã tắt nhắc học',
    progressEmpty: '<b>🏆 Tiến độ của tôi</b>\n\nChưa có bài học. Mở Academy và hoàn thành bài ngắn đầu tiên — XP và chuỗi ngày sẽ hiện ở đây.',
    progress: (s) => `<b>🏆 Tiến độ của tôi</b>\n\n⭐️ XP: <b>${s.xp}</b>\n🔥 Chuỗi: <b>${s.streak}</b> ngày\n📘 Bài học: <b>${s.lessons}</b>\n🎓 Khóa đã xong: <b>${s.completed.length}</b>${s.completed.length ? '\n' + s.completed.map(id => '• ' + escapeHtml((COURSES[id] && COURSES[id].code) || id)).join('\n') : ''}`,
    award: (course, award, s) => `🏆 <b>Hoàn thành khóa học!</b>\n\n<b>${escapeHtml(course.code)} · ${escapeHtml(course.name)}</b>\n🎖 Thành tích: <b>${escapeHtml(award)}</b>\n\n⭐️ XP: <b>${s.xp}</b>\n🔥 Chuỗi: <b>${s.streak}</b>\n\nChia sẻ thành tích, hoặc học tiếp bài sau.`,
  },
  pt: {
    welcome: (name) => `⚡️ <b>Olá${name ? ' ' + escapeHtml(name) : ''}!</b> Bem-vindo à ASG Academy.\n\n🎯 Lições curtas todos os dias sobre GPU, clusters de IA e data centers.\n🚀 Quizzes interativos, com o progresso salvo nesta conta do Telegram.`,
    help: '<b>❓ Ajuda da ASG Academy</b>\n\nAbra o Mini App para lições e quizzes. Os botões abaixo: lembretes, canal e progresso.\n\n<code>/start</code> boas-vindas\n<code>/open</code> abrir a Academy\n<code>/reminders</code> lembretes diários\n<code>/help</code> esta nota',
    open: '<b>🚀 ASG Academy</b>\nAbra o Mini App e continue de onde parou.',
    remOn: (at) => `Lembretes ligados. Vou escrever uma vez por dia às ${at}, só se a lição de hoje ainda estiver aberta.`,
    remOff: 'Lembretes desligados. Envie /reminders on para ligar de novo.',
    remStatus: (on, at) => on ? `Lembretes ligados, às ${at}.\n/reminders off para parar.\n/reminders 19:30 para mudar o horário.` : 'Lembretes desligados.\n/reminders on para um lembrete de estudo por dia.',
    remTime: (at) => `Horário do lembrete: ${at}.`,
    remOnShort: 'Lembretes ligados',
    remOffShort: 'Lembretes desligados',
    progressEmpty: '<b>🏆 Meu progresso</b>\n\nAinda não há lições. Abra a Academy e conclua a primeira lição curta — XP e sequência aparecem aqui.',
    progress: (s) => `<b>🏆 Meu progresso</b>\n\n⭐️ XP: <b>${s.xp}</b>\n🔥 Sequência: <b>${s.streak}</b> dia${s.streak === 1 ? '' : 's'}\n📘 Lições: <b>${s.lessons}</b>\n🎓 Cursos concluídos: <b>${s.completed.length}</b>${s.completed.length ? '\n' + s.completed.map(id => '• ' + escapeHtml((COURSES[id] && COURSES[id].code) || id)).join('\n') : ''}`,
    award: (course, award, s) => `🏆 <b>Curso concluído!</b>\n\n<b>${escapeHtml(course.code)} · ${escapeHtml(course.name)}</b>\n🎖 Conquista: <b>${escapeHtml(award)}</b>\n\n⭐️ XP: <b>${s.xp}</b>\n🔥 Sequência: <b>${s.streak}</b>\n\nCompartilhe a conquista ou siga para a próxima lição.`,
  },
  ar: {
    welcome: (name) => `⚡️ <b>مرحبًا${name ? ' ' + escapeHtml(name) : ''}!</b> أهلًا بك في ASG Academy.\n\n🎯 دروس يومية قصيرة عن وحدات GPU وعناقيد الذكاء الاصطناعي ومراكز البيانات.\n🚀 اختبارات تفاعلية، ويُحفظ التقدّم على حساب Telegram هذا.`,
    help: '<b>❓ مساعدة ASG Academy</b>\n\nافتح التطبيق المصغّر للدروس والاختبارات. الأزرار أدناه: التذكير والقناة والتقدّم.\n\n<code>/start</code> ترحيب\n<code>/open</code> فتح الأكاديمية\n<code>/reminders</code> تذكير يومي\n<code>/help</code> هذه الملاحظة',
    open: '<b>🚀 ASG Academy</b>\nافتح التطبيق المصغّر وتابع من حيث توقفت.',
    remOn: (at) => `التذكير مفعّل. سأكتب مرة يوميًا عند ${at} فقط إذا بقي درس اليوم مفتوحًا.`,
    remOff: 'التذكير متوقف. أرسل /reminders on لإعادة تشغيله.',
    remStatus: (on, at) => on ? `التذكير مفعّل عند ${at}.\n/reminders off للإيقاف.\n/reminders 19:30 لتغيير الوقت.` : 'التذكير متوقف.\n/reminders on لتذكير دراسي واحد يوميًا.',
    remTime: (at) => `وقت التذكير: ${at}.`,
    remOnShort: 'التذكير مفعّل',
    remOffShort: 'التذكير متوقف',
    progressEmpty: '<b>🏆 تقدّمي</b>\n\nلا دروس بعد. افتح الأكاديمية وأنهِ أول درس قصير — ستظهر نقاط XP والسلسلة هنا.',
    progress: (s) => `<b>🏆 تقدّمي</b>\n\n⭐️ XP: <b>${s.xp}</b>\n🔥 السلسلة: <b>${s.streak}</b> يوم\n📘 الدروس: <b>${s.lessons}</b>\n🎓 الدورات المكتملة: <b>${s.completed.length}</b>${s.completed.length ? '\n' + s.completed.map(id => '• ' + escapeHtml((COURSES[id] && COURSES[id].code) || id)).join('\n') : ''}`,
    award: (course, award, s) => `🏆 <b>اكتملت الدورة!</b>\n\n<b>${escapeHtml(course.code)} · ${escapeHtml(course.name)}</b>\n🎖 الإنجاز: <b>${escapeHtml(award)}</b>\n\n⭐️ XP: <b>${s.xp}</b>\n🔥 السلسلة: <b>${s.streak}</b>\n\nشارك الإنجاز أو تابع الدرس التالي.`,
  },
  id: {
    welcome: (name) => `⚡️ <b>Halo${name ? ' ' + escapeHtml(name) : ''}!</b> Selamat datang di ASG Academy.\n\n🎯 Pelajaran singkat setiap hari tentang GPU, cluster AI, dan pusat data.\n🚀 Kuis interaktif, progres tersimpan di akun Telegram ini.`,
    help: '<b>❓ Bantuan ASG Academy</b>\n\nBuka Mini App untuk pelajaran dan kuis. Tombol di bawah: pengingat, channel, dan progres.\n\n<code>/start</code> sambutan\n<code>/open</code> buka Academy\n<code>/reminders</code> pengingat harian\n<code>/help</code> catatan ini',
    open: '<b>🚀 ASG Academy</b>\nBuka Mini App dan lanjutkan dari terakhir kali.',
    remOn: (at) => `Pengingat aktif. Saya akan menulis sekali sehari pukul ${at}, hanya jika pelajaran hari ini masih terbuka.`,
    remOff: 'Pengingat nonaktif. Kirim /reminders on untuk menyalakannya lagi.',
    remStatus: (on, at) => on ? `Pengingat aktif, pukul ${at}.\n/reminders off untuk berhenti.\n/reminders 19:30 untuk mengubah waktu.` : 'Pengingat nonaktif.\n/reminders on untuk satu pengingat belajar sehari.',
    remTime: (at) => `Waktu pengingat: ${at}.`,
    remOnShort: 'Pengingat aktif',
    remOffShort: 'Pengingat nonaktif',
    progressEmpty: '<b>🏆 Progres saya</b>\n\nBelum ada pelajaran. Buka Academy dan selesaikan pelajaran singkat pertama — XP dan streak akan muncul di sini.',
    progress: (s) => `<b>🏆 Progres saya</b>\n\n⭐️ XP: <b>${s.xp}</b>\n🔥 Streak: <b>${s.streak}</b> hari\n📘 Pelajaran: <b>${s.lessons}</b>\n🎓 Kursus selesai: <b>${s.completed.length}</b>${s.completed.length ? '\n' + s.completed.map(id => '• ' + escapeHtml((COURSES[id] && COURSES[id].code) || id)).join('\n') : ''}`,
    award: (course, award, s) => `🏆 <b>Kursus selesai!</b>\n\n<b>${escapeHtml(course.code)} · ${escapeHtml(course.name)}</b>\n🎖 Pencapaian: <b>${escapeHtml(award)}</b>\n\n⭐️ XP: <b>${s.xp}</b>\n🔥 Streak: <b>${s.streak}</b>\n\nBagikan pencapaian, atau lanjut ke pelajaran berikutnya.`,
  },
};

export const copy = lang => T[langOf(lang)] || T.en;

export function welcomeHtml(user) {
  const lang = langOf(user && user.language);
  return copy(lang).welcome(user && user.firstName);
}

export function progressHtml(user) {
  const lang = langOf(user && user.language);
  const c = copy(lang);
  const s = progressStats(user);
  if (!s.xp && !s.lessons && !s.completed.length) return c.progressEmpty;
  return c.progress(s);
}

export function awardHtml(user, courseId) {
  const lang = langOf(user && user.language);
  const course = COURSES[courseId] || COURSES.asgf;
  const award = course.award[lang] || course.award.en;
  return copy(lang).award(course, award, progressStats(user));
}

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
    sendPhoto: (chatId, photo, extra = {}) => api('sendPhoto', { chat_id: chatId, photo, ...extra }),
    editMarkup: (chatId, messageId, reply_markup) => api('editMessageReplyMarkup', { chat_id: chatId, message_id: messageId, reply_markup }),
    answer: (id, text) => api('answerCallbackQuery', { callback_query_id: id, ...(text ? { text } : {}) }),
    setWebhook: (url, secret) => api('setWebhook', { url, ...(secret ? { secret_token: secret } : {}), allowed_updates: ['message', 'callback_query'] }),
    setCommands: () => api('setMyCommands', { commands: [
      { command: 'start', description: 'Open ASG Academy' },
      { command: 'open', description: 'Open the Mini App' },
      { command: 'reminders', description: 'Daily study reminders' },
      { command: 'help', description: 'Help and buttons' },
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
    if (L === 'pt') return info.missed >= 14 ? 'O curso está esperando. Uma revisão de 5 minutos recupera o ritmo.' : `${info.missed} dias sem estudar. Uma lição curta recupera o ritmo.`;
    if (L === 'ar') return info.missed >= 14 ? 'الدورة بانتظارك. مراجعة لخمس دقائق تعيد الإيقاع.' : `${info.missed} أيام بلا درس. درس قصير يعيد الإيقاع.`;
    if (L === 'id') return info.missed >= 14 ? 'Kursus menunggu Anda. Ulasan 5 menit mengembalikan ritme.' : `${info.missed} hari tanpa pelajaran. Satu pelajaran singkat mengembalikan ritme.`;
    return info.missed >= 14 ? 'Your course is waiting. A 5-minute review brings the rhythm back.' : `${info.missed} days without a lesson. One short lesson brings the rhythm back.`;
  }
  if (info.streak >= 2) {
    if (L === 'ru') return `Серия: ${info.streak} дн. Один урок сегодня продлит её до ${info.streak + 1}.`;
    if (L === 'es') return `Racha: ${info.streak} días. Una lección hoy la alarga a ${info.streak + 1}.`;
    if (L === 'vi') return `Chuỗi: ${info.streak} ngày. Một bài hôm nay sẽ kéo lên ${info.streak + 1}.`;
    if (L === 'pt') return `Sequência: ${info.streak} dias. Uma lição hoje leva a ${info.streak + 1}.`;
    if (L === 'ar') return `السلسلة: ${info.streak} أيام. درس واحد اليوم يرفعها إلى ${info.streak + 1}.`;
    if (L === 'id') return `Streak: ${info.streak} hari. Satu pelajaran hari ini menaikkannya ke ${info.streak + 1}.`;
    return `Streak: ${info.streak} days. One lesson today takes it to ${info.streak + 1}.`;
  }
  if (info.due >= 5) {
    if (L === 'ru') return `Пора повторить: ${info.due} вопросов. Память ещё держит их.`;
    if (L === 'es') return `Toca repasar: ${info.due} preguntas. La memoria aún las sostiene.`;
    if (L === 'vi') return `Đến lúc ôn: ${info.due} câu. Trí nhớ vẫn còn giữ chúng.`;
    if (L === 'pt') return `Hora de revisar: ${info.due} perguntas. A memória ainda as guarda.`;
    if (L === 'ar') return `حان وقت المراجعة: ${info.due} أسئلة. الذاكرة ما زالت تحتفظ بها.`;
    if (L === 'id') return `Saatnya mengulang: ${info.due} pertanyaan. Ingatan masih menyimpannya.`;
    return `Time to review: ${info.due} questions. Memory still holds them.`;
  }
  if (info.topic) {
    if (L === 'ru') return `Следующая тема: «${info.topic}». Займёт 5 минут.`;
    if (L === 'es') return `Siguiente tema: «${info.topic}». Unos 5 minutos.`;
    if (L === 'vi') return `Chủ đề tiếp theo: «${info.topic}». Khoảng 5 phút.`;
    if (L === 'pt') return `Próximo tema: «${info.topic}». Cerca de 5 minutos.`;
    if (L === 'ar') return `الموضوع التالي: «${info.topic}». حوالي 5 دقائق.`;
    if (L === 'id') return `Topik berikutnya: «${info.topic}». Sekitar 5 menit.`;
    return `Next topic: "${info.topic}". About 5 minutes.`;
  }
  if (L === 'ru') return 'Твои 5 минут. Один короткий урок сегодня.';
  if (L === 'es') return 'Tus 5 minutos. Una lección corta hoy.';
  if (L === 'vi') return '5 phút của bạn. Một bài ngắn hôm nay.';
  if (L === 'pt') return 'Seus 5 minutos. Uma lição curta hoje.';
  if (L === 'ar') return 'دقائقك الخمس. درس قصير اليوم.';
  if (L === 'id') return '5 menit Anda. Satu pelajaran singkat hari ini.';
  return 'Your 5 minutes. One short lesson today.';
}
