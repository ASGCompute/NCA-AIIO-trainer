// Renders a still of every 3D figure (index entries with d3:1) into figs/<id>.js, in the same { w, h, svg } format as the
// flat drawings, so the MCP server's get_diagram and devices without WebGL still get a picture.
// Usage: node figs-src/poster.cjs <figs-index.js> [id ...]   (needs Playwright with Chromium)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
(async () => {
  const [idx, ...only] = process.argv.slice(2);
  const src = fs.readFileSync(path.join(ROOT, idx), 'utf8');
  const ids = [...src.matchAll(/"([\w-]+)":\{t:"[^"]*",[^\n]*?d3:1,/g)].map((m) => m[1]).filter((id) => !only.length || only.includes(id));
  const accent = /\/(aiio|amad)\b|figs\/index/.test(idx) ? '#76b900' : /rocm/.test(idx) ? '#ff4b52' : '#ff6a13';
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 640, height: 900 }, deviceScaleFactor: 1 });
  for (const id of ids) {
    await p.goto('file://' + path.join(ROOT, 'figs-src', 'poster.html') + `?idx=${encodeURIComponent(idx)}&id=${id}&accent=${encodeURIComponent(accent)}`);
    await p.waitForTimeout(2500);
    const jpg = await p.locator('.f3-frame').screenshot({ type: 'jpeg', quality: 78 });
    const box = await p.locator('.f3-frame').boundingBox();
    const w = Math.round(box.width), h = Math.round(box.height);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><image href="data:image/jpeg;base64,${jpg.toString('base64')}" width="${w}" height="${h}"/></svg>`;
    fs.writeFileSync(path.join(ROOT, 'figs', id + '.js'), `(window.FIGD=window.FIGD||{})[${JSON.stringify(id)}]=${JSON.stringify({ w, h, st: 0, still: 1, svg })};\n`);
    console.log(id, (jpg.length / 1024).toFixed(0) + ' KB');
  }
  await b.close();
})();
