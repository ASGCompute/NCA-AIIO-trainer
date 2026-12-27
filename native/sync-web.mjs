// Copies the web app from the repo root into native/www, so the iOS app ships every file offline.
// Run before `npx cap sync ios` (npm run ios does both).
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const www = join(here, 'www');

// Everything the browser loads. sw.js already lists every file the website caches for offline use
// (SHELL, LATER, ICONS), and the web threads keep that list current, so it is the source of truth here.
const sw = readFileSync(join(root, 'sw.js'), 'utf8');
const files = [...new Set([...sw.matchAll(/['"]\.\/([^'"?#]+)(?:\?[^'"]*)?['"]/g)].map(m => m[1]).filter(f => f && !f.endsWith('/') && !f.startsWith('__')))];
// Folders whose files are loaded on demand and may not all be in sw.js.
const DIRS = ['figs', 'fonts', 'icons', 'lang'];

rmSync(www, { recursive: true, force: true });
mkdirSync(www, { recursive: true });
let missing = [];
for (const f of files) { if (existsSync(join(root, f))) { mkdirSync(dirname(join(www, f)), { recursive: true }); cpSync(join(root, f), join(www, f)); } else missing.push(f); }
for (const d of DIRS) if (existsSync(join(root, d))) cpSync(join(root, d), join(www, d), { recursive: true });
if (missing.length) console.warn('listed in sw.js but missing:', missing.join(', '));
if (!existsSync(join(www, 'index.html'))) throw new Error('index.html not copied');
cpSync(join(here, 'native.js'), join(www, 'native.js'));

// Load the native bridge just before app.js, so window.NOTIFY_NATIVE is set before the app's first save. It does nothing in a normal browser.
// The site root is now a marketing landing page; the learning app itself lives in app/index.html (with <base href="/">).
// The iOS app opens straight into the app, so its www/index.html is the app page.
const idx = join(www, 'index.html');
const appPage = join(root, 'app', 'index.html');
let html = readFileSync(existsSync(appPage) ? appPage : idx, 'utf8');
// No Telegram Mini App SDK in the native app: it is a remote script that would block an offline launch.
html = html.replace(/<script[^>]*telegram\.org[^>]*><\/script>\n?/g, '');
if (!html.includes('<script src="app.js"></script>')) throw new Error('index.html: app.js script tag not found');
html = html.replace('<script src="app.js"></script>', '<script src="native.js"></script>\n<script src="app.js"></script>');
// The app is already installed, so hide the website's "Install on your phone" hint (it checks navigator.standalone).
html = html.replace('<script src="i18n.js"></script>', '<script>try { Object.defineProperty(navigator, "standalone", { value: true }); } catch (e) {}</script>\n<script src="i18n.js"></script>');
if (!html.includes('navigator, "standalone"')) throw new Error('index.html: i18n.js script tag not found');
// App Store build: `node sync-web.mjs --store` (npm run ios:store) hides the NVIDIA and AMD logos (app.js reads window.ASG_STORE_BUILD).
// Test builds leave the flag out, so the logos show.
const STORE = process.argv.includes('--store') || process.env.ASG_STORE_BUILD === '1';
if (STORE) html = html.replace('<script src="i18n.js"></script>', '<script>window.ASG_STORE_BUILD = true;</script>\n<script src="i18n.js"></script>');
writeFileSync(idx, html);
console.log(STORE ? 'App Store build (no vendor logos).' : 'Test build (vendor logos on).', 'www ready:', files.length, 'files from sw.js +', DIRS.join(', '));
