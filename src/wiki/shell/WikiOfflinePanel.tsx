import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CloudDownload, X } from 'lucide-react';
import { storageEstimate } from '@/offline/offlineDb';
import { EMPTY_META, offlinePlan, planHasWork, type OfflineManifest, type OfflineMeta } from '../model/offlinePlan';
import { topics } from '../reader/tree';
import { clearOffline, downloadOffline, offlineManifest, offlineMeta, saveOfflineChoice } from '../reader/wikiOffline';
import { useWikiLabel } from '../reader/labels';
import { useWikiWords } from '../reader/wikiWords';

function size(n: number) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}
const two = (n: number) => String(n).padStart(2, '0');
function when(iso: string) {
  const d = new Date(iso);
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())}`;
}

/** The offline copy: what is in this browser, what is new on the site, topics to keep, storage used. */
export function WikiOfflinePanel({ onClose }: { onClose: () => void }) {
  const O = useWikiWords().offlinePanel;
  const L = useWikiLabel();
  const ref = useRef<HTMLDialogElement>(null);
  const [meta, setMeta] = useState<OfflineMeta>(EMPTY_META);
  const [manifest, setManifest] = useState<OfflineManifest | null>(null);
  const plan = useMemo(() => (manifest ? offlinePlan(manifest, meta) : null), [manifest, meta]);
  const [storage, setStorage] = useState<{ usage: number; quota: number } | null>(null);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setMeta(await offlineMeta());
      setStorage(await storageEstimate());
      setManifest(await offlineManifest());
    } catch (e) {
      setManifest(null);
      setError(navigator.onLine === false ? O.offlineNow : O.checkFailed((e as Error).message));
    }
  }, [O]);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  useEffect(() => {
    // Reads the copy and asks the site what is new; the answers arrive later.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refresh();
  }, [refresh]);

  const download = async () => {
    setError(null);
    setProgress({ done: 0, total: 1 });
    let stopped: string | null = null;
    try {
      await downloadOffline((done, total) => setProgress({ done, total }));
    } catch (e) {
      stopped = O.stopped((e as Error).message);
    }
    setProgress(null);
    await refresh();
    if (stopped) setError(stopped);
  };
  // Shown at once; the plan above follows from it, and the save lands right after.
  const choose = (choice: Partial<Pick<OfflineMeta, 'topics' | 'auto'>>) => {
    setMeta((now) => ({ ...now, ...choice }));
    saveOfflineChoice(choice).catch((e: Error) => setError(O.stopped(e.message)));
  };
  const toggleTopic = (slug: string) => {
    const all = topics.map((t) => t.slug);
    const current = meta.topics ?? all;
    const next = current.includes(slug) ? current.filter((s) => s !== slug) : [...current, slug];
    choose({ topics: next.length === all.length ? null : next });
  };

  return (
    <dialog
      ref={ref}
      className="wiki-offline"
      aria-labelledby="wiki-offline-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <header className="wiki-offline__head">
        <h2 id="wiki-offline-title">
          <CloudDownload size={18} aria-hidden="true" /> {O.title}
        </h2>
        <button type="button" onClick={onClose} aria-label={O.close}>
          <X size={18} />
        </button>
      </header>
      <p className="wiki-muted">{O.lastSaved(meta.savedAt ? when(meta.savedAt) : O.never)}</p>
      {plan && planHasWork(plan) ? (
        <div className="wiki-offline__new">
          <span>
            <strong>{meta.savedAt ? O.newContent : O.firstTime}</strong>
            <br />
            <span className="wiki-muted">{O.counts(plan.newPages, plan.changedPages, plan.removedPages, size(plan.bytes))}</span>
          </span>
          <button type="button" className="primary" onClick={download} disabled={progress !== null}>
            {O.get}
          </button>
        </div>
      ) : plan ? (
        <p className="wiki-offline__ok">{O.upToDate}</p>
      ) : null}
      {progress ? (
        <div className="wiki-offline__progress" role="progressbar" aria-label={O.title} aria-valuemin={0} aria-valuemax={progress.total} aria-valuenow={progress.done}>
          <span style={{ width: `${Math.round((progress.done / progress.total) * 100)}%` }} />
        </div>
      ) : null}
      {error ? <p className="wiki-error">{error}</p> : null}
      <fieldset className="wiki-offline__topics" disabled={progress !== null}>
        <legend>{O.topics}</legend>
        {topics.map((t) => (
          <label key={t.slug}>
            <input type="checkbox" checked={!meta.topics || meta.topics.includes(t.slug)} onChange={() => toggleTopic(t.slug)} />
            {L(t.title, t.titleEn)}
          </label>
        ))}
      </fieldset>
      <label className="wiki-offline__auto">
        <input type="checkbox" checked={meta.auto} onChange={(e) => choose({ auto: e.target.checked })} />
        {O.auto}
      </label>
      {storage ? <p className="wiki-muted">{O.storage(size(storage.usage), storage.quota ? size(storage.quota) : null)}</p> : null}
      <p className="wiki-muted">{O.readOnly}</p>
      <button type="button" className="wiki-offline__clear" onClick={() => void clearOffline().then(refresh)} disabled={!meta.savedAt || progress !== null}>
        {O.remove}
      </button>
    </dialog>
  );
}
