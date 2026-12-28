import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const html = readFileSync(new URL('../mcp/ui/tutor.html', import.meta.url), 'utf8');
const script = html.split('<script>')[1].split('</script>')[0];

for (const prefilled of [true, false]) {
  test('MCP Apps handshake with prefilled toolOutput = ' + prefilled, async () => {
    const messages = [], handlers = {};
    const parent = { postMessage: m => messages.push(m) };
    const window = { parent, addEventListener: (name, fn) => { handlers[name] = fn; } };
    if (prefilled) window.openai = { toolOutput: { kind: 'courses', courses: [] } };
    const root = { addEventListener() {} };
    runInNewContext(script, {
      window, document: { addEventListener() {}, documentElement: {}, getElementById: () => root },
      location: { search: '' }, navigator: { language: 'en' }, URLSearchParams,
      ResizeObserver: class { observe() {} }, setTimeout() {}
    });
    assert.equal(messages[0].method, 'ui/initialize');
    handlers.message({ source: parent, data: { jsonrpc: '2.0', id: messages[0].id, result: {} } });
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(messages[1].method, 'ui/notifications/initialized');
  });
}
