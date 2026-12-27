// Copy to content.private.mjs, which git ignores: the lists themselves say what is private.
// `npm run content:pull` applies them before it writes anything, and refuses to run without that file.

/** Whole topics that are never published, by slug. */
export const PRIVATE_TOPICS = [];

/** Single pages that are never published, as 'topic/page'. Each must exist in the source, so a renamed page is noticed. */
export const PRIVATE_PAGES = [];

/** Source rows of these kinds point at private notes, so they are left out. */
export const PRIVATE_SOURCE_KINDS = [];

/**
 * Any of these in the finished copy stops the pull. PRIVATE_WORDS in .env.local adds more.
 * Each is tried on "<file>: <line>", so a word that is fine in one place can be let through there only:
 * /^(?!pages\/english\/).*word/i
 */
export const PRIVATE_PATTERNS = [];

/**
 * Rewrites, by file (`topics/<slug>.md`, `pages/<topic>/<slug>.md`, `.en.md` for English):
 *   { line: 'a whole line that starts with this', to: 'what replaces it' }   to: null removes the line
 *   { text: 'this exact text, everywhere in the file', to: '…' }
 *   { from: 'from here', until: 'up to here (or the end of the line)', to: '…' }
 * A rule that no longer matches also stops the pull, so a page edited later gets looked at again.
 */
export const REWRITES = {};
