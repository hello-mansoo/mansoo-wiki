/**
 * The fonts a reader can choose for the text of a page. To add one: a line here, its files and font.css in
 * public/fonts/<folder>/, its rule beside the others in src/styles/wiki.css, its name in WIKI_WORDS (the types ask for it).
 * `null` is the font of the reader's own device.
 */
export const READING_FONTS = {
  sans: null,
  serif: { family: 'Nanum Myeongjo', folder: 'nanum-myeongjo' },
  hand: { family: 'Nanum Pen Script', folder: 'nanum-pen-script' },
} as const satisfies Record<string, { family: string; folder: string } | null>;
export type ReadingFont = keyof typeof READING_FONTS;
export const isReadingFont = (name: unknown): name is ReadingFont => typeof name === 'string' && Object.hasOwn(READING_FONTS, name);
