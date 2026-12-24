// How a reader sees the wiki in this browser: page language, reading font and figure style.
import { useMemo } from 'react';
import { createLocalStore, useHydrated } from '@/lib/localStore';
import { KEYS } from '@/lib/storageKeys';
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

export const setWikiView = (next: Partial<WikiViewPrefs>) => store.update((prefs) => ({ ...prefs, ...next }));

/** The reader's pick, else the browser's language. The server, which knows neither, writes Korean. */
export function useWikiView(): WikiView {
  const prefs = store.use();
  const hydrated = useHydrated();
  return useMemo(() => {
    const browser: WikiLang = hydrated && !/^ko\b/i.test(navigator.language) ? 'en' : 'ko';
    return { ...prefs, pageLang: prefs.lang ?? browser };
  }, [prefs, hydrated]);
}

/** Handwriting draws small, so figures set their words a little larger with it. */
export const figureTextScale = (font: WikiFont) => (font === 'hand' ? 1.15 : 1);

const FONT_FILES: Record<WikiFont, string | null> = { sans: null, serif: '/fonts/nanum-myeongjo/font.css', hand: '/fonts/nanum-pen-script/font.css' };

/** Fonts are fetched only when chosen, so the default costs nothing. */
export function loadWikiFont(font: WikiFont) {
  const href = FONT_FILES[font];
  if (!href || document.querySelector(`link[href="${href}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  document.head.append(link);
}
