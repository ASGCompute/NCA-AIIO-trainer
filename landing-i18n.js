// Marketing pages: compact language menu and copy for the storefront, About, and Teams.
// English stays in the HTML. Other languages replace matching text nodes and labels.
(() => {
  'use strict';
  const LANGS = {
    en: 'English', ru: 'Русский', es: 'Español', vi: 'Tiếng Việt',
    pt: 'Português', ar: 'العربية', id: 'Bahasa Indonesia',
  };
  const has = l => typeof l === 'string' && Object.prototype.hasOwnProperty.call(LANGS, l);
  const pick = raw => {
    const s = String(raw || '').toLowerCase();
    if (has(s)) return s;
    const short = s.slice(0, 2);
    return has(short) ? short : '';
  };
  const LANG = (() => {
    try { const l = localStorage.getItem('aiio-lang'); if (has(l)) return l; } catch (e) {}
    const nav = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    return pick(nav) || 'en';
  })();

  const dict = (window.ASG_LANDING_I18N && window.ASG_LANDING_I18N[LANG]) || {};
  const t = s => (dict[s] != null ? dict[s] : s);

  function apply(root) {
    if (LANG === 'en' || !dict || !Object.keys(dict).length) return;
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walk.nextNode()) nodes.push(walk.currentNode);
    nodes.forEach(node => {
      const raw = node.nodeValue;
      const key = raw.replace(/\s+/g, ' ').trim();
      if (!key || dict[key] == null) return;
      node.nodeValue = raw.replace(key, dict[key]);
    });
    root.querySelectorAll('[aria-label],[placeholder],[alt],[title]').forEach(el => {
      ['aria-label', 'placeholder', 'alt', 'title'].forEach(attr => {
        const v = el.getAttribute(attr);
        if (v && dict[v] != null) el.setAttribute(attr, dict[v]);
      });
    });
    if (document.title && dict[document.title]) document.title = dict[document.title];
  }

  function setLang(l) {
    try { localStorage.setItem('aiio-lang', l); } catch (e) {}
    location.reload();
  }

  function mountMenu() {
    const cta = document.querySelector('.nav-cta');
    const theme = document.querySelector('[data-theme-toggle]');
    if (!cta) return;
    let box = cta.querySelector('[data-lang-switch]');
    if (!box) {
      box = document.createElement('details');
      box.className = 'lang-switch';
      box.setAttribute('data-lang-switch', '');
      if (theme) cta.insertBefore(box, theme);
      else cta.appendChild(box);
    }
    const code = LANG === 'pt' ? 'PT' : LANG.toUpperCase();
    box.innerHTML = `<summary aria-label="${t('Language')}: ${LANGS[LANG]}"><b>${code}</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></summary><div class="lang-menu" role="menu">${Object.entries(LANGS).map(([k, name]) => `<button type="button" role="menuitemradio" aria-checked="${k === LANG}" class="${k === LANG ? 'on' : ''}" data-set-lang="${k}"><span>${name}</span></button>`).join('')}</div>`;
    box.addEventListener('click', e => {
      const btn = e.target.closest('[data-set-lang]');
      if (!btn) return;
      setLang(btn.getAttribute('data-set-lang'));
    });
    document.addEventListener('click', e => {
      if (!box.contains(e.target)) box.open = false;
    });
  }

  document.documentElement.lang = LANG === 'pt' ? 'pt-BR' : LANG;
  document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  const start = () => {
    mountMenu();
    apply(document.body);
    const formError = 'Enter organization, role, team size, at least one track, and a work email.';
    window.ASG_LANDING_T = t;
    window.ASG_LANDING_FORM_ERROR = t(formError);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
