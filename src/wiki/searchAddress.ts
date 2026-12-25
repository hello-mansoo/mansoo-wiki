import { KEYS } from '@/lib/storageKeys';

// Search words never go into an address. JENNIFER Front records the address of the page and of every request as it is,
// and so do server logs. The search page gets a number instead, and the words stay in this tab, so going back, forward
// or reloading still shows the same search.
const keyOf = (id: string) => `${KEYS.search}.${id}`;

export function searchAddress(words: string) {
  const id = Date.now().toString(36);
  try {
    window.sessionStorage.setItem(keyOf(id), words);
  } catch {
    /* storage is blocked: the search page asks for the words again */
  }
  return `/search?s=${id}`;
}

export function searchWordsAt(id: string | null) {
  try {
    return (id && window.sessionStorage.getItem(keyOf(id))) || '';
  } catch {
    return '';
  }
}
