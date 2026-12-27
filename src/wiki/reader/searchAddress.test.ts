import { afterEach, expect, it, vi } from 'vitest';
import * as search from '../../app/api/search/route';
import { searchAddress, searchWordsAt } from './searchAddress';

afterEach(() => vi.unstubAllGlobals());

it('the words of a search stay out of its address', () => {
  const kept = new Map<string, string>();
  vi.stubGlobal('window', { sessionStorage: { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v) } });
  const address = searchAddress('zebra');
  expect(address).toMatch(/^\/search\?s=[0-9a-z]+$/);
  expect(searchWordsAt(new URL(address, 'http://x').searchParams.get('s'))).toBe('zebra');
});

it('the search function takes words in a request body only', () => {
  expect(Object.keys(search)).toEqual(['POST']);
});
