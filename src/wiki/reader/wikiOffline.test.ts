import { beforeEach, expect, it, vi } from 'vitest';

// The browser's database, in memory: a write waits a moment, as the real one does.
const db = vi.hoisted(() => ({ meta: new Map<string, unknown>(), topics: new Map<string, unknown>(), pages: new Map<string, unknown>() }));
vi.mock('@/offline/offlineDb', () => ({
  askToPersist: async () => undefined,
  offlineGet: async (store: keyof typeof db, key: string) => structuredClone(db[store].get(key)),
  offlineAll: async (store: keyof typeof db) => [...db[store].values()],
  offlineWrite: async (change: { put?: Array<[keyof typeof db, string, unknown]>; remove?: Array<[keyof typeof db, string]>; clear?: Array<keyof typeof db> }) => {
    change.clear?.forEach((store) => db[store].clear());
    change.remove?.forEach(([store, key]) => db[store].delete(key));
    change.put?.forEach(([store, key, value]) => db[store].set(key, structuredClone(value)));
  },
}));
vi.mock('./tree', () => ({ topics: ['a', 'b', 'c'].map((slug) => ({ slug, sections: [{ pages: ['x', 'y'].map((page) => ({ id: `${slug}/${page}` })) }] })) }));
const { clearOffline, downloadOffline, offlineManifest, offlineMeta, saveOfflineAuto, saveOfflineChoice, searchOffline } = await import('./wikiOffline');
const { offlinePlan } = await import('../model/offlinePlan');

const manifest = { topics: Object.fromEntries(['a', 'b', 'c'].map((t) => [t, { view: `${t}1`, bytes: 2, pages: { x: ['h1', 1], y: ['h2', 1] } }])) };
let asked: string[] = [];
const pageView = (id: string) => ({ page: { id, topic: id.split('/')[0], topicTitle: '', topicTitleEn: '', title: id.replace('/', ''), titleEn: '', summary: '', tags: [], body: '' }, en: null });
beforeEach(() => {
  asked = [];
  Object.values(db).forEach((store) => store.clear());
  vi.stubGlobal('fetch', async (path: string) => {
    asked.push(path.replace('/data/', ''));
    return { ok: true, json: async () => (path.endsWith('manifest.json') ? manifest : path.includes('/pages/') ? pageView(path.slice('/data/pages/'.length, -'.json'.length)) : { path }) };
  });
});
const saved = () => [...db.pages.keys()].sort();
/** Every page the bookkeeping calls saved is really there. */
const claimedButMissing = async () => Object.keys((await offlineMeta()).have.pages).filter((id) => !db.pages.has(id));

it('keeps a choice made while a download runs', async () => {
  await downloadOffline((done) => {
    if (done !== 1) return;
    void saveOfflineAuto(false);
    void saveOfflineChoice('b', false);
    void saveOfflineChoice('c/x', false);
  });
  expect(await offlineMeta()).toMatchObject({ auto: false, topics: ['a', 'c'], except: { 'c/x': false } });
  expect(saved()).toEqual(['a/x', 'a/y', 'c/y']);
  expect(await claimedButMissing()).toEqual([]);
});

it('one page is downloaded and removed on its own', async () => {
  await saveOfflineChoice('b/x', true);
  await downloadOffline(undefined, 'b/x');
  expect(asked).toEqual(['manifest.json', 'topics/b.json', 'pages/b/x.json']);
  expect([saved(), [...db.topics.keys()]]).toEqual([['b/x'], ['b']]);
  await saveOfflineChoice('b/x', false);
  expect([db.pages.size, db.topics.size, (await offlineMeta()).have]).toEqual([0, 0, { topics: {}, pages: {} }]);
});

it('a removed page is not downloaded again by an update, only by asking for it', async () => {
  await downloadOffline();
  await saveOfflineChoice('a/x', false);
  await downloadOffline();
  expect(saved()).not.toContain('a/x');
  await saveOfflineChoice(null, true);
  await downloadOffline();
  expect(saved()).toHaveLength(6);
});

it('a removed page is no longer found', async () => {
  await downloadOffline();
  expect((await searchOffline('ax', 'ko')).results).toHaveLength(1);
  await saveOfflineChoice('a/x', false);
  expect((await searchOffline('ax', 'ko')).results).toHaveLength(0);
});

it('reads a copy saved before single pages could be chosen', async () => {
  await downloadOffline();
  const old: Record<string, unknown> = { ...(await offlineMeta()), topics: ['a', 'b'] };
  delete old.except;
  db.meta.set('copy', old);
  expect(offlinePlan(await offlineManifest(), await offlineMeta())).toMatchObject({ fetch: [], dropTopics: ['c'], dropPages: ['c/x', 'c/y'] });
});

it('removing everything ends a first download that is still running', async () => {
  await downloadOffline((done) => done === 1 && void clearOffline());
  expect([db.meta.size, db.topics.size, db.pages.size]).toEqual([0, 0, 0]);
});

it('a copy removed while it updates stays removed', async () => {
  await downloadOffline();
  Object.values(manifest.topics).forEach((topic) => (topic.pages.x[0] = 'h3'));
  await downloadOffline((done) => done === 1 && void clearOffline());
  expect((await offlineMeta()).savedAt).toBeNull();
  expect([db.meta.size, db.topics.size, db.pages.size]).toEqual([0, 0, 0]);
});

it('two downloads at once claim only what is there', async () => {
  await Promise.all([downloadOffline(), downloadOffline()]);
  expect(await claimedButMissing()).toEqual([]);
  expect(offlinePlan(await offlineManifest(), await offlineMeta())).toMatchObject({ fetch: [], dropPages: [], dropTopics: [] });
});
