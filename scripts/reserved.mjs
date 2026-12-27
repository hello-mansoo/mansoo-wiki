// First parts of an address that the site itself uses. A topic cannot take one (build-content.mjs).
/** Files and screens with one form for every reader, so no language is chosen for them (next.config.ts). */
export const ONE_FORM = ['api', 'data', 'fonts', 'icons', 'alpaca', 'offline', 'print', 'en'];
export const RESERVED = new Set([...ONE_FORM, 'search', 'wiki']);
