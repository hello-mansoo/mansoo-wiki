// A page as plain Markdown, for a program that reads it for someone: an assistant, or an editor (docs/ARCHITECTURE.md#for-assistants).
// What opens step by step on the screen is written out here, and a figure is told in words: its steps are worked out in
// the browser, so the HTML of a page does not have them.
import { buildWikiSketch, parseWikiSketch, sketchNoteText, type SketchFrame, type WikiLang } from '../sketch/index.ts';
import type { WikiBlockName } from './blockRules.ts';
import { wikiLinkGroups } from './wikiConnections.ts';
import { parseWikiBlocks, wikiSketchSource, type WikiNode } from './wikiDomain.ts';
import type { WikiPageView, WikiTreeTopic, WikiTopicView } from './wikiTypes.ts';

const WORDS = {
  ko: {
    step: (n: number, of: number) => `${n}단계 / ${of}단계`, predict: '예측해 볼 답', check: '확인', answer: '답', why: '이유', edge: '경계', assume: '가정',
    figure: (n: number) => `그림 ${n}`, drawn: '그림 속 글자', links: '이어진 문서', sources: '출처', read: '읽은 날',
    rights: '© hello-mansoo. 읽고, 링크하고, 인용할 수 있어요. 통째로 옮겨 싣기 전에는 물어봐 주세요.',
  },
  en: {
    step: (n: number, of: number) => `Step ${n} of ${of}`, predict: 'Answer to predict', check: 'Check', answer: 'Answer', why: 'Why', edge: 'Careful', assume: 'Assumption',
    figure: (n: number) => `Figure ${n}`, drawn: 'Words in the picture', links: 'Connected pages', sources: 'Sources', read: 'read on',
    rights: '© hello-mansoo. Read it, link to it, quote it. Please ask before you republish it.',
  },
};

/** The address of a page or a topic in this form. Korean is the plain one, as on the site. */
export const wikiMarkdownPath = (id: string, lang: WikiLang) => `/${id}${lang === 'en' ? '.en' : ''}.md`;

const CODE = /(^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\2[ \t]*$|`[^`\n]+`)/m;
/** Links to other pages become whole addresses that lead to the same form of them. Code stays as it is. */
function linked(text: string, lang: WikiLang, site: string): string {
  const found = CODE.exec(text);
  const prose = (part: string) => part.replace(/\]\(\/([a-z0-9-]+(?:\/[a-z0-9-]+)?)(?:#[^)\s]*)?\)/g, (_, id: string) => `](${site}${wikiMarkdownPath(id, lang)})`);
  return found ? prose(text.slice(0, found.index)) + found[0] + linked(text.slice(found.index + found[0].length), lang, site) : prose(text);
}

/** What a step writes into the picture that was not there a step before. Arrows and crosses say nothing without the picture. */
function drawn(frame: SketchFrame, before: SketchFrame | undefined) {
  const old = new Map(before?.els.map((el) => [el.id, el.type === 'text' ? el.text : '']));
  return frame.els.flatMap((el) => (el.type === 'text' && /[\p{L}\p{N}]/u.test(el.text) && old.get(el.id) !== el.text ? [el.text.trim()] : []));
}

function figure(source: string, no: number, lang: WikiLang) {
  const w = WORDS[lang];
  const spec = parseWikiSketch(source);
  const { frames } = buildWikiSketch(spec, { lang, narrow: false });
  const steps = frames.map((frame, i) => {
    // A computed figure says in `state` what it holds. In any other one, the words beside the shapes do
    const more = frame.state ? [`\`${frame.state.replace(/\s{2,}/g, ' · ')}\``] : spec.kind === 'frames' ? [drawn(frame, frames[i - 1]).join(' / ')].filter(Boolean).map((it) => `${w.drawn}: ${it}`) : [];
    return [`${i + 1}. ${frame.title ? `**${frame.title}**: ` : ''}${sketchNoteText(frame.note).replace(/\s*\n\s*/g, ' ')}`, ...more.map((it) => `   - ${it}`)].join('\n');
  });
  return [`**${w.figure(no)}${spec.caption ? `. ${spec.caption}` : ''}**`, steps.join('\n')].join('\n\n');
}

/** The text of a page without the `:::` blocks: each of them as what it says. */
export function wikiBodyMarkdown(body: string, lang: WikiLang, site: string): string {
  const w = WORDS[lang];
  let figures = 0;
  const all = (nodes: WikiNode[]) => nodes.map((node) => (node.kind === 'markdown' ? linked(node.text.trim(), lang, site) : FORMS[node.name](node.children))).filter(Boolean).join('\n\n');
  const aside = (label: string) => (nodes: WikiNode[]) => `**${label}**\n\n${all(nodes)}`.split('\n').map((line) => `> ${line}`.trimEnd()).join('\n');
  /** What a new block is called here. One without a form does not compile. */
  const FORMS: Record<WikiBlockName, (nodes: WikiNode[]) => string> = {
    steps: (nodes) => nodes.map((step, i) => `**${w.step(i + 1, nodes.length)}**\n\n${all([step])}`).join('\n\n'),
    step: all,
    predict: (nodes) => `**${w.predict}**\n\n${all(nodes)}`,
    // The first paragraph asks, the rest answers, as on the screen (blocks/Check.tsx)
    check: (nodes) => {
      const [question, ...answer] = all(nodes).split(/\n\s*\n/);
      return [`**${w.check}**`, question, ...(answer.length ? [`**${w.answer}**`, ...answer] : [])].join('\n\n');
    },
    compare: all,
    col: all,
    why: aside(w.why),
    edge: aside(w.edge),
    assume: aside(w.assume),
    sketch: (nodes) => figure(wikiSketchSource({ kind: 'block', name: 'sketch', children: nodes }), (figures += 1), lang),
    fold: all,
  };
  return all(parseWikiBlocks(body));
}

/** YAML takes any JSON string as it is. */
const front = (fields: Record<string, string | null | undefined>) => ['---', ...Object.entries(fields).flatMap(([key, value]) => (value ? [`${key}: ${JSON.stringify(value)}`] : [])), '---'].join('\n');
const other = (lang: WikiLang): WikiLang => (lang === 'en' ? 'ko' : 'en');

export function wikiPageMarkdown(view: WikiPageView, lang: WikiLang, site: string): string {
  const w = WORDS[lang];
  const { page } = view;
  const { title, summary, body } = (lang === 'en' && view.en) || page;
  const nameOf = (it: { title: string; titleEn: string }) => (lang === 'en' && it.titleEn) || it.title;
  const links = wikiLinkGroups(view, lang).flatMap(({ label, items }) => items.map((it) =>
    // Why two pages are connected is written in Korean only
    `- ${label}: [${nameOf(it.page)}](${site}${wikiMarkdownPath(it.page.id, lang)})${lang === 'ko' ? ` - ${it.reason}` : ''}`));
  const sources = view.sources.map((it, i) => `${i + 1}. ${[it.url ? `[${it.title}](${it.url})` : it.title, it.publisher, it.accessed && `${w.read} ${it.accessed}`].filter(Boolean).join(', ')}`);
  return `${[
    front({
      title, description: summary, url: `${site}/${page.id}`, language: lang, translation: view.en && `${site}${wikiMarkdownPath(page.id, other(lang))}`,
      topic: lang === 'en' ? `${page.topicTitleEn} > ${page.sectionTitleEn}` : `${page.topicTitle} > ${page.sectionTitle}`, as_of: page.asOf, rights: w.rights,
    }),
    `# ${title}`, summary, wikiBodyMarkdown(body, lang, site),
    ...(links.length ? [`## ${w.links}`, links.join('\n')] : []),
    ...(sources.length ? [`## ${w.sources}`, sources.join('\n')] : []),
  ].join('\n\n')}\n`;
}

/** A topic: its introduction, then every page in the order it is meant to be read. */
export function wikiTopicMarkdown(topic: WikiTreeTopic, view: WikiTopicView, summaries: Record<string, string>, lang: WikiLang, site: string): string {
  const en = lang === 'en';
  const nameOf = (it: { title: string; titleEn: string }) => (en && it.titleEn) || it.title;
  const summary = en ? topic.summaryEn : topic.summary;
  return `${[
    front({ title: nameOf(topic), description: summary, url: `${site}/${topic.slug}`, language: lang, translation: `${site}${wikiMarkdownPath(topic.slug, other(lang))}`, rights: WORDS[lang].rights }),
    `# ${nameOf(topic)}`, summary, wikiBodyMarkdown(en ? view.topic.overviewEn : view.topic.overview, lang, site),
    ...topic.sections.flatMap((section) => [`## ${nameOf(section)}`, section.pages.map((it) => `- [${nameOf(it)}](${site}${wikiMarkdownPath(it.id, lang)}): ${summaries[it.id]}`).join('\n')]),
  ].join('\n\n')}\n`;
}

/** /llms.txt (llmstxt.org): what this is and where to go on. It names the topics only; each of them names its pages. */
export function wikiGuide(name: string, description: string, topics: WikiTreeTopic[], site: string): string {
  const list = (lang: WikiLang) => topics.map((t) => `- [${lang === 'en' ? t.titleEn : t.title}](${site}${wikiMarkdownPath(t.slug, lang)}): ${lang === 'en' ? t.summaryEn : t.summary}`).join('\n');
  return `${[
    `# ${name}`, `> ${description}`,
    `${topics.reduce((sum, t) => sum + t.pageCount, 0)} pages in ${topics.length} topics, each in Korean and in English. Every page is also plain Markdown, with the steps of its figures in words: put \`.md\` (Korean) or \`.en.md\` (English) behind its address, or ask for it with \`Accept: text/markdown\`.`,
    `When you quote a page, please link to the address in its \`url\`, without \`.md\`. ${WORDS.en.rights}`,
    '## Topics in English', list('en'), '## Topics in Korean', list('ko'),
    '## Optional', `- [Sitemap](${site}/sitemap.xml): every page`,
  ].join('\n\n')}\n`;
}
