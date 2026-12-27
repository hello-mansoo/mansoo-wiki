// Every `:::` block a page may use, and where. Pure: the content build and the screen both read it.
// A block has two halves: its rule here, and what it looks like in views.tsx. One without the other does not compile.
import { parseWikiSketch, WikiSketchError } from '../sketch/index.ts';

export interface BlockRule {
  /** The block may only sit directly inside this one. */
  inside?: string;
  /** Only this block may sit directly inside. Anything else written there would be lost: the view shows only these. */
  holds?: string;
  /**
   * The block is one numbered picture ("그림 N") and holds data, not text. Gets that data and returns every problem in
   * it, so a picture that cannot be drawn never reaches a reader.
   */
  picture?: (source: string) => string[];
}

function sketchProblems(source: string) {
  try {
    parseWikiSketch(source);
    return [];
  } catch (error) {
    if (error instanceof WikiSketchError) return error.problems;
    throw error;
  }
}

/**
 * `sketch` holds one hand-drawn step picture (a ```json spec, ../sketch). `fold` is a folded box whose first bold line
 * is its label, e.g. "**JavaScript를 안다면**".
 */
export const BLOCK_RULES = {
  steps: { holds: 'step' },
  step: { inside: 'steps' },
  predict: { inside: 'step' },
  check: {},
  compare: { holds: 'col' },
  col: { inside: 'compare' },
  why: {},
  edge: {},
  assume: {},
  sketch: { picture: sketchProblems },
  fold: {},
} satisfies Record<string, BlockRule>;

export type WikiBlockName = keyof typeof BLOCK_RULES;

/** The rule of a block named in a page; undefined for a name no block has. */
export const blockRule = (name: string): BlockRule | undefined => (Object.prototype.hasOwnProperty.call(BLOCK_RULES, name) ? BLOCK_RULES[name as WikiBlockName] : undefined);
export const PICTURE_BLOCKS = Object.keys(BLOCK_RULES).filter((name) => blockRule(name)?.picture);
