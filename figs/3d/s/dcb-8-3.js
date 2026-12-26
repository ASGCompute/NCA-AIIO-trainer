// DC-BUILD 8.3 · Regulation and heat: a data center sends its yearly KPI report to an EU database screen (EED, ≥ 500 kW IT); a limits board for
// Germany's EnEfG (PUE ≤ 1.2, ERF ≥ 10 %); heat leaving an air-cooled hall at 25–35 °C through a heat pump, and a liquid loop at 40–60 °C, both to town houses.
FIG3D.def('dcb-8-3', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  L.ground('ground', 3.2, 1.8, 0, 0, 'grass');
  { const g = K.group(-0.75, 0, -0.1); g.scale.setScalar(0.14); L.building('dc', 0, 0, 3.0, 2.4, 1.3, {}, g); }
  // EED screen
  L.screen('eed', (c, W, H) => { c.fillStyle = '#e8edf2'; c.font = F(800, 28); c.fillText('EU database · yearly', 16, 40); c.font = F(600, 21); [['energy', 'MWh'], ['PUE', '1.31'], ['water', 'm³'], ['heat reuse', '%'], ['renewables', '%']].forEach(([a, b], i) => { c.fillStyle = '#9aa4b2'; c.fillText(a, 16, 80 + i * 30); c.fillStyle = '#8fc0ff'; c.fillText(b, W - 110, 80 + i * 30); }); }, 0.34, 0.26, -1.25, 0.0, 0.45, null, { stand: 0.1, ry: 0.4 });
  // EnEfG board
  L.screen('enefg', (c, W, H) => { c.fillStyle = '#e8edf2'; c.font = F(800, 28); c.fillText('EnEfG · new from 07/2026', 16, 40); c.font = F(900, 44); c.fillStyle = '#7bd389'; c.fillText('PUE ≤ 1.2', 16, 100); c.fillStyle = '#ffc233'; c.fillText('ERF ≥ 10 %', 16, 156); }, 0.34, 0.2, -0.75, 0.0, -0.6, null, { stand: 0.32 });
  // heat pump + houses
  { K.rbox('air', 0.14, 0.1, 0.1, 0.01, { color: 0xe4e6e3 }, 0.15, 0.05, -0.25); L.fan('air', 0.035, 0.15, 0.1, -0.25); }
  const house = (x, z) => { K.rbox('town', 0.12, 0.08, 0.1, 0.005, { color: 0xe9dcc8 }, x, 0.04, z); for (const sx of [-1, 1]) { const r = K.rbox('town', 0.075, 0.008, 0.115, 0.002, { color: 0x9a4a3a, roughness: 0.7 }, x + sx * 0.03, 0.1, z); r.rotation.z = -sx * 0.6; } };
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) house(0.8 + i * 0.18, -0.25 + j * 0.45);
  const pipe = (p, pts, col) => K.tube(p, pts, 0.01, { color: col, metalness: 0.4, roughness: 0.4 }, null, { straight: true });
  pipe('air', [[-0.5, 0.03, -0.25], [0.08, 0.03, -0.25]], 0xff9a5a); pipe('air', [[0.22, 0.03, -0.25], [0.72, 0.03, -0.25]], 0xe0453a);
  pipe('liquid', [[-0.5, 0.03, 0.2], [0.72, 0.03, 0.2]], 0xe0453a);
  K.flow('air', 0xff9a5a, [[[-0.5, 0.05, -0.25], [0.1, 0.05, -0.25]], [[0.2, 0.05, -0.25], [0.72, 0.05, -0.25]]], { size: 0.014, gap: 0.05, speed: 0.35 });
  K.flow('liq', 0xff5a3a, [[[-0.5, 0.05, 0.2], [0.72, 0.05, 0.2]]], { size: 0.016, gap: 0.05, speed: 0.45 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  C('eed', 'EED · ≥ 500 kW IT', '#8fc0ff', -1.25, 0.48, 0.45); C('enefg', 'Germany · ≥ 300 kW', '#e8edf2', -0.75, 0.66, -0.6);
  C('air', 'air 25–35 °C → heat pump', '#ff9a5a', 0.15, 0.24, -0.25); C('liquid', 'liquid 40–60 °C', '#ff5a3a', 0.15, 0.16, 0.2); C('town', 'district heating', '#e8edf2', 0.98, 0.3, 0.0);
  K.pin('eed', [-1.5, 0.52, 0.45]); K.pin('enefg', [-1.05, 0.7, -0.6]); K.pin('air', [0.5, 0.28, -0.25]); K.pin('liquid', [0.4, 0.2, 0.2]);
  K.cam('home', [0.0, 1.6, 2.3], [-0.1, 0.1, 0.0], { k: 1.0 });
  K.cam('poster', [0.3, 1.5, 2.2], [-0.1, 0.1, 0.0], { k: 1.0 });
  for (const k of ['eed', 'enefg', 'air', 'liquid']) K.cam(k, [0.2, 0.9, 1.4], [0, 0, 0], { k: k === 'air' || k === 'liquid' ? 1.1 : 1.6 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
