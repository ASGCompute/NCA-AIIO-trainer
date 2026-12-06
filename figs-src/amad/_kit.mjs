// Small building blocks shared by the NCA-AMAD figures (same isometric style as the NCA-AIIO ones; no words in drawings).
export const L = (ru, en, es) => ({ ru, en, es });
export const s = (node, flow, ru, en, es, ex) => ({ node, flow, ex, t: { ru, en, es } });

// a server or appliance with its front on +x
export function srv(F, piece, sel, x, y, w, d, h, o = {}) {
  F.unit(piece, sel, { x, y, w, d, r: 1 }, o.z || 0, h, { face: o.face || "x", ports: o.ports ?? 3, pitch: 4, bays: o.bays ?? 2, vents: o.vents ?? 3, name: o.name || "server", tint: o.tint, tone: o.tone, led: o.led });
  return [x + w, y + d / 2, (o.z || 0) + h * 0.55];
}
// a stack of discs: a database or a vector store
export function db(F, piece, sel, cx, cy, r, z, n = 3, o = {}) {
  const { k } = F;
  for (let i = 0; i < n; i++) F.cyl(piece, sel, cx, cy, r, z + i * 7, 7, { steps: 40, tone: i === n - 1 ? "hi" : "mid", crease: "lo", tint: o.tint, name: (o.name || "db") + ".disc" }, F.line(k.sideArc(cx, cy, r, z + i * 7 + 3, F.P, 32), { tone: "lo" }));
  return [cx, cy, z + n * 7];
}
// a circuit board with a die (a GPU or an accelerator), optional memory stacks
export function chip(F, piece, sel, x, y, w, d, z = 0, o = {}) {
  F.part(piece, sel, { x, y, w, d, r: 1.5 }, z, 3, { steps: 2, tint: "pcb", name: (o.name || "chip") + ".board" });
  const dw = w * 0.42, dd = d * 0.42, dx = x + (w - dw) / 2, dy = y + (d - dd) / 2;
  F.part(piece, o.dieSel || sel, { x: dx, y: dy, w: dw, d: dd, r: 1 }, z + 3, 4, { steps: 2, tint: "die", crease: "lo", name: (o.name || "chip") + ".die" });
  if (o.hbm) for (const [hx, hy] of [[dx - 7, dy + 1], [dx - 7, dy + dd - 7], [dx + dw + 1, dy + 1], [dx + dw + 1, dy + dd - 7]]) F.part(piece, o.hbmSel || sel, { x: hx, y: hy, w: 6, d: 6, r: 0.6 }, z + 3, 4, { steps: 2, tint: "hbm", name: "hbm" });
  return [x + w / 2, y + d / 2, z + 7];
}
// a pile of sheets (documents)
export function docs(F, piece, sel, x, y, w, d, n = 5, z = 0) {
  for (let i = 0; i < n; i++) F.part(piece, sel, { x: x + (i % 2) * 1.2, y: y + (i % 3) * 0.8, w, d, r: 0.6 }, z + i * 2.2, 2.2, { steps: 1, bevel: 0, tone: i === n - 1 ? "hi" : "mid", name: "sheet" });
  return [x + w / 2, y + d / 2, z + n * 2.2];
}
// a checkpoint gate: two posts and a beam across y
export function gate(F, piece, sel, x, y, d, h, o = {}) {
  for (const yy of [y, y + d - 4]) F.part(piece, sel, { x, y: yy, w: 4, d: 4, r: 0.6 }, 0, h, { steps: 2, tone: "mid", name: "gate.post" });
  F.part(piece, sel, { x: x - 1, y: y - 1, w: 6, d: d + 2, r: 0.8 }, h, 4, { steps: 2, tone: "hi", crease: "lo", tint: o.tint, name: "gate.beam" });
}
// small cubes in a row (tokens)
export function tokens(F, piece, sel, pts, size = 5, o = {}) {
  for (const [x, y, z] of pts) F.part(piece, sel, { x, y, w: size, d: size, r: 0.6 }, z, size, { steps: 2, tone: "hi", crease: "lo", tint: o.tint, name: o.name || "token" });
}
// a cable routed at a fixed height: up from a, across, down to b
export function cable(F, piece, sel, a, b, zr, o = {}) {
  const pts = [a, [a[0], a[1], zr], [b[0], a[1], zr], [b[0], b[1], zr], b].filter((p, i, all) => i === 0 || p.some((v, j) => v !== all[i - 1][j]));
  F.wire(piece, sel, pts, { name: o.name || "cable", tone: o.tone || "faint", width: o.width || 1 });
}
