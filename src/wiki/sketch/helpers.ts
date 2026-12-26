import type { SketchEl, SketchFrame, WikiLang } from "./model.ts";

export const ID = /^[A-Za-z0-9가-힣_-]{1,24}$/;
export const num = (v: unknown, min: number, max: number) => typeof v === "number" && Number.isFinite(v) && v >= min && v <= max;
export const text = (v: unknown, max: number) => typeof v === "string" && v.trim().length > 0 && v.length <= max;

/** A picture's words, in the page's language. */
export const T = (lang: WikiLang, ko: string, en: string) => (lang === "en" ? en : ko);
export const marks = (list: string[]) => list.map((n) => `==${n}==`).join(", ");

/** How far a word's letters reach from its middle line. Handwriting is set 1.15 times larger than the size says. */
export const reach = (size: number) => size * 0.6 * 1.15;
/**
 * A word's width at size 1. The reader's font is not known here, so each letter counts as wide as in the widest of the
 * reading fonts (system, Noto Sans, Pretendard, Nanum Myeongjo, handwriting).
 */
export const widthOf = (word: string) =>
  Array.from(word).reduce((sum, c) => sum + (/[MW@%mw]/.test(c) ? 0.95 : /[A-Z]/.test(c) ? 0.78 : c === " " ? 0.35 : /[!-~]/.test(c) ? 0.6 : 1), 0);
/** On a phone the whole picture is small, so its words grow, by 1.15 at most and only as far as there is `room`. */
export const phoneSize = (word: string, size: number, room: number) => size * Math.min(1.15, Math.max(1, (room - 4) / (widthOf(word) * size)));
/** The board's height, or more when a word in any step would be cut off at the bottom. */
export function heightFor(frames: SketchFrame[], height: number) {
  const words = frames.flatMap((f) => f.els).filter((el): el is Extract<SketchEl, { type: "text" }> => el.type === "text");
  return Math.max(height, ...words.map((el) => Math.ceil(el.y + reach(el.size)) + 2));
}

/** The entry a page names in a registry. Names come from JSON, so only the registry's own names count. */
export const entryOf = <Entry>(registry: Record<string, Entry>, name: unknown): Entry | undefined =>
  typeof name === "string" && Object.prototype.hasOwnProperty.call(registry, name) ? registry[name] : undefined;
export const namesOf = (registry: object) => Object.keys(registry).join("|");
