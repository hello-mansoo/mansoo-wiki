// The board every array algorithm draws on: one row of numbered cells, with pointers above and below.
import type { SketchEl, SketchFrame, SketchOptions, SketchTone, WikiLang } from "../model.ts";

/**
 * One array algorithm: a file in this folder plus one line in index.ts. It works through the board's values and returns
 * a frame per step. The board does the drawing, so the file holds only the algorithm, its words and its guesses.
 */
export interface ArrayAlgorithm {
  /** The spec must name a target number. */
  needsTarget: boolean;
  /** The values must go up, also the ones a reader types in. */
  needsAscending: boolean;
  run(board: ArrayBoard): SketchFrame[];
}

export type Cell = { tone?: "yellow" | "done" | "blue"; strong?: boolean };
export type Pointer = { id: string; i: number; label: string; tone: SketchTone; below?: boolean };
export type ArrayBoard = {
  lang: WikiLang;
  values: number[];
  target: number;
  /** `news` lists the cells this step is about, in the order they are drawn in. */
  draw(values: number[], cells: Record<number, Cell>, pointers: Pointer[], news: number[], extra?: SketchEl[]): SketchEl[];
  /** A line of text above the row. */
  header(text: string, id: string): SketchEl;
};

export function arrayBoard(values: number[], target: number, { lang, narrow }: SketchOptions) {
  const W = narrow ? 400 : 640;
  const ts = narrow ? 1.25 : 1;
  const n = values.length;
  const cw = Math.min(narrow ? 36 : 56, Math.floor((W - 40) / n) - 4);
  const gap = 4;
  const x0 = (W - (n * cw + (n - 1) * gap)) / 2;
  const Y = 138; // two pointers fit above one cell, under the line of text
  const H = 278;
  const cellX = (i: number) => x0 + i * (cw + gap);
  const draw: ArrayBoard["draw"] = (arr, cells, pointers, news, extra = []) => {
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
        els.push({ id: `pl${p.id}`, type: "text", x, y: Y + 132 + k * 22 * ts, text: p.label, size: 20 * ts, tone: p.tone, order: 0.5 });
      } else {
        els.push({ id: `pa${p.id}`, type: "line", x, y: Y - 44, x2: x, y2: Y - 8, tone: p.tone, arrow: true, width: 2.4, order: 0.5 });
        els.push({ id: `pl${p.id}`, type: "text", x, y: Y - 58 - k * 22 * ts, text: p.label, size: 20 * ts, tone: p.tone, order: 0.5 });
      }
    }
    return [...els, ...extra];
  };
  const header: ArrayBoard["header"] = (s, id) => ({ id, type: "text", x: 12, y: 24, text: s, size: 20 * ts, tone: "ink", anchor: "start" });

  const board: ArrayBoard = { lang, values, target, draw, header };
  return { board, width: W, height: H };
}
