// Draws one computed sketch frame into an <svg>. Two looks from the same data: "lecture" is a clean
// textbook figure (straight lines, flat fills), "hand" is a hand-drawn whiteboard (rough.js). What changed since the
// previous frame is drawn in (lines trace themselves, fills and words fade in); nothing moves on its own.
import rough from "roughjs";
import type { SketchEl, SketchFrame } from "./wikiSketch";

export type SketchStyle = "lecture" | "hand";
const NS = "http://www.w3.org/2000/svg";
type RoughSvg = ReturnType<typeof rough.svg>;

function mk<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>, parent?: Element) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  parent?.appendChild(node);
  return node;
}

function seedOf(key: string) {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619) >>> 0;
  return (h % 2147483000) + 1;
}

/** Same thing, same look → not redrawn. Position is left out on purpose: a queue box that slides is not "new". */
export function sketchKey(el: SketchEl) {
  return [el.id, el.type, el.tone, "fill" in el ? (el.fill ?? "") : "", el.type === "text" ? el.text : ""].join("|");
}

const FILL_OPACITY: Record<string, number> = { yellow: 0.55, blue: 0.16, red: 0.16, done: 1, gray: 0.35, ink: 0.08, mute: 0.2 };

function arrowHead(x: number, y: number, x2: number, y2: number, size: number): Array<[number, number]> {
  const a = Math.atan2(y2 - y, x2 - x);
  return [
    [x2, y2],
    [x2 - size * Math.cos(a - 0.45), y2 - size * Math.sin(a - 0.45)],
    [x2 - size * Math.cos(a + 0.45), y2 - size * Math.sin(a + 0.45)],
  ];
}

function cleanShape(el: Exclude<SketchEl, { type: "text" }>): SVGElement {
  const width = (el.width ?? 2) * 0.85;
  const filled = "fill" in el && el.fill;
  const stroke = "stroke" in el && el.stroke === false ? "none" : "currentColor";
  // A fill is a tint (labels on top stay readable); only "done" is opaque, since its colour is already pale.
  const paint = { fill: filled ? "currentColor" : "none", "fill-opacity": filled ? (FILL_OPACITY[el.tone] ?? 0.3) : 1, stroke, "stroke-width": width };
  if (el.type === "circle") return mk("circle", { cx: el.x, cy: el.y, r: el.d / 2, ...paint });
  if (el.type === "ellipse") return mk("ellipse", { cx: el.x, cy: el.y, rx: el.w / 2, ry: el.h / 2, fill: "none", stroke: "currentColor", "stroke-width": width });
  if (el.type === "rect") return mk("rect", { x: el.x, y: el.y, width: el.w, height: el.h, rx: 5, ...paint });
  const g = mk("g", {});
  const head = el.arrow ? Math.max(9, width * 4.5) : 0;
  const len = Math.hypot(el.x2 - el.x, el.y2 - el.y) || 1;
  const ex = el.x2 - ((el.x2 - el.x) / len) * head * 0.8;
  const ey = el.y2 - ((el.y2 - el.y) / len) * head * 0.8;
  mk("line", { x1: el.x, y1: el.y, x2: ex, y2: ey, stroke: "currentColor", "stroke-width": width, "stroke-linecap": "round" }, g);
  if (el.arrow) mk("polygon", { points: arrowHead(el.x, el.y, el.x2, el.y2, head).map((p) => p.join(",")).join(" "), fill: "currentColor" }, g);
  return g;
}

function roughShape(rc: RoughSvg, el: Exclude<SketchEl, { type: "text" }>): SVGElement {
  const filled = "fill" in el && el.fill;
  const opts = {
    seed: seedOf(el.id),
    roughness: 1.2,
    bowing: 1.1,
    stroke: "stroke" in el && el.stroke === false ? "none" : "currentColor",
    strokeWidth: el.width ?? 2,
    fill: filled ? "currentColor" : undefined,
    fillStyle: "fill" in el && el.fill === "solid" ? "solid" : "hachure",
    hachureGap: 4,
    fillWeight: 2.4,
  };
  if (el.type === "circle") return rc.circle(el.x, el.y, el.d, opts);
  if (el.type === "ellipse") return rc.ellipse(el.x, el.y, el.w, el.h, { ...opts, fill: undefined });
  if (el.type === "rect") return rc.rectangle(el.x, el.y, el.w, el.h, opts);
  const g = mk("g", {});
  g.appendChild(rc.line(el.x, el.y, el.x2, el.y2, opts));
  if (el.arrow) {
    const [tip, a, b] = arrowHead(el.x, el.y, el.x2, el.y2, Math.max(10, (el.width ?? 2) * 4.5));
    g.appendChild(rc.line(tip[0], tip[1], a[0], a[1], opts));
    g.appendChild(rc.line(tip[0], tip[1], b[0], b[1], opts));
  }
  return g;
}

export type DrawOptions = { width: number; height: number; prev: Set<string>; animate: boolean; style: SketchStyle; textScale: number; reduceMotion: boolean };

/** Draws `frame` and returns the keys on it, to pass back as `prev` for the next frame. */
export function drawSketchFrame(svg: SVGSVGElement, frame: SketchFrame, o: DrawOptions): Set<string> {
  svg.setAttribute("viewBox", `0 0 ${o.width} ${o.height}`);
  svg.replaceChildren();
  const layers = { under: mk("g", {}, svg), mid: mk("g", {}, svg), top: mk("g", {}, svg) };
  const rc = o.style === "hand" ? rough.svg(svg) : null;
  const keys = new Set<string>();
  for (const el of frame.els) {
    const key = sketchKey(el);
    keys.add(key);
    const group = mk("g", { class: `sk-${el.tone}` }, layers[el.layer ?? (el.type === "text" ? "top" : "mid")]);
    if (el.type === "text") {
      const t = mk("text", { x: el.x, y: el.y, "font-size": Math.round(el.size * o.textScale * 10) / 10, "text-anchor": el.anchor ?? "middle", "dominant-baseline": "middle" }, group);
      t.textContent = el.text;
    } else {
      group.appendChild(rc ? roughShape(rc, el) : cleanShape(el));
      if (rc && "fill" in el && el.fill === "solid") group.setAttribute("fill-opacity", String(FILL_OPACITY[el.tone] ?? 0.3));
    }
    if (o.animate && !o.reduceMotion && !o.prev.has(key)) {
      group.classList.add("sk-pen");
      group.style.setProperty("--d", `${Math.round((el.order ?? 0) * 170)}ms`);
      for (const shape of group.querySelectorAll<SVGGeometryElement>("path, line, circle, rect, ellipse, polygon")) {
        if (shape.getAttribute("stroke") === "none" || !shape.getAttribute("stroke")) {
          shape.classList.add("sk-fade");
          continue;
        }
        const length = Math.ceil(shape.getTotalLength?.() ?? 0) + 1;
        shape.style.strokeDasharray = String(length);
        shape.style.strokeDashoffset = String(length);
        shape.classList.add("sk-draw");
      }
    }
  }
  return keys;
}
