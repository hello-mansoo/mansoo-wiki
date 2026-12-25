/** Everything this site keeps in a reader's localStorage. `search` is in sessionStorage: one entry per search, until the tab closes. */
export const KEYS = {
  view: 'mansoo-wiki.view',
  scale: 'mansoo-wiki.scale',
  recent: 'mansoo-wiki.recent',
  journal: 'mansoo-wiki.journal',
  search: 'mansoo-wiki.search',
} as const;
