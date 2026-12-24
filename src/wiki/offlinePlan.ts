// What a saved copy needs to catch up with the site. Pure: both sides are lists of content hashes.
export type OfflineManifest = { topics: Record<string, { view: string; bytes: number; pages: Record<string, [hash: string, bytes: number]> }> };
export type OfflineMeta = {
  savedAt: string | null;
  /** null = every topic; otherwise only these are kept. */
  topics: string[] | null;
  auto: boolean;
  /** Hash of each saved topic view and page. */
  have: { topics: Record<string, string>; pages: Record<string, string> };
};
export type OfflinePlan = {
  newPages: number;
  changedPages: number;
  removedPages: number;
  bytes: number;
  /** Topics with something to fetch, and the page slugs each needs. */
  fetch: Array<{ topic: string; pages: string[]; whole: boolean }>;
  /** Saved topics and pages to drop: gone from the site, or in a topic no longer kept. */
  dropTopics: string[];
  dropPages: string[];
};

export const EMPTY_META: OfflineMeta = { savedAt: null, topics: null, auto: true, have: { topics: {}, pages: {} } };

export function offlinePlan(manifest: OfflineManifest, meta: OfflineMeta): OfflinePlan {
  const plan: OfflinePlan = { newPages: 0, changedPages: 0, removedPages: 0, bytes: 0, fetch: [], dropTopics: [], dropPages: [] };
  const wanted = new Set<string>();
  for (const [topic, entry] of Object.entries(manifest.topics)) {
    if (meta.topics && !meta.topics.includes(topic)) continue;
    const pages: string[] = [];
    let bytes = 0;
    for (const [slug, [hash, size]] of Object.entries(entry.pages)) {
      const id = `${topic}/${slug}`;
      wanted.add(id);
      const have = meta.have.pages[id];
      if (have === hash) continue;
      if (have) plan.changedPages += 1;
      else plan.newPages += 1;
      pages.push(slug);
      bytes += size;
    }
    if (!pages.length && meta.have.topics[topic] === entry.view) continue;
    // One request for the whole topic when most of it is needed; page by page for a few changes.
    const whole = pages.length > 12 && pages.length > Object.keys(entry.pages).length / 2;
    plan.bytes += whole ? entry.bytes : bytes;
    plan.fetch.push({ topic, pages, whole });
  }
  for (const id of Object.keys(meta.have.pages))
    if (!wanted.has(id)) {
      plan.dropPages.push(id);
      const [topic, slug] = id.split('/');
      if (!manifest.topics[topic]?.pages[slug]) plan.removedPages += 1;
    }
  for (const topic of Object.keys(meta.have.topics)) if (!manifest.topics[topic] || (meta.topics && !meta.topics.includes(topic))) plan.dropTopics.push(topic);
  return plan;
}

export const planHasWork = (plan: OfflinePlan) => plan.fetch.length + plan.dropPages.length + plan.dropTopics.length > 0;
