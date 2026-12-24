// The copy kept in this browser for reading without a network: one IndexedDB database, removed only from the panel.
const DB_NAME = 'mansoo-wiki';
const STORES = ['meta', 'topics', 'pages'] as const;
export type OfflineStore = (typeof STORES)[number];

let opening: Promise<IDBDatabase> | null = null;

function open(): Promise<IDBDatabase> {
  if (typeof indexedDB === 'undefined') return Promise.reject(new Error('IndexedDB is not available'));
  opening ??= new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => STORES.forEach((name) => request.result.createObjectStore(name));
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => {
        db.close();
        opening = null;
      };
      resolve(db);
    };
    request.onerror = () => {
      opening = null;
      reject(request.error);
    };
  });
  return opening;
}

const answer = <T>(request: IDBRequest<T>) =>
  new Promise<T>((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

export async function offlineGet<T>(store: OfflineStore, key: string): Promise<T | undefined> {
  return answer((await open()).transaction(store).objectStore(store).get(key));
}
export async function offlineAll<T>(store: OfflineStore): Promise<T[]> {
  return answer((await open()).transaction(store).objectStore(store).getAll());
}

/** Every write and delete lands together or not at all, so a stopped download picks up after the last whole step. */
export async function offlineWrite(change: { put?: Array<[OfflineStore, string, unknown]>; remove?: Array<[OfflineStore, string]>; clear?: OfflineStore[] }) {
  const tx = (await open()).transaction(STORES, 'readwrite');
  change.clear?.forEach((store) => tx.objectStore(store).clear());
  change.remove?.forEach(([store, key]) => tx.objectStore(store).delete(key));
  change.put?.forEach(([store, key, value]) => tx.objectStore(store).put(value, key));
  await new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onabort = tx.onerror = () => reject(tx.error);
  });
}

export async function storageEstimate() {
  try {
    const estimate = await navigator.storage?.estimate?.();
    return estimate ? { usage: estimate.usage ?? 0, quota: estimate.quota ?? 0 } : null;
  } catch {
    return null;
  }
}

/** Ask the browser to keep the copy when space runs low. Safari may still drop it when the site is not opened for a while. */
export async function askToPersist() {
  try {
    if (!(await navigator.storage?.persisted?.())) await navigator.storage?.persist?.();
  } catch {
    /* the copy works without it */
  }
}
