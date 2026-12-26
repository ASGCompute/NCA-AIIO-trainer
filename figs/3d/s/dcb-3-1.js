// DC-BUILD 3.1 · The power chain left to right on a long slab: MV switchgear → transformer → main LV board with ATS (genset behind it)
// → UPS + battery cabinets → PDU → racks; a flow runs along the chain.
FIG3D.def('dcb-3-1', (K) => {
  const L = K.L, S = 0.12;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('floor', 3.4, 0.04, 1.4, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  const G = (x, z) => { const g = K.group(x, 0.04, z); g.scale.setScalar(S); return g; };
  const X = { mv: -1.45, xf: -0.95, ats: -0.45, ups: 0.15, bat: 0.55, pdu: 0.95, rack: 1.35 };
  L.cabinets('mv', 0, 0, 0, 3, 'swg', { w: 0.8, h: 2.2, d: 1.0, base: '#cfd6dc' }, G(X.mv, 0));
  L.transformer('xf', 0, 0, 0, 1.6, G(X.xf, 0));
  L.cabinets('ats', 0, 0, 0, 3, 'swg', { w: 0.6, h: 2.0, d: 0.7 }, G(X.ats, 0));
  L.genset('gen', 0, 0, 0, 1.6, G(X.ats, -0.5));
  L.cabinets('ups', 0, 0, 0, 3, 'ups', { w: 0.6, h: 1.9, d: 0.8 }, G(X.ups, 0));
  L.cabinets('bat', 0, 0, 0, 3, 'batt', { w: 0.6, h: 1.9, d: 0.8 }, G(X.bat, 0));
  L.cabinets('pdu', 0, 0, 0, 1, 'swg', { w: 0.6, h: 1.9, d: 0.7, base: '#f0d9a8' }, G(X.pdu, 0));
  for (let i = 0; i < 2; i++) L.rack('rack', 0, 0, 0, { fill: 'gpu', n: 4, door: true }, G(X.rack + i * 0.09 - 0.05, 0));
  const lab = { mv: 'MV 10–20 kV', xf: '→ 0.4 kV', ats: 'main board · ATS', gen: 'genset', ups: 'UPS', bat: 'batteries', pdu: 'PDU / busway', rack: 'IT racks' };
  for (const k in lab) L.card(k, [[lab[k], Math.min(54, Math.floor(820 / lab[k].length)), '#e8edf2']], Math.max(0.16, lab[k].length * 0.026), 0.07, k === 'gen' ? X.ats : X[k], k === 'gen' ? 0.32 : 0.36, k === 'gen' ? -0.5 : 0.05);
  const y = 0.3, seg = (id, a, b, col) => K.flow(id, col || 0xffc233, [[[a, y, 0.12], [b, y, 0.12]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  seg('mv', -1.7, X.mv + 0.15); seg('xf', X.mv + 0.15, X.xf + 0.1); seg('ats', X.xf + 0.1, X.ats + 0.12); seg('ups', X.ats + 0.12, X.ups + 0.12); seg('pdu', X.ups + 0.12, X.pdu + 0.05); seg('rack', X.pdu + 0.05, X.rack + 0.1);
  K.flow('gen', 0xff8a3d, [[[X.ats + 0.1, 0.12, -0.45], [X.ats + 0.05, 0.12, -0.08]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('bat', 0x7bd389, [[[X.bat, 0.2, 0.1], [X.ups + 0.1, 0.2, 0.1]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  for (const k in lab) K.pin(k, [k === 'gen' ? X.ats - 0.2 : X[k], k === 'gen' ? 0.4 : 0.45, k === 'gen' ? -0.5 : 0.05]);
  K.cam('home', [0.1, 2.6, 2.2], [0.0, 0.15, 0.0], { k: 1.0 });
  K.cam('poster', [0.5, 1.5, 2.5], [0.0, 0.15, 0.0], { k: 1.0 });
  for (const k in lab) K.cam(k, [(k === 'gen' ? X.ats : X[k]) + 0.2, k === 'gen' ? 1.5 : 0.7, k === 'gen' ? 0.5 : 1.2], [k === 'gen' ? X.ats : X[k], 0.15, k === 'gen' ? -0.5 : 0], { k: 1.6 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, {}, {}, {}] };
});
