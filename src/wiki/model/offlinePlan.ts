// What a saved copy needs to catch up with the site. Pure: both sides are lists of content hashes.
export type OfflineManifest = { topics: Record<string, { view: string; bytes: number; pages: Record<string, [hash: string, bytes: number]> }> };
/** What the reader keeps. A topic kept whole gets its new pages too. */
export type OfflineChoice = {
  /** Topics kept whole. null = every topic, also those the site gets later. */
  topics: string[] | null;
  /** Pages that differ from their topic, by `topic/slug`: true = kept on its own, false = left out. */
  except: Record<string, boolean>;
  /** The reader has chosen. Until then "everything" is only where one starts. Copies saved before this was kept do not say. */
  chosen?: boolean;
};
export type OfflineMeta = OfflineChoice & {
  savedAt: string | null;
  auto: boolean;
  /** Hash of each saved topic view and page. */
  have: { topics: Record<string, string>; pages: Record<string, string> };
};
/** What a download or a removal is about: null = everything, `topic`, or one page as `topic/slug`. */
export type OfflineScope = string | null;
export type OfflinePlan = {
  newPages: number;
  changedPages: number;
  removedPages: number;
  bytes: number;
  /** Topics with something to fetch, and the page slugs each needs. */
  fetch: Array<{ topic: string; pages: string[]; whole: boolean }>;
  /** Saved topics and pages to drop: gone from the site, or no longer kept. */
  dropTopics: string[];
  dropPages: string[];
};

export const EVERYTHING: OfflineChoice = { topics: null, except: {} };
export const EMPTY_META: OfflineMeta = { ...EVERYTHING, savedAt: null, auto: true, have: { topics: {}, pages: {} } };

const topicOf = (id: string) => id.split('/')[0];
const covers = (scope: OfflineScope, id: string) => scope === null || scope === id || scope === topicOf(id);
export const isKept = (choice: OfflineChoice, id: string) => choice.except[id] ?? (!choice.topics || choice.topics.includes(topicOf(id)));

/**
 * The choice after the reader keeps or removes something. `site` lists the page ids of every topic.
 * A topic with all its pages counts as kept whole and one with none as not kept, however the reader got there.
 */
export function chooseOffline(meta: OfflineMeta, site: Record<string, string[]>, scope: OfflineScope, keep: boolean): OfflineChoice {
  // "Everything" is where a reader starts. The first single page they ask for means that page and no more. What they have
  // chosen counts from that moment on, and not only once it is here: a second download may be asked for before the first has ended.
  const before: OfflineChoice = keep && !meta.chosen && !Object.keys(meta.have.pages).length ? { topics: [], except: {} } : meta;
  const topics: string[] = [];
  const except: Record<string, boolean> = {};
  for (const [topic, ids] of Object.entries(site)) {
    const kept = new Set(ids.filter((id) => (covers(scope, id) ? keep : isKept(before, id))));
    const whole = kept.size === ids.length || (kept.size > 0 && (!before.topics || before.topics.includes(topic)));
    if (whole) topics.push(topic);
    for (const id of ids) if (kept.has(id) !== whole) except[id] = !whole;
  }
  return { topics: topics.length === Object.keys(site).length ? null : topics, except, chosen: true };
}

export function offlinePlan(manifest: OfflineManifest, meta: OfflineMeta, scope: OfflineScope = null): OfflinePlan {
  const plan: OfflinePlan = { newPages: 0, changedPages: 0, removedPages: 0, bytes: 0, fetch: [], dropTopics: [], dropPages: [] };
  const keptTopics = new Set<string>();
  for (const [topic, entry] of Object.entries(manifest.topics)) {
    const kept = Object.keys(entry.pages).filter((slug) => isKept(meta, `${topic}/${slug}`));
    if (kept.length) keptTopics.add(topic);
    const mine = kept.filter((slug) => covers(scope, `${topic}/${slug}`));
    const pages = mine.filter((slug) => meta.have.pages[`${topic}/${slug}`] !== entry.pages[slug][0]);
    if (!mine.length || (!pages.length && meta.have.topics[topic] === entry.view)) continue;
    const changed = pages.filter((slug) => meta.have.pages[`${topic}/${slug}`]).length;
    plan.changedPages += changed;
    plan.newPages += pages.length - changed;
    // One request for the whole topic when most of it is needed; page by page for a few changes.
    const whole = pages.length > 12 && pages.length > Object.keys(entry.pages).length / 2;
    plan.bytes += whole ? entry.bytes : pages.reduce((sum, slug) => sum + entry.pages[slug][1], 0);
    plan.fetch.push({ topic, pages, whole });
  }
  for (const id of Object.keys(meta.have.pages).filter((id) => covers(scope, id))) {
    const [topic, slug] = id.split('/');
    const onSite = manifest.topics[topic]?.pages[slug];
    if (onSite && isKept(meta, id)) continue;
    plan.dropPages.push(id);
    if (!onSite) plan.removedPages += 1;
  }
  if (scope === null) plan.dropTopics = Object.keys(meta.have.topics).filter((topic) => !keptTopics.has(topic));
  return plan;
}

export const planHasWork = (plan: OfflinePlan) => plan.fetch.length + plan.dropPages.length + plan.dropTopics.length > 0;

/** How much of the wiki, a topic or a page is in this browser: `due` pages are still to come, or have changed since. */
export function offlinePart(manifest: OfflineManifest, meta: OfflineMeta, scope: OfflineScope) {
  const part = { pages: 0, have: 0, due: 0, bytes: 0 };
  for (const [topic, entry] of Object.entries(manifest.topics))
    for (const [slug, [hash, bytes]] of Object.entries(entry.pages)) {
      const mine = meta.have.pages[`${topic}/${slug}`];
      if (!covers(scope, `${topic}/${slug}`)) continue;
      part.pages += 1;
      part.bytes += bytes;
      if (mine) part.have += 1;
      if (mine !== hash) part.due += 1;
    }
  return part;
}
