import { execFileSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';
import { blobId, planPull } from './merge-content.mjs';

const FIRST = { 'catalog.json': '1\n2\n3\n4\n5\n6\n7\n', 'pages/a.md': 'one\ntwo\nthree\n', 'pages/b.md': 'b\n' };
const plan = (here, source, options = {}) => {
  const last = options.last ?? FIRST;
  const texts = new Map(Object.values(last).map((text) => [blobId(text), text]));
  return planPull({ pulled: Object.fromEntries(Object.entries(last).map(([name, text]) => [name, blobId(text)])), here: new Map(Object.entries(here)), source: new Map(Object.entries(source)), baseText: (id) => texts.get(id) ?? null, ...options });
};
/** content/ after the plan is carried out. */
const after = (here, { write, remove }) => Object.fromEntries([...Object.entries(here).filter(([name]) => !remove.includes(name)), ...write].sort());

describe('a pull', () => {
  it('names a text the way git does', () => {
    const text = '한 글\n';
    expect(blobId(text)).toBe(execFileSync('git', ['hash-object', '--stdin'], { input: text, encoding: 'utf8' }).trim());
  });

  it('makes content/ the same as the source when nothing was changed here', () => {
    const source = { 'catalog.json': 'new\n', 'pages/a.md': FIRST['pages/a.md'], 'pages/c.md': 'c\n' };
    const result = plan(FIRST, source);
    expect(after(FIRST, result)).toEqual(source);
    expect([...result.write.keys()]).toEqual(['catalog.json', 'pages/c.md']);
    expect(result).toMatchObject({ remove: ['pages/b.md'], kept: [], merged: [], clashes: [] });
  });

  it('fills an empty content/', () => {
    expect(after({}, plan({}, FIRST, { last: {} }))).toEqual(FIRST);
  });

  it('keeps what was changed, added or removed only here', () => {
    const here = { 'catalog.json': FIRST['catalog.json'], 'pages/a.md': 'one\ntwo, fixed\nthree\n', 'pages/new.md': 'new\n' };
    const result = plan(here, FIRST);
    expect(after(here, result)).toEqual(here);
    expect(result.kept).toEqual(['pages/a.md', 'pages/b.md', 'pages/new.md']);
  });

  it('joins changes to different lines of one file', () => {
    const here = { ...FIRST, 'catalog.json': '1\nhere\n3\n4\n5\n6\n7\n' };
    const result = plan(here, { ...FIRST, 'catalog.json': '1\n2\n3\n4\n5\n6\nsource\n' });
    expect(result.write.get('catalog.json')).toBe('1\nhere\n3\n4\n5\n6\nsource\n');
    expect(result.merged).toEqual(['catalog.json']);
  });

  it('stops where both changed the same thing', () => {
    const here = { ...FIRST, 'pages/a.md': 'one\nhere\nthree\n', 'pages/b.md': 'changed here\n', 'pages/c.md': 'mine\n' };
    const source = { 'catalog.json': FIRST['catalog.json'], 'pages/a.md': 'one\nsource\nthree\n', 'pages/c.md': 'theirs\n' };
    expect(plan(here, source).clashes).toEqual(['pages/a.md', 'pages/b.md', 'pages/c.md']); // same line, removed there, two new files with one name
  });

  it('stops when the last pull is not in this copy of the repository', () => {
    expect(plan({ ...FIRST, 'pages/a.md': 'x\n' }, { ...FIRST, 'pages/a.md': 'y\n' }, { baseText: () => null }).clashes).toEqual(['pages/a.md']);
  });

  it('takes the source for a file named by the maintainer, also when it was removed there', () => {
    const here = { ...FIRST, 'pages/a.md': 'here\n', 'pages/b.md': 'here\n' };
    const source = { 'catalog.json': FIRST['catalog.json'], 'pages/a.md': 'source\n' };
    expect(after(here, plan(here, source, { useSource: new Set(['pages/a.md', 'pages/b.md']) }))).toEqual(source);
  });

  it('has nothing to say once a change was carried to the source', () => {
    const fixed = { ...FIRST, 'pages/a.md': 'one\nfixed\nthree\n' };
    const result = plan(fixed, fixed);
    expect(result.write.size + result.remove.length + result.kept.length + result.merged.length + result.clashes.length).toBe(0);
  });
});
