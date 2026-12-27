// Wiki "판서" pictures: a `::: sketch` block holds one JSON spec. For algorithms the steps are computed
// here from the input, so no hand-typed step can be wrong; `frames` pictures are written by the author (built by a script).
// Pure: no React, no DOM, no Node APIs. The server runs it on import, the screen draws what it returns.
// This file is the way in; the kinds and algorithms live in sketch/, one file each, listed in a registry.
import { entryOf, namesOf, text } from "./sketch/helpers.ts";
import { WikiSketchError, type BuiltSketch, type SketchKind, type SketchOptions } from "./sketch/model.ts";
import { SKETCH_KINDS, type SketchSpec } from "./sketch/registry.ts";
import { clearWords } from "./sketch/words.ts";

export { WikiSketchError, type BuiltSketch, type SketchEl, type SketchFrame, type SketchTone, type WikiLang } from "./sketch/model.ts";
export { ARRAY_ALGORITHMS, canRunOn } from "./sketch/array/index.ts";
export type { SketchSpec } from "./sketch/registry.ts";

/** Reads the JSON inside a sketch block (a fenced ```json block, or bare JSON) and checks it. Throws WikiSketchError. */
export function parseWikiSketch(source: string): SketchSpec {
  const fenced = /```(?:json)?\s*\n([\s\S]*?)\n\s*```/.exec(source);
  let raw: unknown;
  try {
    raw = JSON.parse((fenced ? fenced[1] : source).trim());
  } catch (error) {
    throw new WikiSketchError([`그림 JSON을 읽지 못했습니다: ${(error as Error).message}`]);
  }
  const spec = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const problems: string[] = [];
  if (spec.caption != null && !text(spec.caption, 120)) problems.push("caption: 1~120자");
  const kind = entryOf<Pick<SketchKind<SketchSpec>, "check">>(SKETCH_KINDS, spec.kind);
  if (kind) kind.check(spec, problems);
  else problems.push(`kind: ${namesOf(SKETCH_KINDS)}`);
  if (problems.length) throw new WikiSketchError(problems);
  // Building it once proves every frame can be drawn.
  buildWikiSketch(spec as SketchSpec, { lang: "ko", narrow: false });
  return spec as SketchSpec;
}

export function buildWikiSketch(spec: SketchSpec, options: SketchOptions): BuiltSketch {
  const kind = SKETCH_KINDS[spec.kind] as SketchKind<SketchSpec>;
  return clearWords(kind.build(spec, options));
}

/**
 * ==mark== hugs its words (no space just inside), so a comparison such as `x == z` in a note stays plain text.
 */
export const SKETCH_MARK = /==(?=\S)(.+?)(?<=\S)==/g;

/** A note's markup as safe HTML: **bold** (red emphasis) and ==mark== (highlighter); everything else is escaped. */
export function sketchNoteHtml(note: string) {
  const escaped = note.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  return escaped.replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(SKETCH_MARK, "<mark>$1</mark>");
}

/** Plain text of a note, for the "모든 단계" captions and screen readers. */
export function sketchNoteText(note: string) {
  return note.replace(/`([^`]+)`/g, "$1").replace(/\*\*(.+?)\*\*/g, "$1").replace(SKETCH_MARK, "$1");
}
