/**
 * The fonts a reader can choose for the text of a page; `null` is the site's own. To add one: install its @fontsource
 * package, then a line here, a rule beside the others in src/styles/wiki/parts.css, and its name in WIKI_WORDS. The content
 * build copies the files; they are fetched only by readers who choose the font. A browser keeps them for good
 * (public/sw.js), so `version` is part of their address: the build stops when it is not the one installed.
 */
export const READING_FONTS = {
  sans: null,
  serif: { family: 'Nanum Myeongjo', name: 'nanum-myeongjo', version: '5.2.5', weights: ['400', '700'] },
  hand: { family: 'Nanum Pen Script', name: 'nanum-pen-script', version: '5.2.5', weights: ['400'] },
} as const satisfies Record<string, { family: string; name: string; version: string; weights: readonly string[] } | null>;
/** Where the browser finds a font: its style sheet and, beside it, its files. */
export const fontFolder = (font: { name: string; version: string }) => `/fonts/${font.name}-${font.version}`;
export type ReadingFont = keyof typeof READING_FONTS;
export const isReadingFont = (name: unknown): name is ReadingFont => typeof name === 'string' && Object.hasOwn(READING_FONTS, name);
