// CORS: both public Academy origins are allowed even when APP_URL points at the GitHub Pages origin.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createApp } from '../src/app.mjs';

test('learn.asgcompute.com and asgcompute.github.io are allowed regardless of APP_URL', async () => {
  const handle = createApp({ stripe: {}, secret: 'x'.repeat(40), webhookSecret: 'w', appUrl: 'https://asgcompute.github.io/NCA-AIIO-trainer/', log: {} });
  const srv = createServer(handle);
  await new Promise(r => srv.listen(0, r));
  const base = 'http://127.0.0.1:' + srv.address().port;
  try {
    for (const o of ['https://learn.asgcompute.com', 'https://asgcompute.github.io']) {
      const pre = await fetch(base + '/ab', { method: 'OPTIONS', headers: { origin: o, 'access-control-request-method': 'POST' } });
      assert.equal(pre.headers.get('access-control-allow-origin'), o, 'preflight ' + o);
      const get = await fetch(base + '/plans', { headers: { origin: o } });
      assert.equal(get.headers.get('access-control-allow-origin'), o, 'GET ' + o);
    }
    const evil = await fetch(base + '/plans', { headers: { origin: 'https://evil.example' } });
    assert.equal(evil.headers.get('access-control-allow-origin'), null);
  } finally { srv.closeAllConnections(); srv.close(); }
});
