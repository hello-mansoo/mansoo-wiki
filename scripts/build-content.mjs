#!/usr/bin/env node
// npm run content:build (runs before dev and build)
// content/ → what the site reads: src/generated/ (tree, search) and public/data/ (one JSON a page, a topic, and the offline copy).
// Stops on anything a reader would meet as a broken page: bad front matter, unknown blocks, links to pages that are not there.
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseWikiFrontMatter, parseWikiTranslationFront, splitWikiFile, validateWikiBody } from '../src/wiki/wikiDomain.ts';
import { searchDoc } from '../src/wiki/wikiSearch.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const content = path.join(root, 'content');
// The site's fonts have 「 」 but not their half-width twins.
const read = (name) => readFileSync(path.join(content, name), 'utf8').replace(/｢/g, '「').replace(/｣/g, '」');
const has = (name) => existsSync(path.join(content, name));
const hash = (value) => createHash('sha256').update(typeof value === 'string' ? value : JSON.stringify(value)).digest('hex').slice(0, 12);

/** Reserved by the site's own routes, so no topic may take them. */
const RESERVED = new Set(['api', 'data', 'fonts', 'icons', 'alpaca', 'offline', 'print', 'search', 'wiki']);

const problems = [];
const note = (file, error) => problems.push(`${file}: ${error.problems ? error.problems.join('; ') : error.message}`);

const catalog = JSON.parse(read('catalog.json'));
const topics = catalog.categories.flatMap((c) => c.topics);
const known = new Set(topics.flatMap((t) => t.sections.flatMap((s) => s.pages.map((slug) => `${t.slug}/${slug}`))));
for (const t of topics) if (RESERVED.has(t.slug)) problems.push(`catalog.json: 토픽 주소 ${t.slug}는 사이트가 쓰는 이름이에요`);
for (const dir of readdirSync(path.join(content, 'pages')))
  for (const file of readdirSync(path.join(content, 'pages', dir)))
    if (!known.has(`${dir}/${file.replace(/(\.en)?\.md$/, '')}`)) problems.push(`pages/${dir}/${file}: catalog.json에 없는 문서예요`);

/** Links in a body go to this site's addresses, and only to pages that exist. */
function siteLinks(file, body) {
  return body.replace(/\]\(\/wiki\/([^)\s#]*)(#[^)\s]*)?\)/g, (whole, target, anchor = '') => {
    if (!known.has(target) && !topics.some((t) => t.slug === target)) problems.push(`${file}: 없는 문서로 가는 링크 /wiki/${target}`);
    return `](/${target}${anchor})`;
  });
}

const pages = new Map();
for (const t of topics)
  for (const s of t.sections)
    for (const slug of s.pages) {
      const id = `${t.slug}/${slug}`;
      const file = `pages/${id}.md`;
      try {
        const { front: raw, body: rawBody } = splitWikiFile(read(file));
        const front = parseWikiFrontMatter(raw, known, id);
        const body = siteLinks(file, rawBody.trim());
        validateWikiBody(body);
        let en = null;
        if (has(`pages/${id}.en.md`)) {
          const split = splitWikiFile(read(`pages/${id}.en.md`));
          const enBody = siteLinks(`pages/${id}.en.md`, split.body.trim());
          validateWikiBody(enBody);
          en = { ...parseWikiTranslationFront(split.front), body: enBody, stale: raw.enStale === true };
        }
        pages.set(id, { id, topic: t, section: s, slug, front, body, en });
      } catch (error) {
        note(file, error);
      }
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
    topic: { slug: t.slug, title: t.title, titleEn: t.titleEn, summary: t.summary, summaryEn: t.summaryEn, overview: siteLinks(`topics/${t.slug}.md`, read(`topics/${t.slug}.md`).trim()), overviewEn: has(`topics/${t.slug}.en.md`) ? siteLinks(`topics/${t.slug}.en.md`, read(`topics/${t.slug}.en.md`).trim()) : '' },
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

const data = path.join(root, 'public/data');
rmSync(data, { recursive: true, force: true });
for (const [name, text] of out) {
  mkdirSync(path.dirname(path.join(data, name)), { recursive: true });
  writeFileSync(path.join(data, name), text);
}
const generated = path.join(root, 'src/generated');
mkdirSync(generated, { recursive: true });
writeFileSync(path.join(generated, 'tree.json'), JSON.stringify(tree));
writeFileSync(path.join(generated, 'search.json'), JSON.stringify(list.map((p) => searchDoc(JSON.parse(out.get(`pages/${p.id}.json`))))));

// The two reading fonts load only when picked, from this site: the stylesheet and the small files it names.
for (const [name, weights] of [['nanum-myeongjo', ['400', '700']], ['nanum-pen-script', ['400']]]) {
  const from = path.join(root, 'node_modules/@fontsource', name);
  const to = path.join(root, 'public/fonts', name);
  rmSync(to, { recursive: true, force: true });
  mkdirSync(to, { recursive: true });
  cpSync(path.join(from, 'LICENSE'), path.join(to, 'LICENSE'));
  const css = weights.map((w) => readFileSync(path.join(from, `${w}.css`), 'utf8')).join('\n').replace(/,\s*url\([^)]*\.woff\)\s*format\(['"]woff['"]\)/g, '').replace(/url\(\.\/files\//g, 'url(');
  for (const [, file] of css.matchAll(/url\(([^)]+\.woff2)\)/g)) cpSync(path.join(from, 'files', file), path.join(to, file));
  writeFileSync(path.join(to, 'font.css'), css);
}

const mb = (n) => `${(n / 1024 / 1024).toFixed(1)}MB`;
console.log(`문서 ${list.length}개, 토픽 ${topics.length}개, 연결 ${links.length}개를 만들었어요 (화면 데이터 ${mb([...out].filter(([n]) => n.startsWith('pages/')).reduce((n, [, v]) => n + Buffer.byteLength(v), 0))}).`);
