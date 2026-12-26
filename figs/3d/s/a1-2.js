// NCA-AMAD 1.2 · MCP: a host app (screen with an LLM chip) runs one MCP client per server; JSON-RPC cables (stdio / HTTP)
// lead to three servers: tools (actions), resources (data to read) and prompts (templates).
FIG3D.def('a1-2', (K) => {
  const L = K.L, F = L.F, P = 0.05;
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const C = (p, t, c, x, y, z, o) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.14, t.length * 0.024), 0.065, x, y, z, null, o);
  const disc = (p, x, z, r, n, col, y0 = P) => { for (let i = 0; i < n; i++) K.cyl(p, r, 0.05, { color: i === n - 1 ? col : 0x3a3f46, metalness: 0.55, roughness: 0.35 }, x, y0 + 0.027 + i * 0.056, z, null, null, null, 40); };
  const arc = (a, b, h, n = 12) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n; o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * h, a[2] + (b[2] - a[2]) * t]); } return o; };
  const wire = (p, pts, col = 0x9aa4b2) => K.tube(p, pts, 0.004, { color: col, roughness: 0.4 });
  const chip = (p, x, z, s = 3, y0 = P) => L.gpuPkg(p, x, y0, z, s);
  const sheet = (p, x, z, col, ry = 0, y0 = P) => { const G = K.group(x, y0, z); G.rotation.y = ry; for (let i = 0; i < 3; i++) K.rbox(p, 0.16, 0.006, 0.2, 0.002, { color: i === 2 ? col : 0xe8edf2, roughness: 0.7 }, i * 0.008, 0.004 + i * 0.008, -i * 0.006, G); return G; };
  const cams = (ids, k = 2.2, d = [0.1, 0.8, 1.2]) => ids.forEach((id) => K.cam(id, d, [0, 0, 0], { k }));
  L.plinth(0, 0, 1.25, P, 0x76b900);
  L.screen('host', (c, W, H) => { c.fillStyle = '#9aa4b2'; c.font = F(700, 26); c.fillText('AI app', 20, 40); L.rr(c, 20, 60, 300, 44, 12, '#1d2a36'); c.fillStyle = '#e8edf2'; c.font = F(600, 22); c.fillText('Open a ticket for order 42', 34, 90); L.rr(c, 180, 118, 310, 44, 12, '#22331e'); c.fillStyle = '#a6e05a'; c.fillText('Done: ticket created ✓', 194, 148); }, 0.44, 0.24, -0.75, P, 0.0, null, { stand: 0.1, ry: 0.35 });
  chip('host', -0.75, 0.32, 2.4);
  const CL = [-0.25, 0.0, 0.25].map((z) => [-0.32, z]);
  CL.forEach(([x, z]) => { K.rbox('client', 0.1, 0.06, 0.1, 0.012, { color: 0x2a2f36, metalness: 0.5, roughness: 0.4 }, x, P + 0.03, z); K.box('client', 0.06, 0.006, 0.004, K.mat({ color: 0x76b900, emissive: 0x76b900, emissiveIntensity: 0.6 }, 'client'), x, P + 0.045, z + 0.052); });
  const S = [['srvT', 'tools', 0xff8a3d], ['srvR', 'resources', 0x5fb3ff], ['srvP', 'prompts', 0xc3a6ff]];
  const SP = [[0.35, -0.55], [0.8, -0.15], [0.7, 0.4]];
  S.forEach(([id, t, c], i) => L.service(id, null, c, SP[i][0], P, SP[i][1], null, { w: 0.26, h: 0.18, d: 0.22, ry: [-0.3, -0.6, -1.0][i] }));
  const rpc = SP.map(([x, z], i) => arc([CL[i][0] + 0.05, P + 0.04, CL[i][1]], [x - 0.12, P + 0.08, z], 0.12));
  rpc.forEach((p) => wire('rpc', p, 0x76b900));
  K.flow('rpc', 0xa6e05a, rpc.concat(rpc.map((p) => p.slice().reverse())), { size: 0.011, gap: 0.05, speed: 0.3 });
  wire('client', [[-0.55, P + 0.1, 0.0], [-0.4, P + 0.05, 0.0]]);
  C('host', 'host · AI app or agent', '#e8edf2', -0.75, P + 0.52, 0.0);
  C('client', 'one MCP client per server', '#a6e05a', -0.32, P + 0.17, 0.0);
  C('rpc', 'JSON-RPC · stdio or HTTP', '#c7f08a', 0.2, P + 0.06, 0.32);
  C('srvT', 'tools · actions', '#ffb07a', 0.35, P + 0.3, -0.55); C('srvR', 'resources · data to read', '#8fc0ff', 0.8, P + 0.3, -0.15); C('srvP', 'prompts · templates', '#d6c4ff', 0.7, P + 0.3, 0.4);
  K.pin('host', [-0.95, P + 0.06, 0.2]); K.pin('client', [-0.32, P + 0.05, 0.42]); K.pin('rpc', [0.2, P + 0.1, 0.1]);
  K.pin('srvT', [0.55, P + 0.05, -0.4]); K.pin('srvR', [1.0, P + 0.05, 0.0]); K.pin('srvP', [0.85, P + 0.05, 0.58]);
  K.cam('home', [0.0, 1.3, 2.1], [0, 0.15, 0], { k: 1.05 }); K.cam('poster', [0.1, 1.3, 2.05], [0, 0.15, 0], { k: 0.95 });
  cams(['host'], 1.8); cams(['client'], 2.6); cams(['rpc'], 1.4); cams(['srvT', 'srvR', 'srvP'], 3.0);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
