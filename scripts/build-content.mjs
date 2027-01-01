#!/usr/bin/env node
// npm run content:build (runs before dev and build)
// content/ → what the site reads: src/generated/ (tree, search), public/data/ (one JSON a page, a topic, and the offline copy)
// and, for assistants, public/md/ and public/llms.txt (the same pages as plain Markdown).
// Stops on anything a reader would meet as a broken page: bad front matter, unknown blocks, links to pages that are not there.
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fontFolder, READING_FONTS } from '../src/lib/readingFonts.ts';
import { SITE, siteUrl } from '../src/lib/site.ts';
import { parseWikiBlocks, parseWikiFrontMatter, parseWikiTranslationFront, splitWikiFile, validateWikiBody, WIKI_SLUG, wikiHeadings, wikiSketchSource } from '../src/wiki/model/wikiDomain.ts';
import { wikiGuide, wikiMarkdownPath, wikiPageMarkdown, wikiTopicMarkdown } from '../src/wiki/model/wikiMarkdown.ts';
import { searchDoc } from '../src/wiki/model/wikiSearch.ts';
import { parseWikiSketch } from '../src/wiki/sketch/index.ts';
import { RESERVED } from './reserved.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const content = path.join(root, 'content');
// The site's fonts have 「 」 but not their half-width twins.
const read = (name) => readFileSync(path.join(content, name), 'utf8').replace(/｢/g, '「').replace(/｣/g, '」');
const has = (name) => existsSync(path.join(content, name));
const hash = (value) => createHash('sha256').update(typeof value === 'string' ? value : JSON.stringify(value)).digest('hex').slice(0, 12);

const problems = [];
const note = (file, error) => problems.push(`${file}: ${error.problems ? error.problems.join('; ') : error.message}`);

const catalog = JSON.parse(read('catalog.json'));
const topics = catalog.categories.flatMap((c) => c.topics);
const ids = topics.flatMap((t) => t.sections.flatMap((s) => s.pages.map((slug) => `${t.slug}/${slug}`)));
const known = new Set(ids);
for (const list of [topics.map((t) => t.slug), ids]) for (const twice of new Set(list.filter((id, i) => list.indexOf(id) !== i))) problems.push(`catalog.json: ${twice}가 두 번 있어요`);
for (const id of [...topics.map((t) => t.slug), ...ids]) if (!id.split('/').every((part) => WIKI_SLUG.test(part))) problems.push(`catalog.json: 주소 ${id}에는 영어 소문자, 숫자, -만 쓸 수 있어요`);
/** What the screens show of a category, a topic and a section. A missing one would be an empty heading. */
const named = (what, it, ...keys) => keys.forEach((key) => typeof it[key] === 'string' && it[key].trim() || problems.push(`catalog.json: ${what} ${it.slug}에 ${key}가 없어요`));
for (const c of catalog.categories) named('분류', c, 'title', 'titleEn');
for (const t of topics) {
  named('토픽', t, 'title', 'titleEn', 'summary', 'summaryEn');
  for (const s of t.sections) named(`${t.slug}의 묶음`, s, 'title', 'titleEn');
  if (RESERVED.has(t.slug)) problems.push(`catalog.json: 토픽 주소 ${t.slug}는 사이트가 쓰는 이름이에요`);
}
for (const dir of readdirSync(path.join(content, 'pages')))
  for (const file of readdirSync(path.join(content, 'pages', dir)))
    if (!known.has(`${dir}/${file.replace(/(\.en)?\.md$/, '')}`)) problems.push(`pages/${dir}/${file}: catalog.json에 없는 문서예요`);

/** Pages that changed their address, old → new. Readers keep old links and marks, so a line here stays for good. */
const moved = has('moved.json') ? JSON.parse(read('moved.json')) : {};
for (const [from, to] of Object.entries(moved)) {
  if (known.has(from)) problems.push(`moved.json: ${from}에는 아직 문서가 있어요`);
  if (!known.has(to)) problems.push(`moved.json: 옮긴 곳 ${to}에 문서가 없어요`);
}

/** Links in a body go to this site's addresses, and only to pages that exist. Any other link is a full https address. */
function siteLinks(file, body) {
  const prose = body.replace(/^(`{3,}|~{3,})[\s\S]*?^\1\s*$/gm, '').replace(/`[^`\n]*`/g, '');
  for (const [, to] of prose.matchAll(/(?:\]\(\s*|^\[[^\]]+\]:\s*)<?([^)\s>]+)>?(?=\s*\)|\s+["']|\s*$)/gm))
    if (!/^(https:\/\/[^\s…]+\.|\/wiki\/|#)/.test(to)) problems.push(`${file}: 링크 ${to}는 /wiki/<토픽>/<문서>나 https:// 주소로 적어 주세요`);
  if (/!\[[^\]]*\]\(/.test(prose)) problems.push(`${file}: 그림은 ::: sketch나 mermaid로 넣어 주세요. 그림 파일은 아직 보여 주지 못해요`);
  if (/\]\(\s*<?\/wiki\/[^)\s]*\s+["'][^)]*\)|^\[[^\]]+\]:\s*<?\/wiki\//m.test(prose)) problems.push(`${file}: 이 위키로 가는 링크는 [글](/wiki/<토픽>/<문서>) 모양으로만 적어 주세요`);
  return body.replace(/\]\(\/wiki\/([^)\s#]*)(#[^)\s]*)?\)/g, (whole, target, anchor = '') => {
    if (!known.has(target) && !topics.some((t) => t.slug === target)) problems.push(`${file}: 없는 문서로 가는 링크 /wiki/${target}`);
    return `](/${target}${anchor})`;
  });
}

/** What a page is made of, whatever its language: how many headings, which blocks, how many steps each figure has. */
function outline(body) {
  const steps = (block) => parseWikiSketch(wikiSketchSource(block)).frames?.length ?? '';
  const walk = (nodes) => nodes.flatMap((n) => (n.kind !== 'block' ? [] : n.name === 'sketch' ? [`sketch ${steps(n)}`] : [n.name, ...walk(n.children)]));
  return [`## ${wikiHeadings(body).length}`, ...walk(parseWikiBlocks(body))];
}
/** Korean and English say the same thing. Only a reader can tell whether they do; this finds a part that is in one of them only. */
function sameShape(file, enFile, ko, en) {
  const [a, b] = [outline(ko), outline(en)];
  const at = a.findIndex((part, i) => part !== b[i]);
  if (at >= 0 || a.length !== b.length) problems.push(`${enFile}: ${file}과 구성이 달라요. ${(at < 0 ? a.length : at) + 1}번째에서 한국어는 ${a[at] ?? '끝'}, 영어는 ${b[at < 0 ? a.length : at] ?? '끝'}`);
  if ((en.match(/[가-힣]/g) ?? []).length > en.length * 0.05) problems.push(`${enFile}: 한국어로 쓰여 있어요`);
}

/** A file's text, ready to show. Every problem in it is noted under its own name, and the build stops before it writes. */
function checked(file, take) {
  try {
    const { body, ...rest } = take(read(file));
    const ready = siteLinks(file, body.trim());
    validateWikiBody(ready);
    return { ...rest, body: ready };
  } catch (error) {
    note(file, error);
    return null;
  }
}
/** The same for an English file, which every topic and page has too. */
const english = (file, take) => (has(file) ? checked(file, take) : void problems.push(`${file}: 영어판이 없어요`));

const intros = new Map();
for (const t of topics) {
  const [ko, en] = [`topics/${t.slug}.md`, `topics/${t.slug}.en.md`];
  const intro = { ko: checked(ko, (body) => ({ body }))?.body, en: english(en, (body) => ({ body }))?.body };
  if (intro.ko && intro.en) sameShape(ko, en, intro.ko, intro.en);
  intros.set(t, intro);
}

const pages = new Map();
for (const t of topics)
  for (const s of t.sections)
    for (const slug of s.pages) {
      const id = `${t.slug}/${slug}`;
      const [file, enFile] = [`pages/${id}.md`, `pages/${id}.en.md`];
      const page = checked(file, (text) => {
        const { front, body } = splitWikiFile(text);
        return { front: parseWikiFrontMatter(front, known, id), stale: front.enStale === true, body };
      });
      const en = english(enFile, (text) => {
        const { front, body } = splitWikiFile(text);
        return { ...parseWikiTranslationFront(front), body };
      });
      if (page && en) sameShape(file, enFile, page.body, en.body);
      if (page && !page.front.sources.length) problems.push(`${file}: 출처(sources)가 하나도 없어요`);
      if (page) pages.set(id, { id, topic: t, section: s, slug, front: page.front, body: page.body, en: en && { ...en, stale: page.stale } });
    }
if (problems.length) {
  console.error(`문서를 읽지 못했어요.\n${problems.join('\n')}`);
  process.exit(1);
}

const stub = (p) => ({ id: p.id, topic: p.topic.slug, slug: p.slug, title: p.front.title, titleEn: p.front.titleEn, summary: p.front.summary, kind: p.front.kind, hasEn: Boolean(p.en) });
const list = [...pages.values()];
const links = list.flatMap((from) => from.front.links.map((l) => ({ from, to: pages.get(l.to), kind: l.kind, reason: l.reason })));

const out = new Map();
const put = (name, value) => out.set(name, JSON.stringify(value));
const manifest = { topics: {} };
for (const t of topics) {
  const own = list.filter((p) => p.topic === t);
  const topicView = {
    topic: { slug: t.slug, title: t.title, titleEn: t.titleEn, summary: t.summary, summaryEn: t.summaryEn, overview: intros.get(t).ko, overviewEn: intros.get(t).en },
    pages: own.map(stub),
    links: links.filter((l) => l.from.topic === t || l.to.topic === t).map((l) => ({
      kind: l.kind, reason: l.reason,
      fromId: l.from.id, fromTopic: l.from.topic.slug, fromSlug: l.from.slug, fromTitle: l.from.front.title, fromTitleEn: l.from.front.titleEn, fromKind: l.from.front.kind,
      toId: l.to.id, toTopic: l.to.topic.slug, toSlug: l.to.slug, toTitle: l.to.front.title, toTitleEn: l.to.front.titleEn, toKind: l.to.front.kind,
    })),
  };
  put(`topics/${t.slug}.json`, topicView);
  const entry = { view: hash(topicView), bytes: 0, pages: {} };
  const bundle = { topic: topicView, pages: {} };
  own.forEach((p, index) => {
    const view = {
      page: {
        id: p.id, topic: t.slug, topicTitle: t.title, topicTitleEn: t.titleEn, sectionTitle: p.section.title, sectionTitleEn: p.section.titleEn, slug: p.slug,
        title: p.front.title, titleEn: p.front.titleEn, summary: p.front.summary, kind: p.front.kind, difficulty: p.front.difficulty, tags: p.front.tags, body: p.body,
        asOf: p.front.asOf, reviewAfter: p.front.reviewAfter,
        // Changes only when this page's own words change; a mark remembers it to say "the page changed in between".
        hash: hash([p.front.title, p.front.summary, p.body, p.en?.body ?? '']),
      },
      outgoing: links.filter((l) => l.from === p).map((l) => ({ kind: l.kind, reason: l.reason, page: stub(l.to) })),
      incoming: links.filter((l) => l.to === p).map((l) => ({ kind: l.kind, reason: l.reason, page: stub(l.from) })),
      sources: p.front.sources.map(({ title, url, publisher, accessed }) => ({ title, url: url ?? null, publisher: publisher ?? '', accessed: accessed ?? null })),
      previous: index > 0 ? stub(own[index - 1]) : null,
      next: index < own.length - 1 ? stub(own[index + 1]) : null,
      en: p.en,
    };
    put(`pages/${p.id}.json`, view);
    const size = Buffer.byteLength(out.get(`pages/${p.id}.json`));
    entry.pages[p.slug] = [hash(view), size];
    entry.bytes += size;
    bundle.pages[p.slug] = view;
  });
  put(`bundles/${t.slug}.json`, bundle);
  manifest.topics[t.slug] = entry;
}
put('manifest.json', manifest);

const tree = {
  categories: catalog.categories.map((c) => ({
    slug: c.slug, title: c.title, titleEn: c.titleEn,
    topics: c.topics.map((t) => ({
      slug: t.slug, title: t.title, titleEn: t.titleEn, summary: t.summary, summaryEn: t.summaryEn,
      pageCount: t.sections.reduce((n, s) => n + s.pages.length, 0),
      sections: t.sections.map((s) => ({
        slug: s.slug, title: s.title, titleEn: s.titleEn,
        pages: s.pages.map((slug) => { const p = pages.get(`${t.slug}/${slug}`); return { id: p.id, slug, title: p.front.title, titleEn: p.front.titleEn, hasEn: Boolean(p.en) }; }),
      })),
    })),
  })),
};

/** The same pages for assistants. */
const plain = new Map();
const made = (name) => JSON.parse(out.get(name));
const shown = tree.categories.flatMap((c) => c.topics);
for (const lang of ['ko', 'en']) {
  for (const p of list) plain.set(wikiMarkdownPath(p.id, lang), wikiPageMarkdown(made(`pages/${p.id}.json`), lang, siteUrl));
  const summaries = Object.fromEntries(list.map((p) => [p.id, lang === 'en' ? p.en.summary : p.front.summary]));
  for (const t of shown) plain.set(wikiMarkdownPath(t.slug, lang), wikiTopicMarkdown(t, made(`topics/${t.slug}.json`), summaries, lang, siteUrl));
}

/** Fills a folder of public/ anew. */
function fill(folder, files) {
  const to = path.join(root, 'public', folder);
  rmSync(to, { recursive: true, force: true });
  for (const [name, text] of files) {
    mkdirSync(path.dirname(path.join(to, name)), { recursive: true });
    writeFileSync(path.join(to, name), text);
  }
}
fill('data', out);
fill('md', plain);
writeFileSync(path.join(root, 'public/llms.txt'), wikiGuide(SITE.name, SITE.descriptionEn, shown, siteUrl));
const generated = path.join(root, 'src/generated');
mkdirSync(generated, { recursive: true });
writeFileSync(path.join(generated, 'tree.json'), JSON.stringify(tree));
writeFileSync(path.join(generated, 'moved.json'), JSON.stringify(moved));
writeFileSync(path.join(generated, 'search.json'), JSON.stringify(list.map((p) => searchDoc(JSON.parse(out.get(`pages/${p.id}.json`))))));

// A reading font loads only when picked, from this site: the stylesheet and the small files it names.
for (const old of readdirSync(path.join(root, 'public/fonts')).filter((name) => /-\d/.test(name))) rmSync(path.join(root, 'public/fonts', old), { recursive: true });
for (const font of Object.values(READING_FONTS).filter(Boolean)) {
  const { name, version, weights } = font;
  const from = path.join(root, 'node_modules/@fontsource', name);
  const installed = JSON.parse(readFileSync(path.join(from, 'package.json'), 'utf8')).version;
  if (installed !== version) throw new Error(`src/lib/readingFonts.ts: ${name}의 version을 ${installed}로 바꿔 주세요`);
  const to = path.join(root, 'public', fontFolder(font));
  mkdirSync(to, { recursive: true });
  cpSync(path.join(from, 'LICENSE'), path.join(to, 'LICENSE'));
  const css = weights.map((w) => readFileSync(path.join(from, `${w}.css`), 'utf8')).join('\n').replace(/,\s*url\([^)]*\.woff\)\s*format\(['"]woff['"]\)/g, '').replace(/url\(\.\/files\//g, 'url(');
  for (const [, file] of css.matchAll(/url\(([^)]+\.woff2)\)/g)) cpSync(path.join(from, 'files', file), path.join(to, file));
  writeFileSync(path.join(to, 'font.css'), css);
}

const mb = (n) => `${(n / 1024 / 1024).toFixed(1)}MB`;
console.log(`문서 ${list.length}개, 토픽 ${topics.length}개, 연결 ${links.length}개를 만들었어요 (화면 데이터 ${mb([...out].filter(([n]) => n.startsWith('pages/')).reduce((n, [, v]) => n + Buffer.byteLength(v), 0))}).`);
