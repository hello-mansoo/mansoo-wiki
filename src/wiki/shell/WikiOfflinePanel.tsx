import { useCallback, useEffect, useMemo, useState } from 'react';
import { CloudDownload, LoaderCircle, X } from 'lucide-react';
import { storageEstimate } from '@/offline/offlineDb';
import { Dialog } from '@/ui/Dialog';
import { EMPTY_META, EVERYTHING, offlinePlan, planHasWork, type OfflineManifest, type OfflineMeta, type OfflineScope } from '../model/offlinePlan';
import { totalPages } from '../reader/tree';
import { clearOffline, downloadOffline, offlineManifest, offlineMeta, saveOfflineAuto, saveOfflineChoice } from '../reader/wikiOffline';
import { minuteOf } from '../reader/dates';
import { useWikiWords } from '../reader/wikiWords';
import { WikiOfflineList } from './WikiOfflineList';
import { sizeOf } from './sizeOf';

/** What the buttons of the whole copy are busy with; a topic or a page is busy under its own id. */
const ALL = '*';
const UPDATE = '+';

/** The offline copy: what is in this browser and what is new on the site, to keep or remove as a whole, by topic or page by page. */
export function WikiOfflinePanel({ onClose }: { onClose: () => void }) {
  const O = useWikiWords().offlinePanel;
  const [meta, setMeta] = useState<OfflineMeta>(EMPTY_META);
  const [manifest, setManifest] = useState<OfflineManifest | null>(null);
  const [checking, setChecking] = useState(true);
  const [storage, setStorage] = useState<{ usage: number; quota: number } | null>(null);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [busy, setBusy] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const plan = useMemo(() => (manifest ? offlinePlan(manifest, meta) : null), [manifest, meta]);
  const all = useMemo(() => (manifest ? offlinePlan(manifest, { ...meta, ...EVERYTHING }) : null), [manifest, meta]);
  const saved = Object.keys(meta.have.pages).length;

  const readCopy = useCallback(async () => {
    setMeta(await offlineMeta());
    setStorage(await storageEstimate());
  }, []);
  const refresh = useCallback(async () => {
    try {
      await readCopy();
      setManifest(await offlineManifest());
    } catch (e) {
      setManifest(null);
      setError(navigator.onLine === false ? O.offlineNow : O.checkFailed((e as Error).message));
    }
    setChecking(false);
  }, [O, readCopy]);
  useEffect(() => {
    // Reads the copy and asks the site what is new; the answers arrive later.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refresh();
  }, [refresh]);

  /** Several can run side by side: every write starts from the copy as it is by then. */
  const run = async (name: string, work: () => Promise<unknown>, after: () => Promise<void>) => {
    if (busy.includes(name)) return;
    setError(null);
    setBusy((now) => [...now, name]);
    let stopped: string | null = null;
    try {
      await work();
    } catch (e) {
      stopped = O.stopped((e as Error).message);
    }
    await after().catch(() => undefined);
    setBusy((now) => now.filter((other) => other !== name));
    if (stopped) setError(stopped);
  };
  const download = (name: string, scope: OfflineScope) =>
    run(
      name,
      async () => {
        if (name !== UPDATE) await saveOfflineChoice(scope, true);
        await downloadOffline(scope === null ? (done, total) => setProgress({ done, total }) : undefined, scope).finally(() => scope === null && setProgress(null));
      },
      refresh,
    );
  const remove = (name: string, scope: OfflineScope) => run(name, () => (scope === null ? clearOffline() : saveOfflineChoice(scope, false)), readCopy);
  const setAuto = (auto: boolean) => {
    setMeta((now) => ({ ...now, auto }));
    saveOfflineAuto(auto).catch((e: Error) => setError(O.stopped(e.message)));
  };

  const whole = busy.includes(ALL) || busy.includes(UPDATE);
  const rest = all ? all.newPages : 0;
  // Something to bring up to date without also taking the pages the reader left out.
  const update = saved > 0 && plan !== null && planHasWork(plan) && (rest > plan.newPages || !plan.fetch.length);
  const state = checking
    ? { title: O.checking, detail: '' }
    : !plan || !all
      ? { title: O.notChecked, detail: '' }
      : !saved
        ? { title: O.nothingYet, detail: O.rest(rest, sizeOf(all.bytes)) }
        : plan.fetch.length
          ? { title: O.newContent, detail: O.counts(plan.newPages, plan.changedPages, plan.removedPages, sizeOf(plan.bytes)) }
          : planHasWork(plan)
            ? { title: O.leftOver, detail: O.leftOverPages(plan.dropPages.length) }
            : { title: rest ? O.upToDate : O.allSaved, detail: rest ? O.rest(rest, sizeOf(all.bytes)) : '' };

  return (
    <Dialog className="wiki-offline" aria-labelledby="wiki-offline-title" onClose={onClose}>
      <header className="wiki-offline__head">
        <h2 id="wiki-offline-title">
          <CloudDownload size={18} aria-hidden="true" /> {O.title}
        </h2>
        <button type="button" onClick={onClose} aria-label={O.close}>
          <X size={18} />
        </button>
        <p>
          <strong>{O.saved(saved, totalPages)}</strong> <span className="wiki-muted">{O.lastSaved(meta.savedAt ? minuteOf(new Date(meta.savedAt)) : O.never)}</span>
        </p>
        {/* Always here, so the page does not jump when a download starts. */}
        <div className="wiki-offline__progress" data-running={whole} role="progressbar" aria-label={O.title} aria-hidden={!whole} aria-valuemin={0} aria-valuemax={progress?.total ?? 1} aria-valuenow={progress?.done ?? 0}>
          <span style={{ width: `${progress ? Math.round((progress.done / Math.max(1, progress.total)) * 100) : 0}%` }} />
        </div>
        {error ? <p className="wiki-error" role="alert">{error}</p> : null}
      </header>

      <section className="wiki-offline__all">
        <p aria-live="polite">
          <strong>{state.title}</strong>
          <span className="wiki-muted">{state.detail}</span>
        </p>
        <div>
          {update ? (
            <button type="button" onClick={() => void download(UPDATE, null)} disabled={whole}>
              {plan.fetch.length ? O.getNew : O.tidy}
            </button>
          ) : null}
          <button type="button" className="primary" onClick={() => void download(ALL, null)} disabled={whole || !all || !planHasWork(all)}>
            {busy.includes(ALL) ? <LoaderCircle size={16} aria-hidden="true" className="wiki-spin" /> : null}
            {O.getAll}
          </button>
          <button type="button" className="danger" onClick={() => void remove('-', null)} disabled={!saved}>
            {O.removeAll}
          </button>
        </div>
      </section>

      <WikiOfflineList meta={meta} manifest={manifest} busy={busy} onDownload={(scope) => void download(scope, scope)} onRemove={(scope) => void remove(scope, scope)} />

      <label className="wiki-offline__auto">
        <input type="checkbox" checked={meta.auto} onChange={(e) => setAuto(e.target.checked)} />
        {O.auto}
      </label>
      {storage ? <p className="wiki-muted">{O.storage(sizeOf(storage.usage), storage.quota ? sizeOf(storage.quota) : null)}</p> : null}
      <p className="wiki-muted">{O.readOnly}</p>
    </Dialog>
  );
}
