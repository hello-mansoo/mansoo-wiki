// Database rows → the files of the public copy. Pure: no network, no disk, so the rules can be tested on their own.
// `rules` is content.private.mjs (its shape: content.private.example.mjs).

/** Apply one file's rewrite rules; every rule must hit. */
function rewrite(name, text, rules = []) {
  let out = text;
  for (const rule of rules) {
    const label = rule.line ?? rule.from ?? rule.text;
    const before = out;
    if (rule.text) out = out.split(rule.text).join(rule.to);
    else {
      out = out
        .split('\n')
        .flatMap((line) => {
          if (rule.line) return line.startsWith(rule.line) ? (rule.to === null ? [] : [rule.to]) : [line];
          const start = line.indexOf(rule.from);
          if (start < 0) return [line];
          const end = rule.until ? line.indexOf(rule.until, start) : line.length;
          if (end < 0) return [line];
          return [line.slice(0, start) + rule.to + line.slice(end)];
        })
        .join('\n');
    }
    if (out === before) throw new Error(`${name}: 바꿀 문장을 찾지 못했어요 → "${label}". 원문이 바뀌었는지 보고 content.private.mjs를 고쳐 주세요.`);
  }
  return out;
}

const drop = (value) => value === null || value === undefined || value === '' || (Array.isArray(value) && !value.length);
const compact = (object) => Object.fromEntries(Object.entries(object).filter(([, value]) => !drop(value)));

function pageFile(front, body) {
  // One link or source per line, so a change to one of them shows as one line in the diff.
  const lines = Object.entries(front).map(([key, value]) =>
    (key === 'links' || key === 'sources') && value.length
      ? `  ${JSON.stringify(key)}: [\n${value.map((row) => `    ${JSON.stringify(row)}`).join(',\n')}\n  ]`
      : `  ${JSON.stringify(key)}: ${JSON.stringify(value)}`);
  return `---\n{\n${lines.join(',\n')}\n}\n---\n${body.trim()}\n`;
}

export function publish(raw, rules, extraWords = []) {
  const { PRIVATE_PAGES, PRIVATE_PATTERNS, PRIVATE_SOURCE_KINDS, PRIVATE_TOPICS, REWRITES } = rules;
  const files = new Map();
  const topics = raw.topics.filter((t) => !PRIVATE_TOPICS.includes(t.slug));
  const topicById = new Map(topics.map((t) => [t.id, t]));
  const keyOf = (p) => `${topicById.get(p.topic)?.slug}/${p.slug}`;
  const allPages = raw.pages.filter((p) => topicById.has(p.topic));
  const pages = allPages.filter((p) => !PRIVATE_PAGES.includes(keyOf(p)));
  for (const key of PRIVATE_PAGES) if (!allPages.some((p) => keyOf(p) === key)) throw new Error(`비공개 목록의 ${key} 문서가 원본에 없어요. 주소가 바뀌었는지 확인해 주세요.`);
  const pageById = new Map(pages.map((p) => [p.id, p]));
  const english = new Map((raw.translations ?? []).map((t) => [t.page, t]));

  const catalog = {
    categories: raw.categories
      .map((c) => ({
        slug: c.slug,
        title: c.title,
        titleEn: c.titleEn,
        topics: topics.filter((t) => t.category === c.id).map((t) => ({
          slug: t.slug,
          title: t.title,
          titleEn: t.titleEn,
          summary: t.summary,
          summaryEn: t.summaryEn,
          sections: raw.sections.filter((s) => s.topic === t.id)
            .map((s) => ({ slug: s.slug, title: s.title, titleEn: s.titleEn, pages: pages.filter((p) => p.section === s.id).map((p) => p.slug) }))
            .filter((s) => s.pages.length),
        })),
      }))
      .filter((c) => c.topics.length),
  };
  const listed = catalog.categories.flatMap((c) => c.topics.flatMap((t) => t.sections.flatMap((s) => s.pages))).length;
  if (listed !== pages.length) throw new Error(`섹션에 들지 않은 문서가 ${pages.length - listed}개 있어요.`);
  files.set('catalog.json', `${JSON.stringify(catalog, null, 2)}\n`);

  for (const t of topics) {
    files.set(`topics/${t.slug}.md`, `${rewrite(`topics/${t.slug}.md`, t.overview, REWRITES[`topics/${t.slug}.md`]).trim()}\n`);
    if (t.overviewEn) files.set(`topics/${t.slug}.en.md`, `${rewrite(`topics/${t.slug}.en.md`, t.overviewEn, REWRITES[`topics/${t.slug}.en.md`]).trim()}\n`);
  }

  let droppedLinks = 0;
  let droppedSources = 0;
  for (const p of pages) {
    const key = keyOf(p);
    const links = raw.links.filter((l) => l.from === p.id);
    const kept = links.filter((l) => pageById.has(l.to));
    droppedLinks += links.length - kept.length;
    const sources = (raw.sources ?? []).filter((s) => s.page === p.id);
    const open = sources.filter((s) => !PRIVATE_SOURCE_KINDS.includes(s.kind));
    droppedSources += sources.length - open.length;
    const en = english.get(p.id);
    files.set(`pages/${key}.md`, pageFile(compact({
      title: p.title,
      titleEn: p.titleEn,
      summary: p.summary,
      kind: p.kind,
      difficulty: p.difficulty,
      tags: p.tags,
      asOf: p.asOf,
      reviewAfter: p.reviewAfter,
      enStale: en && en.sourceRevision < p.revision ? true : null,
      links: kept.map((l) => ({ to: keyOf(pageById.get(l.to)), kind: l.kind, reason: l.reason })),
      sources: open.map((s) => compact({ title: s.title, url: s.url, publisher: s.publisher, kind: s.kind, accessed: s.accessed })),
    }), rewrite(`pages/${key}.md`, p.body, REWRITES[`pages/${key}.md`])));
    if (en) files.set(`pages/${key}.en.md`, pageFile({ title: en.title, summary: en.summary }, rewrite(`pages/${key}.en.md`, en.body, REWRITES[`pages/${key}.en.md`])));
  }

  for (const name of Object.keys(REWRITES)) if (!files.has(name)) throw new Error(`content.private.mjs의 ${name} 규칙에 맞는 파일이 없어요.`);

  const escaped = extraWords.map((word) => new RegExp(word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'));
  const hidden = [...PRIVATE_PAGES, ...PRIVATE_TOPICS.map((slug) => `/wiki/${slug}`)];
  const leaks = [];
  for (const [name, text] of files) {
    text.split('\n').forEach((line, index) => {
      const hit = [...PRIVATE_PATTERNS, ...escaped].find((pattern) => pattern.test(`${name}: ${line}`)) ?? hidden.find((key) => line.includes(key));
      if (hit) leaks.push(`${name}:${index + 1}  ${hit}`);
    });
  }
  if (leaks.length) throw new Error(`공개하면 안 되는 말이 남아 있어서 아무것도 쓰지 않았어요.\n${leaks.join('\n')}`);

  return {
    files,
    report: [
      `문서 ${pages.length}개 (영어 ${pages.filter((p) => english.has(p.id)).length}개), 토픽 ${topics.length}개를 가져왔어요.`,
      `뺀 것: 문서 ${raw.pages.length - pages.length}개, 그 문서로 가던 연결 ${droppedLinks}개, 비공개 출처 ${droppedSources}개. 바꿔 쓴 파일 ${Object.keys(REWRITES).length}개.`,
    ],
  };
}
