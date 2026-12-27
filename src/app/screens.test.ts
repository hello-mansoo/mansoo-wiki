// What a new screen needs besides itself: its twin in the other language, an address no topic can take, and a place offline.
import { readdirSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { RESERVED } from '../../scripts/reserved.mjs';
import { FIXED_SCREENS } from '../wiki/screens/fixedScreens';

const pages = (folder: string) => readdirSync(`src/app/${folder}`, { recursive: true, encoding: 'utf8' }).filter((name) => name.endsWith('page.tsx')).sort();

it('every screen exists in Korean and in English', () => {
  expect(pages('(ko)').length).toBeGreaterThan(3);
  expect(pages('en')).toEqual(pages('(ko)'));
});

it('no topic can take the address of a screen or a file route', () => {
  const taken = [...pages('(ko)').map((name) => name.split('/')[0]), ...readdirSync('src/app', { withFileTypes: true }).filter((it) => it.isDirectory()).map((it) => it.name)];
  expect(taken.filter((name) => !/^[[(]|\.tsx$/.test(name) && !RESERVED.has(name))).toEqual([]);
});

it('every screen with an address of its own also opens offline', () => {
  const addresses = pages('(ko)').filter((name) => !name.includes('[')).map((name) => `/${name.replace(/\/?page\.tsx$/, '')}`);
  expect(Object.keys(FIXED_SCREENS).sort()).toEqual(addresses.sort());
});

it('a screen or a layout in en/ asks for English', () => {
  for (const [folder, other] of [['(ko)', 'en'], ['en', 'ko']])
    for (const name of pages(folder)) expect(readFileSync(`src/app/${folder}/${name}`, 'utf8'), `${folder}/${name}`).not.toMatch(new RegExp(`Screen\\('${other}'\\)`));
  for (const [folder, lang] of [['(ko)', 'ko'], ['en', 'en']]) expect(readFileSync(`src/app/${folder}/layout.tsx`, 'utf8').match(/\('(\w+)'\)/g)).toEqual([`('${lang}')`, `('${lang}')`]);
});
