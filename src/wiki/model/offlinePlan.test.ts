import { describe, expect, it } from 'vitest';
import { chooseOffline, EMPTY_META, offlinePart, offlinePlan, planHasWork, type OfflineManifest, type OfflineMeta } from './offlinePlan';

const manifest: OfflineManifest = {
  topics: {
    algo: { view: 'v1', bytes: 30, pages: { bfs: ['h1', 10], dfs: ['h2', 20] } },
    econ: { view: 'v2', bytes: 5, pages: { fx: ['h3', 5] } },
  },
};
const saved = { ...EMPTY_META, savedAt: 'x', have: { topics: { algo: 'v1', econ: 'v2' }, pages: { 'algo/bfs': 'h1', 'algo/dfs': 'h2', 'econ/fx': 'h3' } } };

describe('offline copy plan', () => {
  it('the first time, everything is new', () => {
    const plan = offlinePlan(manifest, EMPTY_META);
    expect([plan.newPages, plan.changedPages, plan.bytes]).toEqual([3, 0, 35]);
  });
  it('an up-to-date copy needs nothing', () => {
    expect(planHasWork(offlinePlan(manifest, saved))).toBe(false);
  });
  it('fetches only the changed page', () => {
    const plan = offlinePlan(manifest, { ...saved, have: { ...saved.have, pages: { ...saved.have.pages, 'algo/dfs': 'old' } } });
    expect(plan.fetch).toEqual([{ topic: 'algo', pages: ['dfs'], whole: false }]);
    expect([plan.changedPages, plan.bytes]).toEqual([1, 20]);
  });
  it('a new overview alone is a change too', () => {
    const plan = offlinePlan(manifest, { ...saved, have: { ...saved.have, topics: { algo: 'v0', econ: 'v2' } } });
    expect(plan.fetch).toEqual([{ topic: 'algo', pages: [], whole: false }]);
  });
  it('drops a topic no longer kept, and counts as removed only what left the site', () => {
    const plan = offlinePlan(manifest, { ...saved, topics: ['algo'], have: { ...saved.have, pages: { ...saved.have.pages, 'algo/gone': 'h9' } } });
    expect(plan.dropTopics).toEqual(['econ']);
    expect(plan.dropPages.sort()).toEqual(['algo/gone', 'econ/fx']);
    expect(plan.removedPages).toBe(1);
  });
  it('asks for a whole topic in one go when most of it is missing', () => {
    const pages = Object.fromEntries(Array.from({ length: 20 }, (_, i) => [`p${i}`, [`h${i}`, 1] as [string, number]]));
    expect(offlinePlan({ topics: { big: { view: 'v', bytes: 20, pages } } }, EMPTY_META).fetch[0].whole).toBe(true);
  });
  it('a plan about one page or one topic leaves the rest alone', () => {
    const none = { ...saved, have: { topics: {}, pages: { 'algo/gone': 'h9' } } };
    expect(offlinePlan(manifest, none, 'algo/bfs')).toMatchObject({ fetch: [{ topic: 'algo', pages: ['bfs'] }], bytes: 10, dropPages: [] });
    expect(offlinePlan(manifest, none, 'econ')).toMatchObject({ fetch: [{ topic: 'econ', pages: ['fx'] }], dropPages: [] });
  });
});

describe('what the reader keeps', () => {
  const site = { algo: ['algo/bfs', 'algo/dfs'], econ: ['econ/fx'] };
  const after = (meta: OfflineMeta, ...steps: Array<[scope: string | null, keep: boolean]>) => steps.reduce((now, [scope, keep]) => ({ ...now, ...chooseOffline(now, site, scope, keep) }), meta);
  const choice = ({ topics, except }: OfflineMeta) => ({ topics, except });

  it('the first single page means that page and no more', () => {
    const meta = after(EMPTY_META, ['algo/bfs', true]);
    expect(choice(meta)).toEqual({ topics: [], except: { 'algo/bfs': true } });
    expect(offlinePlan(manifest, meta).newPages).toBe(1);
  });
  it('a second one asked for while the first is still on its way does not take its place', () => {
    expect(choice(after(EMPTY_META, ['econ', true], ['algo/bfs', true]))).toEqual({ topics: ['econ'], except: { 'algo/bfs': true } });
    expect(choice(after(EMPTY_META, ['algo/bfs', true], ['algo/dfs', true], ['econ/fx', true]))).toEqual({ topics: null, except: {} });
    expect(choice(after(EMPTY_META, [null, true], ['algo/bfs', true]))).toEqual({ topics: null, except: {} });
  });
  it('a page left out stays out when the copy updates, and the new pages of its topic still come', () => {
    const meta = after(saved, ['algo/bfs', false]);
    expect(choice(meta)).toEqual({ topics: null, except: { 'algo/bfs': false } });
    const pages = { 'algo/dfs': 'h2', 'econ/fx': 'h3' };
    const later = { topics: { ...manifest.topics, algo: { ...manifest.topics.algo, pages: { ...manifest.topics.algo.pages, dijkstra: ['h4', 7] as [string, number] } } } };
    expect(offlinePlan(later, { ...meta, have: { ...saved.have, pages } }).fetch).toEqual([{ topic: 'algo', pages: ['dijkstra'], whole: false }]);
  });
  it('a page kept on its own does not bring its topic along', () => {
    const meta = after(saved, ['algo', false], ['algo/dfs', true]);
    expect(choice(meta)).toEqual({ topics: ['econ'], except: { 'algo/dfs': true } });
  });
  it('page by page or in one go, the same screen means the same choice', () => {
    expect(choice(after(saved, ['algo/bfs', false], ['algo/dfs', false]))).toEqual(choice(after(saved, ['algo', false])));
    expect(choice(after(saved, ['algo', false], ['algo/bfs', true], ['algo/dfs', true]))).toEqual({ topics: null, except: {} });
  });
  it('all of it takes back what was left out', () => {
    expect(choice(after(saved, ['algo/bfs', false], ['econ', false], [null, true]))).toEqual({ topics: null, except: {} });
  });
});

it('a part of the copy counts its pages, those saved and those still due', () => {
  const old = { ...saved, have: { ...saved.have, pages: { 'algo/bfs': 'h1', 'algo/dfs': 'old' } } };
  expect(offlinePart(manifest, old, null)).toEqual({ pages: 3, have: 2, due: 2, bytes: 35 });
  expect(offlinePart(manifest, old, 'algo')).toEqual({ pages: 2, have: 2, due: 1, bytes: 30 });
  expect(offlinePart(manifest, old, 'algo/bfs')).toEqual({ pages: 1, have: 1, due: 0, bytes: 10 });
  expect(offlinePart(manifest, old, 'econ/nope').pages).toBe(0);
});
