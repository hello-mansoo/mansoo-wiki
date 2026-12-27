// What every picture is made of, whichever kind or algorithm drew it.

export type WikiLang = 'ko' | 'en';
/** How a figure is drawn: "lecture" is a clean textbook figure, "hand" a hand-drawn whiteboard. */
export type WikiFigure = 'lecture' | 'hand';
/** "board" is the colour behind the picture. Only words.ts uses it; an author picks one of TONES. */
export type SketchTone = 'ink' | 'blue' | 'red' | 'yellow' | 'gray' | 'done' | 'mute' | 'board';
export const TONES: readonly SketchTone[] = ['ink', 'blue', 'red', 'yellow', 'gray', 'done', 'mute'];

/**
 * One drawn thing. `id` keeps it the same thing across steps; a new id (or a new look) is drawn in with a pen stroke.
 * words.ts sets a word's `halo`: a line that runs behind it is broken around it.
 */
export type SketchEl =
  | { id: string; type: 'circle'; x: number; y: number; d: number; tone: SketchTone; fill?: 'hachure' | 'solid'; stroke?: boolean; width?: number; layer?: Layer; order?: number }
  | { id: string; type: 'ellipse'; x: number; y: number; w: number; h: number; tone: SketchTone; width?: number; layer?: Layer; order?: number }
  | { id: string; type: 'rect'; x: number; y: number; w: number; h: number; tone: SketchTone; fill?: 'hachure' | 'solid'; stroke?: boolean; width?: number; layer?: Layer; order?: number }
  | { id: string; type: 'line'; x: number; y: number; x2: number; y2: number; tone: SketchTone; arrow?: boolean; width?: number; layer?: Layer; order?: number }
  | { id: string; type: 'text'; x: number; y: number; text: string; size: number; tone: SketchTone; anchor?: 'start' | 'middle' | 'end'; halo?: boolean; layer?: Layer; order?: number };
type Layer = 'under' | 'mid' | 'top';

export type SketchGuess = { ask: string; choices: string[]; answer: string[]; multi: boolean };
/** `note` may use **bold** (red) and ==mark== (highlighter). */
export type SketchFrame = { els: SketchEl[]; note: string; title: string; state?: string; guess?: SketchGuess };
/**
 * What a reader may change: a start to pick, or numbers to type (and a target, if there is one). `needs` says what the
 * numbers must be like, when any will not do; the kind's own `check` decides.
 */
export type SketchControls = { starts?: string[]; start?: string; values?: number[]; target?: number; needs?: string };
/** `grow`: how much larger a word may get where there is room, for a picture that is shown small (words.ts). */
export type BuiltSketch = { width: number; height: number; frames: SketchFrame[]; controls: SketchControls; grow?: number };

/** What the reader (or the width of the page) asks for on top of the spec. */
export type SketchOptions = { lang: WikiLang; narrow: boolean; start?: string; values?: number[]; target?: number };

/**
 * A kind of picture. The `kind` of a spec picks one of these (registry.ts). `check` adds one line per problem and never
 * throws; `build` may assume the spec passed it.
 */
export interface SketchKind<Spec> {
  check(spec: Record<string, unknown>, problems: string[]): void;
  build(spec: Spec, options: SketchOptions): BuiltSketch;
}

export class WikiSketchError extends Error {
  readonly problems: string[];
  constructor(problems: string[]) {
    super(problems.join('; '));
    this.problems = problems;
    this.name = 'WikiSketchError';
  }
}
