// What keeps private pages private when documents are copied here (publish.mjs). Without these, only a careful look at
// `git diff` stands between a slip in that file and a public repository.
import { expect, it } from 'vitest';
import { publish } from './publish.mjs';

const page = (id, slug, body) => ({ id, topic: 1, section: 1, slug, title: slug, titleEn: slug, summary: 's', kind: 'note', tags: [], body, revision: 1 });
const source = (body) => ({
  categories: [{ id: 1, slug: 'c', title: 'c', titleEn: 'c' }],
  topics: [{ id: 1, category: 1, slug: 't', title: 't', titleEn: 't', summary: 's', summaryEn: 's', overview: 'o', overviewEn: 'o' }],
  sections: [{ id: 1, topic: 1, slug: 's', title: 's', titleEn: 's' }],
  pages: [page(1, 'open', body), page(2, 'hidden', 'x')],
  links: [{ from: 1, to: 2, kind: 'related', reason: 'reason' }],
  sources: [{ page: 1, title: 'mine', kind: 'private' }],
});
const rules = { PRIVATE_TOPICS: [], PRIVATE_PAGES: ['t/hidden'], PRIVATE_SOURCE_KINDS: ['private'], PRIVATE_PATTERNS: [/Acme/], REWRITES: {} };

it('leaves out private pages, the links to them and private sources', () => {
  const { files } = publish(source('fine'), rules);
  expect([...files.keys()]).toContain('pages/t/open.md');
  expect([...files.keys()]).not.toContain('pages/t/hidden.md');
  expect([...files.values()].join('')).not.toMatch(/hidden|mine/);
});
it.each([
  ['a private pattern', 'Acme', []],
  ['a word from .env.local', 'Secret Name', ['secret name']],
  ['the address of a private page', '/wiki/t/hidden', []],
])('stops when %s is left in a page', (_, body, words) => {
  expect(() => publish(source(body), rules, words)).toThrow('pages/t/open.md');
});
it('a private pattern sees the file name too, so a word can be fine in one place only', () => {
  const only = { ...rules, PRIVATE_PATTERNS: [/^(?!pages\/t\/).*Acme/] };
  expect(() => publish(source('Acme'), only)).not.toThrow();
  expect(() => publish({ ...source('fine'), topics: [{ ...source('').topics[0], overview: 'Acme' }] }, only)).toThrow('topics/t.md');
});
it('stops when a rewrite no longer matches', () => {
  expect(() => publish(source('new text'), { ...rules, REWRITES: { 'pages/t/open.md': [{ text: 'old text', to: '' }] } })).toThrow('old text');
});
