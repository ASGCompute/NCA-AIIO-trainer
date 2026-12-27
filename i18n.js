// Language: the browser's language if supported, else English; switchable on the start screen and in Settings.
// Supported: English, Russian, Spanish, Vietnamese, Portuguese (Brazil), Arabic, Indonesian.
// UI and content strings are keyed by their original (Russian or English) text; a missing key falls back to the original.
const LANGS = { en: 'English', ru: 'Русский', es: 'Español', vi: 'Tiếng Việt', pt: 'Português', ar: 'العربية', id: 'Bahasa Indonesia' };
// No saved choice: follow the browser language when it is one we have, otherwise English.
// Inside Telegram, and only until the learner picks a language, use Telegram's language_code.
const LANG = (() => {
  const has = l => typeof l === 'string' && Object.prototype.hasOwnProperty.call(LANGS, l);
  const pick = raw => {
    const s = String(raw || '').toLowerCase();
    if (has(s)) return s;
    const short = s.slice(0, 2);
    return has(short) ? short : '';
  };
  try { const l = localStorage.getItem('aiio-lang'); if (has(l)) return l; } catch (e) {}
  try {
    const tg = window.Telegram && window.Telegram.WebApp;
    const inside = tg && ((typeof tg.initData === 'string' && tg.initData.length > 0) || (tg.platform && tg.platform !== 'unknown'));
    if (inside) {
      const code = tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.language_code;
      return pick(code) || 'en';
    }
  } catch (e) {}
  const nav = (navigator.languages && navigator.languages[0]) || navigator.language || '';
  return pick(nav) || 'en';
})();
const LOCALE = { en: 'en-US', ru: 'ru-RU', es: 'es-419', vi: 'vi-VN', pt: 'pt-BR', ar: 'ar', id: 'id-ID' }[LANG];
const DICT = {};
function tr(key, ...args) {
  const s = Object.prototype.hasOwnProperty.call(DICT, key) ? DICT[key] : key;
  return args.length ? s.replace(/\{(\d+)\}/g, (m, i) => args[i]) : s;
}
function setLang(l) { try { localStorage.setItem('aiio-lang', l); } catch (e) {} location.reload(); }
document.documentElement.lang = LANG === 'pt' ? 'pt-BR' : LANG;
document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
if (LANG !== 'ru') document.write('<script src="lang/' + LANG + '.js"><\/script>');
