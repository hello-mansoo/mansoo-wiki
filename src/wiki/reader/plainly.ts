import { useEffect, useSyncExternalStore } from 'react';
import { wikiMarkdownPath } from '../model/wikiMarkdown';
import { routeOf, useAddress } from './address';
import { findPage, findTopic } from './tree';
import { useWikiView } from './wikiView';

// The same page as plain Markdown, in the place of the page. Which one is shown stands in the entry of the browser's history: back
// leads to the page again. The address stays that of the page, so whoever is sent it gets the page.
const KEY = 'plain';
const texts = new Map<string, string>();
const loading = new Map<string, Promise<void>>();
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((listener) => listener());
const wanted = (): string => window.history.state?.[KEY] ?? '';
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  window.addEventListener('popstate', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('popstate', listener);
  };
};

function load(href: string): Promise<void> {
  const fetched = async () => {
    const answer = await fetch(href);
    if (!answer.ok) throw new Error(`${href}: ${answer.status}`);
    texts.set(href, await answer.text());
  };
  if (!texts.has(href) && !loading.has(href)) loading.set(href, fetched().finally(() => loading.delete(href)));
  return loading.get(href) ?? Promise.resolve();
}

/** Where the page, the topic or the list of topics on the screen stands as plain Markdown, in the language one reads in. Other screens have none. */
export function usePlainAddress(): string | null {
  const pathname = useAddress(), { pageLang } = useWikiView();
  if (pathname === '/') return '/llms.txt';
  const { topic, slug } = routeOf(pathname), id = slug ? `${topic}/${slug}` : topic;
  return id && (slug ? findPage(id) : findTopic(id)) ? wikiMarkdownPath(id, pageLang) : null;
}

/** The text at `href` while the page is shown that way, and nothing before it is here. */
export function usePlain(href: string | null): string {
  const text = useSyncExternalStore(subscribe, () => (href && wanted() === href ? (texts.get(href) ?? '') : ''), () => '');
  // Reloaded, or gone back to from another site.
  useEffect(() => {
    if (href && wanted() === href) void load(href).then(tell, () => undefined);
  }, [href]);
  return text;
}

/** Shows it once it is here. Fails when it cannot be had. */
export async function showPlain(href: string) {
  const at = window.location.pathname;
  await load(href);
  // The reader may have gone elsewhere meanwhile.
  if (window.location.pathname !== at || wanted() === href) return;
  window.history.pushState({ [KEY]: href }, '', at);
  tell();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

export const closePlain = () => void (wanted() && window.history.back());
