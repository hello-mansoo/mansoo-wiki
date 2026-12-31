/**
 * The number of how the installed wiki looks: its icon, its name and the colour it opens in. Raise it when one of them changes
 * (src/app/manifest.test.ts notices). It is in the address of the icons, because a browser keeps an icon by its address, and in
 * the address the installed wiki opens, which says from which day that app is: src/wiki/reader/appLook.ts.
 */
export const LOOK: number = 1;
export const appIcon = (file: string) => `${file}?v=${LOOK}`;
/** Where the installed wiki opens. The page takes the number out of the address before anything else reads it (bootScript.ts). */
export const APP_START = `/?app=${LOOK}`;
/** Apps from before the number was in the address say nothing. They look like this one. */
export const readLook = (raw: unknown): number => (typeof raw === 'number' ? raw : 1);
