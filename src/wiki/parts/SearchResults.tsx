import { useContext, useEffect, useState } from 'react';
import type { WikiSearchView } from '../model/wikiTypes';
import { useWikiLabel } from '../reader/labels';
import { searchOffline } from '../reader/wikiOffline';
import { useWikiView, type WikiLang } from '../reader/wikiView';
import { OfflineContext, WikiLink } from './WikiLink';

/** Asks the site; without a network, or when the screen runs from the copy, searches the pages saved in this browser. */
async function search(query: string, lang: WikiLang, offline: boolean): Promise<WikiSearchView> {
  if (!offline)
    try {
      const response = await fetch('/api/search', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q: query, lang }) });
      if (response.ok) return await response.json();
    } catch {
      /* no network, or an answer from something in between: the copy below */
    }
  return searchOffline(query, lang);
}

type Found = { state: 'idle' } | { state: 'loading' } | { state: 'error' } | { state: 'ready'; results: WikiSearchView['results'] };

/** Searches `wait` milliseconds after the last change of the words. While someone types, the last answer stays until the next one is there. */
export function useSearch(raw: string, { wait = 0, typing = false } = {}): Found {
  const query = raw.trim();
  const lang = useWikiView().pageLang;
  const offline = useContext(OfflineContext);
  const key = `${lang}:${query}`;
  const [found, setFound] = useState<{ key: string; view: WikiSearchView | null } | null>(null);
  useEffect(() => {
    if (!query) return;
    let alive = true;
    const timer = window.setTimeout(() => {
      search(query, lang, offline).then(
        (view) => alive && setFound({ key, view }),
        () => alive && setFound({ key, view: null }),
      );
    }, wait);
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, [key, query, lang, offline, wait]);
  if (!query) return { state: 'idle' };
  if (found?.view && (typing || found.key === key)) return { state: 'ready', results: found.view.results };
  return { state: found?.key === key ? 'error' : 'loading' };
}

function Snippet({ text }: { text: string }) {
  const parts = text.split(/(«[^»]*»)/g);
  return <p className="wiki-result__snippet">{parts.map((part, i) => (part.startsWith('«') ? <mark key={i}>{part.slice(1, -1)}</mark> : part))}</p>;
}

export function SearchResults({ results, onPick }: { results: WikiSearchView['results']; onPick?: () => void }) {
  const L = useWikiLabel();
  return (
    <ul className="wiki-results">
      {results.map((r) => (
        <li key={r.id}>
          <WikiLink href={`/${r.id}`} onClick={onPick}>
            <strong>{L(r.title, r.titleEn)}</strong>
            <span className="wiki-muted">
              {L(r.topicTitle, r.topicTitleEn)} · {L(r.titleEn, r.title)}
            </span>
            {r.snippet ? <Snippet text={r.snippet} /> : <p className="wiki-result__snippet">{r.summary}</p>}
          </WikiLink>
        </li>
      ))}
    </ul>
  );
}
