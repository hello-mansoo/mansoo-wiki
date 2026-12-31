import { useEffect } from 'react';
import { CloudDownload, LoaderCircle, X } from 'lucide-react';
import { Dialog } from '@/ui/Dialog';
import { planHasWork } from '../model/offlinePlan';
import { totalPages } from '../reader/tree';
import { minuteOf } from '../reader/dates';
import { useWikiWords } from '../reader/wikiWords';
import { WikiOfflineList } from './WikiOfflineList';
import { sizeOf } from './sizeOf';
import { ALL, UPDATE, type OfflineCopy } from './useOfflineCopy';

/** The saved pages: what is in this browser and what is new on the site, to keep or remove as a whole, by topic or page by page. */
export function WikiOfflinePanel({ copy, onClose }: { copy: OfflineCopy; onClose: () => void }) {
  const O = useWikiWords().offlinePanel;
  const { meta, manifest, plan, all, saved, update, checking, storage, progress, busy, error, refresh, download, remove, setAuto } = copy;
  useEffect(() => void refresh(), [refresh]);

  const whole = busy.includes(ALL) || busy.includes(UPDATE);
  const rest = all ? all.newPages : 0;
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
          {update && plan ? (
            <button type="button" onClick={() => download(UPDATE, null)} disabled={whole}>
              {plan.fetch.length ? O.getNew : O.tidy}
            </button>
          ) : null}
          <button type="button" className="primary" onClick={() => download(ALL, null)} disabled={whole || !all || !planHasWork(all)}>
            {busy.includes(ALL) ? <LoaderCircle size={16} aria-hidden="true" className="wiki-spin" /> : null}
            {O.getAll}
          </button>
          <button type="button" className="danger" onClick={() => remove('-', null)} disabled={!saved}>
            {O.removeAll}
          </button>
        </div>
      </section>

      <WikiOfflineList meta={meta} manifest={manifest} busy={busy} onDownload={(scope) => download(scope, scope)} onRemove={(scope) => remove(scope, scope)} />

      <label className="wiki-offline__auto">
        <input type="checkbox" checked={meta.auto} onChange={(e) => setAuto(e.target.checked)} />
        {O.auto}
      </label>
      {storage ? <p className="wiki-muted">{O.storage(sizeOf(storage.usage), storage.quota ? sizeOf(storage.quota) : null)}</p> : null}
      <p className="wiki-muted">{O.readOnly}</p>
    </Dialog>
  );
}
