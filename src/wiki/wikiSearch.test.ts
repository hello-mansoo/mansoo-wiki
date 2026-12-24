import { describe, expect, it } from 'vitest';
import { plainText, searchWiki, snippet, type WikiSearchDoc } from './wikiSearch';

const doc = (id: string, title: string, titleEn: string, summary: string, text: string, en: WikiSearchDoc['en'] = null): WikiSearchDoc => ({ id, title, titleEn, topicTitle: '알고리즘', topicTitleEn: 'Algorithms', tags: 'graph', ko: { title, summary, text }, en });
const docs = [
  doc('a/bfs', '너비 우선 탐색', 'Breadth-First Search', '가까운 칸부터 방문', '큐를 써서 가까운 칸부터 봐요. 큐는 먼저 넣은 것을 먼저 꺼내요.', { title: 'Breadth-first search', summary: 'Nearest first', text: 'It keeps a queue of cells.' }),
  doc('a/queue', '큐와 덱', 'Queue and Deque', '먼저 넣은 것을 먼저 꺼내는 줄', '배열로 만들 수 있어요.'),
  doc('a/dfs', '깊이 우선 탐색', 'Depth-First Search', '갈 수 있는 데까지 들어가기', '스택을 써요. 탱큐 같은 말은 상관없어요.'),
];
const ids = (q: string, lang: 'ko' | 'en' = 'ko') => searchWiki(docs, q, lang).results.map((r) => r.id);

describe('search', () => {
  it('puts a title hit above a text hit, and matches Korean particles', () => {
    expect(ids('큐')).toEqual(['a/queue', 'a/bfs']);
  });
  it('does not match the middle of a word in the text', () => {
    expect(ids('큐')).not.toContain('a/dfs');
  });
  it('needs every word', () => {
    expect(ids('우선 스택')).toEqual(['a/dfs']);
    expect(ids('우선 없는말')).toEqual([]);
  });
  it('finds English words in either reading language and shows that language', () => {
    expect(ids('queue')).toEqual(['a/queue', 'a/bfs']);
    expect(searchWiki(docs, 'queue', 'en').results.find((r) => r.id === 'a/bfs')?.snippet).toContain('«queue»');
  });
  it('blank and symbol-only queries find nothing', () => {
    expect(ids('  ')).toEqual([]);
    expect(ids('!!')).toEqual([]);
  });
  it('marks the hit inside a cut-out stretch', () => {
    const text = `${'앞말 '.repeat(40)}다익스트라를 써요 ${'뒷말 '.repeat(60)}`;
    expect(snippet(text, ['다익스트라'])).toMatch(/^… .*«다익스트라»를 써요 .* …$/);
  });
  it('reads a page body without its figure data and marks', () => {
    expect(plainText('## 제목\n::: sketch\n```json\n{"caption":"그림 설명","nodes":["zz"]}\n```\n:::\n**굵게** [링크](/a/b)\n| a | b |\n|---|---|')).toBe('제목 그림 설명 굵게 링크 a b');
  });
});
