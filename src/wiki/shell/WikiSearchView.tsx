'use client';
import { useSearchParams } from 'next/navigation';
import { useContext, useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { AlpacaLost } from '@/alpaca/Alpaca';
import { searchAddress, searchWordsAt } from '../reader/searchAddress';
import { searchOffline } from '../reader/wikiOffline';
import { OfflineContext, useWikiNavigate, WikiLink } from '../parts/WikiLink';
import { Column, useWikiLabel } from './WikiShell';
import type { WikiSearchView } from '../model/wikiTypes';
import { useWikiView, type WikiLang } from '../reader/wikiView';
import { useWikiWords } from '../reader/wikiWords';

/** Asks the site; without a network, or when the screen runs from the copy, searches the pages saved in this browser. */
async function search(query: string, lang: WikiLang, offline: boolean): Promise<WikiSearchView> {
  if (!offline)
    try {
      const response = await fetch('/api/search', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q: query, lang }) });
      if (response.ok) return response.json();
    } catch {
      /* no network: the copy below */
    }
  return searchOffline(query, lang);
}

type Found = { state: 'idle' } | { state: 'loading' } | { state: 'error' } | { state: 'ready'; results: WikiSearchView['results'] };

function useSearch(raw: string, wait: number): Found {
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
  // While the next words load, the last answer stays on screen.
  if (found?.view) return { state: 'ready', results: found.view.results };
  return { state: found?.key === key ? 'error' : 'loading' };
}

function Snippet({ text }: { text: string }) {
  const parts = text.split(/(«[^»]*»)/g);
  return <p className="wiki-result__snippet">{parts.map((part, i) => (part.startsWith('«') ? <mark key={i}>{part.slice(1, -1)}</mark> : part))}</p>;
}

function Results({ results, onPick }: { results: WikiSearchView['results']; onPick?: () => void }) {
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

/** The page before the browser says which words were searched for. */
export function WikiSearchWaiting() {
  return (
    <Column>
      <SearchHead q="" />
    </Column>
  );
}

function SearchHead({ q }: { q: string }) {
  const w = useWikiWords();
  return (
    <header className="wiki-hero">
      <h1>{w.searchHeading}</h1>
      <p className="wiki-summary">{q ? `“${q}”` : '\u00a0'}</p>
    </header>
  );
}

export function WikiSearchPage() {
  const w = useWikiWords();
  const q = searchWordsAt(useSearchParams().get('s'));
  const found = useSearch(q, 0);
  return (
    <Column>
      <SearchHead q={q} />
      {found.state === 'idle' ? (
        <p className="wiki-muted">{w.typeQuery}</p>
      ) : found.state === 'loading' ? (
        <p className="wiki-muted">{w.searching}</p>
      ) : found.state === 'error' ? (
        <p className="wiki-error">{w.searchFailed}</p>
      ) : found.results.length ? (
        <Results results={found.results} />
      ) : (
        <div className="wiki-empty">
          <AlpacaLost />
          <p>{w.noResults}</p>
        </div>
      )}
    </Column>
  );
}

export function WikiSearchDialog({ onClose }: { onClose: () => void }) {
  const w = useWikiWords();
  const navigate = useWikiNavigate();
  const ref = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState('');
  const found = useSearch(q, 180);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      className="wiki-search"
      aria-label={w.searchDialog}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <form
        className="wiki-search__bar"
        onSubmit={(e) => {
          e.preventDefault();
          if (!q.trim()) return;
          onClose();
          navigate(searchAddress(q.trim()));
        }}
      >
        <Search size={18} aria-hidden="true" />
        <input autoFocus type="search" value={q} maxLength={100} onChange={(e) => setQ(e.target.value)} placeholder={w.searchPlaceholder} aria-label={w.query} />
        <button type="button" onClick={onClose} aria-label={w.closeSearch}>
          <X size={18} />
        </button>
      </form>
      <div className="wiki-search__results" aria-busy={found.state === 'loading'}>
        {found.state === 'idle' ? (
          <p className="wiki-muted">{w.searchExamples}</p>
        ) : found.state === 'loading' ? (
          <p className="wiki-muted">{w.searching}</p>
        ) : found.state === 'error' ? (
          <p className="wiki-error">{w.searchFailed}</p>
        ) : found.results.length ? (
          <Results results={found.results} onPick={onClose} />
        ) : (
          <p className="wiki-muted">{w.noResults}</p>
        )}
      </div>
    </dialog>
  );
}
