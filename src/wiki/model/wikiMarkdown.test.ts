import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import tree from '../../generated/tree.json';
import { BLOCK_RULES } from './blockRules.ts';
import { wikiBodyMarkdown, wikiMarkdownPath, wikiPageMarkdown } from './wikiMarkdown.ts';

const SITE = 'https://wiki.example';
const plain = (lines: string[], lang: 'ko' | 'en' = 'ko') => wikiBodyMarkdown(lines.join('\n'), lang, SITE);
const ids = tree.categories.flatMap((c) => c.topics.flatMap((t) => [t.slug, ...t.sections.flatMap((s) => s.pages.map((p) => p.id))]));
const file = (path: string) => readFileSync(`public/md${path}`, 'utf8');

it('writes out what opens step by step on the screen', () => {
  expect(plain([':::: steps', '::: step', '처음', '::: predict', '다음', ':::', ':::', '::: step', '끝', ':::', '::::'])).toBe('**1단계 / 2단계**\n\n처음\n\n**예측해 볼 답**\n\n다음\n\n**2단계 / 2단계**\n\n끝');
  expect(plain(['::: check', 'How many?', '', 'Three.', '', 'Because.', ':::'], 'en')).toBe('**Check**\n\nHow many?\n\n**Answer**\n\nThree.\n\nBecause.');
  expect(plain(['::: why', '한 줄', '', '두 줄', ':::'])).toBe('> **이유**\n>\n> 한 줄\n>\n> 두 줄');
  expect(plain([':::: compare', '::: col', '**A**', ':::', '::: col', '**B**', ':::', '::::', '::: fold', '**더**', '속', ':::'])).toBe('**A**\n\n**B**\n\n**더**\n속');
});

it('tells a figure in words: a computed one by what it holds, any other by the words in it that are new', () => {
  const sketch = (spec: object) => ['::: sketch', '```json', JSON.stringify(spec), '```', ':::'];
  const search = plain(sketch({ kind: 'graph', algorithm: 'bfs', caption: 'A to C', nodes: ['A', 'B', 'C'], edges: [['A', 'B'], ['B', 'C']], start: 'A' }), 'en');
  expect(search).toContain('**Figure 1. A to C**\n\n1. **start**: Put the start, A, in line');
  expect(search).toContain('   - `queue: [B] · dist: {A: 0, B: 1}`');
  const box = (id: string, x: number, label: string) => ({ id, type: 'box', x, y: 30, w: 90, h: 40, label });
  const drawn = plain(sketch({ kind: 'frames', width: 300, height: 130, frames: [{ title: '처음', note: '**빈** 통', add: [box('a', 20, '통'), box('b', 160, '0개')] }, { title: '하나', note: '넣어요', add: [box('b', 160, '1개')] }] }));
  expect(drawn).toBe('**그림 1**\n\n1. **처음**: 빈 통\n   - 그림 속 글자: 통 / 0개\n2. **하나**: 넣어요\n   - 그림 속 글자: 1개');
});

it('leads on to the same form of other pages, and leaves code alone', () => {
  const body = ['[큐](/algorithms/queue-deque#h-x)와 [밖](https://a.example/b)', '```md', '[그대로](/algorithms/bfs)', '```', '`[그대로](/algorithms/bfs)` [토픽](/algorithms)'];
  expect(plain(body, 'en').split('\n')).toEqual([`[큐](${SITE}/algorithms/queue-deque.en.md)와 [밖](https://a.example/b)`, ...body.slice(1, 4), `\`[그대로](/algorithms/bfs)\` [토픽](${SITE}/algorithms.en.md)`]);
});

it('a page says whose it is, where it is, and what it rests on', () => {
  const view = JSON.parse(readFileSync('public/data/pages/algorithms/bfs.json', 'utf8'));
  const [ko, en] = (['ko', 'en'] as const).map((lang) => wikiPageMarkdown(view, lang, SITE));
  expect(ko.split('\n---\n')[0].split('\n')).toEqual(expect.arrayContaining([`url: "${SITE}/algorithms/bfs"`, 'language: "ko"', `translation: "${SITE}/algorithms/bfs.en.md"`]));
  for (const text of [ko, en]) expect(text).toContain(view.sources[0].title);
  // The reasons of the links are in Korean only
  expect(ko).toContain(view.outgoing[0].reason);
  expect(en).not.toMatch(/[가-힣]{2}/);
  expect(en).toContain(`\n- Read these first: [`);
});

it('every page and topic is there in both languages, without a block, a drawing or a link that leads nowhere', () => {
  const there = new Set((['ko', 'en'] as const).flatMap((lang) => ids.map((id) => wikiMarkdownPath(id, lang))));
  const blocks = new RegExp(`^:{3,}\\s*(?:${Object.keys(BLOCK_RULES).join('|')})?\\s*$`, 'm');
  const wrong: string[] = [];
  for (const path of there) {
    const text = file(path);
    const site = /^url: "(https?:\/\/[^/]+)/m.exec(text)![1];
    if (blocks.test(text) || /^\{.*"kind": ?"(frames|graph|array)"/m.test(text)) wrong.push(path);
    for (const [, to] of text.matchAll(new RegExp(`\\]\\(${site}([^)]+)\\)`, 'g'))) if (!there.has(to)) wrong.push(`${path} → ${to}`);
  }
  expect(wrong).toEqual([]);
  const guide = readFileSync('public/llms.txt', 'utf8');
  // From /llms.txt to its topics, and from a topic to every page of it.
  for (const lang of ['ko', 'en'] as const) for (const id of ids) {
    const [topic, page] = id.split('/'), list = page ? file(wikiMarkdownPath(topic, lang)) : guide;
    if (!list.includes(`${wikiMarkdownPath(id, lang)})`)) wrong.push(`${id} is not listed (${lang})`);
  }
  expect(wrong).toEqual([]);
});
