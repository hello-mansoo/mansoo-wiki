import { readdirSync } from 'node:fs';
import next from 'eslint-config-next/core-web-vitals';
import ts from 'eslint-config-next/typescript';

/**
 * The layers, lowest first: which folders of src/ each folder may use. Dependencies point one way, so a new thing is put on
 * top of what is there and nothing below has to know about it. A lower folder that needs something from a higher one takes
 * it as an argument instead (see `words` in src/ui). Apart from `lib`, which is for everyone, the list holds only
 * what is really used (src/imports.test.ts). The picture is in docs/ARCHITECTURE.md#layers.
 */
export const MAY_USE = {
  lib: [],
  alpaca: ['lib'],
  offline: ['lib'],
  analytics: ['lib'],
  ui: ['lib'],
  'wiki/sketch': [],
  'wiki/model': ['wiki/sketch'],
  'wiki/reader': ['lib', 'offline', 'generated', 'wiki/sketch', 'wiki/model'],
  'wiki/figure': ['lib', 'wiki/sketch'],
  'wiki/blocks': ['lib', 'wiki/model', 'wiki/reader', 'wiki/figure'],
  'wiki/parts': ['lib', 'ui', 'wiki/model', 'wiki/reader', 'wiki/blocks'],
  'wiki/shell': ['lib', 'ui', 'alpaca', 'offline', 'wiki/model', 'wiki/reader', 'wiki/parts'],
  'wiki/screens': ['lib', 'ui', 'alpaca', 'wiki/model', 'wiki/reader', 'wiki/parts', 'wiki/shell'],
  app: ['lib', 'analytics', 'wiki/model', 'wiki/reader', 'wiki/shell', 'wiki/screens'],
};
const FOLDERS = [...Object.keys(MAY_USE), 'generated'];
const inside = (folder) => readdirSync(new URL(folder, import.meta.url), { withFileTypes: true });
const unlisted = [
  ...inside('src').map((it) => it.name).filter((name) => !['styles', 'wiki'].includes(name)),
  ...inside('src/wiki').map((it) => `wiki/${it.name}`),
].filter((name) => !FOLDERS.includes(name) && !/\.test\.tsx?$/.test(name));
if (unlisted.length) throw new Error(`eslint.config.mjs: say in MAY_USE what src/${unlisted[0]} may use`);

/** An import of `folder`, however it is written: `@/wiki/model/…`, `../model/…` or `../../wiki/model/…`. */
const importOf = (folder) => {
  const [name, ...above] = folder.split('/').reverse();
  return above.length ? `(?:@/wiki/|(?:\\.\\./)+(?:wiki/)?)${name}` : `(?:@/|(?:\\.\\./)+)${name}`;
};
/** `no-restricted-imports` for one folder. Later configs replace earlier ones for a file, so extra rules are added here. */
const imports = (folder, ...extra) => {
  const closed = FOLDERS.filter((other) => other !== folder && !MAY_USE[folder].includes(other));
  const message = `src/${folder} may use only: ${MAY_USE[folder].join(', ') || 'nothing else in src'}. See docs/ARCHITECTURE.md#layers`;
  return { 'no-restricted-imports': ['error', { patterns: [{ regex: `^(?:${closed.map(importOf).join('|')})(?:/|$)`, message }, ...extra] }] };
};
const PURE = { regex: '^(?!\\.)', message: 'This file runs in the content build, the server and the browser: no packages, no React, no Node APIs, only relative imports.' };

const config = [
  // One way to write a text everywhere, and the usual one in JSX. `npx eslint . --fix` puts it right.
  { rules: { quotes: ['error', 'single', { avoidEscape: true, allowTemplateLiterals: true }], 'jsx-quotes': ['error', 'prefer-double'] } },
  { ignores: ['.next*/**', 'node_modules/**', 'next-env.d.ts', 'playwright-report/**', 'test-results/**', 'src/generated/**', 'public/**'] },
  ...next,
  ...ts,
  { files: ['src/**/*.{ts,tsx}'], rules: { '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }] } },
  ...Object.keys(MAY_USE).map((folder) => ({ files: [`src/${folder}/**/*.{ts,tsx}`], rules: imports(folder) })),
  // Plain Node runs these in the content build; the server and the browser run them too
  ...['wiki/sketch', 'wiki/model'].map((folder) => ({ files: [`src/${folder}/**/*.ts`], rules: imports(folder, PURE) })),
  {
    files: ['src/wiki/blocks/*.tsx'],
    ignores: ['src/wiki/blocks/views.tsx'],
    rules: imports('wiki/blocks', { regex: '^\\./(?!block$)', message: 'A block knows only ./block. It shows what is written inside it with the `render` it is given.' }),
  },
  { files: ['src/**/*.test.{ts,tsx}'], rules: { 'no-restricted-imports': 'off' } },
];
export default config;
