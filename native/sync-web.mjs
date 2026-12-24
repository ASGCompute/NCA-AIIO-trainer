// Copies the web app from the repo root into native/www, so the iOS app ships every file offline.
// Run before `npx cap sync ios` (npm run ios does both).
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const www = join(here, 'www');

// Everything the browser loads. Source folders (figs-src, shots, native) and the service worker stay out.
const FILES = ['index.html', 'style.css', 'fonts.css', 'app.js', 'data.js', 'course.js', 'mapart.js', 'map.js', 'videos.js', 'i18n.js', 'manifest.webmanifest'];
const DIRS = ['lang', 'figs', 'amad', 'fonts', 'icons'];

rmSync(www, { recursive: true, force: true });
mkdirSync(www, { recursive: true });
for (const f of FILES) cpSync(join(root, f), join(www, f));
for (const d of DIRS) if (existsSync(join(root, d))) cpSync(join(root, d), join(www, d), { recursive: true });
cpSync(join(here, 'native.js'), join(www, 'native.js'));

// Load the native bridge after app.js. It does nothing in a normal browser.
const idx = join(www, 'index.html');
let html = readFileSync(idx, 'utf8');
if (!html.includes('<script src="app.js"></script>')) throw new Error('index.html: app.js script tag not found');
html = html.replace('<script src="app.js"></script>', '<script src="app.js"></script>\n<script src="native.js"></script>');
// The app is already installed, so hide the website's "Install on your phone" hint (it checks navigator.standalone).
html = html.replace('<script src="i18n.js"></script>', '<script>try { Object.defineProperty(navigator, "standalone", { value: true }); } catch (e) {}</script>\n<script src="i18n.js"></script>');
if (!html.includes('navigator, "standalone"')) throw new Error('index.html: i18n.js script tag not found');
writeFileSync(idx, html);
console.log('www ready:', FILES.length, 'files,', DIRS.length, 'folders');
