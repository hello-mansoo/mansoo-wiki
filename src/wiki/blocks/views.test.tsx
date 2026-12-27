// What every ::: block must do, whoever adds it. A new one needs an example below (the types ask for it).
import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ARRAY_ALGORITHMS } from '../sketch/array/index';
import { GRAPH_ALGORITHMS } from '../sketch/graph/index';
import { SKETCH_KINDS } from '../sketch/registry';
import { parseWikiBlocks, parseWikiFrontMatter, splitWikiFile, validateWikiBody } from '../model/wikiDomain';
import { WikiMarkdown } from '../parts/WikiMarkdown';
import { BLOCK_RULES, blockRule, type WikiBlockName } from '../model/blockRules';

const SKETCH = JSON.stringify({ kind: 'array', algorithm: 'insertion-sort', values: [3, 1, 2], caption: '작은 정렬' });

/** `body`: the smallest page that uses the block. `start`: what a reader sees at first. `later`: what opens or turns up on tap. */
const EXAMPLES: Record<WikiBlockName, { body: string; start: string[]; later?: string[] }> = {
  steps: { body: '::: steps\n::: step\nfirst\n:::\n::: step\nsecond\n:::\n:::', start: ['first'], later: ['second'] },
  step: { body: '::: steps\n::: step\nonly\n:::\n:::', start: ['only'] },
  predict: { body: '::: steps\n::: step\nstate\n::: predict\nx is 3\n:::\n:::\n:::', start: ['state'], later: ['x is 3'] },
  check: { body: '::: check\nquestion?\n\nanswer!\n:::', start: ['question?'], later: ['answer!'] },
  compare: { body: '::: compare\n::: col\nleft\n:::\n::: col\nright\n:::\n:::', start: ['left', 'right'] },
  col: { body: '::: compare\n::: col\nleft\n:::\n:::', start: ['left'] },
  why: { body: '::: why\nbecause\n:::', start: ['because'] },
  edge: { body: '::: edge\nbreaks here\n:::', start: ['breaks here'] },
  assume: { body: '::: assume\ngiven\n:::', start: ['given'] },
  sketch: { body: `::: sketch\n\`\`\`json\n${SKETCH}\n\`\`\`\n:::`, start: ['작은 정렬'] },
  fold: { body: '::: fold\n**label**\n\ninside\n:::', start: ['label', 'inside'] },
};
const html = (body: string, lang: 'ko' | 'en', print: boolean) => renderToStaticMarkup(<WikiMarkdown body={body} lang={lang} print={print} />);

describe.each(Object.entries(EXAMPLES))('::: %s', (name, { body, start, later = [] }) => {
  it('is accepted by the content build', () => {
    expect(() => validateWikiBody(body)).not.toThrow();
  });

  it.each(['ko', 'en'] as const)('shows what it should, on screen and on paper (%s)', (lang) => {
    const screen = html(body, lang, false);
    const paper = html(body, lang, true);
    for (const text of start) expect(screen).toContain(text);
    for (const text of later) expect(screen).not.toContain(text);
    // Paper cannot be tapped: everything is open and nothing is a button.
    for (const text of [...start, ...later]) expect(paper).toContain(text);
    expect(paper).not.toContain('<button');
    for (const out of [screen, paper]) expect(out).not.toContain(':::');
  });

  it('has its own words in English', () => {
    const written = [...start, ...later].join(' ');
    const own = html(body, 'en', false).replace(/<[^>]*>/g, ' ').split(/\s+/).filter((word) => /[가-힣]/.test(word) && !written.includes(word));
    expect(own).toEqual([]);
  });

  it('sits only where its rule says', () => {
    const { inside, holds, picture } = blockRule(name)!;
    if (inside) expect(() => parseWikiBlocks(`::: ${name}\nx\n:::`)).toThrow(`${name} 블록은 ${inside} 안에만`);
    if (holds) for (const lost of ['words', '::: why\nwords\n:::']) expect(() => parseWikiBlocks(`::: ${name}\n${lost}\n:::`)).toThrow(`${name} 블록 바로 안에는 ${holds} 블록만`);
    if (picture) expect(() => validateWikiBody(`::: ${name}\n{}\n:::`)).toThrow('그림 1: ');
  });
});

it('a name no block has is refused, also the ones every object carries', () => {
  for (const name of ['nope', 'constructor']) expect(() => parseWikiBlocks(`::: ${name}\nx\n:::`)).toThrow('모르는 블록');
});

describe('the guide for authors (docs/WRITING.md)', () => {
  const guide = readFileSync('docs/WRITING.md', 'utf8');

  it('names every block, kind of figure and algorithm', () => {
    const names = [BLOCK_RULES, SKETCH_KINDS, GRAPH_ALGORITHMS, ARRAY_ALGORITHMS].flatMap((registry) => Object.keys(registry));
    expect(names.filter((name) => !guide.includes(`\`${name}\``))).toEqual([]);
  });

  it('gives examples that work', () => {
    const examples = Array.from(guide.matchAll(/^````markdown\n([\s\S]*?)\n````$/gm), (m) => m[1]);
    expect(examples.length).toBeGreaterThanOrEqual(4);
    for (const example of examples) expect(() => validateWikiBody(example)).not.toThrow();
    const page = splitWikiFile(/^```markdown\n(---\n[\s\S]*?)\n```$/m.exec(guide)![1]);
    expect(parseWikiFrontMatter({ ...(page.front as object), sources: [] }).titleEn).toBe('Breadth-First Search (BFS)');
  });
});
