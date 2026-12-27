// What every kind and algorithm must do, whoever adds it. A new one needs an example below (the types ask for it) and then
// goes through all of these checks.
import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { buildWikiSketch, canDraw, parseWikiSketch, type SketchSpec, type WikiLang } from '.';
import type { ArrayAlgorithm } from './array/board';
import { ARRAY_ALGORITHMS } from './array/index';
import type { GraphAlgorithm } from './graph/board';
import { GRAPH_ALGORITHMS } from './graph/index';
import { apart, areaOf } from './geometry';
import type { BuiltSketch } from './model';
import { SKETCH_KINDS } from './registry';

type Spec<Kind extends SketchSpec['kind']> = Extract<SketchSpec, { kind: Kind }>;

const EDGES: Array<[string, string, number]> = [['A', 'B', 4], ['A', 'C', 1], ['C', 'B', 2], ['B', 'D', 5], ['C', 'D', 8]];
const GRAPH_EXAMPLES: { [Name in keyof typeof GRAPH_ALGORITHMS]: Omit<Spec<'graph'>, 'kind' | 'algorithm'> } = {
  bfs: { nodes: ['A', 'B', 'C', 'D'], edges: EDGES.map(([a, b]) => [a, b]), start: 'A' },
  dfs: { nodes: ['A', 'B', 'C', 'D'], edges: EDGES.map(([a, b]) => [a, b]), start: 'A', directed: true },
  dijkstra: { nodes: ['A', 'B', 'C', 'D'], edges: EDGES, start: 'A' },
};
const ARRAY_EXAMPLES: { [Name in keyof typeof ARRAY_ALGORITHMS]: Omit<Spec<'array'>, 'kind' | 'algorithm'> } = {
  'binary-search': { values: [2, 5, 8, 12, 16, 23, 38], target: 23 },
  'insertion-sort': { values: [5, 2, 4, 1] },
  'two-pointers': { values: [1, 3, 4, 6, 9], target: 9 },
};
const EXAMPLES: { [Kind in SketchSpec['kind']]: Array<Spec<Kind>> } = {
  graph: Object.entries(GRAPH_EXAMPLES).map(([algorithm, input]) => ({ kind: 'graph', algorithm, ...input }) as Spec<'graph'>),
  array: Object.entries(ARRAY_EXAMPLES).map(([algorithm, input]) => ({ kind: 'array', algorithm, ...input }) as Spec<'array'>),
  frames: [{ kind: 'frames', frames: [{ add: [{ id: 'a', type: 'box', x: 20, y: 20, w: 80, h: 40, label: 'A' }], title: 'A', note: '**A**', guess: { ask: '?', choices: ['B', 'C'], answer: ['B'] } }, { add: [{ id: 'b', type: 'circle', x: 300, y: 60, r: 20 }], title: 'B', note: '==B==' }] }],
};
const ALL = Object.values(EXAMPLES).flat() as SketchSpec[];
const nameOf = (spec: SketchSpec) => ('algorithm' in spec ? `${spec.kind} ${spec.algorithm}` : spec.kind);
const SCREENS = [{ lang: 'ko', narrow: false }, { lang: 'ko', narrow: true }, { lang: 'en', narrow: false }, { lang: 'en', narrow: true }] as const;
const problemsOf = (spec: unknown) => {
  try {
    parseWikiSketch(JSON.stringify(spec));
    return [];
  } catch (error) {
    return (error as { problems?: string[] }).problems ?? [String(error)];
  }
};

/** No word is cut off at an edge, and no two words lie on each other. */
function wordsFit({ frames, width, height }: BuiltSketch) {
  for (const frame of frames) {
    const words = frame.els.filter((el) => el.type === 'text');
    words.forEach((el, k) => {
      const { l, r, t, b } = areaOf(el);
      expect(l >= 0 && r <= width && t >= 0 && b <= height, `${frame.title}: "${el.text}" ${Math.round(l)}..${Math.round(r)} × ${Math.round(t)}..${Math.round(b)} in ${width} × ${height}`).toBe(true);
      for (const other of words.slice(k + 1)) expect(apart(areaOf(el), areaOf(other)), `${frame.title}: "${el.text}" on "${other.text}"`).toBe(true);
    });
  }
}

describe.each(ALL.map((spec) => [nameOf(spec), spec] as const))('%s', (_, spec) => {
  it('passes its own check and draws the same picture every time', () => {
    expect(problemsOf(spec)).toEqual([]);
    for (const screen of SCREENS) expect(buildWikiSketch(spec, screen)).toEqual(buildWikiSketch(spec, screen));
  });

  it('gives every step a title, a note and things to draw, each with its own id and inside the picture', () => {
    for (const screen of SCREENS) {
      const { frames, width, height } = buildWikiSketch(spec, screen);
      expect(frames.length).toBeGreaterThan(1);
      wordsFit({ frames, width, height, controls: {} });
      for (const frame of frames) {
        expect(frame.title.trim() && frame.note.trim()).toBeTruthy();
        expect(frame.els.length).toBeGreaterThan(0);
        expect(new Set(frame.els.map((el) => el.id)).size).toBe(frame.els.length);
        for (const el of frame.els) expect(el.x >= 0 && el.x <= width && el.y >= 0 && el.y <= height, `${frame.title}: ${el.id} at ${el.x},${el.y}`).toBe(true);
      }
    }
  });

  it('asks only what the next step answers, and nothing after the last one', () => {
    for (const screen of SCREENS) {
      const { frames } = buildWikiSketch(spec, screen);
      expect(frames.at(-1)!.guess).toBeUndefined();
      for (const { guess } of frames.filter((f) => f.guess)) {
        expect(new Set(guess!.choices).size).toBe(guess!.choices.length);
        expect(guess!.answer.length).toBeGreaterThan(0);
        for (const answer of guess!.answer) expect(guess!.choices).toContain(answer);
        if (!guess!.multi) expect(guess!.answer).toHaveLength(1);
      }
    }
  });

  it('draws what a reader types, when its check accepts it', () => {
    for (const screen of SCREENS) {
      const { values, target } = buildWikiSketch(spec, screen).controls;
      if (!values) continue;
      expect(canDraw(spec, { values, target })).toBe(true);
      expect(buildWikiSketch(spec, { ...screen, values: values.slice(0, 2), target }).controls.values).toEqual(values.slice(0, 2));
      expect(canDraw(spec, { values: [], target })).toBe(false);
    }
  });

  it('tells the same steps in Korean and English, on a wide and a narrow page', () => {
    const steps = SCREENS.map((screen) => buildWikiSketch(spec, screen).frames);
    for (const frames of steps) expect(frames).toHaveLength(steps[0].length);
    if (spec.kind === 'frames') return; // the author's own words, one language per page
    for (const frame of buildWikiSketch(spec, { lang: 'en', narrow: false }).frames) expect(`${frame.title} ${frame.note} ${frame.guess?.ask ?? ''}`).not.toMatch(/[가-힣]/);
  });

  // The steps as text, and the drawing as one short hash. If you did not mean to change a picture, this must not change.
  it('keeps its steps and its drawing', () => {
    const summary = ({ frames }: BuiltSketch) => frames.map((f) => [f.title, f.state, f.guess?.answer.join(', ')].filter(Boolean).join(' | '));
    const hash = (lang: WikiLang) => createHash('sha256').update(JSON.stringify([false, true].map((narrow) => buildWikiSketch(spec, { lang, narrow })))).digest('hex').slice(0, 12);
    expect({ steps: summary(buildWikiSketch(spec, { lang: 'ko', narrow: false })), drawing: { ko: hash('ko'), en: hash('en') } }).toMatchSnapshot();
  });
});

describe('words stay in the picture and off each other', () => {
  it('lo and hi on the same cell, one under the other', () => {
    for (const target of [2, 38, 3, 40]) for (const screen of SCREENS) wordsFit(buildWikiSketch({ kind: 'array', algorithm: 'binary-search', values: [2, 5, 8, 12, 16, 23, 38], target }, screen));
  });

  it('the start of a graph in any corner', () => {
    const nodes = [['A', 0, 0], ['B', 1, 0], ['C', 2, 0], ['D', 0, 1], ['E', 1, 1], ['F', 2, 1], ['G', 0, 2], ['H', 1, 2], ['I', 2, 2]].map(([id, x, y]) => ({ id: String(id), x: Number(x), y: Number(y) }));
    const edges: Array<[string, string]> = [['A', 'B'], ['B', 'C'], ['C', 'F'], ['F', 'E'], ['E', 'D'], ['D', 'G'], ['G', 'H'], ['H', 'I']];
    for (const { id: start } of nodes) for (const screen of SCREENS) wordsFit(buildWikiSketch({ kind: 'graph', algorithm: 'bfs', nodes, edges, start }, screen));
  });
});

describe('what an algorithm says it needs is checked', () => {
  it.each(Object.entries<GraphAlgorithm>(GRAPH_ALGORITHMS))('graph %s', (algorithm, { weighted }) => {
    const spec = { kind: 'graph', algorithm, ...GRAPH_EXAMPLES[algorithm as keyof typeof GRAPH_EXAMPLES] };
    const free = { ...spec, edges: EDGES.map(([a, b]) => [a, b]) };
    expect(problemsOf(free).length > 0).toBe(weighted);
  });

  it.each(Object.entries<ArrayAlgorithm>(ARRAY_ALGORITHMS))('array %s', (algorithm, { needsTarget, needsAscending }) => {
    const spec = { kind: 'array', algorithm, ...ARRAY_EXAMPLES[algorithm as keyof typeof ARRAY_EXAMPLES] };
    expect(problemsOf({ ...spec, target: undefined })).toEqual(needsTarget ? ['target: 정수'] : []);
    expect(problemsOf({ ...spec, values: [3, 1, 2] })).toEqual(needsAscending ? ['values: 오름차순으로'] : []);
  });

  it('refuses names no registry has, also the ones every object carries', () => {
    for (const name of ['', 'nope', 'toString', '__proto__', 'constructor', 1, null, undefined]) {
      expect(problemsOf({ kind: name })).toEqual([`kind: ${Object.keys(SKETCH_KINDS).join('|')}`]);
      expect(problemsOf({ kind: 'graph', algorithm: name, ...GRAPH_EXAMPLES.bfs })).toEqual([`algorithm: ${Object.keys(GRAPH_ALGORITHMS).join('|')}`]);
      expect(problemsOf({ kind: 'array', algorithm: name, ...ARRAY_EXAMPLES['two-pointers'] })).toEqual([`algorithm: ${Object.keys(ARRAY_ALGORITHMS).join('|')}`]);
    }
  });
});
