// Helpers for the ASG Agentic Foundations figures. Every figure here is 3D: the meta (parts, steps, three languages)
// lives in this folder, the scene in figs/3d/s/<id>.js. Russian is the source language.
export const L = (ru, en, es) => ({ ru, en, es });
// a step: the part it lights (or ""), the flows it runs, its text; o.ex = 1/0 forces the model apart/together
export const s = (node, flow, ru, en, es, o = {}) => ({ node, flow, t: L(ru, en, es), ...o });
export const n = (id, kw, name, read) => ({ id, kw, name, read });
export const d3 = true;
