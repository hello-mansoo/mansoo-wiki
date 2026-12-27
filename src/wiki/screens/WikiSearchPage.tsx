'use client';
import { useSearchParams } from 'next/navigation';
import { AlpacaLost } from '@/alpaca/Alpaca';
import { Column } from '../parts/Column';
import { SearchResults, useSearch } from '../parts/SearchResults';
import { searchWordsAt } from '../reader/searchAddress';
import { useWikiWords } from '../reader/wikiWords';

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
        <SearchResults results={found.results} />
      ) : (
        <div className="wiki-empty">
          <AlpacaLost />
          <p>{w.noResults}</p>
        </div>
      )}
    </Column>
  );
}
