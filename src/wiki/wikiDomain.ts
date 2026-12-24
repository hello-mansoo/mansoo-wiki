// Wiki rules shared by the content build and the screen. No React, no DOM, no Node APIs.
// A page file is a JSON front matter between two `---` lines, then GitHub-flavoured Markdown with `:::` blocks.
import { parseWikiSketch, WikiSketchError } from "./wikiSketch.ts";

export const WIKI_PAGE_KINDS = ["concept", "problem", "case", "note"] as const;
export type WikiPageKind = (typeof WIKI_PAGE_KINDS)[number];

/** A link goes out of the page that lists it: "this page —kind→ that page". */
export const WIKI_LINK_KINDS = ["builds_on", "then", "applies", "contrasts", "related"] as const;
export type WikiLinkKind = (typeof WIKI_LINK_KINDS)[number];

export const WIKI_SOURCE_KINDS = ["book", "official", "paper", "data", "article", "course"] as const;
export type WikiSourceKind = (typeof WIKI_SOURCE_KINDS)[number];

/**
 * Blocks a page may use; anything else is rejected on import so the screen never meets an unknown block.
 * `sketch` holds one hand-drawn step picture (a ```json spec, wikiSketch.ts); `fold` is a folded box whose first bold
 * line is its label, e.g. "**JavaScript를 안다면**".
 */
export const WIKI_BLOCKS = ["steps", "step", "predict", "check", "compare", "col", "why", "edge", "assume", "sketch", "fold"] as const;
export type WikiBlockName = (typeof WIKI_BLOCKS)[number];
const BLOCK_PARENT: Partial<Record<WikiBlockName, WikiBlockName>> = { step: "steps", col: "compare", predict: "step" };

export const WIKI_SLUG = /^[a-z0-9][a-z0-9-]{0,79}$/;
export const WIKI_BODY_MAX = 200_000;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export type WikiLinkInput = { to: string; kind: WikiLinkKind; reason: string };
export type WikiSourceInput = {
  title: string;
  url?: string;
  publisher?: string;
  kind: WikiSourceKind;
  note?: string;
  accessed?: string;
};
export type WikiFrontMatter = {
  title: string;
  titleEn: string;
  summary: string;
  kind: WikiPageKind;
  difficulty: 1 | 2 | 3 | null;
  tags: string[];
  asOf: string | null;
  reviewAfter: string | null;
  links: WikiLinkInput[];
  sources: WikiSourceInput[];
};

export class WikiFormatError extends Error {
  readonly problems: string[];
  constructor(problems: string[]) {
    super(problems.join("; "));
    this.problems = problems;
    this.name = "WikiFormatError";
  }
}

/** Splits a page file into its front matter (raw JSON value) and body. */
export function splitWikiFile(text: string): { front: unknown; body: string } {
  const normalized = text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(normalized);
  if (!match) throw new WikiFormatError(["앞머리(--- JSON ---)가 없습니다"]);
  try {
    return { front: JSON.parse(match[1]), body: match[2] };
  } catch (error) {
    throw new WikiFormatError([`앞머리 JSON을 읽지 못했습니다: ${(error as Error).message}`]);
  }
}

const isText = (value: unknown, max: number, min = 1): value is string =>
  typeof value === "string" && value.trim().length >= min && value.length <= max;

/** Validates and normalizes front matter. `known` (topic/slug keys) checks link targets when given. */
export function parseWikiFrontMatter(raw: unknown, known?: ReadonlySet<string>, self?: string): WikiFrontMatter {
  const problems: string[] = [];
  const fm = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  if (!isText(fm.title, 120)) problems.push("title: 1~120자");
  if (!isText(fm.titleEn, 160)) problems.push("titleEn: 1~160자");
  if (!isText(fm.summary, 160)) problems.push("summary: 1~160자");
  if (!WIKI_PAGE_KINDS.includes(fm.kind as WikiPageKind)) problems.push(`kind: ${WIKI_PAGE_KINDS.join("|")}`);
  const difficulty = fm.difficulty ?? null;
  if (difficulty !== null && ![1, 2, 3].includes(difficulty as number)) problems.push("difficulty: 1|2|3");
  const tags = Array.isArray(fm.tags) ? fm.tags : [];
  if (tags.length > 8 || tags.some((t) => typeof t !== "string" || !/^[a-z0-9][a-z0-9-]{0,39}$/.test(t))) problems.push("tags: 소문자 단어 8개 이하");
  for (const key of ["asOf", "reviewAfter"] as const) {
    if (fm[key] != null && !(typeof fm[key] === "string" && DATE.test(fm[key] as string))) problems.push(`${key}: YYYY-MM-DD`);
  }
  const links: WikiLinkInput[] = [];
  const seen = new Set<string>();
  for (const [index, entry] of (Array.isArray(fm.links) ? fm.links : []).entries()) {
    const link = (entry ?? {}) as Record<string, unknown>;
    const to = typeof link.to === "string" ? link.to : "";
    const kind = link.kind as WikiLinkKind;
    const reason = typeof link.reason === "string" ? link.reason.trim() : "";
    if (!/^[a-z0-9-]+\/[a-z0-9-]+$/.test(to)) problems.push(`links[${index}].to: "topic/slug"`);
    else if (known && !known.has(to)) problems.push(`links[${index}].to: 없는 문서 ${to}`);
    if (to === self) problems.push(`links[${index}]: 자기 자신`);
    if (!WIKI_LINK_KINDS.includes(kind)) problems.push(`links[${index}].kind: ${WIKI_LINK_KINDS.join("|")}`);
    if (reason.length < 5 || reason.length > 600) problems.push(`links[${index}].reason: 근거 문장 5~600자`);
    if (seen.has(`${to} ${kind}`)) problems.push(`links[${index}]: 같은 연결이 두 번`);
    seen.add(`${to} ${kind}`);
    links.push({ to, kind, reason });
  }
  const sources: WikiSourceInput[] = [];
  for (const [index, entry] of (Array.isArray(fm.sources) ? fm.sources : []).entries()) {
    const source = (entry ?? {}) as Record<string, unknown>;
    if (!isText(source.title, 300)) problems.push(`sources[${index}].title`);
    if (!WIKI_SOURCE_KINDS.includes(source.kind as WikiSourceKind)) problems.push(`sources[${index}].kind`);
    if (source.url != null && !(typeof source.url === "string" && /^https:\/\/[^\s]+$/.test(source.url) && source.url.length <= 600)) problems.push(`sources[${index}].url: https`);
    if (source.accessed != null && !(typeof source.accessed === "string" && DATE.test(source.accessed))) problems.push(`sources[${index}].accessed`);
    sources.push({
      title: String(source.title ?? "").trim(),
      url: typeof source.url === "string" ? source.url : undefined,
      publisher: typeof source.publisher === "string" ? source.publisher.slice(0, 200) : undefined,
      kind: source.kind as WikiSourceKind,
      note: typeof source.note === "string" ? source.note.slice(0, 600) : undefined,
      accessed: typeof source.accessed === "string" ? source.accessed : undefined,
    });
  }
  if (problems.length) throw new WikiFormatError(problems);
  return {
    title: (fm.title as string).trim(),
    titleEn: (fm.titleEn as string).trim(),
    summary: (fm.summary as string).trim(),
    kind: fm.kind as WikiPageKind,
    difficulty: difficulty as WikiFrontMatter["difficulty"],
    tags: tags as string[],
    asOf: (fm.asOf as string | undefined) ?? null,
    reviewAfter: (fm.reviewAfter as string | undefined) ?? null,
    links,
    sources,
  };
}

export type WikiNode = { kind: "markdown"; text: string } | { kind: "block"; name: WikiBlockName; children: WikiNode[] };

/**
 * Parses `:::` blocks into a tree. A line `::: name` (three or more colons, one lowercase word) opens a block, a line of
 * colons alone closes the innermost one, and fenced code is opaque. Throws on unknown names, wrong nesting or
 * unbalanced fences, so a stored page always renders.
 */
export function parseWikiBlocks(body: string): WikiNode[] {
  const root: WikiNode[] = [];
  const stack: Array<{ name: WikiBlockName; children: WikiNode[] }> = [];
  const problems: string[] = [];
  let buffer: string[] = [];
  let fence: string | null = null;
  const target = () => (stack.length ? stack[stack.length - 1].children : root);
  const flush = () => {
    const text = buffer.join("\n");
    if (text.trim()) target().push({ kind: "markdown", text });
    buffer = [];
  };
  body.split("\n").forEach((line, index) => {
    const fenceMatch = /^\s{0,3}(`{3,}|~{3,})/.exec(line);
    if (fence) {
      buffer.push(line);
      if (fenceMatch && fenceMatch[1][0] === fence[0] && fenceMatch[1].length >= fence.length && line.trim() === fenceMatch[1]) fence = null;
      return;
    }
    if (fenceMatch) {
      fence = fenceMatch[1];
      buffer.push(line);
      return;
    }
    const block = /^(:{3,})\s*([a-z]+)?\s*$/.exec(line);
    if (!block) {
      buffer.push(line);
      return;
    }
    flush();
    const name = block[2] as WikiBlockName | undefined;
    if (!name) {
      if (!stack.length) problems.push(`${index + 1}행: 열린 블록 없이 닫음`);
      else {
        const done = stack.pop()!;
        target().push({ kind: "block", name: done.name, children: done.children });
      }
      return;
    }
    if (!WIKI_BLOCKS.includes(name)) problems.push(`${index + 1}행: 모르는 블록 ${name}`);
    const parent = BLOCK_PARENT[name];
    if (parent && stack[stack.length - 1]?.name !== parent) problems.push(`${index + 1}행: ${name} 블록은 ${parent} 안에만`);
    stack.push({ name, children: [] });
  });
  if (fence) problems.push("닫히지 않은 코드 블록");
  if (stack.length) problems.push(`닫히지 않은 블록: ${stack.map((s) => s.name).join(", ")}`);
  if (problems.length) throw new WikiFormatError(problems);
  flush();
  return root;
}

/** The JSON source inside a `::: sketch` block. */
export function wikiSketchSource(node: Extract<WikiNode, { kind: "block" }>) {
  return node.children.map((c) => (c.kind === "markdown" ? c.text : "")).join("\n");
}

/** Checks a body for the import and editor: size, balanced and known blocks, and every sketch picture. */
export function validateWikiBody(body: string) {
  if (body.length > WIKI_BODY_MAX) throw new WikiFormatError([`본문이 ${WIKI_BODY_MAX.toLocaleString()}자를 넘습니다`]);
  const problems: string[] = [];
  let sketches = 0;
  const walk = (nodes: WikiNode[]) => {
    for (const node of nodes) {
      if (node.kind !== "block") continue;
      if (node.name === "sketch") {
        sketches += 1;
        try {
          parseWikiSketch(wikiSketchSource(node));
        } catch (error) {
          if (error instanceof WikiSketchError) problems.push(...error.problems.map((p) => `그림 ${sketches}: ${p}`));
          else throw error;
        }
      } else walk(node.children);
    }
  };
  walk(parseWikiBlocks(body));
  if (problems.length) throw new WikiFormatError(problems);
}

/** An English page file (`<slug>.en.md`): front matter with title and summary only; links and sources come from the Korean page. */
export type WikiTranslationFront = { title: string; summary: string };
export function parseWikiTranslationFront(raw: unknown): WikiTranslationFront {
  const fm = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const problems: string[] = [];
  if (!isText(fm.title, 160)) problems.push("title: 1~160자");
  if (!isText(fm.summary, 200)) problems.push("summary: 1~200자");
  const extra = Object.keys(fm).filter((k) => !["title", "summary"].includes(k));
  if (extra.length) problems.push(`영어판 앞머리에는 title, summary만: ${extra.join(", ")}`);
  if (problems.length) throw new WikiFormatError(problems);
  return { title: (fm.title as string).trim(), summary: (fm.summary as string).trim() };
}

/** `## ` headings, for the "이 페이지" table of contents. A repeated heading appears once (ids are text-based). */
export function wikiHeadings(body: string): Array<{ id: string; text: string }> {
  const out: Array<{ id: string; text: string }> = [];
  const seen = new Set<string>();
  let fence: string | null = null;
  for (const line of body.split("\n")) {
    const f = /^\s{0,3}(`{3,}|~{3,})/.exec(line);
    if (f) {
      fence = fence ? (line.trim().startsWith(fence) ? null : fence) : f[1];
      continue;
    }
    if (fence) continue;
    const m = /^##\s+(.+?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const text = m[1].replace(/[*_`]/g, "");
    const id = wikiHeadingId(text);
    if (seen.has(id)) continue;
    seen.add(id);
    out.push({ id, text });
  }
  return out;
}

export function wikiHeadingId(text: string) {
  return `h-${text.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "section"}`;
}

/**
 * How each link kind reads from either end (the page that lists it, and the page it points to), as a heading over the
 * pages it lists. English: WIKI_PAGE_LINK_WORDS in wikiConnections.ts.
 */
export const WIKI_LINK_LABELS: Record<WikiLinkKind, { out: string; in: string }> = {
  builds_on: { out: "먼저 읽어 두면 좋아요", in: "이 문서를 바탕으로 해요" },
  then: { out: "다음에 읽어요", in: "이 문서 전에 읽어요" },
  applies: { out: "이 개념을 쓰는 문제·사례", in: "여기서 쓰는 개념" },
  contrasts: { out: "헷갈리기 쉬운 짝", in: "헷갈리기 쉬운 짝" },
  related: { out: "다른 분야의 같은 원리", in: "다른 분야의 같은 원리" },
};
