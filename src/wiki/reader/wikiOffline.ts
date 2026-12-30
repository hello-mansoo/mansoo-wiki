// The offline copy: download once, then only what changed (offlinePlan.ts). The files are the ones the site is built
// from, under /data; each step and its bookkeeping are written together.
import { askToPersist, offlineAll, offlineGet, offlineWrite, type OfflineStore } from '@/offline/offlineDb';
import { chooseOffline, EMPTY_META, isKept, offlinePlan, planHasWork, type OfflineManifest, type OfflineMeta, type OfflineScope } from '../model/offlinePlan';
import { searchDoc, searchWiki, type WikiSearchDoc } from '../model/wikiSearch';
import type { WikiPageView, WikiSearchView, WikiTopicView } from '../model/wikiTypes';
import type { WikiLang } from '../sketch';
import { topics } from './tree';

const META = 'copy';
const AUTO_LIMIT = 20 * 1024 * 1024;

async function get<T>(path: string): Promise<T> {
  const response = await fetch(`/data/${path}`, { cache: 'no-cache' });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

type Change = Parameters<typeof offlineWrite>[0];

// A copy saved before single pages could be chosen has no `except`.
export const offlineMeta = async (): Promise<OfflineMeta> => ({ ...EMPTY_META, ...(await offlineGet<OfflineMeta>('meta', META)) });
const save = (meta: OfflineMeta, files: Change = {}) => offlineWrite({ ...files, put: [...(files.put ?? []), ['meta', META, meta]] });
/** One change of the bookkeeping at a time, so each starts from what the one before it left. */
let last: Promise<unknown> = Promise.resolve();
function inTurn<T>(change: () => Promise<T>) {
  const mine = last.then(change);
  last = mine.catch(() => undefined);
  return mine;
}

/** What the site has now. */
export const offlineManifest = () => get<OfflineManifest>('manifest.json');

/** Goes up when the reader removes the whole copy, which also ends a first download that is still running. */
let removals = 0;

export async function downloadOffline(onProgress?: (done: number, total: number) => void, scope: OfflineScope = null) {
  const started = removals;
  await askToPersist();
  const manifest = await offlineManifest();
  const before = await offlineMeta();
  const plan = offlinePlan(manifest, before, scope);
  // The reader may change a choice, remove a page or the copy, or start a second download meanwhile, so every write starts
  // from the bookkeeping as it is by then and adds only what this step saved. What was removed meanwhile stays removed.
  const record = (change: (meta: OfflineMeta) => Change) =>
    inTurn(async () => {
      const meta = structuredClone(await offlineMeta());
      if (removals !== started || (before.savedAt && !meta.savedAt)) return false;
      await save(meta, change(meta));
      return true;
    });
  await record(({ have }) => {
    plan.dropTopics.forEach((topic) => delete have.topics[topic]);
    plan.dropPages.forEach((id) => delete have.pages[id]);
    return { remove: [...plan.dropTopics.map((t) => ['topics', t] as [OfflineStore, string]), ...plan.dropPages.map((id) => ['pages', id] as [OfflineStore, string])] };
  });
  const total = plan.fetch.length;
  for (const [index, step] of plan.fetch.entries()) {
    const entry = manifest.topics[step.topic];
    let views: Record<string, WikiPageView> = {};
    let topic: WikiTopicView;
    if (step.whole) ({ topic, pages: views } = await get<{ topic: WikiTopicView; pages: Record<string, WikiPageView> }>(`bundles/${step.topic}.json`));
    else {
      topic = await get<WikiTopicView>(`topics/${step.topic}.json`);
      for (let i = 0; i < step.pages.length; i += 6)
        await Promise.all(step.pages.slice(i, i + 6).map(async (slug) => void (views[slug] = await get<WikiPageView>(`pages/${step.topic}/${slug}.json`))));
    }
    const kept = await record((meta) => {
      const got = step.pages.filter((slug) => views[slug] && isKept(meta, `${step.topic}/${slug}`));
      if (!got.length && step.pages.length) return {};
      got.forEach((slug) => (meta.have.pages[`${step.topic}/${slug}`] = entry.pages[slug][0]));
      meta.have.topics[step.topic] = entry.view;
      return { put: [['topics', step.topic, topic], ...got.map((slug) => ['pages', `${step.topic}/${slug}`, views[slug]] as [OfflineStore, string, unknown])] };
    });
    if (!kept) return;
    onProgress?.(index + 1, total);
  }
  await record((meta) => {
    meta.savedAt = new Date().toISOString();
    return {};
  });
}

const site = Object.fromEntries(topics.map((t) => [t.slug, t.sections.flatMap((s) => s.pages.map((page) => page.id))]));

/** Keep or remove a topic, a page or everything. What is removed leaves this browser at once; what is kept waits for `downloadOffline`. */
export const saveOfflineChoice = (scope: OfflineScope, keep: boolean) =>
  inTurn(async () => {
    const before = await offlineMeta();
    const meta = structuredClone({ ...before, ...chooseOffline(before, site, scope, keep) });
    const pages = Object.keys(meta.have.pages).filter((id) => !isKept(meta, id));
    pages.forEach((id) => delete meta.have.pages[id]);
    const left = new Set(Object.keys(meta.have.pages).map((id) => id.split('/')[0]));
    const views = Object.keys(meta.have.topics).filter((topic) => !left.has(topic));
    views.forEach((topic) => delete meta.have.topics[topic]);
    await save(meta, { remove: [...pages.map((id) => ['pages', id] as [OfflineStore, string]), ...views.map((topic) => ['topics', topic] as [OfflineStore, string])] });
  });
/** Whether the copy updates on its own. */
export const saveOfflineAuto = (auto: boolean) => inTurn(async () => save({ ...(await offlineMeta()), auto }));
export const clearOffline = () => {
  removals += 1;
  return inTurn(() => offlineWrite({ clear: ['meta', 'topics', 'pages'] }));
};

/** On opening the wiki: a copy set to update itself does so when the change is small. True when the reader should be asked. */
export async function autoUpdateOffline() {
  if (navigator.onLine === false) return false;
  const meta = await offlineMeta();
  if (!meta.savedAt || !meta.auto) return false;
  const plan = offlinePlan(await offlineManifest(), meta);
  if (!planHasWork(plan)) return false;
  if (plan.bytes > AUTO_LIMIT) return true;
  await downloadOffline();
  return false;
}

export const offlinePage = (id: string) => offlineGet<WikiPageView>('pages', id);
export const offlineTopic = (slug: string) => offlineGet<WikiTopicView>('topics', slug);

let docs: { of: string; list: WikiSearchDoc[] } | null = null;
export async function searchOffline(query: string, lang: WikiLang): Promise<WikiSearchView> {
  const { savedAt, have } = await offlineMeta();
  if (!savedAt) throw new Error('no copy');
  const of = `${savedAt} ${Object.keys(have.pages).length}`;
  if (docs?.of !== of) docs = { of, list: (await offlineAll<WikiPageView>('pages')).map(searchDoc) };
  return searchWiki(docs.list, query, lang);
}
