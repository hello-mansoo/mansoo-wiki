// The offline copy: download once, then only what changed (offlinePlan.ts). The files are the ones the site is built
// from, under /data; each step and its bookkeeping are written together.
import { askToPersist, offlineAll, offlineGet, offlineWrite, type OfflineStore } from '@/offline/offlineDb';
import { EMPTY_META, offlinePlan, planHasWork, type OfflineManifest, type OfflineMeta } from '../model/offlinePlan';
import { searchDoc, searchWiki, type WikiSearchDoc } from '../model/wikiSearch';
import type { WikiPageView, WikiSearchView, WikiTopicView } from '../model/wikiTypes';
import type { WikiLang } from '../sketch';

const META = 'copy';
const AUTO_LIMIT = 20 * 1024 * 1024;

async function get<T>(path: string): Promise<T> {
  const response = await fetch(`/data/${path}`, { cache: 'no-cache' });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

export const offlineMeta = async (): Promise<OfflineMeta> => (await offlineGet<OfflineMeta>('meta', META)) ?? EMPTY_META;
const saveMeta = (meta: OfflineMeta) => offlineWrite({ put: [['meta', META, meta]] });
/** One change of the bookkeeping at a time, so each starts from what the one before it left. */
let last: Promise<unknown> = Promise.resolve();
function inTurn<T>(change: () => Promise<T>) {
  const mine = last.then(change);
  last = mine.catch(() => undefined);
  return mine;
}

/** What the site has now. */
export const offlineManifest = () => get<OfflineManifest>('manifest.json');

export async function downloadOffline(onProgress?: (done: number, total: number) => void) {
  await askToPersist();
  const manifest = await offlineManifest();
  const before = await offlineMeta();
  const plan = offlinePlan(manifest, before);
  // The reader may change a choice, remove the copy or start a second download meanwhile, so every write starts from the
  // bookkeeping as it is by then and adds only what this step saved. A copy removed meanwhile stays removed.
  const record = (change: (meta: OfflineMeta) => void, files: Parameters<typeof offlineWrite>[0] = {}) =>
    inTurn(async () => {
      const meta = structuredClone(await offlineMeta());
      if (before.savedAt && !meta.savedAt) return false;
      change(meta);
      await offlineWrite({ ...files, put: [...(files.put ?? []), ['meta', META, meta]] });
      return true;
    });
  await record(
    ({ have }) => {
      plan.dropTopics.forEach((topic) => delete have.topics[topic]);
      plan.dropPages.forEach((id) => delete have.pages[id]);
    },
    { remove: [...plan.dropTopics.map((t) => ['topics', t] as [OfflineStore, string]), ...plan.dropPages.map((id) => ['pages', id] as [OfflineStore, string])] },
  );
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
    const got = step.pages.filter((slug) => views[slug]);
    const kept = await record(
      ({ have }) => {
        got.forEach((slug) => (have.pages[`${step.topic}/${slug}`] = entry.pages[slug][0]));
        have.topics[step.topic] = entry.view;
      },
      { put: [['topics', step.topic, topic], ...got.map((slug) => ['pages', `${step.topic}/${slug}`, views[slug]] as [OfflineStore, string, unknown])] },
    );
    if (!kept) return;
    onProgress?.(index + 1, total);
  }
  await record((meta) => void (meta.savedAt = new Date().toISOString()));
}

/** Which topics to keep and whether to update on its own. */
export const saveOfflineChoice = (choice: Partial<Pick<OfflineMeta, 'topics' | 'auto'>>) => inTurn(async () => saveMeta({ ...(await offlineMeta()), ...choice }));
export const clearOffline = () => inTurn(() => offlineWrite({ clear: ['meta', 'topics', 'pages'] }));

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

let docs: { savedAt: string | null; list: WikiSearchDoc[] } | null = null;
export async function searchOffline(query: string, lang: WikiLang): Promise<WikiSearchView> {
  const { savedAt } = await offlineMeta();
  if (!savedAt) throw new Error('no copy');
  if (docs?.savedAt !== savedAt) docs = { savedAt, list: (await offlineAll<WikiPageView>('pages')).map(searchDoc) };
  return searchWiki(docs.list, query, lang);
}
