// How every picture keeps its words readable, whichever kind drew it. An author or an algorithm says where a thing goes;
// here a word is kept inside its box and the picture, and a line that runs behind it is broken around it.
// All of it happens before anything is drawn: a page shows its finished picture at once and never corrects it on screen.
import { apart, areaOf, runsThrough, type Area, type Line, type Shape, type Word } from "./geometry.ts";
import { widthOf } from "./helpers.ts";
import type { BuiltSketch, SketchEl, SketchFrame } from "./model.ts";

const drawn = (el: SketchEl): el is Line | Shape => el.type !== "text" && !("stroke" in el && el.stroke === false);
const middleOf = (el: Shape) => (el.type === "rect" ? [el.x + el.w / 2, el.y + el.h / 2] : [el.x, el.y]);
const wideOf = (el: Shape) => (el.type === "circle" ? el.d : el.w);

/** The box or circle a word is the label of: both have the same middle. */
function holderOf(word: Word, els: SketchEl[]) {
  if (word.anchor === "start" || word.anchor === "end") return undefined;
  const around = els.filter((el): el is Exclude<Shape, { type: "ellipse" }> => {
    if (!drawn(el) || (el.type !== "rect" && el.type !== "circle")) return false;
    const [x, y] = middleOf(el);
    return Math.abs(x - word.x) <= 2 && Math.abs(y - word.y) <= 4;
  });
  return around.sort((a, b) => wideOf(a) - wideOf(b))[0];
}

/** How wide a word may be: up to the edge of the picture, or of the box it is in. A low box counts as a narrow one. */
function roomOf(word: Word, els: SketchEl[], width: number) {
  const holder = holderOf(word, els);
  const edge = word.anchor === "start" ? width - word.x - 2 : word.anchor === "end" ? word.x - 2 : 2 * Math.min(word.x, width - word.x) - 2;
  if (holder?.type === "rect") return Math.min(edge, holder.w - 6, widthOf(word.text) * (holder.h - 4));
  if (holder?.type === "circle") return Math.min(edge, 2 * Math.sqrt(Math.max(0, (holder.d / 2) ** 2 - (word.size * 0.4) ** 2)) - 4);
  if (word.anchor !== "start") return edge;
  // A line of text that starts inside a box belongs to it, unless that would make it tiny.
  const rooms = els.flatMap((el) => (drawn(el) && el.type === "rect" && word.x > el.x && word.y > el.y && word.y < el.y + el.h ? [el.x + el.w - word.x - 5] : []));
  return Math.min(edge, ...rooms.filter((room) => room >= widthOf(word.text) * word.size * 0.75));
}

/**
 * One size for each word through all the steps. A word that runs past its room gets smaller. Where the picture may grow
 * its words (`grow`, on a phone), a word gets larger until it comes near another word, a line or the side of a box.
 */
function sizeWords({ frames, width, grow: most = 1 }: BuiltSketch): Map<string, number> {
  const scale = new Map<string, number>();
  for (const { els } of frames)
    for (const word of els) {
      if (word.type !== "text") continue;
      const holder = holderOf(word, els);
      const near = (grow: number) => {
        const area = areaOf(word, grow, 2);
        return els.some((el) => el !== word && el !== holder && (el.type === "text" ? !apart(area, areaOf(el, grow)) : drawn(el) && runsThrough(el, area)));
      };
      let grow = Math.min(scale.get(word.id) ?? most, roomOf(word, els, width) / (widthOf(word.text) * word.size));
      if (grow > 1 && near(grow)) {
        let less = 1;
        for (let k = 0; k < 6 && !near(1); k++) {
          const half = (grow + less) / 2;
          if (near(half)) grow = half;
          else less = half;
        }
        grow = less;
      }
      scale.set(word.id, grow);
    }
  return scale;
}

/** A short line along the middle of a word crosses it out. That is meant, so it stays whole. */
function crossesOut(line: Line, word: Word, holder: Shape | undefined) {
  const length = Math.hypot(line.x2 - line.x, line.y2 - line.y) || 1;
  const off = Math.abs((line.x2 - line.x) * (line.y - word.y) - (line.x - word.x) * (line.y2 - line.y)) / length;
  const area = areaOf(word);
  const middle = (area.l + area.r) / 2;
  const along = Math.abs(line.x2 - line.x) > (area.r - area.l) * 0.6;
  return !line.arrow && along && off < word.size * 0.25 && Math.abs((line.x + line.x2) / 2 - middle) < word.size && length < 2 * Math.max(area.r - area.l, holder ? wideOf(holder) : 0);
}

/** A line under a word, however close, is an underline. */
const underlines = (line: Line, area: Area) => Math.abs(line.y2 - line.y) < 2 && line.y > area.t + (area.b - area.t) * 0.75;
/** A cross is put on a line or a box to say "stopped here". */
const isMark = (word: Word) => /^[✕✗✘×✓]$/.test(word.text.trim());

function clearFrame(frame: SketchFrame): SketchFrame {
  const lifted = new Set<Shape>();
  const els = frame.els.map((el) => {
    if (el.type !== "text" || isMark(el)) return el;
    const holder = holderOf(el, frame.els);
    const area = areaOf(el);
    const behind = frame.els.filter((it): it is Line | Shape => it !== holder && drawn(it) && it.layer !== "top" && runsThrough(it, area) && !(it.type === "line" && (crossesOut(it, el, holder) || underlines(it, area))));
    if (!behind.length) return el;
    if (!holder || behind.some((it) => it.type !== "line")) return { ...el, halo: true };
    lifted.add(holder);
    return el;
  });
  if (!lifted.size) return { ...frame, els };
  // A labelled box or circle that a line runs behind is set on top of the line, on a patch of the board.
  const isPart = (el: SketchEl) => el.type !== "text" && el.type !== "line" && [...lifted].some((h) => el === h || (el.type === h.type && !drawn(el) && middleOf(el).every((v, k) => Math.abs(v - middleOf(h)[k]) < 1)));
  const top = els.filter(isPart).map((el) => ({ ...el, layer: "mid" as const }));
  const patches = [...lifted].map((h) => ({ ...h, id: `${h.id}~board`, tone: "board", fill: "solid", stroke: false, layer: "mid" }) as SketchEl);
  return { ...frame, els: [...els.filter((el) => !isPart(el)), ...patches, ...top] };
}

/** The last pass over a finished picture. */
export function clearWords(built: BuiltSketch): BuiltSketch {
  const scale = sizeWords(built);
  const sized = built.frames.map((frame) => ({ ...frame, els: frame.els.map((el) => (el.type === "text" && scale.get(el.id) !== 1 ? { ...el, size: Math.round(el.size * scale.get(el.id)! * 10) / 10 } : el)) }));
  return { ...built, frames: sized.map(clearFrame) };
}
