// Wiki "판서" pictures: a `::: sketch` block holds one JSON spec. For algorithms the steps are computed
// here from the input, so no hand-typed step can be wrong; `frames` pictures are written by the author (built by a script).
// Pure: no React, no DOM, no Node APIs. The server runs it on import, the screen draws what it returns.

export type WikiLang = "ko" | "en";
export type SketchTone = "ink" | "blue" | "red" | "yellow" | "gray" | "done" | "mute";
const TONES: readonly SketchTone[] = ["ink", "blue", "red", "yellow", "gray", "done", "mute"];

/** One drawn thing. `id` keeps it the same thing across steps; a new id (or a new look) is drawn in with a pen stroke. */
export type SketchEl =
  | { id: string; type: "circle"; x: number; y: number; d: number; tone: SketchTone; fill?: "hachure" | "solid"; stroke?: boolean; width?: number; layer?: Layer; order?: number }
  | { id: string; type: "ellipse"; x: number; y: number; w: number; h: number; tone: SketchTone; width?: number; layer?: Layer; order?: number }
  | { id: string; type: "rect"; x: number; y: number; w: number; h: number; tone: SketchTone; fill?: "hachure" | "solid"; stroke?: boolean; width?: number; layer?: Layer; order?: number }
  | { id: string; type: "line"; x: number; y: number; x2: number; y2: number; tone: SketchTone; arrow?: boolean; width?: number; layer?: Layer; order?: number }
  | { id: string; type: "text"; x: number; y: number; text: string; size: number; tone: SketchTone; anchor?: "start" | "middle" | "end"; layer?: Layer; order?: number };
type Layer = "under" | "mid" | "top";

export type SketchGuess = { ask: string; choices: string[]; answer: string[]; multi: boolean };
/** `note` may use **bold** (red) and ==mark== (highlighter). */
export type SketchFrame = { els: SketchEl[]; note: string; title: string; state?: string; guess?: SketchGuess };
export type SketchControls = { starts?: string[]; start?: string; values?: number[]; target?: number | null };
export type BuiltSketch = { width: number; height: number; frames: SketchFrame[]; controls: SketchControls };

type NodeInput = string | { id: string; x: number; y: number };
export type GraphSpec = {
  kind: "graph";
  algorithm: "bfs" | "dfs" | "dijkstra";
  nodes: NodeInput[];
  edges: Array<[string, string] | [string, string, number]>;
  directed?: boolean;
  start: string;
};
export type ArraySpec = { kind: "array"; algorithm: "binary-search" | "insertion-sort" | "two-pointers"; values: number[]; target?: number };
export type FrameElInput = {
  id: string;
  type: "box" | "circle" | "arrow" | "line" | "text";
  x: number;
  y: number;
  w?: number;
  h?: number;
  r?: number;
  x2?: number;
  y2?: number;
  label?: string;
  size?: number;
  tone?: SketchTone;
  fill?: "hachure" | "solid";
};
export type FramesSpec = {
  kind: "frames";
  width?: number;
  height?: number;
  frames: Array<{ add?: FrameElInput[]; remove?: string[]; title?: string; note: string; guess?: { ask: string; choices: string[]; answer: string[] } }>;
};
/** Every kind may carry a caption, shown under the picture as "그림 N. caption", as in a textbook. */
export type SketchSpec = (GraphSpec | ArraySpec | FramesSpec) & { caption?: string };

export class WikiSketchError extends Error {
  readonly problems: string[];
  constructor(problems: string[]) {
    super(problems.join("; "));
    this.problems = problems;
    this.name = "WikiSketchError";
  }
}

const ID = /^[A-Za-z0-9가-힣_-]{1,24}$/;
const num = (v: unknown, min: number, max: number) => typeof v === "number" && Number.isFinite(v) && v >= min && v <= max;
const text = (v: unknown, max: number) => typeof v === "string" && v.trim().length > 0 && v.length <= max;

/** Reads the JSON inside a sketch block (a fenced ```json block, or bare JSON) and checks it. Throws WikiSketchError. */
export function parseWikiSketch(source: string): SketchSpec {
  const fenced = /```(?:json)?\s*\n([\s\S]*?)\n\s*```/.exec(source);
  let raw: unknown;
  try {
    raw = JSON.parse((fenced ? fenced[1] : source).trim());
  } catch (error) {
    throw new WikiSketchError([`그림 JSON을 읽지 못했습니다: ${(error as Error).message}`]);
  }
  const spec = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const problems: string[] = [];
  if (spec.caption != null && !text(spec.caption, 120)) problems.push("caption: 1~120자");
  if (spec.kind === "graph") checkGraph(spec, problems);
  else if (spec.kind === "array") checkArray(spec, problems);
  else if (spec.kind === "frames") checkFrames(spec, problems);
  else problems.push("kind: graph|array|frames");
  if (problems.length) throw new WikiSketchError(problems);
  // Building it once proves every frame can be drawn.
  buildWikiSketch(spec as SketchSpec, { lang: "ko", narrow: false });
  return spec as SketchSpec;
}

function checkGraph(spec: Record<string, unknown>, problems: string[]) {
  if (!["bfs", "dfs", "dijkstra"].includes(spec.algorithm as string)) problems.push("algorithm: bfs|dfs|dijkstra");
  const nodes = Array.isArray(spec.nodes) ? spec.nodes : [];
  if (nodes.length < 2 || nodes.length > 12) problems.push("nodes: 2~12개");
  const ids = new Set<string>();
  const withXY = nodes.filter((n) => n && typeof n === "object").length;
  if (withXY && withXY !== nodes.length) problems.push("nodes: 좌표는 모두 주거나 모두 빼기");
  for (const n of nodes) {
    const id = typeof n === "string" ? n : (n as { id?: unknown })?.id;
    if (typeof id !== "string" || !ID.test(id)) problems.push(`nodes: 이름 ${String(id)}`);
    else if (ids.has(id)) problems.push(`nodes: ${id} 두 번`);
    else ids.add(id);
    if (typeof n === "object" && n && !(num((n as { x: unknown }).x, -1000, 1000) && num((n as { y: unknown }).y, -1000, 1000))) problems.push(`nodes: ${id} 좌표`);
  }
  const edges = Array.isArray(spec.edges) ? spec.edges : [];
  if (!edges.length || edges.length > 24) problems.push("edges: 1~24개");
  for (const e of edges) {
    if (!Array.isArray(e) || e.length < 2 || e.length > 3 || !ids.has(e[0]) || !ids.has(e[1]) || e[0] === e[1]) problems.push(`edges: ${JSON.stringify(e)}`);
    else if (spec.algorithm === "dijkstra" ? !num(e[2], 0, 999) : e.length === 3 && !num(e[2], 0, 999)) problems.push(`edges: ${JSON.stringify(e)} 비용 0~999`);
  }
  if (typeof spec.start !== "string" || !ids.has(spec.start)) problems.push("start: nodes 중 하나");
  if (spec.directed != null && typeof spec.directed !== "boolean") problems.push("directed: true|false");
}

function checkArray(spec: Record<string, unknown>, problems: string[]) {
  if (!["binary-search", "insertion-sort", "two-pointers"].includes(spec.algorithm as string)) problems.push("algorithm: binary-search|insertion-sort|two-pointers");
  checkValues(spec.algorithm as string, spec.values, spec.target, problems);
}

function checkValues(algorithm: string, values: unknown, target: unknown, problems: string[]) {
  const list = Array.isArray(values) ? values : [];
  if (list.length < 2 || list.length > 10 || list.some((v) => !Number.isInteger(v) || !num(v, -999, 999))) problems.push("values: 정수(-999~999) 2~10개");
  if (algorithm !== "insertion-sort") {
    if (!Number.isInteger(target) || !num(target, -1998, 1998)) problems.push("target: 정수");
    if (list.some((v, i) => i > 0 && v < list[i - 1])) problems.push("values: 오름차순으로");
  }
}

function checkFrames(spec: Record<string, unknown>, problems: string[]) {
  const width = spec.width ?? 640;
  const height = spec.height ?? 360;
  if (!num(width, 200, 960) || !num(height, 120, 720)) problems.push("width 200~960, height 120~720");
  const frames = Array.isArray(spec.frames) ? spec.frames : [];
  if (frames.length < 2 || frames.length > 16) problems.push("frames: 2~16개");
  const live = new Set<string>();
  frames.forEach((f, i) => {
    const frame = (f ?? {}) as Record<string, unknown>;
    if (!text(frame.note, 400)) problems.push(`frames[${i}].note: 1~400자`);
    if (frame.title != null && !text(frame.title, 40)) problems.push(`frames[${i}].title: 1~40자`);
    for (const id of Array.isArray(frame.remove) ? frame.remove : []) {
      if (!live.has(id)) problems.push(`frames[${i}].remove: 없는 ${String(id)}`);
      live.delete(id);
    }
    for (const [j, e] of (Array.isArray(frame.add) ? frame.add : []).entries()) {
      const el = (e ?? {}) as Record<string, unknown>;
      const where = `frames[${i}].add[${j}]`;
      if (typeof el.id !== "string" || !ID.test(el.id)) problems.push(`${where}.id`);
      if (!["box", "circle", "arrow", "line", "text"].includes(el.type as string)) problems.push(`${where}.type: box|circle|arrow|line|text`);
      if (!num(el.x, 0, width as number) || !num(el.y, 0, height as number)) problems.push(`${where}: x·y가 그림 밖`);
      if ((el.type === "box") && !(num(el.w, 4, width as number) && num(el.h, 4, height as number))) problems.push(`${where}: w·h`);
      if (el.type === "circle" && !num(el.r, 3, 200)) problems.push(`${where}: r`);
      if ((el.type === "arrow" || el.type === "line") && !(num(el.x2, 0, width as number) && num(el.y2, 0, height as number))) problems.push(`${where}: x2·y2`);
      if (el.type === "text" && !text(el.label, 60)) problems.push(`${where}: label 1~60자`);
      if (el.label != null && !text(el.label, 60)) problems.push(`${where}: label 1~60자`);
      if (el.size != null && !num(el.size, 10, 48)) problems.push(`${where}: size 10~48`);
      if (el.tone != null && !TONES.includes(el.tone as SketchTone)) problems.push(`${where}: tone ${TONES.join("|")}`);
      if (el.fill != null && !["hachure", "solid"].includes(el.fill as string)) problems.push(`${where}: fill hachure|solid`);
      if (typeof el.id === "string") live.add(el.id);
    }
    if (!live.size) problems.push(`frames[${i}]: 그릴 것이 없음`);
    if (frame.guess != null) {
      const g = frame.guess as Record<string, unknown>;
      const choices = Array.isArray(g.choices) ? g.choices : [];
      const answer = Array.isArray(g.answer) ? g.answer : [];
      if (!text(g.ask, 120) || choices.length < 2 || choices.length > 8 || choices.some((c) => !text(c, 24)) || !answer.length || answer.some((a) => !choices.includes(a)))
        problems.push(`frames[${i}].guess: ask, choices 2~8, answer는 choices 안에서`);
      if (i === frames.length - 1) problems.push(`frames[${i}].guess: 마지막 그림 뒤에는 맞힐 것이 없음`);
    }
  });
}

/* ------------------------------------------------------------------ build ------------------------------------------------------------------ */

type Opts = { lang: WikiLang; narrow: boolean; start?: string; values?: number[]; target?: number };
const T = (lang: WikiLang, ko: string, en: string) => (lang === "en" ? en : ko);

export function buildWikiSketch(spec: SketchSpec, opts: Opts): BuiltSketch {
  if (spec.kind === "graph") return buildGraph(spec, opts);
  if (spec.kind === "array") return buildArray(spec, opts);
  return buildFrames(spec, opts);
}

/* ---- graph ---- */

type GLayout = { W: number; H: number; d: number; ts: number; top: number; bottom: number; Y: number; BX: number; BW: number; GAP: number; OX: number; LX: number };
const G_WIDE: GLayout = { W: 640, H: 440, d: 46, ts: 1, top: 54, bottom: 320, Y: 384, BX: 170, BW: 44, GAP: 8, OX: 104, LX: 18 };
const G_NARROW: GLayout = { W: 400, H: 452, d: 50, ts: 1.3, top: 46, bottom: 308, Y: 380, BX: 152, BW: 42, GAP: 6, OX: 98, LX: 4 };

function nodeIds(spec: GraphSpec) {
  return spec.nodes.map((n) => (typeof n === "string" ? n : n.id));
}

function adjacency(spec: GraphSpec) {
  const adj = new Map<string, Array<{ to: string; w: number }>>();
  for (const id of nodeIds(spec)) adj.set(id, []);
  for (const [a, b, w] of spec.edges) {
    adj.get(a)!.push({ to: b, w: w ?? 1 });
    if (!spec.directed) adj.get(b)!.push({ to: a, w: w ?? 1 });
  }
  return adj;
}

/** Given coordinates are fitted to the board; without them, nodes sit in rows by hop count from the spec's start. */
function placeNodes(spec: GraphSpec, L: GLayout) {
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

/** For each node, the corner (of four) farthest from its lines, so its number never sits on a line. */
/**
 * The corner of each node for its number: the one farthest from the node's lines, among the corners where a two-digit
 * number still fits inside the board (2026-12-22: on a phone the leftmost node's number was cut off at the edge).
 */
function labelCorners(spec: GraphSpec, pos: Record<string, [number, number]>, L: GLayout) {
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

type GState = {
  cur: string | null;
  label: Record<string, string>; // blue number beside a node (distance or visit order)
  fill: Record<string, "queued" | "done">;
  tree: Array<[string, string]>; // edges drawn thick blue
  strip: Array<{ id: string; text: string }>;
  out?: string; // just taken off the strip
  news: string[]; // what this step added (drawn in order)
};

/** queue: leaves from the front (left); stack: leaves from the top (right); list: sorted candidates, the first leaves. */
type StripKind = "queue" | "stack" | "list";

function drawGraph(spec: GraphSpec, L: GLayout, lang: WikiLang, pos: Record<string, [number, number]>, s: GState, start: string, stripLabel: string, kind: StripKind): SketchEl[] {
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
    if (spec.algorithm === "dijkstra" || w != null) {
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
  // "출발" goes on the corner opposite the number.
  const [sx, sy] = pos[start];
  const [scx, scy] = corner[start];
  const tx = sx - scx * L.d * 0.62;
  const anchor = scx > 0 ? "end" : "start";
  els.push({ id: `s${start}`, type: "text", x: Math.min(L.W - 4, Math.max(4, tx)), y: Math.max(14, sy + scy * L.d * 0.58), text: T(lang, "출발", "start"), size: 21 * L.ts, tone: "red", anchor });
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

const marks = (list: string[]) => list.map((n) => `==${n}==`).join(", ");

function buildGraph(spec: GraphSpec, opts: Opts): BuiltSketch {
  const L = opts.narrow ? G_NARROW : G_WIDE;
  const pos = placeNodes(spec, L);
  const ids = nodeIds(spec);
  const start = opts.start && ids.includes(opts.start) ? opts.start : spec.start;
  const adj = adjacency(spec);
  const { lang } = opts;
  const frames: SketchFrame[] = [];
  const stepTitle = (_i: number, what: string) => what;

  if (spec.algorithm === "bfs") {
    const dist: Record<string, number> = { [start]: 0 };
    const queue = [start];
    const tree: Array<[string, string]> = [];
    const done: string[] = [];
    const fillOf = () => Object.fromEntries(Object.keys(dist).map((k) => [k, done.includes(k) ? "done" : "queued"])) as GState["fill"];
    const labels = () => Object.fromEntries(Object.entries(dist).map(([k, v]) => [k, String(v)]));
    const strip = () => queue.map((id) => ({ id, text: id }));
    const state = () => `${T(lang, "줄", "queue")}: [${queue.join(", ")}]   ${T(lang, "거리표", "dist")}: {${Object.entries(dist).map(([k, v]) => `${k}: ${v}`).join(", ")}}`;
    const knownAt: string[][] = [[start]];
    const first: GState = { cur: null, label: labels(), fill: fillOf(), tree: [], strip: strip(), news: [start] };
    frames.push({
      els: drawGraph(spec, L, lang, pos, first, start, T(lang, "줄(큐)", "Queue"), "queue"),
      title: stepTitle(0, T(lang, "출발", "start")),
      note: T(lang, `출발점(**${start}**)을 줄에 세우고, 거리표에 ==${start}: 0걸음==을 적어요.`, `Put the start, **${start}**, in line and write ==${start}: 0 steps== in the table.`),
      state: state(),
    });
    while (queue.length) {
      const cur = queue.shift()!;
      const news: string[] = [];
      const seen: string[] = [];
      for (const { to } of adj.get(cur)!) {
        if (to in dist) seen.push(to);
        else {
          dist[to] = dist[cur] + 1;
          tree.push([cur, to]);
          queue.push(to);
          news.push(to);
        }
      }
      done.push(cur);
      const d = dist[cur] + 1;
      let note = T(lang, `줄 맨 앞 칸(**${cur}**)을 꺼내요.`, `Take **${cur}** from the front of the line.`);
      if (news.length) note += " " + T(lang, `처음 보는 이웃(${marks(news)})에 ==${d}걸음==을 적고 줄 맨 뒤에 세워요.`, `New neighbors ${marks(news)} get ==${d} step${d > 1 ? "s" : ""}== and join the back.`);
      if (seen.length) note += " " + T(lang, `이미 거리표에 있는 이웃(${seen.join(", ")})은 건너뛰어요.`, `${seen.join(", ")} ${seen.length > 1 ? "are" : "is"} already in the table, so skip.`);
      if (!news.length && !seen.length) note += " " + T(lang, "이웃이 없어요.", "No neighbors.");
      if (!queue.length) note += " " + T(lang, "줄이 비었어요. 끝!", "The line is empty. Done!");
      knownAt.push(Object.keys(dist));
      frames.push({
        els: drawGraph(spec, L, lang, pos, { cur, label: labels(), fill: fillOf(), tree: [...tree], strip: strip(), out: cur, news }, start, T(lang, "줄(큐)", "Queue"), "queue"),
        title: stepTitle(frames.length, T(lang, `${cur} 꺼냄`, `take ${cur}`)),
        note,
        state: state(),
      });
    }
    // Guess before each step: which nodes get a distance next.
    for (let i = 0; i < frames.length - 1; i++) {
      const known = new Set(knownAt[i]);
      const after = new Set(knownAt[i + 1]);
      const answer = ids.filter((id) => after.has(id) && !known.has(id));
      frames[i].guess = {
        ask: T(lang, "다음 그림에서 새로 거리가 적힐 칸은? 여러 개 골라도 돼요.", "Which dots get a distance in the next picture? Pick any."),
        choices: [...ids.filter((id) => !known.has(id)), T(lang, "없음", "none")],
        answer: answer.length ? answer : [T(lang, "없음", "none")],
        multi: true,
      };
    }
  } else if (spec.algorithm === "dfs") {
    const order: Record<string, number> = {};
    const path: string[] = [];
    const tree: Array<[string, string]> = [];
    const done: string[] = [];
    const visitOrder: string[] = [];
    const events: Array<{ type: "enter" | "leave"; node: string; from?: string }> = [];
    const visit = (v: string, from?: string) => {
      events.push({ type: "enter", node: v, from });
      order[v] = Object.keys(order).length + 1;
      for (const { to } of adj.get(v)!) if (!(to in order)) visit(to, v);
      events.push({ type: "leave", node: v });
    };
    visit(start);
    const seenOrder: Record<string, number> = {};
    const fillNow = () => Object.fromEntries([...visitOrder.map((k) => [k, done.includes(k) ? "done" : "queued"])]) as GState["fill"];
    const strip = () => path.map((id) => ({ id, text: id }));
    const state = () => `${T(lang, "지금 경로", "path")}: [${path.join(" → ")}]   ${T(lang, "방문 순서", "visit order")}: ${visitOrder.join(", ")}`;
    events.forEach((ev, k) => {
      let note: string;
      let news: string[] = [];
      if (ev.type === "enter") {
        seenOrder[ev.node] = Object.keys(seenOrder).length + 1;
        visitOrder.push(ev.node);
        path.push(ev.node);
        if (ev.from) tree.push([ev.from, ev.node]);
        news = [ev.node];
        note = k === 0
          ? T(lang, `출발점(**${ev.node}**)에 들어가요. ==1번째== 방문이에요.`, `Enter the start, **${ev.node}**. That's visit ==1==.`)
          : T(lang, `**${ev.from}**의 이웃 중 아직 안 간 칸(==${ev.node}==)으로 바로 들어가요. ${seenOrder[ev.node]}번째 방문이에요.`, `From **${ev.from}**, dive straight into unvisited ==${ev.node}==. Visit ${seenOrder[ev.node]}.`);
      } else {
        path.pop();
        done.push(ev.node);
        const back = path[path.length - 1];
        note = back
          ? T(lang, `**${ev.node}**에서 더 갈 곳이 없어요. 앞 칸(==${back}==)으로 되돌아가요.`, `Nothing left to visit from **${ev.node}**. Back up to ==${back}==.`)
          : T(lang, `**${ev.node}**에서도 더 갈 곳이 없어요. 경로가 비었어요. 끝!`, `Done with **${ev.node}**. The path is empty. Done!`);
      }
      const label = Object.fromEntries(Object.entries(seenOrder).map(([n, o]) => [n, String(o)]));
      frames.push({
        els: drawGraph(spec, L, lang, pos, { cur: ev.node, label, fill: fillNow(), tree: [...tree], strip: strip(), out: ev.type === "leave" ? ev.node : undefined, news }, start, T(lang, "경로(스택)", "Path (stack)"), "stack"),
        title: stepTitle(k + 1, ev.type === "enter" ? T(lang, `${ev.node} 들어감`, `enter ${ev.node}`) : T(lang, `${ev.node}에서 돌아옴`, `leave ${ev.node}`)),
        note,
        state: state(),
      });
    });
    for (let i = 0; i < frames.length - 1; i++) {
      const ev = events[i + 1];
      const visited = new Set(visitOrder.slice(0, events.slice(0, i + 1).filter((e) => e.type === "enter").length));
      const back = T(lang, "되돌아가기", "back up");
      frames[i].guess = {
        ask: T(lang, "다음엔 어디로 갈까요?", "Where next?"),
        choices: [...ids.filter((id) => !visited.has(id)), back],
        answer: [ev.type === "enter" ? ev.node : back],
        multi: false,
      };
    }
  } else {
    // Dijkstra: finalize the closest candidate, then try to shorten each neighbor through it.
    const INF = Number.POSITIVE_INFINITY;
    const best: Record<string, number> = Object.fromEntries(ids.map((id) => [id, INF]));
    const parent: Record<string, string> = {};
    const fixed: string[] = [];
    best[start] = 0;
    const candidates = () => ids.filter((id) => !fixed.includes(id) && best[id] < INF).sort((a, b) => best[a] - best[b] || ids.indexOf(a) - ids.indexOf(b));
    const label = () => Object.fromEntries(ids.filter((id) => best[id] < INF).map((id) => [id, String(best[id])]));
    const fill = () => Object.fromEntries(ids.filter((id) => best[id] < INF).map((id) => [id, fixed.includes(id) ? "done" : "queued"])) as GState["fill"];
    const tree = () => Object.entries(parent).map(([c, p]) => [p, c] as [string, string]);
    const strip = () => candidates().map((id) => ({ id, text: `${id}:${best[id]}` }));
    const state = () => `${T(lang, "확정", "settled")}: [${fixed.join(", ")}]   ${T(lang, "후보", "candidates")}: {${candidates().map((id) => `${id}: ${best[id]}`).join(", ")}}`;
    frames.push({
      els: drawGraph(spec, L, lang, pos, { cur: null, label: label(), fill: fill(), tree: [], strip: strip(), news: [start] }, start, T(lang, "후보", "Candidates"), "list"),
      title: stepTitle(0, T(lang, "출발", "start")),
      note: T(lang, `출발점(**${start}**)까지의 비용은 ==0==이에요. 나머지는 아직 몰라요(∞, 무한대).`, `The cost to the start, **${start}**, is ==0==. Everything else is unknown (∞).`),
      state: state(),
    });
    for (;;) {
      const next = candidates()[0];
      if (next == null) break;
      fixed.push(next);
      const changed: string[] = [];
      for (const { to, w } of adj.get(next)!) {
        if (fixed.includes(to)) continue;
        if (best[next] + w < best[to]) {
          best[to] = best[next] + w;
          parent[to] = next;
          changed.push(to);
        }
      }
      let note = T(lang, `후보 중 가장 가까운 점(**${next}**, 비용 ${best[next]})을 확정해요.`, `Settle **${next}** (${best[next]}), the closest candidate.`);
      if (changed.length) note += " " + T(lang, `이 점을 거치면 더 싸지는 점(${marks(changed)})의 비용을 고쳐 적어요.`, `Going through ${next} is cheaper for ${marks(changed)}, so update them.`);
      else note += " " + T(lang, "더 싸지는 이웃이 없어요.", "No neighbor gets cheaper.");
      if (!candidates().length) note += " " + T(lang, "후보가 비었어요. 끝!", "No candidates left. Done!");
      frames.push({
        els: drawGraph(spec, L, lang, pos, { cur: next, label: label(), fill: fill(), tree: tree(), strip: strip(), out: next, news: changed }, start, T(lang, "후보", "Candidates"), "list"),
        title: stepTitle(frames.length, T(lang, `${next} 확정`, `settle ${next}`)),
        note,
        state: state(),
      });
    }
    for (let i = 0; i < frames.length - 1; i++) {
      const settledNext = fixed[i];
      frames[i].guess = {
        ask: T(lang, "다음에 확정될 점은?", "Which dot gets settled next?"),
        choices: ids.filter((id) => !fixed.slice(0, i).includes(id)),
        answer: [settledNext],
        multi: false,
      };
    }
  }
  return { width: L.W, height: L.H, frames, controls: { starts: ids, start } };
}


/* ---- array ---- */

function buildArray(spec: ArraySpec, opts: Opts): BuiltSketch {
  const { lang, narrow } = opts;
  const values = opts.values && opts.values.length >= 2 ? opts.values : spec.values;
  const target = opts.target ?? spec.target ?? 0; // validated: binary-search and two-pointers always have one
  const W = narrow ? 400 : 640;
  const ts = narrow ? 1.25 : 1;
  const n = values.length;
  const cw = Math.min(narrow ? 36 : 56, Math.floor((W - 40) / n) - 4);
  const gap = 4;
  const x0 = (W - (n * cw + (n - 1) * gap)) / 2;
  const Y = 120;
  const H = 260;
  const cellX = (i: number) => x0 + i * (cw + gap);
  const frames: SketchFrame[] = [];
  type Cell = { tone?: "yellow" | "done" | "blue"; strong?: boolean };
  const draw = (arr: number[], cells: Record<number, Cell>, pointers: Array<{ id: string; i: number; label: string; tone: SketchTone; below?: boolean }>, news: number[], extra: SketchEl[] = []): SketchEl[] => {
    const els: SketchEl[] = [];
    const ord = (i: number) => (news.includes(i) ? 1 + news.indexOf(i) * 0.8 : 0);
    arr.forEach((v, i) => {
      const x = cellX(i);
      const c = cells[i] ?? {};
      if (c.tone === "yellow") els.push({ id: `fy${i}`, type: "rect", x: x + 3, y: Y + 3, w: cw - 6, h: 44, tone: "yellow", fill: "hachure", stroke: false, layer: "under", order: ord(i) });
      if (c.tone === "done") els.push({ id: `fd${i}`, type: "rect", x: x + 2, y: Y + 2, w: cw - 4, h: 46, tone: "done", fill: "solid", stroke: false, layer: "under", order: ord(i) });
      els.push({ id: `c${i}`, type: "rect", x, y: Y, w: cw, h: 50, tone: c.tone === "blue" ? "blue" : "ink", width: c.strong ? 2.8 : 1.8 });
      els.push({ id: `v${i}-${v}`, type: "text", x: x + cw / 2, y: Y + 26, text: String(v), size: (String(v).length > 2 ? 17 : String(v).length > 1 ? 21 : 26) * ts, tone: c.tone === "done" ? "mute" : "ink", order: ord(i) });
      els.push({ id: `i${i}`, type: "text", x: x + cw / 2, y: Y + 68, text: String(i), size: 15 * ts, tone: "mute" });
    });
    const stack: Record<string, number> = {};
    for (const p of pointers) {
      const x = cellX(p.i) + cw / 2;
      const side = `${p.i}:${p.below ? "b" : "a"}`;
      const k = (stack[side] = (stack[side] ?? 0) + 1) - 1;
      if (p.below) {
        els.push({ id: `pa${p.id}`, type: "line", x, y: Y + 118, x2: x, y2: Y + 82, tone: p.tone, arrow: true, width: 2.4, order: 0.5 });
        els.push({ id: `pl${p.id}`, type: "text", x, y: Y + 132 + k * 22, text: p.label, size: 20 * ts, tone: p.tone, order: 0.5 });
      } else {
        els.push({ id: `pa${p.id}`, type: "line", x, y: Y - 44, x2: x, y2: Y - 8, tone: p.tone, arrow: true, width: 2.4, order: 0.5 });
        els.push({ id: `pl${p.id}`, type: "text", x, y: Y - 58 - k * 24, text: p.label, size: 20 * ts, tone: p.tone, order: 0.5 });
      }
    }
    return [...els, ...extra];
  };
  const header = (s: string, id: string): SketchEl => ({ id, type: "text", x: 12, y: 24, text: s, size: 20 * ts, tone: "ink", anchor: "start" });

  if (spec.algorithm === "binary-search") {
    let lo = 0;
    let hi = n - 1;
    const goal = header(T(lang, `찾는 값: ${target}`, `looking for ${target}`), `goal${target}${lang}`);
    const out = (a: number, b: number) => Object.fromEntries(values.map((_, i) => [i, i < a || i > b ? { tone: "done" } : {}])) as Record<number, Cell>;
    frames.push({
      els: draw(values, out(lo, hi), [{ id: "lo", i: lo, label: "lo", tone: "blue", below: true }, { id: "hi", i: hi, label: "hi", tone: "blue", below: true }], [], [goal]),
      title: T(lang, "출발", "start"),
      note: T(lang, `정렬된 칸에서 찾는 값(==${target}==)을 찾아요. 처음엔 **0번~${hi}번** 전체가 후보예요.`, `Find ==${target}== in sorted cells. At first every cell, **0 to ${hi}**, is a candidate.`),
      state: `lo=${lo} hi=${hi}`,
    });
    const mids: number[] = [];
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      mids.push(mid);
      const v = values[mid];
      let note = T(lang, `가운데 **${mid}번** 칸(${v})을 봐요. `, `Look at the middle, cell **${mid}** (${v}). `);
      const ptrs = () => [{ id: "lo", i: Math.min(lo, n - 1), label: "lo", tone: "blue" as SketchTone, below: true }, { id: "hi", i: Math.max(hi, 0), label: "hi", tone: "blue" as SketchTone, below: true }, { id: `mid${mid}`, i: mid, label: "mid", tone: "red" as SketchTone }];
      if (v === target) {
        const cells = out(lo, hi);
        cells[mid] = { tone: "yellow", strong: true };
        note += T(lang, `찾았어요! ==${mid}번 칸==이에요.`, `Found it: ==cell ${mid}==.`);
        frames.push({ els: draw(values, cells, ptrs(), [mid], [goal]), title: `mid = ${mid}`, note, state: `lo=${lo} mid=${mid} hi=${hi}` });
        lo = hi + 1;
        break;
      }
      if (v < target) {
        note += T(lang, `${v} < ${target}이라 왼쪽 절반은 볼 필요가 없어요. ==lo를 ${mid + 1}로== 옮겨요.`, `${v} < ${target}, so the left half can go. Move ==lo to ${mid + 1}==.`);
        lo = mid + 1;
      } else {
        note += T(lang, `${v} > ${target}이라 오른쪽 절반은 볼 필요가 없어요. ==hi를 ${mid - 1}로== 옮겨요.`, `${v} > ${target}, so the right half can go. Move ==hi to ${mid - 1}==.`);
        hi = mid - 1;
      }
      if (lo > hi) note += " " + T(lang, "후보가 하나도 안 남았어요. 없어요!", "No candidates left. Not there!");
      // Drawn after the move: the half that went is grayed, lo/hi already sit where the note says.
      const cells = out(lo, hi);
      cells[mid] = { tone: "yellow", strong: true };
      frames.push({ els: draw(values, cells, ptrs(), [mid], [goal]), title: `mid = ${mid}`, note, state: `lo=${lo} hi=${hi}` });
    }
    for (let i = 0; i < frames.length - 1; i++) {
      const range = /lo=(-?\d+).*hi=(-?\d+)/.exec(frames[i].state!)!;
      const [a, b] = [Number(range[1]), Number(range[2])];
      frames[i].guess = {
        ask: T(lang, "다음에 볼 가운데 칸은 몇 번일까요?", "Which cell is the next middle?"),
        choices: values.map((_, k) => String(k)).filter((k) => Number(k) >= a && Number(k) <= b),
        answer: [String(mids[i])],
        multi: false,
      };
    }
  } else if (spec.algorithm === "insertion-sort") {
    const arr = [...values];
    const sortedTo = (k: number) => Object.fromEntries(arr.map((_, i) => [i, i <= k ? { tone: "blue" as const } : {}])) as Record<number, Cell>;
    frames.push({
      els: draw(arr, sortedTo(0), [], []),
      title: T(lang, "출발", "start"),
      note: T(lang, "맨 앞 한 칸은 혼자라서 이미 **정렬된 부분**이에요. 파란 테두리가 정렬된 부분이에요.", "The first cell alone is already a **sorted part**. Blue outlines mark the sorted part."),
      state: `[${arr.join(", ")}]`,
    });
    const lands: number[] = [];
    for (let i = 1; i < n; i++) {
      const key = arr[i];
      let j = i - 1;
      const moved: number[] = [];
      while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j];
        moved.push(arr[j]);
        j--;
      }
      arr[j + 1] = key;
      lands.push(j + 1);
      const cells = sortedTo(i);
      cells[j + 1] = { tone: "yellow", strong: true };
      const note = moved.length
        ? T(lang, `값(**${key}**)을 꺼내요. 왼쪽에서 이보다 큰 값(${moved.join(", ")})을 한 칸씩 오른쪽으로 밀고, ==${j + 1}번 칸==에 넣어요.`, `Pick up **${key}**. Shift the bigger ${moved.join(", ")} one cell right and drop it in ==cell ${j + 1}==.`)
        : T(lang, `값(**${key}**)은 왼쪽 칸들보다 작지 않아서 ==그 자리 그대로== 둬요.`, `**${key}** is not smaller than anything on its left, so it ==stays put==.`);
      frames.push({ els: draw(arr, cells, [{ id: `k${i}`, i: j + 1, label: "key", tone: "red" }], [j + 1]), title: T(lang, `${key} 넣기`, `insert ${key}`), note: i === n - 1 ? `${note} ${T(lang, "다 정렬됐어요!", "All sorted!")}` : note, state: `[${arr.join(", ")}]` });
    }
    for (let i = 0; i < frames.length - 1; i++) {
      frames[i].guess = {
        ask: T(lang, `다음 값은 몇 번 칸에 들어갈까요?`, "Which cell does the next value land in?"),
        choices: Array.from({ length: i + 2 }, (_, k) => String(k)),
        answer: [String(lands[i])],
        multi: false,
      };
    }
  } else {
    let l = 0;
    let r = n - 1;
    const goal = header(T(lang, `두 수의 합 = ${target}`, `pair summing to ${target}`), `goal${target}${lang}`);
    const moves: string[] = [];
    const ptrs = () => [{ id: "L", i: l, label: "L", tone: "blue" as SketchTone }, { id: "R", i: r, label: "R", tone: "red" as SketchTone }];
    const outside = () => Object.fromEntries(values.map((_, i) => [i, i < l || i > r ? { tone: "done" as const } : {}])) as Record<number, Cell>;
    frames.push({
      els: draw(values, outside(), ptrs(), [], [goal]),
      title: T(lang, "출발", "start"),
      note: T(lang, `L은 맨 왼쪽(가장 작은 값), R은 맨 오른쪽(가장 큰 값)에서 시작해요. 합이 ==${target}==인 두 칸을 찾아요.`, `L starts at the far left (smallest), R at the far right (largest). Find two cells adding up to ==${target}==.`),
      state: `L=${l} R=${r}`,
    });
    let found = false;
    while (l < r) {
      const sum = values[l] + values[r];
      const cells = outside();
      cells[l] = { tone: "yellow" };
      cells[r] = { tone: "yellow" };
      let note = T(lang, `${values[l]} + ${values[r]} = **${sum}**. `, `${values[l]} + ${values[r]} = **${sum}**. `);
      const was = { l, r };
      if (sum === target) {
        note += T(lang, `찾았어요! ==${l}번과 ${r}번== 칸이에요.`, `Found it: ==cells ${l} and ${r}==.`);
        found = true;
        moves.push("=");
      } else if (sum < target) {
        note += T(lang, `${target}보다 작아요. 합을 키우려면 ==L을 오른쪽으로== 한 칸.`, `Less than ${target}. To make it bigger, move ==L right==.`);
        l++;
        moves.push("L");
      } else {
        note += T(lang, `${target}보다 커요. 합을 줄이려면 ==R을 왼쪽으로== 한 칸.`, `More than ${target}. To make it smaller, move ==R left==.`);
        r--;
        moves.push("R");
      }
      const shown = found ? [{ id: "L", i: was.l, label: "L", tone: "blue" as SketchTone }, { id: "R", i: was.r, label: "R", tone: "red" as SketchTone }] : ptrs();
      if (!found && l >= r) note += " " + T(lang, "두 포인터가 만났어요. 그런 짝은 없어요.", "The pointers met. No such pair.");
      frames.push({ els: draw(values, cells, shown, [was.l, was.r], [goal]), title: `${T(lang, "합", "sum")} ${sum}`, note, state: `L=${l} R=${r}` });
      if (found) break;
    }
    const choice = { L: T(lang, "L이 오른쪽으로", "L moves right"), R: T(lang, "R이 왼쪽으로", "R moves left"), "=": T(lang, "찾음", "found") };
    for (let i = 0; i < frames.length - 1; i++) {
      frames[i].guess = { ask: T(lang, "이번 합을 보고 나면 어떻게 될까요?", "After this sum, what happens?"), choices: [choice.L, choice.R, choice["="]], answer: [choice[moves[i] as "L" | "R" | "="]], multi: false };
    }
  }
  return { width: W, height: H, frames, controls: { values, target: target ?? null } };
}

/* ---- frames ---- */

/** A label inside a pale or gray shape is written in a darker tone so it stays readable. */
const labelTone = (tone: SketchTone): SketchTone => (tone === "done" ? "mute" : tone === "yellow" || tone === "gray" ? "ink" : tone);

function buildFrames(spec: FramesSpec, opts: Opts): BuiltSketch {
  const W = spec.width ?? 640;
  const H = spec.height ?? 360;
  const ts = opts.narrow ? 1.15 : 1;
  const live = new Map<string, FrameElInput>();
  const frames: SketchFrame[] = [];
  spec.frames.forEach((f) => {
    for (const id of f.remove ?? []) live.delete(id);
    for (const el of f.add ?? []) live.set(el.id, el);
    const news = new Set((f.add ?? []).map((e) => e.id));
    let k = 0;
    const els: SketchEl[] = [];
    for (const el of live.values()) {
      const order = news.has(el.id) ? k++ * 0.9 : 0;
      const tone = el.tone ?? "ink";
      const key = `${el.id}`;
      if (el.type === "box") {
        if (el.fill) els.push({ id: `${key}~f${tone}${el.fill}`, type: "rect", x: el.x, y: el.y, w: el.w!, h: el.h!, tone, fill: el.fill, stroke: false, layer: "under", order });
        els.push({ id: `${key}~b`, type: "rect", x: el.x, y: el.y, w: el.w!, h: el.h!, tone: el.fill && tone === "yellow" ? "ink" : tone, order });
        if (el.label) els.push({ id: `${key}~t${el.label}`, type: "text", x: el.x + el.w! / 2, y: el.y + el.h! / 2 + 1, text: el.label, size: (el.size ?? 22) * ts, tone: labelTone(tone), order });
      } else if (el.type === "circle") {
        if (el.fill) els.push({ id: `${key}~f${tone}${el.fill}`, type: "circle", x: el.x, y: el.y, d: el.r! * 2 - 4, tone, fill: el.fill, stroke: false, layer: "under", order });
        els.push({ id: `${key}~c`, type: "circle", x: el.x, y: el.y, d: el.r! * 2, tone: el.fill && tone === "yellow" ? "ink" : tone, order });
        if (el.label) els.push({ id: `${key}~t${el.label}`, type: "text", x: el.x, y: el.y + 1, text: el.label, size: (el.size ?? 22) * ts, tone: labelTone(tone), order });
      } else if (el.type === "arrow" || el.type === "line") {
        els.push({ id: `${key}~l`, type: "line", x: el.x, y: el.y, x2: el.x2!, y2: el.y2!, tone, arrow: el.type === "arrow", width: 2.2, order });
        if (el.label) els.push({ id: `${key}~t${el.label}`, type: "text", x: (el.x + el.x2!) / 2, y: (el.y + el.y2!) / 2 - 14, text: el.label, size: (el.size ?? 19) * ts, tone, order });
      } else {
        els.push({ id: `${key}~t${el.label}`, type: "text", x: el.x, y: el.y, text: el.label!, size: (el.size ?? 22) * ts, tone, anchor: "start", order });
      }
    }
    frames.push({
      els,
      title: f.title ?? "",
      note: f.note,
      guess: f.guess ? { ask: f.guess.ask, choices: f.guess.choices, answer: f.guess.answer, multi: f.guess.answer.length > 1 } : undefined,
    });
  });
  return { width: W, height: H, frames, controls: {} };
}

/**
 * ==mark== hugs its words (no space just inside), so a comparison such as `x == z` in a note stays plain text.
 */
export const SKETCH_MARK = /==(?=\S)(.+?)(?<=\S)==/g;

/** A note's markup as safe HTML: **bold** (red emphasis) and ==mark== (highlighter); everything else is escaped. */
export function sketchNoteHtml(note: string) {
  const escaped = note.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  return escaped.replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(SKETCH_MARK, "<mark>$1</mark>");
}

/** Plain text of a note, for the "모든 단계" captions and screen readers. */
export function sketchNoteText(note: string) {
  return note.replace(/`([^`]+)`/g, "$1").replace(/\*\*(.+?)\*\*/g, "$1").replace(SKETCH_MARK, "$1");
}
