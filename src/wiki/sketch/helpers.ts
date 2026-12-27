import type { SketchEl, SketchFrame, WikiLang } from "./model.ts";

export const ID = /^[A-Za-z0-9가-힣_-]{1,24}$/;
export const num = (v: unknown, min: number, max: number) => typeof v === "number" && Number.isFinite(v) && v >= min && v <= max;
export const text = (v: unknown, max: number) => typeof v === "string" && v.trim().length > 0 && v.length <= max;

/** A picture's words, in the page's language. */
export const T = (lang: WikiLang, ko: string, en: string) => (lang === "en" ? en : ko);
export const marks = (list: string[]) => list.map((n) => `==${n}==`).join(", ");

/** How far a word's letters reach from its middle line. Handwriting is set 1.15 times larger than the size says. */
export const reach = (size: number) => size * 0.6 * 1.15;
/** How wide each letter from " " to "~" is at size 100, in whichever reading font sets it widest (measured 2026-12-27). */
const LETTERS = [40, 38, 55, 73, 62, 96, 86, 32, 37, 37, 64, 64, 32, 64, 32, 44, 61, 58, 59, 62, 63, 60, 62, 58, 61, 62, 42, 42, 63, 64, 63, 53, 99, 73, 68, 73, 79, 62, 58, 79, 85, 32, 56, 73, 62, 102, 85, 85, 66, 85, 73, 62, 67, 74, 73, 102, 79, 73, 73, 40, 44, 41, 61, 57, 62, 59, 64, 53, 64, 58, 43, 59, 64, 30, 33, 59, 31, 96, 64, 62, 64, 64, 43, 50, 47, 63, 57, 85, 57, 56, 54, 42, 51, 42, 72];
/** A word's width at size 1. The reader's font is not known here, so this is the widest it can be. */
export const widthOf = (word: string) =>
  Array.from(word).reduce((sum, c) => sum + (LETTERS[c.charCodeAt(0) - 32] ?? (/[→←↔₩]/.test(c) ? 118 : /[·−“”‘’]/.test(c) ? 65 : 100)) / 100, 0);
/** The board's height, or more when a word in any step would be cut off at the bottom. */
export function heightFor(frames: SketchFrame[], height: number) {
  const words = frames.flatMap((f) => f.els).filter((el): el is Extract<SketchEl, { type: "text" }> => el.type === "text");
  return Math.max(height, ...words.map((el) => Math.ceil(el.y + reach(el.size)) + 2));
}

/** The entry a page names in a registry. Names come from JSON, so only the registry's own names count. */
export const entryOf = <Entry>(registry: Record<string, Entry>, name: unknown): Entry | undefined =>
  typeof name === "string" && Object.prototype.hasOwnProperty.call(registry, name) ? registry[name] : undefined;
export const namesOf = (registry: object) => Object.keys(registry).join("|");
