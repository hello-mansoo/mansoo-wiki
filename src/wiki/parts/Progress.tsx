import { useWikiWords } from '../reader/wikiWords';

/** Understood pages of a set, as a thin bar and "3/10". */
export function Progress({ done, total }: { done: number; total: number }) {
  const w = useWikiWords();
  return (
    <span className="wiki-progress" role="img" aria-label={w.progress(done, total)} title={w.progress(done, total)}>
      <span className="wiki-progress__bar" aria-hidden="true">
        <span style={{ width: `${total ? Math.round((done / total) * 100) : 0}%` }} />
      </span>
      <span className="wiki-progress__text" aria-hidden="true" style={{ minWidth: `${2 * String(total).length + 0.6}ch` }}>
        {done}/{total}
      </span>
    </span>
  );
}
