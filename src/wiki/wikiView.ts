// How a reader sees the wiki in this browser: page language, reading font and figure style.
import { createContext, useContext, useMemo } from 'react';
import { createLocalStore, useHydrated } from '@/lib/localStore';
import { KEYS, LANG_COOKIE } from '@/lib/storageKeys';
import type { WikiLang } from './wikiSketch';

export type { WikiLang };
export type WikiFont = 'sans' | 'serif' | 'hand';
export type WikiFigure = 'lecture' | 'hand';
export type WikiViewPrefs = { lang: WikiLang | null; font: WikiFont; figure: WikiFigure };
export type WikiView = WikiViewPrefs & { pageLang: WikiLang };

const store = createLocalStore<WikiViewPrefs>(KEYS.view, (raw) => {
  const v = (raw ?? {}) as Partial<WikiViewPrefs>;
  return {
    lang: v.lang === 'ko' || v.lang === 'en' ? v.lang : null,
    font: v.font === 'serif' || v.font === 'hand' ? v.font : 'sans',
    figure: v.figure === 'hand' ? 'hand' : 'lecture',
  };
});

export function setWikiView(next: Partial<WikiViewPrefs>) {
  if (next.lang) document.cookie = `${LANG_COOKIE}=${next.lang};path=/;max-age=31536000;samesite=lax`;
  return store.update((prefs) => ({ ...prefs, ...next }));
}

/** The language this page was written in on the server: each page is built once in Korean and once in English. */
export const ServedLang = createContext<WikiLang>('ko');

/** The reader's pick, else the browser's language. Until React has started, the language the page came in. */
export function useWikiView(): WikiView {
  const prefs = store.use();
  const hydrated = useHydrated();
  const served = useContext(ServedLang);
  return useMemo(() => {
    const browser: WikiLang = !hydrated ? served : /^ko\b/i.test(navigator.language) ? 'ko' : 'en';
    return { ...prefs, pageLang: prefs.lang ?? browser };
  }, [prefs, hydrated, served]);
}
