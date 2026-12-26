// Offline-first app shell. Bump VERSION on every deploy that changes files.
const VERSION = 'aiio-path-v94';
const SHELL = ['./', './index.html', './style.css', './fonts.css', './app.js', './agent.js', './account.js', './data.js', './course.js', './pro.js', './ab.js', './factory.js', './career.js', './campus.js', './fx.js', './share.js', './notify.js', './mapart.js', './map.js', './videos.js', './figs/index.js', './i18n.js', './lang/en.js', './dc/mapart-dc.js', './asgf/data.js', './asgf/map.js', './asgf/videos.js', './asgf/figs-index.js', './asgf/lang-en.js', './asgf/figs-lang-en.js', './agentic/data.js', './agentic/map.js', './agentic/videos.js', './agentic/figs-index.js', './agentic/lang-en.js', './agentic/figs-lang-en.js', './assets/role-cards/01-partner-intern.png', './assets/role-cards/02-ai-infra-engineer.png', './assets/role-cards/03-ai-app-developer.png', './assets/role-cards/04-dc-builder-operator.png', './manifest.webmanifest', './icons/icon.svg?v=4', './icons/tensor-body.webp',
  './fonts/Inter-latin.woff2', './fonts/Inter-latin-ext.woff2', './fonts/Inter-cyrillic.woff2', './fonts/DejaVuSansMono.woff2', './fonts/Exo2-cyrillic-46be12.woff2', './fonts/Exo2-latin-32270d.woff2', './fonts/Exo2-latin-ext-5a1f43.woff2', './fonts/JetBrainsMono-cyrillic-b1b041.woff2', './fonts/JetBrainsMono-latin-480c06.woff2', './fonts/JetBrainsMono-latin-ext-ba1653.woff2', './fonts/Manrope-cyrillic-ffb0f3.woff2', './fonts/Manrope-latin-cf48e3.woff2', './fonts/Manrope-latin-ext-b4290e.woff2'];
// Spanish and the figures (incl. the 3D rack) are cached in the background right after install, so the whole app works offline
// without making the first launch heavier. Add every new file under figs/ to this list.
const LATER = ['./agentic/lang-es.js', './agentic/figs-lang-es.js', './asgf/lang-es.js', './asgf/figs-lang-es.js','./dcb/data.js','./dcb/map.js','./dcb/videos.js','./dcb/lang-en.js','./dcb/lang-es.js','./dcb/figs-index.js','./dcb/figs-lang-en.js','./dcb/figs-lang-es.js','./dcai/data.js','./dcai/map.js','./dcai/videos.js','./dcai/lang-en.js','./dcai/lang-es.js','./dcai/figs-index.js','./dcai/figs-lang-en.js','./dcai/figs-lang-es.js','./figs/dcai-1-2.js','./figs/dcai-2-2.js','./figs/dcai-2-3.js','./figs/dcai-3-2.js','./figs/dcai-5-2.js','./figs/dcb-1-2.js','./figs/dcb-3-1.js','./figs/dcb-3-2.js','./figs/dcb-4-2.js','./figs/dcb-4-3.js','./figs/dcb-5-1.js','./figs/dcb-6-2.js','./figs/dcb-7-3.js','./figs/dcb-8-1.js', './lang/es.js', './qru/aiio.js', './qru/amad.js', './qru/rocm.js', './qru/rocmp.js', './mcp/pack-core.mjs', './mcp/tutor-text.mjs', './amad/data.js', './amad/map.js', './amad/videos.js', './amad/lang-en.js', './amad/lang-es.js', './amad/figs-index.js', './amad/figs-lang-en.js', './amad/figs-lang-es.js', './rocm/data.js', './rocm/map.js', './rocm/videos.js', './rocm/lang-en.js', './rocm/lang-es.js', './rocm/figs-index.js', './rocm/figs-lang-en.js', './rocm/figs-lang-es.js', './rocmp/data.js', './rocmp/map.js', './rocmp/videos.js', './rocmp/lang-en.js', './rocmp/lang-es.js', './rocmp/figs-index.js', './rocmp/figs-lang-en.js', './rocmp/figs-lang-es.js', './figs/p1-1.js', './figs/p2-2.js', './figs/p4-1.js', './figs/p5-3.js', './figs/r1-2.js', './figs/r2-2.js', './figs/r2-3.js', './figs/r2-5.js', './figs/r4-1.js', './figs/r5-2.js', './figs/a1-1.js','./figs/a1-2.js','./figs/a1-4.js','./figs/a2-6.js','./figs/a3-1.js','./figs/a3-3.js','./figs/a3-4.js','./figs/a4-2.js','./figs/a4-3.js','./figs/a6-1.js','./figs/a7-1.js','./figs/a8-1.js','./figs/3d/OrbitControls.js','./figs/3d/engine.css','./figs/3d/engine.js','./figs/3d/lib.js','./figs/3d/s/asgf-1-3.js','./figs/3d/s/asgf-2-1.js','./figs/3d/s/asgf-2-2.js', './figs/3d/s/asgf-2-4.js','./figs/3d/s/asgf-2-3.js','./figs/3d/s/asgf-3-2.js','./figs/3d/s/asgf-3-1.js','./figs/3d/s/asgf-3-3.js','./figs/3d/s/asgf-3-4.js','./figs/3d/s/asgf-2-5.js','./figs/3d/s/asgf-2-6.js','./figs/3d/s/asgf-2-7.js','./figs/3d/s/asgf-1-1.js','./figs/3d/s/asgf-1-2.js','./figs/3d/s/asgf-1-4.js','./figs/3d/s/asgf-4-1.js','./figs/3d/s/asgf-4-3.js','./figs/3d/s/asgf-4-4.js','./figs/3d/s/asgf-5-2.js','./figs/3d/s/asgf-5-3.js','./figs/3d/s/asgf-6-1.js','./figs/3d/s/asgf-6-2.js','./figs/3d/s/asgf-6-3.js','./figs/3d/s/asgf-7-1.js','./figs/3d/s/asgf-7-2.js','./figs/3d/s/asgf-7-3.js','./figs/3d/s/asgf-7-4.js','./figs/3d/s/asgf-8-1.js','./figs/3d/s/asgf-8-2.js','./figs/3d/s/asgf-8-3.js','./figs/dcb-2-3.js','./figs/3d/s/dcb-2-3.js','./figs/dcb-2-2.js','./figs/3d/s/dcb-2-2.js','./figs/dcb-2-1.js','./figs/3d/s/dcb-2-1.js','./figs/dcb-1-3.js','./figs/3d/s/dcb-1-3.js','./figs/3d/s/dcb-1-2.js','./figs/dcb-1-1.js','./figs/3d/s/dcb-1-1.js','./figs/agentic-9-3.js','./figs/3d/s/agentic-9-3.js','./figs/agentic-9-2.js','./figs/3d/s/agentic-9-2.js','./figs/agentic-9-1.js','./figs/3d/s/agentic-9-1.js','./figs/agentic-8-3.js','./figs/3d/s/agentic-8-3.js','./figs/agentic-8-2.js','./figs/3d/s/agentic-8-2.js','./figs/agentic-8-1.js','./figs/3d/s/agentic-8-1.js','./figs/agentic-7-5.js','./figs/3d/s/agentic-7-5.js','./figs/agentic-7-4.js','./figs/3d/s/agentic-7-4.js','./figs/agentic-7-3.js','./figs/3d/s/agentic-7-3.js','./figs/agentic-7-2.js','./figs/3d/s/agentic-7-2.js','./figs/agentic-7-1.js','./figs/3d/s/agentic-7-1.js','./figs/agentic-6-5.js','./figs/3d/s/agentic-6-5.js','./figs/agentic-6-4.js','./figs/3d/s/agentic-6-4.js','./figs/agentic-6-3.js','./figs/3d/s/agentic-6-3.js','./figs/agentic-6-2.js','./figs/3d/s/agentic-6-2.js','./figs/agentic-6-1.js','./figs/3d/s/agentic-6-1.js','./figs/agentic-5-4.js','./figs/3d/s/agentic-5-4.js','./figs/agentic-5-3.js','./figs/3d/s/agentic-5-3.js','./figs/agentic-5-2.js','./figs/3d/s/agentic-5-2.js','./figs/agentic-5-1.js','./figs/3d/s/agentic-5-1.js','./figs/agentic-4-4.js','./figs/3d/s/agentic-4-4.js','./figs/agentic-4-3.js','./figs/3d/s/agentic-4-3.js','./figs/agentic-4-2.js','./figs/3d/s/agentic-4-2.js','./figs/agentic-4-1.js','./figs/3d/s/agentic-4-1.js','./figs/agentic-3-3.js','./figs/3d/s/agentic-3-3.js','./figs/agentic-3-2.js','./figs/3d/s/agentic-3-2.js','./figs/agentic-3-1.js','./figs/3d/s/agentic-3-1.js','./figs/agentic-2-4.js','./figs/3d/s/agentic-2-4.js','./figs/agentic-2-3.js','./figs/3d/s/agentic-2-3.js','./figs/agentic-2-2.js','./figs/3d/s/agentic-2-2.js','./figs/agentic-2-1.js','./figs/3d/s/agentic-2-1.js','./figs/asgf-8-3.js','./figs/asgf-8-2.js','./figs/asgf-8-1.js','./figs/asgf-7-4.js','./figs/asgf-7-3.js','./figs/asgf-7-2.js','./figs/asgf-7-1.js','./figs/asgf-6-3.js','./figs/asgf-6-2.js','./figs/asgf-6-1.js','./figs/asgf-5-3.js','./figs/asgf-5-2.js','./figs/asgf-5-1.js','./figs/asgf-4-4.js','./figs/asgf-4-3.js','./figs/asgf-4-2.js','./figs/asgf-4-1.js','./figs/asgf-3-4.js','./figs/asgf-3-3.js','./figs/asgf-3-2.js','./figs/asgf-3-1.js','./figs/asgf-2-7.js','./figs/asgf-2-6.js','./figs/asgf-2-5.js','./figs/asgf-2-4.js','./figs/asgf-2-3.js','./figs/asgf-2-2.js','./figs/asgf-2-1.js','./figs/asgf-1-4.js','./figs/asgf-1-3.js','./figs/asgf-1-2.js','./figs/asgf-1-1.js','./figs/agentic-1-4.js','./figs/3d/s/agentic-1-4.js','./figs/agentic-1-3.js','./figs/3d/s/agentic-1-3.js','./figs/agentic-1-2.js','./figs/3d/s/agentic-1-2.js','./figs/agentic-1-1.js','./figs/3d/s/agentic-1-1.js','./figs/3d/s/asgf-4-2.js','./figs/3d/s/asgf-5-1.js','./figs/3d/nvl72.css','./figs/3d/nvl72.js','./figs/3d/three.min.js','./factory3d.js','./campus3d.js','./figs/t1-1.js','./figs/t1-2.js','./figs/t1-3.js','./figs/t1-4.js','./figs/t1-5.js','./figs/t1-6.js','./figs/t1-7.js','./figs/t1-8.js','./figs/t2-1.js','./figs/t2-10.js','./figs/t2-1b.js','./figs/t2-2.js','./figs/t2-2b.js','./figs/t2-3.js','./figs/t2-4.js','./figs/t2-5.js','./figs/t2-5b.js','./figs/t2-6.js','./figs/t2-7.js','./figs/t2-8.js','./figs/t2-9.js','./figs/t3-1.js','./figs/t3-2.js','./figs/t3-3.js','./figs/t3-4.js','./figs/view.css','./figs/view.js', './assets/factory/block-01-site-plot.png', './assets/factory/block-02-substation-powerline.png', './assets/factory/block-03-building-shell.png', './assets/factory/block-04-data-hall.png', './assets/factory/block-05-ups-batteries.png', './assets/factory/block-06-diesel-generators.png', './assets/factory/block-07-chillers-drycoolers.png', './assets/factory/block-08-liquid-cooling-cdu.png', './assets/factory/block-09-racks-pdu.png', './assets/factory/career-01-first-day.png', './assets/factory/career-02-safety.png', './assets/factory/career-04-colocation-rack.png', './assets/factory/career-07-offtake-contract.png', './assets/factory/career-08-site-search.png', './assets/factory/factory-hero-campus.png', './assets/factory/milestone-factory-online.png', './assets/factory/milestone-first-gpu-servers.png', './assets/factory/milestone-gigawatt-campus.png', './assets/factory/milestone-operations-monitoring.png', './assets/factory/overview-agentic-campus.png', './assets/factory/career-03-who-buys-compute.png', './assets/factory/career-05-first-clients.png', './assets/factory/career-06-colo-cage.png', './assets/factory/career-09-power-request.png', './assets/factory/career-10-utility-talks.png', './assets/factory/career-11-permits.png', './assets/factory/career-12-land.png', './assets/factory/career-13-project-budget.png'];
// Icon URLs carry ?v= so phones that cached a failed icon fetch ask again.
const ICONS = ['./icons/icon-180.png?v=4', './icons/icon-192.png?v=4', './icons/icon-512.png?v=4', './icons/maskable-512.png?v=4'];

// Reminder settings and today's text, written by notify.js (kept across versions).
const META = 'aiio-meta', REMIND = './__remind.json';
// Fetch past the HTTP cache so a new version never installs stale files.
const fresh = url => fetch(new Request(url, { cache: 'reload' })).then(res => { if (!res.ok) throw new Error(url + ' ' + res.status); return res; });
const put = (c, urls) => Promise.all(urls.map(u => fresh(u).then(res => c.put(u, res))));

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => put(c, SHELL).then(() => { put(c, LATER.concat(ICONS)).catch(() => {}); })).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== META).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Cache first: the app opens instantly on a slow mobile network. Updates arrive as a new sw.js
// (the browser checks it on every launch), which installs every file fresh and takes over.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // Only navigations to the app itself get the cached shell; other pages on the site (e.g. ai/) load normally.
  if (req.mode === 'navigate' && !(url.pathname === new URL('./', location.href).pathname || url.pathname.endsWith('/index.html') && url.pathname.split('/').length === new URL('./', location.href).pathname.split('/').length)) return;
  const key = req.mode === 'navigate' ? './index.html' : req;
  e.respondWith(caches.open(VERSION).then(c => c.match(key, { ignoreSearch: req.mode === 'navigate' }).then(hit => hit || fetch(req).then(res => {
    if (res.ok) c.put(req, res.clone());
    return res;
  }).catch(() => req.mode === 'navigate' ? c.match('./index.html') : Response.error()))));
});

// Daily reminder without a server: Chrome wakes the installed app about twice a day (Periodic Background Sync).
// Show the reminder once a day, after the chosen time, only if today's lesson is not done yet.
const pad2 = n => String(n).padStart(2, '0');
const dayOf = d => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
async function remind() {
  const c = await caches.open(META), r = await c.match(REMIND);
  if (!r) return;
  const m = await r.json(), now = Date.now(), day = dayOf(new Date());
  if (!m.on || !Array.isArray(m.plan) || m.shownDay === day) return;
  // Today's entry, once its time has come. The plan leaves out days already studied and quiet days after a long break.
  const e = m.plan.find(x => x.day === day && x.at <= now);
  if (!e) return;
  await self.registration.showNotification(e.title, { body: e.body, icon: m.icon, badge: m.icon, tag: 'aiio-remind', data: { url: e.url || './' } });
  m.shownDay = day;
  await c.put(REMIND, new Response(JSON.stringify(m), { headers: { 'content-type': 'application/json' } }));
}
self.addEventListener('periodicsync', e => { if (e.tag === 'aiio-remind') e.waitUntil(remind().catch(() => {})); });
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    // An open app is brought forward and told where to go (a review or the next lesson); otherwise it opens there.
    const w = list.find(c => c.url.startsWith(self.registration.scope));
    if (!w) return self.clients.openWindow(url);
    w.postMessage({ type: 'aiio-go', go: new URL(url).searchParams.get('go') || '' });
    return w.focus();
  }));
});
