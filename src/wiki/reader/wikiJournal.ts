// A reader's own record: every "이해했어요" with the line left that day, one note a page, and the pages read last.
// It lives in this browser's localStorage only. The key of a page is its address, `topic/slug`. src/lib/bootScript.ts reads
// the same shape before the first paint, to know which shelves home will have.
import moved from '@/generated/moved.json';
import { createLocalStore } from '@/lib/localStore';
import { KEYS } from '@/lib/storageKeys';

export type WikiMark = { id: string; at: string; hash: string; comment: string };
export type WikiNote = { body: string; updatedAt: string };
export type WikiEntry = { marks: WikiMark[]; note: WikiNote | null };
export type WikiJournal = { pages: Record<string, WikiEntry> };

/** A page that changed its address keeps the marks, the note and its place among the pages read last. */
const addressNow = (id: string) => (moved as Record<string, string>)[id] ?? id;

const EMPTY: WikiEntry = { marks: [], note: null };
const isText = (v: unknown): v is string => typeof v === 'string';

function parseEntry(raw: unknown): WikiEntry {
  const v = (raw ?? {}) as { marks?: unknown; note?: { body?: unknown; updatedAt?: unknown } | null };
  const marks = (Array.isArray(v.marks) ? v.marks : []).filter((m) => m && isText(m.id) && isText(m.at) && !Number.isNaN(Date.parse(m.at)));
  return {
    marks: marks.map((m) => ({ id: m.id, at: m.at, hash: isText(m.hash) ? m.hash : '', comment: isText(m.comment) ? m.comment : '' })),
    note: v.note && isText(v.note.body) && isText(v.note.updatedAt) ? { body: v.note.body, updatedAt: v.note.updatedAt } : null,
  };
}

export function parseJournal(raw: unknown): WikiJournal {
  const pages = (raw as WikiJournal | undefined)?.pages;
  if (!pages || typeof pages !== 'object') return { pages: {} };
  return { pages: Object.fromEntries(Object.entries(pages).map(([id, entry]) => [addressNow(id), parseEntry(entry)])) };
}

const store = createLocalStore<WikiJournal>(KEYS.journal, parseJournal);
export const useWikiJournal = store.use;
export const entryOf = (journal: WikiJournal, id: string) => journal.pages[id] ?? EMPTY;

const change = (id: string, edit: (entry: WikiEntry) => WikiEntry) =>
  store.update((journal) => {
    const { [id]: current = EMPTY, ...pages } = journal.pages;
    const next = edit(current);
    return { pages: next.marks.length || next.note ? { ...pages, [id]: next } : pages };
  });

/** Each returns false when the browser could not keep it. */
export const addMark = (id: string, hash: string, comment: string) =>
  change(id, (e) => ({ ...e, marks: [...e.marks, { id: crypto.randomUUID(), at: new Date().toISOString(), hash, comment: comment.trim() }] }));
export const removeLastMark = (id: string) => change(id, (e) => ({ ...e, marks: e.marks.slice(0, -1) }));
export const saveNote = (id: string, body: string) =>
  change(id, (e) => ({ ...e, note: body.trim() ? { body: body.trimEnd(), updatedAt: new Date().toISOString() } : null }));

const recent = createLocalStore<string[]>(KEYS.recent, (raw) => (Array.isArray(raw) ? raw.filter(isText).map(addressNow).slice(0, 8) : []));
export const useRecent = recent.use;
export const rememberRecent = (id: string) => recent.update((list) => [id, ...list.filter((x) => x !== id)].slice(0, 8));
