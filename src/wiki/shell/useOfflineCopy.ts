import { useCallback, useMemo, useState } from 'react';
import { storageEstimate } from '@/offline/offlineDb';
import { EMPTY_META, EVERYTHING, offlinePlan, planHasWork, type OfflineManifest, type OfflineMeta, type OfflineScope } from '../model/offlinePlan';
import { clearOffline, downloadOffline, offlineManifest, offlineMeta, saveOfflineAuto, saveOfflineChoice } from '../reader/wikiOffline';
import { useWikiWords } from '../reader/wikiWords';

/** What the buttons of the whole copy are busy with; a topic or a page is busy under its own id. */
export const ALL = '*';
export const UPDATE = '+';

/** The pages kept in this browser, and what can be done with them. The frame holds it, so a download goes on when the small window that began it closes. */
export function useOfflineCopy() {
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
  /** Reads the copy and asks the site what is new. */
  const refresh = useCallback(async () => {
    try {
      await readCopy();
      setManifest(await offlineManifest());
      setError(null);
    } catch (e) {
      setManifest(null);
      setError(navigator.onLine === false ? O.offlineNow : O.checkFailed((e as Error).message));
    }
    setChecking(false);
  }, [O, readCopy]);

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
    void run(
      name,
      async () => {
        if (name !== UPDATE) await saveOfflineChoice(scope, true);
        await downloadOffline(scope === null ? (done, total) => setProgress({ done, total }) : undefined, scope).finally(() => scope === null && setProgress(null));
      },
      refresh,
    );
  const remove = (name: string, scope: OfflineScope) => void run(name, () => (scope === null ? clearOffline() : saveOfflineChoice(scope, false)), readCopy);
  const setAuto = (auto: boolean) => {
    setMeta((now) => ({ ...now, auto }));
    saveOfflineAuto(auto).catch((e: Error) => setError(O.stopped(e.message)));
  };

  return {
    meta,
    manifest,
    plan,
    all,
    saved,
    /** Something to bring up to date without also taking the pages the reader left out. */
    update: saved > 0 && plan !== null && planHasWork(plan) && ((all?.newPages ?? 0) > plan.newPages || !plan.fetch.length),
    checking,
    storage,
    progress,
    busy,
    error,
    refresh,
    download,
    remove,
    setAuto,
  };
}
export type OfflineCopy = ReturnType<typeof useOfflineCopy>;
