import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { WikiSketch } from "./WikiFigure";

const source = JSON.stringify({ kind: "graph", algorithm: "bfs", nodes: ["A", "B", "C"], edges: [["A", "B"], ["B", "C"]], start: "A" });

describe.each(["lecture", "hand"] as const)("a %s figure as the server writes it", (figure) => {
  const html = renderToStaticMarkup(<WikiSketch source={source} figureNo={1} lang="ko" figure={figure} />);
  const pictures = html.match(/<svg[\s\S]*?<\/svg>/g)!;

  it("is finished: the picture for a wide and for a narrow page, words and all", () => {
    expect(pictures).toHaveLength(2);
    expect(pictures[0]).toContain("wiki-sketch__wide");
    expect(pictures[1]).toContain("wiki-sketch__narrow");
    for (const picture of pictures) for (const word of [">A<", ">B<", ">출발<"]) expect(picture).toContain(word);
  });

  it("does not draw itself in: nothing may move when a page opens", () => {
    expect(html).not.toContain("sk-pen");
  });

  it("is the same picture every time, or React would redraw it", () => {
    expect(renderToStaticMarkup(<WikiSketch source={source} figureNo={1} lang="ko" figure={figure} />)).toBe(html);
  });
});
