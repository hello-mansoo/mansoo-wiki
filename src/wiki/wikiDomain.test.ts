import { describe, expect, it } from "vitest";
import { parseWikiBlocks, parseWikiFrontMatter, splitWikiFile, wikiHeadings, WikiFormatError } from "./wikiDomain";

const front = {
  title: "너비 우선 탐색",
  titleEn: "Breadth-First Search (BFS)",
  summary: "가까운 칸부터 방문",
  kind: "concept",
  difficulty: 2,
  tags: ["graph"],
  links: [{ to: "algorithms/dfs", kind: "then", reason: "꺼내는 쪽만 다르다." }],
  sources: [{ title: "CLRS", kind: "book" }],
};

describe("wiki page files", () => {
  it("splits JSON front matter from the body", () => {
    const { front: f, body } = splitWikiFile(`---\n${JSON.stringify(front)}\n---\n## 왜 필요한가\n본문`);
    expect((f as { title: string }).title).toBe("너비 우선 탐색");
    expect(body).toBe("## 왜 필요한가\n본문");
  });

  it("refuses unknown link targets, empty reasons and bad kinds, listing every problem", () => {
    const known = new Set(["algorithms/bfs", "algorithms/dfs"]);
    expect(parseWikiFrontMatter(front, known, "algorithms/bfs").links[0].kind).toBe("then");
    try {
      parseWikiFrontMatter({ ...front, kind: "blog", links: [{ to: "algorithms/nope", kind: "likes", reason: "" }] }, known, "algorithms/bfs");
      throw new Error("expected failure");
    } catch (error) {
      expect(error).toBeInstanceOf(WikiFormatError);
      const problems = (error as WikiFormatError).problems.join("\n");
      expect(problems).toContain("kind");
      expect(problems).toContain("없는 문서 algorithms/nope");
      expect(problems).toContain("근거 문장");
    }
  });

  it("parses nested blocks and keeps fenced code opaque", () => {
    const tree = parseWikiBlocks([":::: steps", "::: step", "**1단계**", "```", "::: not a block", "```", "::: predict", "답", ":::", ":::", "::::", "끝"].join("\n"));
    expect(tree[0]).toMatchObject({ kind: "block", name: "steps" });
    const step = (tree[0] as { children: Array<{ name: string; children: unknown[] }> }).children[0];
    expect(step.name).toBe("step");
    expect(JSON.stringify(step)).toContain("::: not a block");
    expect(tree[1]).toEqual({ kind: "markdown", text: "끝" });
  });

  it("rejects unknown blocks, wrong nesting and unbalanced fences", () => {
    expect(() => parseWikiBlocks("::: video\n:::")).toThrow(/모르는 블록/);
    expect(() => parseWikiBlocks("::: predict\n:::")).toThrow(/step 안에만/);
    expect(() => parseWikiBlocks(":::: steps\n::: step\n:::")).toThrow(/닫히지 않은 블록/);
    expect(() => parseWikiBlocks("```\ncode")).toThrow(/코드 블록/);
  });

  it("lists ## headings once each with text-based ids and skips code", () => {
    expect(wikiHeadings("## 왜 필요한가\n```\n## 코드 안\n```\n## 과정\n## 과정")).toEqual([
      { id: "h-왜-필요한가", text: "왜 필요한가" },
      { id: "h-과정", text: "과정" },
    ]);
  });
});
