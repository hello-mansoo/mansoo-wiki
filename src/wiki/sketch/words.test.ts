import { describe, expect, it } from "vitest";
import { buildWikiSketch, parseWikiSketch } from "../wikiSketch";
import { apart, areaOf, type Word } from "./geometry";
import type { SketchEl } from "./model";

type Item = Record<string, unknown> & { id: string };
/** The first step of a figure that draws these things. */
function drawn(add: Item[], narrow = false) {
  const spec = parseWikiSketch(JSON.stringify({ kind: "frames", frames: [{ add, note: "a" }, { note: "b" }] }));
  const { frames, width } = buildWikiSketch(spec, { lang: "en", narrow });
  const { els } = frames[0];
  const word = (id: string) => els.find((el): el is Word => el.type === "text" && el.id.split("~")[0] === id)!;
  return { els, width, word };
}
const widthIn = (word: Word) => areaOf(word).r - areaOf(word).l;
const text = (id: string, x: number, y: number, label: string, more = {}): Item => ({ id, type: "text", x, y, label, size: 20, ...more });

describe("a word keeps to its room", () => {
  const long = "agrees to sell 10,000 dollars next year";

  it("gets smaller when its box, its circle or the picture is too small for it", () => {
    for (const narrow of [false, true]) {
      const { word, width } = drawn([{ id: "box", type: "box", x: 20, y: 110, w: 90, h: 40, label: "inside the box", size: 18 }, { id: "ring", type: "circle", x: 370, y: 200, r: 25, label: "ringed", size: 22 }, text("edge", 300, 80, long, { size: 22 })], narrow);
      expect(widthIn(word("box"))).toBeLessThanOrEqual(90);
      expect(widthIn(word("ring"))).toBeLessThanOrEqual(50);
      expect(areaOf(word("edge")).r).toBeLessThanOrEqual(width);
    }
  });

  it("gets larger on a phone, but only until it comes near something", () => {
    const add = [text("free", 20, 40, "short"), text("a", 20, 90, "next to"), text("b", 100, 90, "each other"), text("under", 300, 90, "a line"), { id: "way", type: "line", x: 290, y: 101, x2: 400, y2: 101 }];
    const [wide, phone] = [false, true].map((narrow) => drawn(add, narrow));
    const grown = (id: string) => phone.word(id).size / wide.word(id).size;
    expect(grown("free")).toBeCloseTo(1.15);
    for (const id of ["a", "b", "under"]) expect(grown(id), id).toBeGreaterThanOrEqual(1);
    for (const id of ["b", "under"]) expect(grown(id), id).toBeLessThan(1.15);
    expect(apart(areaOf(phone.word("a")), areaOf(phone.word("b")))).toBe(true);
  });

  it("has one size through all the steps", () => {
    const frames = [{ add: [text("w", 300, 80, "short")], note: "a" }, { add: [text("w", 300, 80, long)], note: "b" }];
    const built = buildWikiSketch(parseWikiSketch(JSON.stringify({ kind: "frames", frames })), { lang: "en", narrow: true });
    const sizes = built.frames.map(({ els }) => (els.find((el) => el.type === "text") as Word).size / 20);
    expect(Math.min(...sizes)).toBeLessThan(1.15);
    expect(sizes[1]).toBeLessThanOrEqual(sizes[0]);
  });
});

describe("a line behind a word", () => {
  const line = (id: string, x: number, y: number, x2: number, y2: number, type = "line"): Item => ({ id, type, x, y, x2, y2 });

  it("is broken around the word", () => {
    for (const behind of [line("l", 20, 80, 600, 80), line("l", 330, 20, 330, 200), line("l", 200, 60, 500, 100, "arrow")]) expect(drawn([behind, text("w", 300, 80, "price")]).word("w").halo).toBe(true);
  });

  it("stays whole when it does not reach the word, or is meant: a strike, an underline, a cross on a line", () => {
    expect(drawn([line("l", 20, 120, 600, 120), text("w", 300, 80, "price")]).word("w").halo).toBeUndefined();
    expect(drawn([line("l", 296, 80, 352, 80), text("w", 300, 80, "price")]).word("w").halo).toBeUndefined();
    expect(drawn([line("l", 300, 88, 350, 88), text("w", 300, 80, "price")]).word("w").halo).toBeUndefined();
    expect(drawn([line("l", 20, 80, 600, 80), text("w", 300, 80, "✕")]).word("w").halo).toBeUndefined();
  });

  it("runs behind a labelled box, not through its label", () => {
    const { els, word } = drawn([line("l", 20, 80, 600, 80), { id: "b", type: "box", x: 260, y: 60, w: 100, h: 40, label: "price" }]);
    const order = (find: (el: SketchEl) => boolean) => els.findIndex(find);
    const [behind, patch, box] = [order((el) => el.type === "line"), order((el) => el.tone === "board"), order((el) => el.type === "rect" && el.tone !== "board")];
    expect(behind).toBeLessThan(patch);
    expect(patch).toBeLessThan(box);
    expect(word("b").halo).toBeUndefined();
  });
});
