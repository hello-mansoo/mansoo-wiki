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

/** What the site has now. */
export const offlineManifest = () => get<OfflineManifest>('manifest.json');

export async function downloadOffline(onProgress?: (done: number, total: number) => void) {
  await askToPersist();
  const manifest = await offlineManifest();
  let meta = await offlineMeta();
  const plan = offlinePlan(manifest, meta);
  const have = { topics: { ...meta.have.topics }, pages: { ...meta.have.pages } };
  plan.dropTopics.forEach((topic) => delete have.topics[topic]);
  plan.dropPages.forEach((id) => delete have.pages[id]);
  meta = { ...meta, have };
  await offlineWrite({
    remove: [...plan.dropTopics.map((t) => ['topics', t] as [OfflineStore, string]), ...plan.dropPages.map((id) => ['pages', id] as [OfflineStore, string])],
    put: [['meta', META, meta]],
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
    const got = step.pages.filter((slug) => views[slug]);
    got.forEach((slug) => (have.pages[`${step.topic}/${slug}`] = entry.pages[slug][0]));
    have.topics[step.topic] = entry.view;
    await offlineWrite({
      put: [['topics', step.topic, topic], ...got.map((slug) => ['pages', `${step.topic}/${slug}`, views[slug]] as [OfflineStore, string, unknown]), ['meta', META, meta]],
    });
    onProgress?.(index + 1, total);
  }
  meta = { ...meta, savedAt: new Date().toISOString() };
  await saveMeta(meta);
  return meta;
}

/** Which topics to keep and whether to update on its own. */
export const saveOfflineChoice = async (choice: Partial<Pick<OfflineMeta, 'topics' | 'auto'>>) => saveMeta({ ...(await offlineMeta()), ...choice });
export const clearOffline = () => offlineWrite({ clear: ['meta', 'topics', 'pages'] });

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
