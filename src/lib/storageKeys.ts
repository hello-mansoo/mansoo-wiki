/** Everything this site keeps in a reader's localStorage. `search` is in sessionStorage: one entry per search, until the tab closes. */
export const KEYS = {
  view: 'mansoo-wiki.view',
  scale: 'mansoo-wiki.scale',
  recent: 'mansoo-wiki.recent',
  journal: 'mansoo-wiki.journal',
  look: 'mansoo-wiki.look',
  search: 'mansoo-wiki.search',
} as const;

/** The one thing a page request carries: `ko` or `en`, so the page can come already written in that language. */
export const LANG_COOKIE = 'wiki-lang';

/** A page understood longer ago than this is offered again on home. */
export const WEEK = 7 * 86_400_000;
