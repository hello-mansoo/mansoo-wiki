import { existsSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { WIKI_WORDS } from '../wiki/reader/wikiWords';
import { READING_FONTS } from './readingFonts';

const css = readFileSync('src/styles/wiki/parts.css', 'utf8');

it.each(Object.entries(READING_FONTS))('the reading font "%s" has its rule, its package and its name', (name, font) => {
  for (const words of Object.values(WIKI_WORDS)) expect(words.sheet.fonts[name as keyof typeof READING_FONTS]).toHaveLength(2);
  if (!font) return;
  const rule = css.split(`html[data-wiki-font="${name}"]:not([data-font-late]) .wiki-main {`)[1]?.split('}')[0];
  expect(rule).toContain(`"${font.family}"`);
  for (const weight of font.weights) expect(existsSync(`node_modules/@fontsource/${font.folder}/${weight}.css`)).toBe(true);
});
