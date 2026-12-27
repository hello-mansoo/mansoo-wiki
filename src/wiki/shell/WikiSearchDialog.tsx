import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { SearchResults, useSearch } from '../parts/SearchResults';
import { useWikiNavigate } from '../parts/WikiLink';
import { searchAddress } from '../reader/searchAddress';
import { useWikiWords } from '../reader/wikiWords';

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
          <SearchResults results={found.results} onPick={onClose} />
        ) : (
          <p className="wiki-muted">{w.noResults}</p>
        )}
      </div>
    </dialog>
  );
}
