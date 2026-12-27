/**
 * The fonts a reader can choose for the text of a page; `null` is the site's own. To add one: install its @fontsource
 * package, then a line here, a rule beside the others in src/styles/wiki/parts.css, and its name in WIKI_WORDS. The content
 * build copies the files; they are fetched only by readers who choose the font.
 */
export const READING_FONTS = {
  sans: null,
  serif: { family: 'Nanum Myeongjo', folder: 'nanum-myeongjo', weights: ['400', '700'] },
  hand: { family: 'Nanum Pen Script', folder: 'nanum-pen-script', weights: ['400'] },
} as const satisfies Record<string, { family: string; folder: string; weights: readonly string[] } | null>;
export type ReadingFont = keyof typeof READING_FONTS;
export const isReadingFont = (name: unknown): name is ReadingFont => typeof name === 'string' && Object.hasOwn(READING_FONTS, name);
