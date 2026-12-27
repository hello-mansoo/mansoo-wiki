// Wiki "판서" pictures: a `::: sketch` block holds one JSON spec. For algorithms the steps are computed
// here from the input, so no hand-typed step can be wrong; `frames` pictures are written by the author (built by a script).
// Pure: no React, no DOM, no Node APIs. The server runs it on import, the screen draws what it returns.
// This file is the way in; the kinds and algorithms live in sketch/, one file each, listed in a registry.
import { entryOf, namesOf, text } from './helpers.ts';
import { WikiSketchError, type BuiltSketch, type SketchKind, type SketchOptions } from './model.ts';
import { SKETCH_KINDS, type SketchSpec } from './registry.ts';
import { clearWords } from './words.ts';

export { WikiSketchError, type BuiltSketch, type SketchEl, type SketchFrame, type SketchTone, type WikiFigure, type WikiLang } from './model.ts';
export type { SketchSpec } from './registry.ts';

function problemsOf(spec: Record<string, unknown>) {
  const problems: string[] = [];
  if (spec.caption != null && !text(spec.caption, 120)) problems.push('caption: 1~120자');
  const kind = entryOf<Pick<SketchKind<SketchSpec>, 'check'>>(SKETCH_KINDS, spec.kind);
  if (kind) kind.check(spec, problems);
  else problems.push(`kind: ${namesOf(SKETCH_KINDS)}`);
  return problems;
}

/** Whether the picture can also be drawn with what a reader typed in. */
export const canDraw = (spec: SketchSpec, typed: { values: number[]; target?: number }) => !problemsOf({ ...spec, ...typed }).length;

/** Reads the JSON inside a sketch block (a fenced ```json block, or bare JSON) and checks it. Throws WikiSketchError. */
export function parseWikiSketch(source: string): SketchSpec {
  const fenced = /```(?:json)?\s*\n([\s\S]*?)\n\s*```/.exec(source);
  let raw: unknown;
  try {
    raw = JSON.parse((fenced ? fenced[1] : source).trim());
  } catch (error) {
    throw new WikiSketchError([`그림 JSON을 읽지 못했습니다: ${(error as Error).message}`]);
  }
  const spec = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const problems = problemsOf(spec);
  if (problems.length) throw new WikiSketchError(problems);
  // Building it once proves every frame can be drawn.
  buildWikiSketch(spec as SketchSpec, { lang: 'ko', narrow: false });
  return spec as SketchSpec;
}

export function buildWikiSketch(spec: SketchSpec, options: SketchOptions): BuiltSketch {
  const kind = SKETCH_KINDS[spec.kind] as SketchKind<SketchSpec>;
  return clearWords(kind.build(spec, options));
}

/**
 * ==mark== hugs its words (no space just inside), so a comparison such as `x == z` in a note stays plain text.
 */
const SKETCH_MARK = /==(?=\S)(.+?)(?<=\S)==/g;

/** Plain text of a note, for the "모든 단계" captions and screen readers. */
export function sketchNoteText(note: string) {
  return note.replace(/`([^`]+)`/g, '$1').replace(/\*\*(.+?)\*\*/g, '$1').replace(SKETCH_MARK, '$1');
}
