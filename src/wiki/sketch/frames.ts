// `kind: "frames"`: a picture its author draws step by step, adding and removing things by id. It fits any subject and
// needs no code, so try this before writing a new algorithm.
import { ID, num, phoneSize, text } from "./helpers.ts";
import { TONES, type BuiltSketch, type SketchEl, type SketchFrame, type SketchKind, type SketchOptions, type SketchTone } from "./model.ts";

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

function check(spec: Record<string, unknown>, problems: string[]) {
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

/** A label inside a pale or gray shape is written in a darker tone so it stays readable. */
const labelTone = (tone: SketchTone): SketchTone => (tone === "done" ? "mute" : tone === "yellow" || tone === "gray" ? "ink" : tone);

function build(spec: FramesSpec, opts: SketchOptions): BuiltSketch {
  const W = spec.width ?? 640;
  const H = spec.height ?? 360;
  const sized = (word: string, size: number, room: number) => (opts.narrow ? phoneSize(word, size, room) : size);
  /** The room of a word centred on x: up to the nearer edge, on both sides. */
  const around = (x: number) => 2 * Math.min(x, W - x);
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
        if (el.label) els.push({ id: `${key}~t${el.label}`, type: "text", x: el.x + el.w! / 2, y: el.y + el.h! / 2 + 1, text: el.label, size: sized(el.label, el.size ?? 22, Math.min(el.w!, around(el.x + el.w! / 2))), tone: labelTone(tone), order });
      } else if (el.type === "circle") {
        if (el.fill) els.push({ id: `${key}~f${tone}${el.fill}`, type: "circle", x: el.x, y: el.y, d: el.r! * 2 - 4, tone, fill: el.fill, stroke: false, layer: "under", order });
        els.push({ id: `${key}~c`, type: "circle", x: el.x, y: el.y, d: el.r! * 2, tone: el.fill && tone === "yellow" ? "ink" : tone, order });
        if (el.label) els.push({ id: `${key}~t${el.label}`, type: "text", x: el.x, y: el.y + 1, text: el.label, size: sized(el.label, el.size ?? 22, around(el.x)), tone: labelTone(tone), order });
      } else if (el.type === "arrow" || el.type === "line") {
        els.push({ id: `${key}~l`, type: "line", x: el.x, y: el.y, x2: el.x2!, y2: el.y2!, tone, arrow: el.type === "arrow", width: 2.2, order });
        if (el.label) els.push({ id: `${key}~t${el.label}`, type: "text", x: (el.x + el.x2!) / 2, y: (el.y + el.y2!) / 2 - 14, text: el.label, size: sized(el.label, el.size ?? 19, around((el.x + el.x2!) / 2)), tone, order });
      } else {
        els.push({ id: `${key}~t${el.label}`, type: "text", x: el.x, y: el.y, text: el.label!, size: sized(el.label!, el.size ?? 22, W - el.x), tone, anchor: "start", order });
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

export const frames: SketchKind<FramesSpec> = { check, build };
