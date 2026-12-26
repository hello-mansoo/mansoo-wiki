import { readdirSync } from 'node:fs';
import next from 'eslint-config-next/core-web-vitals';
import ts from 'eslint-config-next/typescript';

/**
 * Which folders of src/ each folder may use. Dependencies point one way: app → wiki → the rest. A lower folder that
 * needs something from a higher one takes it as an argument instead (see `words` in src/ui).
 */
const MAY_USE = {
  lib: [],
  alpaca: [],
  offline: ['lib'],
  analytics: ['lib'],
  ui: ['lib'],
  wiki: ['lib', 'alpaca', 'offline', 'ui', 'generated'],
  app: ['lib', 'alpaca', 'offline', 'analytics', 'ui', 'wiki', 'generated'],
};
const FOLDERS = [...Object.keys(MAY_USE), 'generated'];
const unlisted = readdirSync(new URL('src', import.meta.url)).filter((name) => name !== 'styles' && !FOLDERS.includes(name));
if (unlisted.length) throw new Error(`eslint.config.mjs: say in MAY_USE what src/${unlisted[0]} may use`);

/** `no-restricted-imports` for one folder. Later configs replace earlier ones for a file, so extra rules are added here. */
const imports = (folder, ...extra) => {
  const closed = FOLDERS.filter((other) => other !== folder && !MAY_USE[folder].includes(other));
  const layers = closed.length ? [{ regex: `^(?:@/|(?:\\.\\./)+)(?:${closed.join('|')})(?:/|$)`, message: `src/${folder} may use only: ${MAY_USE[folder].join(', ') || 'nothing else in src'}. See docs/ARCHITECTURE.md#layers` }] : [];
  return { 'no-restricted-imports': ['error', { patterns: [...layers, ...extra] }] };
};

const config = [
  { ignores: ['.next*/**', 'node_modules/**', 'next-env.d.ts', 'playwright-report/**', 'test-results/**', 'src/generated/**', 'public/**'] },
  ...next,
  ...ts,
  { files: ['src/**/*.{ts,tsx}'], rules: { '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }] } },
  ...Object.keys(MAY_USE).map((folder) => ({ files: [`src/${folder}/**/*.{ts,tsx}`], rules: imports(folder) })),
  {
    // The rules of a page: the content build runs them in plain Node, the server and the browser run them too
    files: ['src/wiki/{wikiDomain,wikiSketch,wikiSearch,wikiTypes,offlinePlan}.ts', 'src/wiki/sketch/**/*.ts', 'src/wiki/blocks/rules.ts'],
    rules: imports('wiki', { regex: '^(?!\\.)', message: 'This file runs in the content build, the server and the browser: no packages, no React, no Node APIs, only relative imports.' }),
  },
  {
    files: ['src/wiki/blocks/*.tsx'],
    ignores: ['src/wiki/blocks/views.tsx'],
    rules: imports('wiki', { regex: '^(?:\\./(?!block$)|\\.\\./WikiMarkdown$)', message: 'A block knows only ./block. It shows what is written inside it with the `render` it is given.' }),
  },
  { files: ['src/**/*.test.{ts,tsx}'], rules: { 'no-restricted-imports': 'off' } },
];
export default config;
