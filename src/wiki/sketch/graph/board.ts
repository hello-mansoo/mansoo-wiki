// The board every graph algorithm draws on: dots and lines, a number beside each dot, and a strip of boxes underneath.
import { apart, areaOf, runsThrough, type Line, type Shape, type Word } from "../geometry.ts";
import { reach, T, widthOf } from "../helpers.ts";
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
const G_WIDE: GLayout = { W: 640, H: 440, d: 46, ts: 1, top: 56, bottom: 320, Y: 384, BX: 170, BW: 44, GAP: 8, OX: 104, LX: 18 };
const G_NARROW: GLayout = { W: 400, H: 452, d: 50, ts: 1.1, top: 56, bottom: 308, Y: 380, BX: 152, BW: 42, GAP: 6, OX: 98, LX: 4 };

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

type Side = [x: -1 | 0 | 1, y: -1 | 1];
type Spot = Pick<Word, "x" | "y" | "anchor">;
type Places = { number: Record<string, Side>; start: Spot; cost: Spot[] };

const numberAt = (text: string, [x, y]: [number, number], [cx, cy]: Side, L: GLayout): Word => ({
  id: "",
  type: "text",
  x: x + cx * L.d * 0.62,
  y: y + (cx ? cy * L.d * 0.62 + 1.5 : cy * (L.d * 0.7 + 12 * L.ts)),
  text,
  size: 24 * L.ts,
  tone: "blue",
  anchor: cx > 0 ? "start" : cx < 0 ? "end" : "middle",
});

/** "start" beside a corner of its dot, or right above or below it, moved in from the edge of the board. */
function startAt(text: string, [x, y]: [number, number], [cx, cy]: Side, L: GLayout): Word {
  const word: Word = { id: "", type: "text", x: x + cx * L.d * 0.62, y: y + cy * (cx ? L.d * 0.62 : L.d * 0.74 + reach(21 * L.ts)), text, size: 21 * L.ts, tone: "red", anchor: cx > 0 ? "start" : cx < 0 ? "end" : "middle" };
  if (cx) return word;
  const area = areaOf(word, 1, 4);
  return { ...word, x: x + Math.max(0, -area.l) - Math.max(0, area.r - L.W) };
}

/**
 * Picks where the start's name, each dot's number and each line's cost go, once for all the steps. Every place is tried
 * and the one that touches the least wins: first the edge of the board and the other dots, then other words, then the
 * ring around the dot of the moment, then lines. Among equals a number takes the corner farthest from its dot's lines,
 * and a cost stays beside the middle of its line.
 */
function choosePlaces(spec: GraphInput, weighted: boolean, lang: WikiLang, pos: Record<string, [number, number]>, L: GLayout, start: string): Places {
  const ids = nodeIds(spec);
  const dots = ids.map((id): Shape => ({ id, type: "circle", x: pos[id][0], y: pos[id][1], d: L.d + 4, tone: "ink" }));
  const lines = spec.edges.map(([a, b]): Line => {
    const [x, y, x2, y2] = trim(pos[a], pos[b], L.d / 2 + 2);
    return { id: "", type: "line", x, y, x2, y2, tone: "ink" };
  });
  const words: Word[] = [];
  const bad = (word: Word, own?: Shape | Line) => {
    const area = areaOf(word, 1, 1);
    const inside = area.l >= 0 && area.r <= L.W && area.t >= 0 && area.b <= L.Y - 15 - reach(18 * L.ts);
    const onDot = dots.some((dot) => dot !== own && (runsThrough(dot, area) || Math.hypot(dot.x - word.x, dot.y - word.y) < L.d / 2));
    const onRing = dots.some((dot) => dot !== own && runsThrough({ ...dot, type: "ellipse", w: L.d * 1.5, h: L.d * 1.38 } as Shape, area));
    return (inside ? 0 : 20) + (onDot ? 10 : 0) + (onRing ? 2 : 0) + words.filter((other) => !apart(area, areaOf(other))).length * 5 + lines.filter((line) => line !== own && runsThrough(line, area)).length * 3;
  };
  const best = <Place,>(places: Place[], cost: (place: Place, k: number) => number) => places.map((place, k) => ({ place, cost: cost(place, k) })).reduce((a, b) => (b.cost < a.cost - 1e-9 ? b : a)).place;

  const number: Places["number"] = {};
  let name = startAt("", pos[start], [1, 1], L);
  for (const id of [start, ...ids.filter((other) => other !== start)]) {
    const own = dots[ids.indexOf(id)];
    const angles = spec.edges.filter(([a, b]) => a === id || b === id).map(([a, b]) => {
      const other = pos[a === id ? b : a];
      return Math.atan2(other[1] - pos[id][1], other[0] - pos[id][0]);
    });
    const gap = ([x, y]: Side) => Math.min(Math.PI, ...angles.map((a) => Math.abs(Math.atan2(Math.sin(a - Math.atan2(y, x)), Math.cos(a - Math.atan2(y, x))))));
    // Right above and below come last, and not for the start: its name needs the other side.
    const sides: Side[] = [[1, -1], [-1, -1], [1, 1], [-1, 1], ...(id === start ? [] : ([[0, -1], [0, 1]] as Side[]))];
    number[id] = best(sides, (side) => bad(numberAt("10", pos[id], side, L), own) + (side[0] ? 0 : 0.5) + (Math.PI - gap(side)) / 4);
    words.push(numberAt("10", pos[id], number[id], L));
    if (id !== start) continue;
    const [nx, ny] = number[id];
    name = best(([[-nx, ny], [0, 1], [0, -1], [-nx, -ny], [nx, -ny]] as Side[]).map((side) => startAt(T(lang, "출발", "start"), pos[id], side, L)), (word, k) => bad(word, own) + k * 0.1);
    words.push(name);
  }
  const cost = spec.edges.map(([a, b, w], i): Spot => {
    if (!weighted && w == null) return { x: 0, y: 0 };
    // Beside the line, pushed off it at a right angle: at the middle if it can, else a little along or on the other side.
    const [dx, dy] = [pos[b][0] - pos[a][0], pos[b][1] - pos[a][1]];
    const len = Math.hypot(dx, dy) || 1;
    const flip = dy / len > 0.0001 || (Math.abs(dy) < 0.0001 && dx < 0) ? 1 : -1;
    const text = String(w ?? 1);
    // Just far enough for the number's own width and height, whichever way the line leans.
    const off = 4 + (Math.abs(dy / len) * widthOf(text) * 0.5 + Math.abs(dx / len) * 0.4) * 19 * L.ts;
    const spots = [0.5, 0.42, 0.58, 0.34, 0.66, 0.26, 0.74].flatMap((t) => [flip, -flip].map((side): Word => ({ id: "", type: "text", x: pos[a][0] + dx * t + (-dy / len) * side * off, y: pos[a][1] + dy * t + (dx / len) * side * off, text, size: 19 * L.ts, tone: "mute" })));
    const spot = best(spots, (word, k) => bad(word, lines[i]) + k * 0.1);
    words.push(spot);
    return { x: spot.x, y: spot.y };
  });
  return { number, start: { x: name.x, y: name.y, anchor: name.anchor }, cost };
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

function drawGraph(spec: GraphInput, weighted: boolean, L: GLayout, lang: WikiLang, pos: Record<string, [number, number]>, places: Places, s: GraphState, start: string, stripLabel: string, kind: StripKind): SketchEl[] {
  const els: SketchEl[] = [];
  const r = L.d / 2 + 2;
  const ord = (n: string) => {
    const k = s.news.indexOf(n);
    return k < 0 ? 0 : 1.5 + k * 1.6;
  };
  spec.edges.forEach(([a, b, w], i) => {
    const [x, y, x2, y2] = trim(pos[a], pos[b], r);
    els.push({ id: `e${a}-${b}`, type: "line", x, y, x2, y2, tone: "gray", arrow: spec.directed, width: 1.8, layer: "under" });
    if (weighted || w != null) els.push({ id: `w${a}-${b}`, type: "text", ...places.cost[i], text: String(w ?? 1), size: 19 * L.ts, tone: "mute" });
  });
  for (const [p, c] of s.tree) {
    const [x, y, x2, y2] = trim(pos[p], pos[c], r);
    els.push({ id: `t${p}-${c}`, type: "line", x, y, x2, y2, tone: "blue", arrow: spec.directed, width: 3.4, layer: "under", order: ord(c) });
  }
  for (const id of nodeIds(spec)) {
    const [x, y] = pos[id];
    if (s.fill[id] === "done") els.push({ id: `fd${id}`, type: "circle", x, y, d: L.d - 4, tone: "done", fill: "solid", stroke: false, layer: "under", order: 0.6 });
    else if (s.fill[id] === "queued") els.push({ id: `fq${id}`, type: "circle", x, y, d: L.d - 4, tone: "yellow", fill: "hachure", stroke: false, layer: "under", order: ord(id) + 0.3 });
    els.push({ id: `n${id}`, type: "circle", x, y, d: L.d, tone: "ink" });
    els.push({ id: `l${id}`, type: "text", x, y: y + 1, text: id, size: (id.length > 2 ? 17 : id.length > 1 ? 21 : 28) * L.ts, tone: "ink" });
    if (s.label[id] != null) els.push({ ...numberAt(s.label[id], pos[id], places.number[id], L), id: `d${id}-${s.label[id]}`, order: ord(id) + 0.7 });
  }
  els.push({ id: `s${start}`, type: "text", ...places.start, text: T(lang, "출발", "start"), size: 21 * L.ts, tone: "red" });
  // Drawn with the dots, under the words: where a word reaches into the ring, the ring is broken around it.
  if (s.cur != null) {
    const [x, y] = pos[s.cur];
    els.push({ id: `c${s.cur}`, type: "ellipse", x, y, w: L.d * 1.5, h: L.d * 1.38, tone: "red", width: 2.6 });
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
  const places = choosePlaces(spec, weighted, lang, pos, L, start);
  const board: GraphBoard = {
    lang,
    ids,
    start,
    neighbours: adjacency(spec),
    draw: (state, stripLabel, strip) => drawGraph(spec, weighted, L, lang, pos, places, state, start, stripLabel, strip),
  };
  return { board, width: L.W, height: L.H };
}
