// Search over the whole wiki, as one pure function: the API runs it on the built index, and the offline copy runs it on
// the pages saved in the browser. A word matches from the start of a word ("큐" finds "큐를"), every word must appear,
// and titles weigh more than summaries, summaries more than text.
import { PICTURE_BLOCKS } from './blockRules.ts';
import type { WikiLang } from '../sketch/index.ts';
import type { WikiPageView, WikiSearchView } from './wikiTypes.ts';

export type WikiSearchDoc = {
  id: string;
  title: string;
  titleEn: string;
  topicTitle: string;
  topicTitleEn: string;
  tags: string;
  ko: { title: string; summary: string; text: string };
  en: { title: string; summary: string; text: string } | null;
};

const PICTURE = new RegExp(`^:{3,}\\s*(?:${PICTURE_BLOCKS.join('|')})\\s*\\n\`\`\`json\\n([\\s\\S]*?)\\n\`\`\`\\n:{3,}\\s*$`, 'gm');

/** The words a reader sees: no figure data, no Markdown marks, link text without its address. */
export function plainText(body: string) {
  return body
    .replace(PICTURE, (_, json: string) => /"caption":\s*"((?:[^"\\]|\\.)*)"/.exec(json)?.[1] ?? '')
    .replace(/^(:{3,}.*|\s{0,3}(`{3,}|~{3,}).*)$/gm, ' ')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s*\|?[\s:|-]+\|\s*$/gm, ' ')
    .replace(/[#*_`|>]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function searchDoc(view: WikiPageView): WikiSearchDoc {
  const p = view.page;
  return {
    id: p.id,
    title: p.title,
    titleEn: p.titleEn,
    topicTitle: p.topicTitle,
    topicTitleEn: p.topicTitleEn,
    tags: p.tags.join(' '),
    ko: { title: p.title, summary: p.summary, text: plainText(p.body) },
    en: view.en ? { title: view.en.title, summary: view.en.summary, text: plainText(view.en.body) } : null,
  };
}

export function searchWords(raw: string) {
  return raw
    .normalize('NFC')
    .toLowerCase()
    .split(/\s+/)
    .map((w) => w.replace(/[^\p{L}\p{N}]/gu, ''))
    .filter(Boolean)
    .slice(0, 6);
}

const LETTER = /[\p{L}\p{N}]/u;

/** Where `word` starts a word in lowercased `text`, from `from` on; -1 when it never does. */
function wordStart(text: string, word: string, from = 0) {
  for (let at = text.indexOf(word, from); at >= 0; at = text.indexOf(word, at + 1)) if (at === 0 || !LETTER.test(text[at - 1])) return at;
  return -1;
}

function countStarts(text: string, word: string, max: number) {
  let n = 0;
  for (let at = wordStart(text, word); at >= 0 && n < max; at = wordStart(text, word, at + word.length)) n += 1;
  return n;
}

const TITLE = 1;
const SUMMARY = 0.4;
const TEXT = 0.1;

function score(words: string[], title: string, summary: string, text: string) {
  let total = 0;
  for (const word of words) {
    const inTitle = wordStart(title, word) >= 0 ? TITLE : title.includes(word) ? TITLE / 2 : 0;
    const inSummary = wordStart(summary, word) >= 0 ? SUMMARY : 0;
    const hits = countStarts(text, word, 12);
    if (!inTitle && !inSummary && !hits) return 0;
    total += inTitle + inSummary + (hits ? TEXT * (1 + Math.log2(hits)) : 0);
  }
  return total / words.length;
}

const BEFORE = 36;
const AFTER = 96;

/** A stretch of text around the first hit, with every searched word between « and ». */
export function snippet(text: string, words: string[]) {
  const lower = text.toLowerCase();
  const starts = words.map((w) => wordStart(lower, w)).filter((at) => at >= 0);
  if (!starts.length) return '';
  const at = Math.min(...starts);
  let from = Math.max(0, at - BEFORE);
  let to = Math.min(text.length, at + AFTER);
  if (from > 0) from = Math.min(at, text.indexOf(' ', from) + 1 || from);
  if (to < text.length) to = Math.max(at + 1, text.lastIndexOf(' ', to));
  let out = '';
  for (let i = from; i < to; ) {
    const word = words.find((w) => lower.startsWith(w, i) && (i === 0 || !LETTER.test(lower[i - 1])));
    if (word) {
      out += `«${text.slice(i, i + word.length)}»`;
      i += word.length;
    } else out += text[i++];
  }
  return `${from > 0 ? '… ' : ''}${out.trim()}${to < text.length ? ' …' : ''}`;
}

export function searchWiki(docs: Iterable<WikiSearchDoc>, raw: string, lang: WikiLang = 'ko', limit = 20): WikiSearchView {
  const query = raw.trim().slice(0, 100);
  const words = searchWords(query);
  if (!words.length) return { query, results: [] };
  const whole = query.normalize('NFC').toLowerCase();
  const found: Array<{ rank: number; doc: WikiSearchDoc }> = [];
  for (const doc of docs) {
    const titles = `${doc.title} ${doc.titleEn} ${doc.en?.title ?? ''}`.toLowerCase();
    const best = Math.max(
      score(words, titles, `${doc.ko.summary} ${doc.tags}`.toLowerCase(), doc.ko.text.toLowerCase()),
      doc.en ? score(words, titles, `${doc.en.summary} ${doc.tags}`.toLowerCase(), doc.en.text.toLowerCase()) : 0,
    );
    if (best) found.push({ rank: best + (titles.includes(whole) ? 1 : 0), doc });
  }
  found.sort((a, b) => b.rank - a.rank || a.doc.title.localeCompare(b.doc.title, 'ko'));
  return {
    query,
    results: found.slice(0, limit).map(({ doc }) => {
      const shown = lang === 'en' && doc.en ? doc.en : doc.ko;
      const other = shown === doc.ko ? doc.en : doc.ko;
      return {
        id: doc.id,
        title: doc.title,
        titleEn: doc.en?.title ?? doc.titleEn,
        summary: shown.summary,
        topicTitle: doc.topicTitle,
        topicTitleEn: doc.topicTitleEn,
        snippet: snippet(shown.text, words) || (other ? snippet(other.text, words) : ''),
      };
    }),
  };
}
