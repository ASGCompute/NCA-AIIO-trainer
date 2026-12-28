import {test} from 'node:test';
import assert from 'node:assert/strict';
import {academyWeb} from '../mcp/academy-web.mjs';
function check(path, method='HEAD',host='learn.asgcompute.com',accept='*/*'){
  let status,headers={};
  const res={writeHead(code,h){status=code;Object.assign(headers,h)},end(){},setHeader(k,v){headers[k]=v}};
  const handled=academyWeb({method,headers:{host,accept}},res,new URL(path,'https://learn.asgcompute.com'));
  return {handled,status,headers};
}
test('Academy host routes browser content, protecting the existing API host and MCP transport',()=>{
  for (const path of ['/','/ai/','/app/?course=rocm','/mcp/ui/tutor.html','/assets/hero/rack.js','/sw.js','/articles/ar/','/reference/vera-rubin/','/legal/terms.html','/manifest.webmanifest']) {
    assert.equal(check(path).status,200,path);
  }
  for(const path of ['/mcp/server.mjs','/package.json','/billing/server.js','/.git/config','/tools/build-reference.mjs','/mcp/fly.toml'])assert.equal(check(path).status,404,path);
  assert.equal(check('/','GET','asg-academy-mcp.fly.dev').handled,false);
  assert.equal(check('/mcp?u=abc','POST').handled,false);
  assert.equal(check('/mcp','GET','learn.asgcompute.com','text/html').headers.Location,'/ai/#mcp');
  assert.equal(check('/mcp','GET').handled,false);
  assert.equal(check('/health').handled,false);
});

import {readFileSync} from 'node:fs';
test('offline shell dependencies are available through the learn host',()=>{
  const source=readFileSync(new URL('../sw.js',import.meta.url),'utf8').split('const META')[0];
  const paths=Array.from(source.matchAll(/'\.(\/[^']*)'/g),m=>m[1]);
  assert.ok(paths.includes('/mcp/pack-core.mjs'));
  for(const path of paths)assert.equal(check(path).status,200,path);
  assert.match(check('/mcp/tutor-text.mjs').headers['Content-Type'],/javascript/);
});
