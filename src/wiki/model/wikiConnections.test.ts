import { describe, expect, it } from 'vitest';
import type { WikiLinkKind } from './wikiDomain';
import { wikiCrossGroups, wikiCrossRelation, wikiLinkPair, wikiPageSides, wikiReadableLinks } from './wikiConnections';
import type { WikiTopicLink } from './wikiTypes';

const link = (kind: WikiTopicLink['kind'], from: string, to: string, reason = `${from} → ${to}`): WikiTopicLink => {
  const [fromTopic, fromSlug] = from.split('/');
  const [toTopic, toSlug] = to.split('/');
  return { kind, reason, fromId: from, fromTopic, fromSlug, fromTitle: fromSlug, fromTitleEn: fromSlug, fromKind: '', toId: to, toTopic, toSlug, toTitle: toSlug, toTitleEn: toSlug, toKind: '' };
};

describe('wikiCrossRelation', () => {
  it("reads each stored direction from this topic's side", () => {
    // builds_on: from needs to first. then: to comes after from. applies: to (a problem) uses from (a concept).
    expect(wikiCrossRelation('builds_on', true)).toBe('before');
    expect(wikiCrossRelation('builds_on', false)).toBe('after');
    expect(wikiCrossRelation('then', true)).toBe('after');
    expect(wikiCrossRelation('then', false)).toBe('before');
    expect(wikiCrossRelation('applies', true)).toBe('usedBy');
    expect(wikiCrossRelation('applies', false)).toBe('uses');
    expect(wikiCrossRelation('contrasts', true)).toBe('contrasts');
    expect(wikiCrossRelation('related', false)).toBe('related');
  });
});

describe('wikiCrossGroups', () => {
  it('groups links that leave the topic, in reading order, one row per other page', () => {
    const groups = wikiCrossGroups('algorithms', [
      link('related', 'algorithms/bfs', 'javascript/event-loop', '큐가 같아요.'),
      link('related', 'algorithms/queue-deque', 'javascript/event-loop', '두 번째 이유'),
      link('builds_on', 'algorithms/bfs', 'algorithms/queue-deque'), // inside the topic: the map shows it
      link('builds_on', 'algorithms/hash-table', 'python/builtin-collections'),
      link('applies', 'data-db/index-btree', 'algorithms/boj-1234'),
      link('related', 'python/heapq', 'economics/gdp'), // does not touch the topic
    ]);
    expect(groups.map((g) => g.relation)).toEqual(['before', 'uses', 'related']);
    const related = groups.find((g) => g.relation === 'related')!;
    expect(related.rows).toHaveLength(1);
    expect(related.rows[0].other.slug).toBe('event-loop');
    expect(related.rows[0].here.map((h) => h.slug)).toEqual(['bfs', 'queue-deque']);
    expect(related.rows[0].reason).toBe('큐가 같아요.');
    expect(groups[0].rows[0].other.slug).toBe('builtin-collections');
    expect(groups[1].rows[0]).toMatchObject({ other: { slug: 'index-btree' }, here: [{ slug: 'boj-1234' }] });
  });

  it('returns nothing when every link stays inside the topic', () => {
    expect(wikiCrossGroups('algorithms', [link('then', 'algorithms/bfs', 'algorithms/dfs')])).toEqual([]);
  });
});

describe('wikiLinkPair', () => {
  it('puts what comes first on the left', () => {
    const bfsNeedsQueue = wikiLinkPair(link('builds_on', 'algorithms/bfs', 'algorithms/queue-deque'));
    expect([bfsNeedsQueue.first.slug, bfsNeedsQueue.second.slug, bfsNeedsQueue.ordered]).toEqual(['queue-deque', 'bfs', true]);
    const next = wikiLinkPair(link('then', 'algorithms/bfs', 'algorithms/dfs'));
    expect([next.first.slug, next.second.slug, next.ordered]).toEqual(['bfs', 'dfs', true]);
    const pair = wikiLinkPair(link('contrasts', 'algorithms/bfs', 'algorithms/dfs'));
    expect(pair.ordered).toBe(false);
  });
});

describe('one fact stored from both ends', () => {
  const kinds = (l: WikiTopicLink, fromKind: string, toKind: string) => ({ ...l, fromKind, toKind });

  it("reads a problem's builds_on as the concept applied there, and keeps it once", () => {
    const links = wikiReadableLinks([
      kinds(link('applies', 'algorithms/bfs', 'algorithms/boj-2178', '비용이 모두 1이에요.'), 'concept', 'problem'),
      kinds(link('builds_on', 'algorithms/boj-2178', 'algorithms/bfs', 'BFS를 먼저 알아야 해요.'), 'problem', 'concept'),
      kinds(link('builds_on', 'algorithms/bfs', 'algorithms/queue-deque'), 'concept', 'concept'),
      kinds(link('builds_on', 'interviews/mango', 'algorithms/two-pointers', '투 포인터 문제였어요.'), 'case', 'concept'),
    ]);
    expect(links.map((l) => `${l.kind} ${l.fromSlug}→${l.toSlug}`)).toEqual([
      'applies bfs→boj-2178',
      'builds_on bfs→queue-deque',
      'applies two-pointers→mango',
    ]);
    expect(links[0].reason).toBe('비용이 모두 1이에요.');
  });

  it("shows a record's concepts as used there, and the record on the concept's side", () => {
    const groups = wikiCrossGroups('interviews', [kinds(link('builds_on', 'interviews/mango', 'algorithms/two-pointers'), 'case', 'concept')]);
    expect(groups.map((g) => g.relation)).toEqual(['uses']);
    const other = wikiCrossGroups('algorithms', [kinds(link('builds_on', 'interviews/mango', 'algorithms/two-pointers'), 'case', 'concept')]);
    expect(other.map((g) => g.relation)).toEqual(['usedBy']);
  });

  it("moves a page's own links to the side a reader expects", () => {
    const side = (kind: WikiLinkKind, reason: string, id: string, pageKind: string) => ({ kind, reason, page: { id, kind: pageKind } });
    const bfs = wikiPageSides('concept', [side('applies', 'a', 'maze', 'problem')], [side('builds_on', 'b', 'maze', 'problem'), side('then', 'c', 'dfs', 'concept')]);
    expect(bfs.outgoing.map((l) => `${l.kind} ${l.page.id}`)).toEqual(['applies maze']);
    expect(bfs.incoming.map((l) => `${l.kind} ${l.page.id}`)).toEqual(['then dfs']);
    const maze = wikiPageSides('problem', [side('builds_on', 'b', 'bfs', 'concept')], [side('applies', 'a', 'bfs', 'concept')]);
    expect(maze.outgoing).toEqual([]);
    expect(maze.incoming.map((l) => `${l.kind} ${l.page.id} ${l.reason}`)).toEqual(['applies bfs b']);
  });
});
