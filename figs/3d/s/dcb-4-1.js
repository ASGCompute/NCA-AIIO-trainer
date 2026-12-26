// DC-BUILD 4.1 · Heat load and ASHRAE: one big rack (cutaway side) on a plinth; power cable in = 10 kW, heat shimmer out the back;
// three blue inlet sensors on the front with a 18–27 °C band gauge; cold air arrows in, hot arrows out with "≈3,000 m³/h".
FIG3D.def('dcb-4-1', (K) => {
  const L = K.L, THREE = K.THREE;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  L.plinth(0, 0, 0.75, 0.05, 0x5fb3ff);
  { const g = K.group(0, 0.05, 0); g.scale.setScalar(0.32); L.rack('power', 0, 0, 0, { fill: 'gpu', n: 4, door: false, ry: Math.PI / 2 }, g); }
  K.cyl('power', 0.012, 0.6, { color: 0x111111, roughness: 0.6 }, 0, 0.75, -0.0, null, null, null, 10);
  L.card('power', [['10 kW in = 10 kW heat out', 32, '#ffc233']], 0.5, 0.06, 0, 1.12, 0);
  for (const y of [0.15, 0.35, 0.55]) { K.rbox('sensors', 0.03, 0.03, 0.02, 0.006, { color: 0x5fb3ff, emissive: 0x113355 }, 0.2, 0.05 + y, 0.0); }
  L.card('sensors', [['3 sensors · rack front', 36, '#8fc0ff']], 0.38, 0.055, 0.45, 0.75, 0.25);
  // ASHRAE gauge
  const gx = 0.5, gz = 0.5; K.rbox('ashrae', 0.06, 0.5, 0.03, 0.01, { color: 0x2a3440 }, gx, 0.32, gz);
  K.rbox('ashrae', 0.065, 0.2, 0.032, 0.01, { color: 0x7bd389, emissive: 0x113311 }, gx, 0.3, gz);
  L.card('ashrae', [['18–27 °C', 60, '#7bd389'], ['recommended inlet', 40, '#9aa4b2']], 0.28, 0.1, gx + 0.3, 0.3, gz);
  // air
  const cold = [], hot = []; for (let k = 0; k < 3; k++) { const y = 0.2 + k * 0.18; cold.push([[0.9, y, 0], [0.25, y, 0]]); hot.push([[-0.25, y, 0], [-0.9, y + 0.15, 0]]); }
  K.flow('cold', 0x5fb3ff, cold, { size: 0.02, gap: 0.06, speed: 0.45 }); K.flow('hot', 0xff6a3d, hot, { size: 0.02, gap: 0.06, speed: 0.45 });
  K.flow('in', 0xffc233, [[[0, 1.05, 0], [0, 0.72, 0]]], { size: 0.014, gap: 0.04, speed: 0.4 });
  L.card('airflow', [['≈ 300 m³/h per kW at ΔT 10 K', 28, '#e8edf2'], ['10 kW → ~3,000 m³/h', 28, '#ff8a3d']], 0.5, 0.11, -0.6, 0.98, 0.1);
  K.pin('power', [-0.3, 0.95, 0]); K.pin('ashrae', [gx + 0.4, 0.4, gz]); K.pin('sensors', [0.75, 0.68, 0.15]); K.pin('airflow', [-0.85, 0.95, 0.1]);
  K.cam('home', [0.6, 1.2, 2.3], [0.0, 0.4, 0.0], { k: 1.0 });
  K.cam('poster', [0.8, 1.1, 2.2], [0.0, 0.4, 0.0], { k: 1.0 });
  K.cam('power', [0.4, 1.0, 1.6], [0, 0, 0], { k: 1.3 }); K.cam('ashrae', [0.6, 0.6, 1.3], [0, 0, 0], { k: 2.0 }); K.cam('sensors', [1.0, 0.6, 0.8], [0, 0, 0], { k: 1.6 }); K.cam('airflow', [0.4, 1.3, 3.0], [0, 0.45, 0], { fit: false });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
