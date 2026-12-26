// The board every graph algorithm draws on: dots and lines, a number beside each dot, and a strip of boxes underneath.
import { reach, T } from "../helpers.ts";
import type { SketchEl, SketchFrame, SketchOptions, WikiLang } from "../model.ts";

type NodeInput = string | { id: string; x: number; y: number };
export type GraphInput = {
  nodes: NodeInput[];
  edges: Array<[string, string] | [string, string, number]>;
  directed?: boolean;
  start: string;
};

/**
 * One graph algorithm: a file in this folder plus one line in index.ts. It walks the board's graph and returns a frame
 * per step. The board does the drawing, so the file holds only the algorithm, its words and its guesses.
 */
export interface GraphAlgorithm {
  /** Every line has a cost: the spec must give it, and it is always written on the line. */
  weighted: boolean;
  run(board: GraphBoard): SketchFrame[];
}

export type GraphBoard = {
  lang: WikiLang;
  ids: string[];
  start: string;
  /** Each dot's neighbours in the order the spec lists them, with the line's cost (1 when it has none). */
  neighbours: Map<string, Array<{ to: string; w: number }>>;
  draw(state: GraphState, stripLabel: string, strip: StripKind): SketchEl[];
};

type GLayout = { W: number; H: number; d: number; ts: number; top: number; bottom: number; Y: number; BX: number; BW: number; GAP: number; OX: number; LX: number };
const G_WIDE: GLayout = { W: 640, H: 440, d: 46, ts: 1, top: 54, bottom: 320, Y: 384, BX: 170, BW: 44, GAP: 8, OX: 104, LX: 18 };
const G_NARROW: GLayout = { W: 400, H: 452, d: 50, ts: 1.3, top: 46, bottom: 308, Y: 380, BX: 152, BW: 42, GAP: 6, OX: 98, LX: 4 };

function nodeIds(spec: GraphInput) {
  return spec.nodes.map((n) => (typeof n === "string" ? n : n.id));
}

function adjacency(spec: GraphInput) {
  const adj = new Map<string, Array<{ to: string; w: number }>>();
  for (const id of nodeIds(spec)) adj.set(id, []);
  for (const [a, b, w] of spec.edges) {
    adj.get(a)!.push({ to: b, w: w ?? 1 });
    if (!spec.directed) adj.get(b)!.push({ to: a, w: w ?? 1 });
  }
  return adj;
}

/** Given coordinates are fitted to the board; without them, nodes sit in rows by hop count from the spec's start. */
function placeNodes(spec: GraphInput, L: GLayout) {
  const ids = nodeIds(spec);
  let raw: Record<string, [number, number]> = {};
  if (typeof spec.nodes[0] === "object") for (const n of spec.nodes as Array<{ id: string; x: number; y: number }>) raw[n.id] = [n.x, n.y];
  else {
    const adj = adjacency({ ...spec, directed: false });
    const level = new Map<string, number>([[spec.start, 0]]);
    const queue = [spec.start];
    for (let i = 0; i < queue.length; i++)
      for (const { to } of adj.get(queue[i])!)
        if (!level.has(to)) {
          level.set(to, level.get(queue[i])! + 1);
          queue.push(to);
        }
    const deepest = Math.max(0, ...level.values());
    for (const id of ids) if (!level.has(id)) level.set(id, deepest + 1);
    const rows = new Map<number, string[]>();
    for (const id of ids) rows.set(level.get(id)!, [...(rows.get(level.get(id)!) ?? []), id]);
    raw = {};
    for (const [lv, row] of rows) row.forEach((id, k) => (raw[id] = [(k + 1) / (row.length + 1), lv]));
  }
  const xs = Object.values(raw).map((p) => p[0]);
  const ys = Object.values(raw).map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const m = L.d * 0.9;
  const pos: Record<string, [number, number]> = {};
  for (const id of ids) {
    const [x, y] = raw[id];
    pos[id] = [x1 === x0 ? L.W / 2 : m + ((x - x0) / (x1 - x0)) * (L.W - 2 * m), y1 === y0 ? (L.top + L.bottom) / 2 : L.top + ((y - y0) / (y1 - y0)) * (L.bottom - L.top)];
  }
  return pos;
}

/**
 * The corner of each node for its number: the one farthest from the node's lines, among the corners where a two-digit
 * number still fits inside the board (2026-12-22: on a phone the leftmost node's number was cut off at the edge).
 */
function labelCorners(spec: GraphInput, pos: Record<string, [number, number]>, L: GLayout) {
  const corners: Array<[number, number]> = [[1, -1], [-1, -1], [1, 1], [-1, 1]];
  const need = 2 * 0.62 * 24 * L.ts + 4;
  const fits = (id: string, c: [number, number]) => (c[0] < 0 ? pos[id][0] - L.d * 0.62 : L.W - (pos[id][0] + L.d * 0.62)) >= need;
  const out: Record<string, [number, number]> = {};
  for (const id of nodeIds(spec)) {
    const angles = spec.edges.filter(([a, b]) => a === id || b === id).map(([a, b]) => {
      const other = pos[a === id ? b : a];
      return Math.atan2(other[1] - pos[id][1], other[0] - pos[id][0]);
    });
    let best = corners[0];
    let bestGap = -1;
    for (const c of corners) {
      const ca = Math.atan2(c[1], c[0]);
      const gap = Math.min(Math.PI, ...angles.map((a) => Math.abs(Math.atan2(Math.sin(a - ca), Math.cos(a - ca))))) - (fits(id, c) ? 0 : 10);
      if (gap > bestGap + 1e-9) {
        best = c;
        bestGap = gap;
      }
    }
    out[id] = best;
  }
  return out;
}

function trim(a: [number, number], b: [number, number], r: number): [number, number, number, number] {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  return [a[0] + (dx / len) * r, a[1] + (dy / len) * r, b[0] - (dx / len) * r, b[1] - (dy / len) * r];
}

export type GraphState = {
  cur: string | null;
  label: Record<string, string>; // blue number beside a node (distance or visit order)
  fill: Record<string, "queued" | "done">;
  tree: Array<[string, string]>; // edges drawn thick blue
  strip: Array<{ id: string; text: string }>;
  out?: string; // just taken off the strip
  news: string[]; // what this step added (drawn in order)
};

/** queue: leaves from the front (left); stack: leaves from the top (right); list: sorted candidates, the first leaves. */
export type StripKind = "queue" | "stack" | "list";

function drawGraph(spec: GraphInput, weighted: boolean, L: GLayout, lang: WikiLang, pos: Record<string, [number, number]>, s: GraphState, start: string, stripLabel: string, kind: StripKind): SketchEl[] {
  const els: SketchEl[] = [];
  const corner = labelCorners(spec, pos, L);
  const r = L.d / 2 + 2;
  const ord = (n: string) => {
    const k = s.news.indexOf(n);
    return k < 0 ? 0 : 1.5 + k * 1.6;
  };
  for (const [a, b, w] of spec.edges) {
    const [x, y, x2, y2] = trim(pos[a], pos[b], r);
    els.push({ id: `e${a}-${b}`, type: "line", x, y, x2, y2, tone: "gray", arrow: spec.directed, width: 1.8, layer: "under" });
    if (weighted || w != null) {
      // The cost sits beside the middle of its line, pushed off it at a right angle.
      const dx = pos[b][0] - pos[a][0];
      const dy = pos[b][1] - pos[a][1];
      const len = Math.hypot(dx, dy) || 1;
      const flip = dy / len > 0.0001 || (Math.abs(dy) < 0.0001 && dx < 0) ? 1 : -1;
      const nx = (-dy / len) * flip;
      const ny = (dx / len) * flip;
      const off = 13 * L.ts;
      els.push({ id: `w${a}-${b}`, type: "text", x: (pos[a][0] + pos[b][0]) / 2 + nx * off, y: (pos[a][1] + pos[b][1]) / 2 + ny * off - (Math.abs(nx) < 0.3 ? 0 : 0), text: String(w ?? 1), size: 19 * L.ts, tone: "mute" });
    }
  }
  for (const [p, c] of s.tree) {
    const [x, y, x2, y2] = trim(pos[p], pos[c], r);
    els.push({ id: `t${p}-${c}`, type: "line", x, y, x2, y2, tone: "blue", arrow: spec.directed, width: 3.4, layer: "under", order: ord(c) });
  }
  for (const id of nodeIds(spec)) {
    const [x, y] = pos[id];
    if (s.fill[id] === "done") els.push({ id: `fd${id}`, type: "circle", x, y, d: L.d - 4, tone: "done", fill: "solid", stroke: false, layer: "under", order: 0.6 });
    else if (s.fill[id] === "queued") els.push({ id: `fq${id}`, type: "circle", x, y, d: L.d - 4, tone: "yellow", fill: "hachure", stroke: false, layer: "under", order: ord(id) + 0.3 });
    els.push({ id: `n${id}`, type: "circle", x, y, d: L.d, tone: "ink" });
    els.push({ id: `l${id}`, type: "text", x, y: y + 1, text: id, size: (id.length > 2 ? 20 : 28) * L.ts, tone: "ink" });
    const [cx, cy] = corner[id];
    if (s.label[id] != null) els.push({ id: `d${id}-${s.label[id]}`, type: "text", x: x + cx * L.d * 0.62, y: y + cy * L.d * 0.58, text: s.label[id], size: 24 * L.ts, tone: "blue", anchor: cx > 0 ? "start" : "end", order: ord(id) + 0.7 });
  }
  // "출발" goes on the corner opposite the number. At the edge of the board there is no room beside the dot, so it goes
  // below, or above when the strip is right underneath.
  const [sx, sy] = pos[start];
  const [scx, scy] = corner[start];
  const size = 21 * L.ts;
  const long = size * 1.15 * 2.5 + 4;
  const tx = sx - scx * L.d * 0.62;
  const beside = scx > 0 ? tx >= long : tx <= L.W - long;
  const away = L.d * 0.69 + reach(size);
  const below = sy + away + reach(size) < L.Y - 15 - reach(18 * L.ts);
  els.push({
    id: `s${start}`,
    type: "text",
    x: beside ? tx : scx > 0 ? long : L.W - long,
    y: beside ? Math.max(14, sy + scy * L.d * 0.58) : sy + (below ? away : -away),
    text: T(lang, "출발", "start"),
    size,
    tone: "red",
    anchor: scx > 0 ? "end" : "start",
  });
  if (s.cur != null) {
    const [x, y] = pos[s.cur];
    els.push({ id: `c${s.cur}`, type: "ellipse", x, y, w: L.d * 1.5, h: L.d * 1.38, tone: "red", width: 2.6, layer: "top" });
  }
  // The strip under the graph: its name sits above it, so a long name never runs into the boxes.
  const { Y, GAP } = L;
  const BW = kind === "list" ? L.BW * 1.55 : L.BW;
  els.push({ id: `sl${lang}`, type: "text", x: L.LX + 2, y: Y - 15, text: stripLabel, size: 18 * L.ts, tone: "mute", anchor: "start" });
  const out = (x: number) => {
    if (s.out == null) return;
    els.push({ id: `o${s.out}`, type: "rect", x, y: Y, w: L.BW, h: 40, tone: "gray", width: 1.8, order: 0.5 });
    els.push({ id: `ot${s.out}`, type: "text", x: x + L.BW / 2, y: Y + 21, text: s.out, size: 22 * L.ts, tone: "gray", order: 0.5 });
    els.push({ id: `os${s.out}`, type: "line", x: x - 4, y: Y + 44, x2: x + L.BW + 4, y2: Y - 4, tone: "red", width: 2.4, order: 0.9 });
  };
  const BX = kind === "stack" ? L.LX + 2 : L.LX + 2 + L.BW + 22;
  if (kind !== "stack") out(L.LX + 2);
  const fit = Math.max(1, Math.floor((L.W - BX - (kind === "stack" ? L.BW + 22 : 0)) / (BW + GAP)));
  const shown = s.strip.slice(0, fit);
  shown.forEach((item, j) => {
    const x = BX + j * (BW + GAP);
    els.push({ id: `q${item.id}`, type: "rect", x, y: Y, w: BW, h: 40, tone: "ink", width: 1.8, order: ord(item.id) + 1 });
    els.push({ id: `qt${item.id}-${item.text}`, type: "text", x: x + BW / 2, y: Y + 21, text: item.text, size: (item.text.length > 3 ? 18 : 22) * L.ts, tone: "ink", order: ord(item.id) + 1 });
  });
  if (kind === "stack") out(BX + shown.length * (BW + GAP) + 14);
  if (s.strip.length > fit) els.push({ id: "more", type: "text", x: L.W - 6, y: Y + 21, text: "…", size: 22, tone: "mute", anchor: "end" });
  if (!s.strip.length) els.push({ id: `qe${lang}`, type: "text", x: kind === "stack" ? BX + (s.out != null ? L.BW + 30 : 0) : BX + 6, y: Y + 21, text: T(lang, "(비었어요)", "(empty)"), size: 21 * L.ts, tone: "mute", anchor: "start", order: 1 });
  else {
    const mark = kind === "stack" ? { j: shown.length - 1, ko: "위", en: "top" } : kind === "list" ? { j: 0, ko: "다음", en: "next" } : { j: 0, ko: "앞", en: "front" };
    els.push({ id: `qf${lang}${kind}${mark.j}`, type: "text", x: BX + mark.j * (BW + GAP) + BW / 2, y: Y + 53, text: T(lang, mark.ko, mark.en), size: 16 * L.ts, tone: "mute" });
  }
  return els;
}

export function graphBoard(spec: GraphInput, weighted: boolean, opts: SketchOptions) {
  const L = opts.narrow ? G_NARROW : G_WIDE;
  const pos = placeNodes(spec, L);
  const ids = nodeIds(spec);
  const start = opts.start && ids.includes(opts.start) ? opts.start : spec.start;
  const { lang } = opts;
  const board: GraphBoard = {
    lang,
    ids,
    start,
    neighbours: adjacency(spec),
    draw: (state, stripLabel, strip) => drawGraph(spec, weighted, L, lang, pos, state, start, stripLabel, strip),
  };
  return { board, width: L.W, height: L.H };
}
