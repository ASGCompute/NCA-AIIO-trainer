// Building blocks for the data center build figures: the shared isometric kit plus plant equipment (no words in drawings).
export * from "../amad/_kit.mjs";
import { srv, cable } from "../amad/_kit.mjs";
// an equipment cabinet (switchgear, UPS, PDU) standing on the floor, front on +x; returns a port on its top
export function cab(F, piece, sel, x, y, w, d, h, o = {}) {
  F.unit(piece, sel, { x, y, w, d, r: 1 }, o.z || 0, h, { face: o.face || "x", ports: o.ports ?? 0, bays: o.bays ?? 3, vents: o.vents ?? 0, name: o.name || "cabinet", tint: o.tint, tone: o.tone, led: o.led });
  return [x + w / 2, y + d / 2, (o.z || 0) + h];
}
// a transformer: a core box with fins on two sides and three bushings on top
export function xfmr(F, piece, sel, x, y, s, o = {}) {
  const h = s * 0.9;
  F.part(piece, sel, { x, y, w: s, d: s, r: 1.5 }, o.z || 0, h, { steps: 2, tone: o.tone || "mid", name: (o.name || "xfmr") + ".tank" }, F.faceLines("x", { x, y, w: s, d: s }, (o.z || 0) + 2, (o.z || 0) + h - 2, 3) + F.faceLines("y", { x, y, w: s, d: s }, (o.z || 0) + 2, (o.z || 0) + h - 2, 3));
  for (let i = 0; i < 3; i++) F.cyl(piece, sel, x + s * 0.3 + i * s * 0.2, y + s / 2, 1.6, (o.z || 0) + h, 6, { steps: 14, tone: "hi", name: (o.name || "xfmr") + ".bushing" });
  return [x + s / 2, y + s / 2, (o.z || 0) + h + 6];
}
// a generator set: a long enclosure with an exhaust stack and a radiator end
export function genset(F, piece, sel, x, y, w, d, h, o = {}) {
  const z = o.z || 0;
  F.part(piece, sel, { x, y, w, d, r: 1.5 }, z, h, { steps: 2, tone: "mid", name: "genset.box" }, F.faceLines("y", { x: x + w * 0.65, y, w: w * 0.35, d }, z + 2, z + h - 2, 2.4) + F.faceRows("x", { x, y, w, d }, [z + h * 0.35, z + h * 0.7]));
  F.cyl(piece, sel, x + w * 0.2, y + d * 0.5, 2.6, z + h, 12, { steps: 16, tone: "lo", name: "genset.stack" });
  return [x + w * 0.5, y + d * 0.5, z + h];
}
// a battery string: a cabinet with cell rows on its face
export function batt(F, piece, sel, x, y, w, d, h, o = {}) {
  F.part(piece, sel, { x, y, w, d, r: 1 }, o.z || 0, h, { steps: 2, tone: "lo", tint: o.tint, name: "battery" }, F.faceRows("x", { x, y, w, d }, [h * 0.25, h * 0.5, h * 0.75].map((z) => z + (o.z || 0))) + F.faceLines("x", { x, y, w, d }, (o.z || 0) + 1, (o.z || 0) + h - 1, 4));
  return [x + w / 2, y + d / 2, (o.z || 0) + h];
}
// an IT rack with server rows, front on +x
export function itrack(F, piece, sel, x, y, w, d, h, o = {}) {
  const n = o.rows ?? 6, plan = { x, y, w, d };
  F.part(piece, sel, { x, y, w, d, r: 1 }, 0, h, { steps: 2, tone: o.tone || "mid", tint: o.tint, name: o.name || "rack" }, F.faceRows(o.face || "x", plan, Array.from({ length: n - 1 }, (_, i) => 3 + (i + 1) * (h - 6) / n)) + F.dots(Array.from({ length: n }, (_, i) => (o.face || "x") === "x" ? [x + w, y + 2.5, 3 + (i + 0.5) * (h - 6) / n] : [x + 2.5, y + d, 3 + (i + 0.5) * (h - 6) / n]), { size: 0.5, tone: "hi" }));
  return [x + w / 2, y + d / 2, h];
}
// a pipe: a thick wire
export const pipe = (F, piece, sel, pts, o = {}) => F.wire(piece, sel, pts, { name: o.name || "pipe", tone: o.tone || "mid", width: o.width || 2.4, ends: o.ends ?? "none", r: 1.2 });
export { srv, cable };
