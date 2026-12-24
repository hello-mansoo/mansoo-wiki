// One value kept in this browser's localStorage and shared by every open tab. Nothing here is sent anywhere.
import { useSyncExternalStore } from 'react';

export function createLocalStore<T>(key: string, parse: (raw: unknown) => T) {
  const empty = parse(undefined);
  let text: string | null | undefined;
  let value = empty;
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((listener) => listener());

  /** Always the stored value: another tab may have written since this one last looked. */
  const get = (): T => {
    if (typeof window === 'undefined') return empty;
    let stored: string | null;
    try {
      stored = window.localStorage.getItem(key);
    } catch {
      return value;
    }
    if (stored !== text) {
      text = stored;
      try {
        value = parse(stored === null ? undefined : JSON.parse(stored));
      } catch {
        value = empty;
      }
    }
    return value;
  };

  /** Returns false when the browser refused to keep it (private mode, no space); the change then lasts this visit only. */
  const update = (change: (current: T) => T): boolean => {
    const next = change(get());
    value = next;
    let kept = true;
    try {
      const out = JSON.stringify(next);
      window.localStorage.setItem(key, out);
      text = out;
    } catch {
      kept = false;
    }
    emit();
    return kept;
  };

  const subscribe = (listener: () => void) => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === key || event.key === null) listener();
    };
    listeners.add(listener);
    window.addEventListener('storage', onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener('storage', onStorage);
    };
  };

  const use = () => useSyncExternalStore(subscribe, get, () => empty);
  return { get, update, subscribe, use };
}

const nothing = () => () => undefined;
/** False on the server and during hydration, true afterwards. */
export const useHydrated = () => useSyncExternalStore(nothing, () => true, () => false);
