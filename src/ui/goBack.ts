import type { MouseEvent } from 'react';

type Entry = { url: string | null; key: string };

/** The last page of this visit that was another one than the present, however many headings of the present one were looked up since. */
export function pageBefore(entries: Entry[], at: number, pageOf: (path: string) => string = (path) => path): string | null {
  const page = ({ url }: Entry) => url && pageOf(new URL(url).pathname);
  const here = entries[at] && page(entries[at]);
  return entries.slice(0, Math.max(at, 0)).findLast((it) => page(it) !== here)?.key ?? null;
}

/**
 * For a link that leads to the list a page is in. Whoever came from within the site goes back to where they were instead, to the
 * place on that page. Whoever came from elsewhere, or has a browser that does not tell (Safari before 26.2), follows the link.
 */
export function goBack(event: MouseEvent, pageOf?: (path: string) => string) {
  if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const { navigation } = window as { navigation?: Navigation };
  const before = navigation?.currentEntry ? pageBefore(navigation.entries(), navigation.currentEntry.index, pageOf) : null;
  if (!before) return;
  event.preventDefault();
  // Another step may overtake this one
  const { committed, finished } = navigation!.traverseTo(before);
  for (const it of [committed, finished]) it?.catch(() => undefined);
}
