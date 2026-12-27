import { useMemo } from 'react';
import type { WikiTreeTopic } from '../model/wikiTypes';
import { useWikiJournal } from './wikiJournal';

/** Pages marked "이해했어요" at least once. */
export function useUnderstood() {
  const journal = useWikiJournal();
  return useMemo(() => new Set(Object.entries(journal.pages).filter(([, entry]) => entry.marks.length).map(([id]) => id)), [journal]);
}
export const understoodIn = (topic: WikiTreeTopic, read: Set<string>) => topic.sections.reduce((n, s) => n + s.pages.filter((p) => read.has(p.id)).length, 0);
