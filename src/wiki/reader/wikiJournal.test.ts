import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/generated/moved.json', () => ({ default: { 'old/page': 'new/page' } }));

const memory = new Map<string, string>();
beforeEach(() => {
  memory.clear();
  vi.resetModules();
  vi.stubGlobal('window', { localStorage: { getItem: (k: string) => memory.get(k) ?? null, setItem: (k: string, v: string) => void memory.set(k, v) } });
});
const saved = () => JSON.parse(memory.get('mansoo-wiki.journal') ?? '{"pages":{}}').pages;

describe('journal', () => {
  it('keeps every mark with its line, and undo takes only the last', async () => {
    const { addMark, removeLastMark } = await import('./wikiJournal');
    addMark('a/b', 'h1', ' 큐가 핵심 ');
    addMark('a/b', 'h2', '');
    expect(saved()['a/b'].marks.map((m: { comment: string; hash: string }) => [m.hash, m.comment])).toEqual([['h1', '큐가 핵심'], ['h2', '']]);
    removeLastMark('a/b');
    expect(saved()['a/b'].marks).toHaveLength(1);
    removeLastMark('a/b');
    expect(saved()).toEqual({});
  });
  it('an emptied note goes away without touching the marks', async () => {
    const { addMark, saveNote } = await import('./wikiJournal');
    addMark('a/b', 'h', '');
    saveNote('a/b', '메모\n');
    expect(saved()['a/b'].note.body).toBe('메모');
    saveNote('a/b', '   ');
    expect(saved()['a/b'].note).toBeNull();
    expect(saved()['a/b'].marks).toHaveLength(1);
  });
  // What browsers hold since the first version. A new shape may be added; this one must stay readable for good.
  it('reads a journal written by version 1', async () => {
    const { parseJournal } = await import('./wikiJournal');
    const at = '2026-12-24T00:00:00.000Z';
    const v1 = { pages: { 'a/b': { marks: [{ id: '1', at, hash: 'h', comment: 'c' }], note: { body: 'n', updatedAt: at } } } };
    expect(parseJournal(structuredClone(v1))).toEqual(v1);
  });
  it('a page that moved keeps its marks and note, and the next one goes to the new address', async () => {
    const { addMark, parseJournal } = await import('./wikiJournal');
    const entry = { marks: [{ id: '1', at: '2026-12-24T00:00:00.000Z', hash: 'h', comment: 'c' }], note: { body: 'n', updatedAt: '2026-12-24T00:00:00.000Z' } };
    expect(parseJournal({ pages: { 'old/page': entry } })).toEqual({ pages: { 'new/page': entry } });
    memory.set('mansoo-wiki.journal', JSON.stringify({ pages: { 'old/page': entry } }));
    addMark('new/page', 'h2', '');
    expect(Object.keys(saved())).toEqual(['new/page']);
    expect(saved()['new/page'].marks).toHaveLength(2);
  });
  it('drops entries it cannot read and keeps the rest', async () => {
    const { parseJournal } = await import('./wikiJournal');
    const at = '2026-12-24T00:00:00.000Z';
    expect(parseJournal({ pages: { 'a/b': { marks: [{ id: '1', at }, { id: '2', at: 'x' }, null], note: { body: 3 } } } })).toEqual({
      pages: { 'a/b': { marks: [{ id: '1', at, hash: '', comment: '' }], note: null } },
    });
    expect(parseJournal('nope')).toEqual({ pages: {} });
  });
});
