// What a new screen needs besides itself: its twin in the other language, and an address no topic can take.
import { readdirSync } from 'node:fs';
import { expect, it } from 'vitest';
import { RESERVED } from '../../scripts/reserved.mjs';

const pages = (folder: string) => readdirSync(`src/app/${folder}`, { recursive: true, encoding: 'utf8' }).filter((name) => name.endsWith('page.tsx')).sort();

it('every screen exists in Korean and in English', () => {
  expect(pages('(ko)').length).toBeGreaterThan(3);
  expect(pages('en')).toEqual(pages('(ko)'));
});

it('no topic can take the address of a screen or a file route', () => {
  const taken = [...pages('(ko)').map((name) => name.split('/')[0]), ...readdirSync('src/app', { withFileTypes: true }).filter((it) => it.isDirectory()).map((it) => it.name)];
  expect(taken.filter((name) => !/^[[(]|\.tsx$/.test(name) && !RESERVED.has(name))).toEqual([]);
});
