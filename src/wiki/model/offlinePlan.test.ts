import { describe, expect, it } from 'vitest';
import { EMPTY_META, offlinePlan, planHasWork, type OfflineManifest } from './offlinePlan';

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
});
