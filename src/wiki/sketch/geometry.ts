// Where words and shapes are, and whether they touch. No browser here: where a word ends is a guess (`widthOf`).
import { widthOf } from "./helpers.ts";
import type { SketchEl } from "./model.ts";

export type Word = Extract<SketchEl, { type: "text" }>;
export type Line = Extract<SketchEl, { type: "line" }>;
export type Shape = Exclude<SketchEl, Word | Line>;
export type Area = { l: number; r: number; t: number; b: number };

/** The place a word takes, `grow` times its size, with `gap` around it. */
export function areaOf(el: Word, grow = 1, gap = 0): Area {
  const size = el.size * grow;
  const long = widthOf(el.text) * size;
  const l = el.anchor === "start" ? el.x : el.x - (el.anchor === "end" ? long : long / 2);
  return { l: l - gap, r: l + long + gap, t: el.y - size * 0.46 - gap, b: el.y + size * 0.46 + gap };
}

export const apart = (a: Area, b: Area) => a.r <= b.l || b.r <= a.l || a.b <= b.t || b.b <= a.t;

function cuts(x: number, y: number, x2: number, y2: number, a: Area) {
  let from = 0;
  let to = 1;
  for (const [step, room] of [[x - x2, x - a.l], [x2 - x, a.r - x], [y - y2, y - a.t], [y2 - y, a.b - y]]) {
    if (step === 0 && room < 0) return false;
    if (step < 0) from = Math.max(from, room / step);
    if (step > 0) to = Math.min(to, room / step);
  }
  return from < to;
}

/** The line itself, or the outline of a shape, runs through the area. What is wholly inside a shape does not touch it. */
export function runsThrough(el: Line | Shape, a: Area) {
  if (el.type === "line") return cuts(el.x, el.y, el.x2, el.y2, a);
  if (el.type === "rect") {
    const [x, y, x2, y2] = [el.x, el.y, el.x + el.w, el.y + el.h];
    return cuts(x, y, x2, y, a) || cuts(x, y2, x2, y2, a) || cuts(x, y, x, y2, a) || cuts(x2, y, x2, y2, a);
  }
  const [rx, ry] = el.type === "circle" ? [el.d / 2, el.d / 2] : [el.w / 2, el.h / 2];
  const far = (x: number, y: number) => Math.hypot((x - el.x) / rx, (y - el.y) / ry);
  const nearest = far(Math.max(a.l, Math.min(el.x, a.r)), Math.max(a.t, Math.min(el.y, a.b)));
  return nearest < 1 && Math.max(far(a.l, a.t), far(a.r, a.t), far(a.l, a.b), far(a.r, a.b)) > 1;
}
