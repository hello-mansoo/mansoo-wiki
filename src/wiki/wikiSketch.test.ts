import { describe, expect, it } from "vitest";
import { validateWikiBody, WikiFormatError } from "./wikiDomain";
import { buildWikiSketch, parseWikiSketch, sketchNoteHtml, WikiSketchError, type SketchSpec } from "./wikiSketch";

const GRAPH = { 1: ["2", "3"], 2: ["4", "5"], 3: ["5", "6"], 5: ["7"] } as Record<string, string[]>;
const EDGES = Object.entries(GRAPH).flatMap(([a, bs]) => bs.map((b) => [a, b] as [string, string]));
const bfs: SketchSpec = { kind: "graph", algorithm: "bfs", nodes: ["1", "2", "3", "4", "5", "6", "7"], edges: EDGES, start: "1" };

function uniqueIds(spec: SketchSpec, narrow = false) {
  for (const lang of ["ko", "en"] as const)
    for (const frame of buildWikiSketch(spec, { lang, narrow }).frames) {
      const ids = frame.els.map((e) => e.id);
      expect(new Set(ids).size, `${lang} ${frame.title}: ${ids.join(",")}`).toBe(ids.length);
    }
}

describe("wiki sketch steps are computed from the input", () => {
  it("BFS: one picture per dequeue, distances by rings, guesses name the newly found dots", () => {
    const built = buildWikiSketch(bfs, { lang: "ko", narrow: false });
    expect(built.frames).toHaveLength(8);
    expect(built.frames.at(-1)!.state).toContain("{1: 0, 2: 1, 3: 1, 4: 2, 5: 2, 6: 2, 7: 3}");
    expect(built.frames[0].guess?.answer).toEqual(["2", "3"]);
    expect(built.frames[2].guess?.answer).toEqual(["6"]); // taking 3 finds only 6 (5 was found from 2)
    expect(built.frames.at(-1)!.guess).toBeUndefined();
    expect(buildWikiSketch(bfs, { lang: "ko", narrow: false, start: "4" }).frames.at(-1)!.state).toContain("7: 3");
    uniqueIds(bfs);
    uniqueIds(bfs, true);
  });

  it("DFS: enters and leaves in neighbor order", () => {
    const dfs: SketchSpec = { ...bfs, algorithm: "dfs" } as SketchSpec;
    const built = buildWikiSketch(dfs, { lang: "en", narrow: false });
    expect(built.frames).toHaveLength(14);
    expect(built.frames.at(-1)!.state).toContain("visit order: 1, 2, 4, 5, 3, 6, 7");
    expect(built.frames[0].guess?.answer).toEqual(["2"]);
    expect(built.frames[2].guess?.answer).toEqual(["back up"]);
    uniqueIds(dfs);
  });

  it("Dijkstra: settled costs equal the cheapest paths", () => {
    const spec: SketchSpec = { kind: "graph", algorithm: "dijkstra", nodes: ["A", "B", "C", "D", "E"], edges: [["A", "B", 4], ["A", "C", 1], ["C", "B", 2], ["B", "D", 1], ["C", "D", 5], ["D", "E", 3]], start: "A" };
    const built = buildWikiSketch(spec, { lang: "ko", narrow: false });
    // A=0, C=1, B=3 (via C), D=4 (via B), E=7
    expect(built.frames.at(-1)!.state).toContain("확정: [A, C, B, D, E]");
    const labels = built.frames.at(-1)!.els.filter((e) => e.type === "text" && e.id.startsWith("d")).map((e) => (e as { id: string }).id).sort();
    expect(labels).toEqual(["dA-0", "dB-3", "dC-1", "dD-4", "dE-7"]);
    expect(built.frames[1].guess?.answer).toEqual(["C"]);
    uniqueIds(spec);
  });

  it("binary search, insertion sort and two pointers", () => {
    const bs = buildWikiSketch({ kind: "array", algorithm: "binary-search", values: [1, 3, 5, 7, 9, 11, 13], target: 11 }, { lang: "ko", narrow: false });
    expect(bs.frames.map((f) => f.state)).toEqual(["lo=0 hi=6", "lo=4 hi=6", "lo=4 mid=5 hi=6"]);
    expect(bs.frames[0].guess?.answer).toEqual(["3"]);
    const miss = buildWikiSketch({ kind: "array", algorithm: "binary-search", values: [1, 3, 5], target: 4 }, { lang: "en", narrow: false });
    expect(miss.frames.at(-1)!.note).toContain("Not there");
    const ins = buildWikiSketch({ kind: "array", algorithm: "insertion-sort", values: [5, 2, 4, 6, 1, 3] }, { lang: "ko", narrow: true });
    expect(ins.frames.at(-1)!.state).toBe("[1, 2, 3, 4, 5, 6]");
    expect(ins.frames.slice(0, -1).map((f) => f.guess?.answer[0])).toEqual(["0", "1", "3", "0", "2"]);
    const tp = buildWikiSketch({ kind: "array", algorithm: "two-pointers", values: [1, 2, 4, 7, 11, 15], target: 15 }, { lang: "ko", narrow: false });
    expect(tp.frames.map((f) => f.state)).toEqual(["L=0 R=5", "L=0 R=4", "L=1 R=4", "L=2 R=4", "L=2 R=4"]);
    expect(tp.frames.at(-1)!.note).toContain("찾았어요");
    uniqueIds({ kind: "array", algorithm: "insertion-sort", values: [3, 3, 1] });
  });

  it("frames add and remove by id, and reject what cannot be drawn", () => {
    const spec = {
      kind: "frames",
      frames: [
        { add: [{ id: "shop", type: "box", x: 60, y: 120, w: 200, h: 120, label: "가게" }], note: "가게가 있어요." },
        { add: [{ id: "tag", type: "box", x: 300, y: 70, w: 90, h: 40, label: "10억", tone: "red" }], note: "가격표를 붙여요.", guess: undefined },
        { remove: ["tag"], add: [{ id: "sum", type: "text", x: 420, y: 80, label: "= PER 10배", tone: "red" }], note: "**나눠요**." },
      ],
    };
    const built = buildWikiSketch(parseWikiSketch(JSON.stringify(spec)), { lang: "ko", narrow: false });
    expect(built.frames[2].els.some((e) => e.id.startsWith("tag"))).toBe(false);
    expect(built.frames[2].els.some((e) => e.id.startsWith("shop"))).toBe(true);
    const bad = { ...spec, frames: [...spec.frames, { remove: ["nope"], note: "x", guess: { ask: "?", choices: ["a", "b"], answer: ["a"] } }] };
    expect(() => parseWikiSketch(JSON.stringify(bad))).toThrow(WikiSketchError);
    try {
      parseWikiSketch(JSON.stringify(bad));
    } catch (error) {
      expect((error as WikiSketchError).problems.join(" | ")).toMatch(/없는 nope.*마지막 그림/);
    }
    expect(() => parseWikiSketch('{"kind":"frames","frames":[{"add":[{"id":"a","type":"box","x":900,"y":10,"w":20,"h":20}],"note":"x"},{"note":"y"}]}')).toThrow(/그림 밖/);
  });

  it("a page body is checked picture by picture", () => {
    const body = ["## 과정", "", "::: sketch", "```json", JSON.stringify(bfs), "```", ":::", "", "::: sketch", "```json", '{"kind":"array","algorithm":"binary-search","values":[3,1],"target":1}', "```", ":::", "", "::: fold", "**JavaScript를 안다면**", "", "본문", ":::"].join("\n");
    expect(() => validateWikiBody(body)).toThrow(WikiFormatError);
    expect(() => validateWikiBody(body)).toThrow(/그림 2: values: 오름차순/);
    expect(() => validateWikiBody(body.replace("[3,1]", "[1,3]"))).not.toThrow();
  });

  it("note markup is escaped before bold and highlight are applied", () => {
    expect(sketchNoteHtml('**<b>** ==x<y== "q"')).toBe("<b>&lt;b&gt;</b> <mark>x&lt;y</mark> &quot;q&quot;");
    expect(sketchNoteHtml("x == z and y == w, ==both==")).toBe("x == z and y == w, <mark>both</mark>");
  });
});

describe("graph numbers stay on the board", () => {
  it("puts each node's number on a corner where it fits, also on a phone", () => {
    // A 3×4 maze as a grid graph: the left column sits at the board's edge.
    const nodes = ["A1", "A2", "A3", "A4", "B1", "B4", "C1", "C2", "C3", "C4"].map((id) => ({ id, x: Number(id[1]), y: id.charCodeAt(0) - 64 }));
    const edges: Array<[string, string]> = [["A1", "A2"], ["A2", "A3"], ["A3", "A4"], ["A1", "B1"], ["A4", "B4"], ["B1", "C1"], ["B4", "C4"], ["C1", "C2"], ["C2", "C3"], ["C3", "C4"]];
    const spec = parseWikiSketch(JSON.stringify({ kind: "graph", algorithm: "bfs", nodes, edges, start: "A1" }));
    for (const narrow of [false, true]) {
      const built = buildWikiSketch(spec, { lang: "ko", narrow });
      for (const frame of built.frames)
        for (const el of frame.els) {
          if (el.type !== "text" || el.tone !== "blue" || !/^\d+$/.test(el.text ?? "")) continue;
          const width = 0.6 * (el.size ?? 22) * (el.text ?? "").length;
          const left = el.anchor === "end" ? el.x - width : el.x;
          expect(left, `${el.id} ${narrow ? "narrow" : "wide"}`).toBeGreaterThanOrEqual(0);
          expect(left + width, `${el.id} ${narrow ? "narrow" : "wide"}`).toBeLessThanOrEqual(built.width);
        }
    }
  });
});
