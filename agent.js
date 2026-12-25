// AI tutor: a machine-readable view of the course and the learner's progress, for the learner's own agent
// (Claude, ChatGPT, Gemini, ...), plus setup for the ASG Academy MCP server.
// Self-contained: Settings mounts agentPanel(); data-agent opens renderAgent(). Needs window.APP from app.js.
(() => {
'use strict';
const SITE = 'https://asgcompute.github.io/NCA-AIIO-trainer/';
// Address of the hosted MCP server; empty until it is deployed (then ChatGPT and claude.ai can connect by URL).
const REMOTE = 'https://asg-academy-mcp.fly.dev/mcp';
// Personal connector address: ?u= keeps the learner's progress in every new chat without an account (one id per device).
const MY = (() => {
  try {
    let u = localStorage.getItem('asg-mcp-u');
    if (!/^[\w-]{16,64}$/.test(u || '')) { u = crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 14); localStorage.setItem('asg-mcp-u', u); }
    return REMOTE + '?u=' + u;
  } catch (e) { return REMOTE; }
})();

// Strings: Russian originals, translated here so this file does not touch the shared tables.
const T = {
  en: {
    'ИИ-репетитор': 'AI tutor',
    'Дай свой курс ИИ-агенту (Claude, ChatGPT, Gemini), и он будет учить тебя по методике тренажёра.': 'Give your course to an AI agent (Claude, ChatGPT, Gemini) and it will teach you with the trainer\'s method.',
    'Открыть': 'Open',
    'Учись с ИИ-агентом': 'Learn with an AI agent',
    'Твой ассистент получает весь курс в машиночитаемом виде, твой прогресс и инструкцию, как учить: сначала вопрос, потом объяснение, повторение в нужный день.': 'Your assistant gets the whole course in machine-readable form, your progress and instructions on how to teach: question first, then the explanation, reviews on the right day.',
    'Быстрый старт': 'Quick start',
    'Скопируй промпт и вставь в чат с любым ассистентом. Если он не открывает ссылки, приложи файл курса из шага 2.': 'Copy the prompt and paste it into a chat with any assistant. If it can\'t open links, attach the course file from step 2.',
    'Добавить мой прогресс': 'Include my progress',
    'Скопировать промпт': 'Copy prompt',
    'Посмотреть промпт': 'Preview prompt',
    'Промпт скопирован. Вставь его в чат с ассистентом': 'Prompt copied. Paste it into a chat with your assistant',
    'Файл курса': 'Course file',
    'Весь курс одним файлом: программа экзамена, конспект, карточки и {0} вопросов с ответами и объяснениями.': 'The whole course in one file: exam blueprint, cheat sheet, flashcards and {0} questions with answers and explanations.',
    'Скачать Markdown': 'Download Markdown',
    'Скачать JSON': 'Download JSON',
    'Поделиться': 'Share',
    'Ссылка на файл': 'File link',
    'Ссылка скопирована': 'Link copied',
    'Файл сохранён': 'File saved',
    'Markdown удобнее для чата, JSON — для программ и своих агентов.': 'Markdown suits chats; JSON suits programs and your own agents.',
    'Подключить MCP-сервер': 'Connect the MCP server',
    'Самый мощный вариант: агент сам берёт вопросы, проверяет ответы, ведёт интервальное повторение и показывает интерактивные карточки прямо в чате.': 'The most powerful option: the agent fetches questions, checks answers, runs spaced repetition and shows interactive cards right in the chat.',
    'Нужен Node.js 18+. Добавь в файл настроек:': 'Requires Node.js 18+. Add to the settings file:',
    'Выполни в терминале:': 'Run in a terminal:',
    'ChatGPT и claude.ai подключают серверы по адресу. Адрес появится, когда сервер будет размещён в интернете; пока используй Claude Desktop, Claude Code, Cursor или VS Code.': 'ChatGPT and claude.ai connect servers by URL. The URL will appear once the server is hosted online; until then use Claude Desktop, Claude Code, Cursor or VS Code.',
    'Добавь коннектор по адресу:': 'Add a connector with this URL:',
    'Скопировано': 'Copied',
    'Скопировать': 'Copy',
    'Синхронизация с приложением': 'Sync with the app',
    'Скопируй код прогресса и дай его агенту: он подхватит твои ошибки и повторения (инструмент import_app_progress). Чтобы вернуть результаты, попроси агента сделать код (export_app_progress) и вставь его в Профиле.': 'Copy your progress code and give it to the agent: it picks up your mistakes and reviews (import_app_progress tool). To bring results back, ask the agent for a code (export_app_progress) and paste it in Profile.',
    'Скопировать код прогресса': 'Copy progress code',
    'Код скопирован': 'Code copied',
    'Инструменты сервера': 'Server tools',
    'Подробнее и для разработчиков': 'More, and for developers',
    'Неофициальные материалы по открытой программе экзамена. Твои данные никуда не отправляются: всё копируется только по твоей команде.': 'Unofficial material based on the public exam blueprint. Nothing is sent anywhere: everything is copied only when you tap.',
    'Выдели текст и скопируй вручную': 'Select the text and copy it manually',
    'Не удалось подготовить файл': 'Could not prepare the file',
    'Подключи ASG Academy к своему ассистенту. Он сам будет давать уроки, тесты и пробные экзамены с карточками прямо в чате и помнить твой прогресс.': 'Connect ASG Academy to your assistant. It will give you lessons, quizzes and mock exams with cards right in the chat, and remember your progress.',
    'Это твой личный адрес: по нему ассистент помнит твой прогресс в каждом новом чате. Не публикуй его.': 'This is your personal address: with it the assistant remembers your progress in every new chat. Don\'t post it publicly.',
    'Адрес коннектора': 'Connector address',
    'Выбери ассистента:': 'Pick your assistant:',
    'Потом просто напиши ассистенту: «Учи меня по {0}».': 'Then just tell it: "Teach me {0}".',
    'Адрес скопирован. В Claude: «Добавить свой коннектор» → вставь адрес → «Подключить».': 'Address copied. In Claude: "Add custom connector" → paste it → "Connect".',
    'Адрес скопирован. В ChatGPT: «Приложения и коннекторы» → «Создать» → вставь адрес.': 'Address copied. In ChatGPT: "Apps & Connectors" → "Create" → paste it.',
    'Команда скопирована. Выполни её в терминале.': 'Command copied. Run it in a terminal.',
    'Открываем {0}…': 'Opening {0}…',
    'Без MCP: промпт и файл курса': 'Without MCP: prompt and course file',
    'Для ассистентов без коннекторов: скопируй промпт или дай им файл курса.': 'For assistants without connectors: copy the prompt or give them the course file.',
  },
  es: {
    'ИИ-репетитор': 'Tutor de IA',
    'Дай свой курс ИИ-агенту (Claude, ChatGPT, Gemini), и он будет учить тебя по методике тренажёра.': 'Dale tu curso a un agente de IA (Claude, ChatGPT, Gemini) y te enseñará con el método de la app.',
    'Открыть': 'Abrir',
    'Учись с ИИ-агентом': 'Aprende con un agente de IA',
    'Твой ассистент получает весь курс в машиночитаемом виде, твой прогресс и инструкцию, как учить: сначала вопрос, потом объяснение, повторение в нужный день.': 'Tu asistente recibe todo el curso en formato legible por máquina, tu progreso e instrucciones para enseñar: primero la pregunta, luego la explicación, repasos el día justo.',
    'Быстрый старт': 'Inicio rápido',
    'Скопируй промпт и вставь в чат с любым ассистентом. Если он не открывает ссылки, приложи файл курса из шага 2.': 'Copia el prompt y pégalo en el chat de cualquier asistente. Si no abre enlaces, adjunta el archivo del curso del paso 2.',
    'Добавить мой прогресс': 'Incluir mi progreso',
    'Скопировать промпт': 'Copiar prompt',
    'Посмотреть промпт': 'Ver el prompt',
    'Промпт скопирован. Вставь его в чат с ассистентом': 'Prompt copiado. Pégalo en el chat con tu asistente',
    'Файл курса': 'Archivo del curso',
    'Весь курс одним файлом: программа экзамена, конспект, карточки и {0} вопросов с ответами и объяснениями.': 'Todo el curso en un archivo: temario del examen, resumen, tarjetas y {0} preguntas con respuestas y explicaciones.',
    'Скачать Markdown': 'Descargar Markdown',
    'Скачать JSON': 'Descargar JSON',
    'Поделиться': 'Compartir',
    'Ссылка на файл': 'Enlace al archivo',
    'Ссылка скопирована': 'Enlace copiado',
    'Файл сохранён': 'Archivo guardado',
    'Markdown удобнее для чата, JSON — для программ и своих агентов.': 'Markdown va mejor en chats; JSON, en programas y agentes propios.',
    'Подключить MCP-сервер': 'Conectar el servidor MCP',
    'Самый мощный вариант: агент сам берёт вопросы, проверяет ответы, ведёт интервальное повторение и показывает интерактивные карточки прямо в чате.': 'La opción más potente: el agente toma preguntas, corrige respuestas, lleva el repaso espaciado y muestra tarjetas interactivas en el chat.',
    'Нужен Node.js 18+. Добавь в файл настроек:': 'Requiere Node.js 18+. Añade al archivo de configuración:',
    'Выполни в терминале:': 'Ejecuta en una terminal:',
    'ChatGPT и claude.ai подключают серверы по адресу. Адрес появится, когда сервер будет размещён в интернете; пока используй Claude Desktop, Claude Code, Cursor или VS Code.': 'ChatGPT y claude.ai conectan servidores por URL. La URL aparecerá cuando el servidor esté publicado; mientras tanto usa Claude Desktop, Claude Code, Cursor o VS Code.',
    'Добавь коннектор по адресу:': 'Añade un conector con esta URL:',
    'Скопировано': 'Copiado',
    'Скопировать': 'Copiar',
    'Синхронизация с приложением': 'Sincronizar con la app',
    'Скопируй код прогресса и дай его агенту: он подхватит твои ошибки и повторения (инструмент import_app_progress). Чтобы вернуть результаты, попроси агента сделать код (export_app_progress) и вставь его в Профиле.': 'Copia tu código de progreso y dáselo al agente: recogerá tus errores y repasos (herramienta import_app_progress). Para traer los resultados, pide un código al agente (export_app_progress) y pégalo en Perfil.',
    'Скопировать код прогресса': 'Copiar código de progreso',
    'Код скопирован': 'Código copiado',
    'Инструменты сервера': 'Herramientas del servidor',
    'Подробнее и для разработчиков': 'Más detalles y para desarrolladores',
    'Неофициальные материалы по открытой программе экзамена. Твои данные никуда не отправляются: всё копируется только по твоей команде.': 'Material no oficial basado en el temario público. No se envía nada: todo se copia solo cuando tú lo pides.',
    'Выдели текст и скопируй вручную': 'Selecciona el texto y cópialo a mano',
    'Не удалось подготовить файл': 'No se pudo preparar el archivo',
    'Подключи ASG Academy к своему ассистенту. Он сам будет давать уроки, тесты и пробные экзамены с карточками прямо в чате и помнить твой прогресс.': 'Conecta ASG Academy a tu asistente. Te dará lecciones, tests y exámenes de prueba con tarjetas en el chat y recordará tu progreso.',
    'Это твой личный адрес: по нему ассистент помнит твой прогресс в каждом новом чате. Не публикуй его.': 'Es tu dirección personal: con ella el asistente recuerda tu progreso en cada chat nuevo. No la publiques.',
    'Адрес коннектора': 'Dirección del conector',
    'Выбери ассистента:': 'Elige tu asistente:',
    'Потом просто напиши ассистенту: «Учи меня по {0}».': 'Luego dile: «Enséñame {0}».',
    'Адрес скопирован. В Claude: «Добавить свой коннектор» → вставь адрес → «Подключить».': 'Dirección copiada. En Claude: «Añadir conector personalizado» → pégala → «Conectar».',
    'Адрес скопирован. В ChatGPT: «Приложения и коннекторы» → «Создать» → вставь адрес.': 'Dirección copiada. En ChatGPT: «Apps y conectores» → «Crear» → pégala.',
    'Команда скопирована. Выполни её в терминале.': 'Comando copiado. Ejecútalo en una terminal.',
    'Открываем {0}…': 'Abriendo {0}…',
    'Без MCP: промпт и файл курса': 'Sin MCP: prompt y archivo del curso',
    'Для ассистентов без коннекторов: скопируй промпт или дай им файл курса.': 'Para asistentes sin conectores: copia el prompt o dales el archivo del curso.',
  },
};
if (typeof LANG !== 'undefined' && T[LANG] && typeof DICT !== 'undefined') Object.keys(T[LANG]).forEach(k => { if (!Object.prototype.hasOwnProperty.call(DICT, k)) DICT[k] = T[LANG][k]; });
const t = (k, ...a) => tr(k, ...a);
const A = () => window.APP || null;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const toast = m => (A() && A().toast ? A().toast(m) : null);
const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };

const PROMPT_TXT = {
  en: { intro: 'You are my tutor for the {0} ({1}) certification exam.', file: 'Course material: {0}\nRead it first and teach only from it. If you cannot open links, tell me and I will attach the file.', mcp: 'Best way: the ASG Academy MCP server, ' + MY + ' (add it as a connector). If it is connected, use its tools (get_progress, get_lesson, get_quiz, check_answer) instead of the file.', prog: 'My progress from the ASG Academy app ({0}):', start: 'Start by asking what I want to do today and how much time I have. Talk to me in English.', ready: 'readiness', answered: 'answered', acc: 'accuracy', exam: 'last mock exam', weak: 'weakest topics', due: 'due for review now', none: 'not started yet', mistakes: 'questions I got wrong (ids)' },
  ru: { intro: 'Ты мой репетитор по экзамену {0} ({1}).', file: 'Материалы курса: {0}\nСначала прочитай их и учи только по ним. Если не можешь открыть ссылку, скажи, и я приложу файл.', mcp: 'Лучший способ: MCP-сервер ASG Academy, ' + MY + ' (добавь как коннектор). Если он подключён, используй его инструменты (get_progress, get_lesson, get_quiz, check_answer) вместо файла.', prog: 'Мой прогресс в приложении ASG Academy ({0}):', start: 'Начни с вопроса, чем я хочу заняться сегодня и сколько у меня времени. Говори со мной по-русски.', ready: 'готовность', answered: 'ответов', acc: 'точность', exam: 'последний пробный экзамен', weak: 'слабые темы', due: 'пора повторить сейчас', none: 'ещё не начинал', mistakes: 'вопросы, где я ошибся (id)' },
  es: { intro: 'Eres mi tutor para el examen de certificación {0} ({1}).', file: 'Material del curso: {0}\nLéelo primero y enseña solo con él. Si no puedes abrir enlaces, dímelo y adjuntaré el archivo.', mcp: 'La mejor opción: el servidor MCP de ASG Academy, ' + MY + ' (añádelo como conector). Si está conectado, usa sus herramientas (get_progress, get_lesson, get_quiz, check_answer) en lugar del archivo.', prog: 'Mi progreso en la app ASG Academy ({0}):', start: 'Empieza preguntando qué quiero hacer hoy y cuánto tiempo tengo. Háblame en español.', ready: 'preparación', answered: 'respondidas', acc: 'acierto', exam: 'último simulacro', weak: 'temas más débiles', due: 'pendientes de repaso ahora', none: 'aún sin empezar', mistakes: 'preguntas falladas (ids)' },
};

// ── data ──
let core = null;
const loadCore = () => core || (core = import('./mcp/pack-core.mjs'));
const meta = () => COURSES[COURSE] || {};
const packUrl = (ext, lang = LANG) => `${SITE}ai/packs/${COURSE}/${lang}.${ext}`;
async function buildPack() {
  const m = await loadCore();
  const raw = { Q, G, DOMAINS, TOPICS, NOTES, BASICS, COURSE_UI: typeof COURSE_UI !== 'undefined' ? COURSE_UI : null, VIDEOS: typeof VIDEOS !== 'undefined' ? VIDEOS : null };
  return { m, pack: m.packFromRaw(JSON.parse(JSON.stringify(raw)), meta(), COURSE, LANG) };
}
// Learner snapshot from the app state, in the same terms the MCP server uses.
// Recall probability with the app's FSRS model (same formula as app.js and mcp/tutor.mjs).
const recallOf = (c, t) => { if (!c) return 0; let s = c.s, l = c.l; if (!s && c.b) { s = [0, 0.4, 1, 3, 7, 16][c.b]; l = c.due ? c.due - [0, 6e5, 864e5, 2592e5, 6048e5, 13824e5][c.b] : t; } return s ? Math.pow(1 + 19 / 81 * Math.max(0, t - l) / 864e5 / s, -0.5) : 0; };
function snapshot() {
  const S = A() && A().S; if (!S) return null;
  const cards = S.cards || {}, now = Date.now();
  const ids = Q.map(q => ({ id: 'q' + hash(q.key), t: q.t, d: q.d }));
  const topics = Object.keys(TOPICS).map(k => { const qs = ids.filter(q => q.t === k); const m = qs.length ? qs.reduce((a, q) => a + recallOf(cards[q.id], now), 0) / qs.length : 0; return { id: k, title: TOPICS[k], mastery: Math.round(m * 100), seen: qs.filter(q => cards[q.id]).length }; });
  const doms = Object.keys(DOMAINS).map(d => { const ts = topics.filter(x => 'd' + x.id.split('.')[0] === d); return { id: d, w: DOMAINS[d].w || 1, m: ts.length ? ts.reduce((a, x) => a + x.mastery, 0) / ts.length : 0 }; });
  const wsum = doms.reduce((a, d) => a + d.w, 0) || 1;
  const due = Object.values(cards).filter(c => c && c.due <= now).length;
  const wrong = ids.filter(q => cards[q.id] && cards[q.id].w > cards[q.id].c).map(q => q.id).slice(0, 20);
  const st = S.stats || {}, last = (S.exams || [])[S.exams.length - 1];
  return {
    readiness: Math.round(doms.reduce((a, d) => a + d.w * d.m, 0) / wsum), answered: st.answered || 0, accuracy: st.answered ? Math.round(st.correct / st.answered * 100) : null,
    lastExam: last ? Math.round(last.score * 100) : null, due, wrong,
    weak: topics.filter(x => x.seen).sort((a, b) => a.mastery - b.mastery).slice(0, 4),
    started: !!(st.answered || Object.keys(cards).length),
  };
}
function prompt(pack, withProgress) {
  const P = PROMPT_TXT[LANG] || PROMPT_TXT.en, c = meta();
  const L = [P.intro.replace('{0}', c.code).replace('{1}', c.name), '', P.file.replace('{0}', packUrl('md')), P.mcp, '', pack.tutor.instructions, '', ...pack.tutor.method.map(x => `- ${x.name}: ${x.how}`), '', pack.tutor.answerFormat];
  if (withProgress) {
    const s = snapshot();
    L.push('', P.prog.replace('{0}', new Date().toISOString().slice(0, 10)));
    if (!s || !s.started) L.push('- ' + P.none);
    else {
      L.push(`- ${P.ready} ${s.readiness}%, ${P.answered} ${s.answered}${s.accuracy != null ? `, ${P.acc} ${s.accuracy}%` : ''}${s.lastExam != null ? `, ${P.exam} ${s.lastExam}%` : ''}`);
      if (s.weak.length) L.push(`- ${P.weak}: ${s.weak.map(w => `${w.id} ${w.title} (${w.mastery}%)`).join('; ')}`);
      L.push(`- ${P.due}: ${s.due}`);
      if (s.wrong.length) L.push(`- ${P.mistakes}: ${s.wrong.join(', ')}`);
    }
  }
  L.push('', P.start);
  return L.join('\n');
}
function progressCode() {
  const S = A() && A().S; if (!S) return '';
  const json = JSON.stringify(S), k = hash('aiio-path' + (meta().ls || '') + ':' + json + ':' + json.length);
  return btoa(unescape(encodeURIComponent(JSON.stringify({ s: S, k }))));
}

// ── helpers ──
function copy(text, ok) {
  const done = () => toast(ok || t('Скопировано'));
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
  fallbackCopy(text, done);
}
function fallbackCopy(text, done) {
  const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0;top:0'; document.body.appendChild(ta); ta.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} ta.remove(); ok ? done() : toast(t('Выдели текст и скопируй вручную'));
}
function download(name, text, type) {
  try {
    const url = URL.createObjectURL(new Blob([text], { type })); const a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); toast(t('Файл сохранён'));
  } catch (e) { toast(t('Не удалось подготовить файл')); }
}
const fileName = ext => `${(meta().code || COURSE).toLowerCase()}-${LANG}.${ext}`;

// ── view ──
const CSS = `
.ag{display:grid;gap:14px;min-width:0}.ag>*,.ag-hero>*{min-width:0}
.ag-hero{display:grid;gap:10px;padding:18px;border-radius:var(--r,18px);background:radial-gradient(120% 140% at 100% 0,color-mix(in srgb,var(--green,#76b900) 28%,transparent),transparent 60%),var(--surface,#121212);border:1px solid var(--line,#2a2a2a)}
.ag-hero h1{font-size:1.5rem;line-height:1.15}
.ag-logos{display:flex;gap:6px;flex-wrap:wrap}
.ag-logos span{font:700 .72rem/1 var(--mono,monospace);padding:5px 8px;border-radius:8px;background:var(--surface-2,#1b1b1b);color:var(--muted,#aaa)}
.ag-step{display:grid;gap:10px;padding:16px;border-radius:var(--r,18px);background:var(--surface,#121212);border:1px solid var(--line,#2a2a2a)}
.ag-step>header{display:flex;gap:12px;align-items:center}
.ag-n{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:10px;background:var(--green,#76b900);color:var(--on-green,#050505);font:800 1rem/1 var(--f-display,system-ui)}
.ag-step h2{font-size:1.1rem;margin:0}
.ag-sw{display:flex;align-items:center;gap:10px;font-weight:700;cursor:pointer}
.ag-sw input{width:20px;height:20px;accent-color:var(--green,#76b900)}
.ag-btns{display:flex;flex-wrap:wrap;gap:8px}.ag-btns .btn{flex:1 1 140px;width:auto}
.ag pre{margin:0;max-height:260px;overflow:auto;white-space:pre-wrap;word-break:break-word;font:500 .78rem/1.5 var(--mono,monospace);background:var(--surface-2,#1b1b1b);border:1px solid var(--line,#2a2a2a);border-radius:12px;padding:12px}
.ag details>summary{cursor:pointer;font-weight:700;color:var(--green-l,#9be12a)}
.ag-tabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}.ag-tabs::-webkit-scrollbar{display:none}
.ag-tabs button{flex:none;padding:8px 12px;border-radius:10px;background:var(--surface-2,#1b1b1b);color:var(--muted,#aaa);font-weight:800;font-size:.82rem;border:1px solid transparent}
.ag-tabs button.on{color:var(--ink,#fff);border-color:var(--green,#76b900);background:color-mix(in srgb,var(--green,#76b900) 16%,var(--surface-2,#1b1b1b))}
.ag-code{position:relative}.ag-code .ag-cp{position:absolute;top:8px;right:8px;padding:6px 10px;border-radius:8px;background:var(--surface-3,#242424);font-weight:800;font-size:.75rem;color:var(--ink,#fff)}
.ag-tools{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}
.ag-tools span{font:600 .74rem/1.3 var(--mono,monospace);padding:7px 9px;border-radius:9px;background:var(--surface-2,#1b1b1b)}
.ag-tools b{display:block;color:var(--green-l,#9be12a);font-weight:800}
.ag-one{display:flex;gap:8px;align-items:center;padding:6px 6px 6px 14px;border-radius:14px;background:var(--surface-2,#1b1b1b);border:1px solid var(--green,#76b900)}
.ag-one code{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:700 .86rem/1.2 var(--mono,monospace)}
.ag-one .btn{flex:none;width:auto;padding:10px 14px}
.ag-cl{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}
.ag-cl button{display:flex;gap:8px;align-items:center;justify-content:center;padding:12px 10px;border-radius:12px;background:var(--surface-2,#1b1b1b);border:1px solid var(--line,#2a2a2a);font-weight:800;color:var(--ink,#fff)}
.ag-cl button:active{transform:scale(.98)}.ag-cl i{font-style:normal;width:22px;height:22px;border-radius:6px;display:grid;place-items:center;font-size:.7rem;font-weight:900;background:var(--surface-3,#242424)}
.ag-hint{padding:10px 12px;border-radius:12px;background:color-mix(in srgb,var(--green,#76b900) 12%,transparent);font-size:.86rem;line-height:1.4}
.ag-panel{display:grid;grid-template-columns:48px 1fr auto;gap:12px;align-items:center;text-align:left;width:100%;padding:14px;border-radius:var(--r,18px);background:radial-gradient(120% 160% at 100% 0,color-mix(in srgb,var(--green,#76b900) 20%,transparent),transparent 55%),var(--surface,#121212);border:1px solid var(--line,#2a2a2a);color:inherit;font:inherit;cursor:pointer}
.ag-panel .ag-ic{width:48px;height:48px;border-radius:14px;display:grid;place-items:center;background:var(--green,#76b900);color:var(--on-green,#050505)}
.ag-panel .ag-ic svg,.ag-hero svg{width:28px;height:28px}
.ag-panel h3{margin:0 0 2px;font-size:1.02rem}
.ag-panel .ag-go{font-weight:800;color:var(--green-l,#9be12a);font-size:.85rem}
`;
const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="6" width="16" height="12" rx="4"/><path d="M9 11v1M15 11v1M12 2v4M8 18v2M16 18v2"/><path d="M2 12h2M20 12h2"/></svg>';
function css() { if (!document.getElementById('ag-css')) { const s = document.createElement('style'); s.id = 'ag-css'; s.textContent = CSS; document.head.appendChild(s); } }

let withProg = true, showPrompt = false, cached = null;

const CLIENTS = [
  ['claude', 'Claude', 'C', '#d97757'], ['chatgpt', 'ChatGPT', 'G', '#10a37f'], ['cursor', 'Cursor', '⌘', '#8a8a8a'], ['vscode', 'VS Code', 'V', '#2f80ed'], ['claudecode', 'Claude Code', '>_', '#d97757'],
];
const CC_CMD = `claude mcp add --transport http asg-academy ${MY}`;
function connectClient(k) {
  const hint = document.querySelector('[data-agent-hint]');
  const say = txt => { if (hint) { hint.textContent = txt; hint.hidden = false; } };
  if (k === 'claude') { copy(MY, t('Скопировано')); say(t('Адрес скопирован. В Claude: «Добавить свой коннектор» → вставь адрес → «Подключить».')); return window.open('https://claude.ai/settings/connectors', '_blank', 'noopener'); }
  if (k === 'chatgpt') { copy(MY, t('Скопировано')); say(t('Адрес скопирован. В ChatGPT: «Приложения и коннекторы» → «Создать» → вставь адрес.')); return window.open('https://chatgpt.com/#settings/Connectors', '_blank', 'noopener'); }
  if (k === 'cursor') { say(t('Открываем {0}…', 'Cursor')); location.href = 'cursor://anysphere.cursor-deeplink/mcp/install?name=asg-academy&config=' + encodeURIComponent(btoa(JSON.stringify({ url: MY }))); return; }
  if (k === 'vscode') { say(t('Открываем {0}…', 'VS Code')); location.href = 'vscode:mcp/install?' + encodeURIComponent(JSON.stringify({ name: 'asg-academy', type: 'http', url: MY })); return; }
  if (k === 'claudecode') { copy(CC_CMD, t('Скопировано')); say(t('Команда скопирована. Выполни её в терминале.') + '\n' + CC_CMD); }
}

window.agentPanel = function agentPanel() {
  css();
  return `<button class="ag-panel" data-agent><span class="ag-ic">${ICON}</span><span><h3>${t('ИИ-репетитор')}</h3><span class="muted small">${t('Дай свой курс ИИ-агенту (Claude, ChatGPT, Gemini), и он будет учить тебя по методике тренажёра.')}</span></span><span class="ag-go">${t('Открыть')} →</span></button>`;
};

window.renderAgent = async function renderAgent() {
  const app = A(); if (!app) return;
  css();
  if (!cached || cached.key !== COURSE + LANG) { try { cached = { key: COURSE + LANG, ...(await buildPack()) }; } catch (e) { cached = null; toast(t('Не удалось подготовить файл')); return; } }
  const { pack } = cached;
  app.view = 'agent';
  const P = prompt(pack, withProg);
  app.page(`<div class="ag">
    <div class="row" style="justify-content:flex-start"><button class="btn sm dark" data-back style="flex:none">←</button><span></span></div>
    <section class="ag-hero"><span class="ag-n" style="width:44px;height:44px;border-radius:14px">${ICON}</span><h1>${t('ИИ-репетитор')}</h1><p class="muted">${t('Подключи ASG Academy к своему ассистенту. Он сам будет давать уроки, тесты и пробные экзамены с карточками прямо в чате и помнить твой прогресс.')}</p>
      <div class="ag-one" aria-label="${t('Адрес коннектора')}"><code>${esc(MY)}</code><button class="btn sm" data-agent-copy="remote">${t('Скопировать')}</button></div>
      <p class="muted small">${t('Это твой личный адрес: по нему ассистент помнит твой прогресс в каждом новом чате. Не публикуй его.')}</p>
      <p class="muted small">${t('Выбери ассистента:')}</p>
      <div class="ag-cl">${CLIENTS.map(([k, n, ic, col]) => `<button data-agent-client="${k}"><i style="color:${col}">${ic}</i>${n}</button>`).join('')}</div>
      <p class="ag-hint" data-agent-hint hidden style="white-space:pre-wrap"></p>
      <p class="small"><b>${t('Потом просто напиши ассистенту: «Учи меня по {0}».', esc(pack.course.code))}</b></p>
    </section>
    <details class="ag-step"><summary>${t('Без MCP: промпт и файл курса')}</summary>
      <p class="muted small" style="margin-top:8px">${t('Для ассистентов без коннекторов: скопируй промпт или дай им файл курса.')}</p>
    <section class="ag-step"><header><span class="ag-n">A</span><h2>${t('Быстрый старт')}</h2></header>
      <p class="muted small">${t('Скопируй промпт и вставь в чат с любым ассистентом. Если он не открывает ссылки, приложи файл курса из шага 2.')}</p>
      <label class="ag-sw"><input type="checkbox" data-agent-prog ${withProg ? 'checked' : ''}> ${t('Добавить мой прогресс')}</label>
      <button class="btn" data-agent-copy="prompt">${t('Скопировать промпт')}</button>
      <details ${showPrompt ? 'open' : ''} data-agent-details><summary>${t('Посмотреть промпт')}</summary><pre style="margin-top:8px">${esc(P)}</pre></details>
    </section>
    <section class="ag-step"><header><span class="ag-n">B</span><h2>${t('Файл курса')}</h2></header>
      <p class="muted small">${t('Весь курс одним файлом: программа экзамена, конспект, карточки и {0} вопросов с ответами и объяснениями.', pack.questions.length)}</p>
      <div class="ag-btns"><button class="btn sm" data-agent-dl="md">${t('Скачать Markdown')}</button><button class="btn sm dark" data-agent-dl="json">${t('Скачать JSON')}</button>${navigator.canShare ? `<button class="btn sm dark" data-agent-share>${t('Поделиться')}</button>` : ''}<button class="btn sm dark" data-agent-copy="link">${t('Ссылка на файл')}</button></div>
      <p class="muted small">${t('Markdown удобнее для чата, JSON — для программ и своих агентов.')}</p>
    </section>
    <section class="ag-step"><header><span class="ag-n">C</span><h2>${t('Синхронизация с приложением')}</h2></header>
      <p class="muted small">${t('Скопируй код прогресса и дай его агенту: он подхватит твои ошибки и повторения (инструмент import_app_progress). Чтобы вернуть результаты, попроси агента сделать код (export_app_progress) и вставь его в Профиле.')}</p>
      <button class="btn sm dark" data-agent-copy="code">${t('Скопировать код прогресса')}</button>
    </section>
    </details>
    <a class="btn outline" href="${SITE}ai/" target="_blank" rel="noopener">${t('Подробнее и для разработчиков')} ↗</a>
    <p class="muted small" style="text-align:center">${t('Неофициальные материалы по открытой программе экзамена. Твои данные никуда не отправляются: всё копируется только по твоей команде.')}</p>
  </div>`);
};

document.addEventListener('click', e => {
  const b = e.target.closest('[data-agent],[data-agent-copy],[data-agent-dl],[data-agent-share],[data-agent-client]'); if (!b) return;
  const d = b.dataset;
  if ('agent' in d) { e.stopPropagation(); return window.renderAgent(); }
  if (d.agentClient) return connectClient(d.agentClient);
  if (d.agentCopy === 'remote') return copy(MY, t('Скопировано'));
  if (!cached) return;
  const { pack, m } = cached;
  if (d.agentCopy === 'prompt') return copy(prompt(pack, withProg), t('Промпт скопирован. Вставь его в чат с ассистентом'));
  if (d.agentCopy === 'link') return copy(packUrl('md'), t('Ссылка скопирована'));
  if (d.agentCopy === 'code') return copy(progressCode(), t('Код скопирован'));
  if (d.agentDl === 'md') return download(fileName('md'), m.packMarkdown(pack), 'text/markdown;charset=utf-8');
  if (d.agentDl === 'json') return download(fileName('json'), JSON.stringify(pack, null, 1), 'application/json');
  if ('agentShare' in d) { try { const f = new File([m.packMarkdown(pack)], fileName('md'), { type: 'text/markdown' }); if (navigator.canShare({ files: [f] })) return navigator.share({ files: [f], title: meta().code }).catch(() => {}); navigator.share({ url: packUrl('md'), title: meta().code }).catch(() => {}); } catch (err) {} return; }
}, true);
document.addEventListener('change', e => {
  if (e.target.matches('[data-agent-prog]')) { withProg = e.target.checked; const det = document.querySelector('[data-agent-details]'); showPrompt = !!(det && det.open); if (cached) { const pre = det && det.querySelector('pre'); if (pre) pre.textContent = prompt(cached.pack, withProg); } }
});
// If Settings was drawn before this file ran (slow first launch), draw it again so the tutor card appears.
if (window.APP && window.APP.view === 'settings' && !document.querySelector('[data-agent]')) window.APP.renderSettings();
})();
