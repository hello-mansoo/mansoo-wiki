import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createLocalStore } from './localStore';

const memory = new Map<string, string>();
let full = false;
beforeEach(() => {
  memory.clear();
  full = false;
  vi.stubGlobal('window', {
    localStorage: {
      getItem: (k: string) => memory.get(k) ?? null,
      setItem: (k: string, v: string) => {
        if (full) throw new DOMException('full', 'QuotaExceededError');
        memory.set(k, v);
      },
    },
  });
});
afterEach(() => vi.unstubAllGlobals());

const make = () => createLocalStore<number[]>('k', (raw) => (Array.isArray(raw) ? raw : []));

describe('localStore', () => {
  it('keeps what another tab wrote in between', () => {
    const store = make();
    store.update((v) => [...v, 1]);
    memory.set('k', '[1,2]');
    store.update((v) => [...v, 3]);
    expect(memory.get('k')).toBe('[1,2,3]');
  });
  it('returns the same object until the stored text changes', () => {
    const store = make();
    memory.set('k', '[1]');
    expect(store.get()).toBe(store.get());
  });
  it('says when the browser could not keep it, and still shows it this visit', () => {
    const store = make();
    full = true;
    expect(store.update(() => [9])).toBe(false);
    expect(store.get()).toEqual([9]);
  });
  it('reads broken text as empty', () => {
    memory.set('k', '{nope');
    expect(make().get()).toEqual([]);
  });
});
