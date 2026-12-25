#!/usr/bin/env node
// npm run content:pull
// Copies the wiki from the private database (one read-only transaction) into content/, leaving out what
// content.private.mjs holds back. Private text never reaches this repository: exclusions and rewrites run before
// anything is written, and a leftover private word stops the pull with nothing written.
// .env.local: WIKI_DB_COMMAND = the shell command that runs psql on stdin; PRIVATE_WORDS = extra words, comma separated.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { publish } from './publish.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const command = process.env.WIKI_DB_COMMAND;
if (!command) {
  console.error('.env.local에 WIKI_DB_COMMAND(표준 입력으로 psql을 돌리는 명령)를 적어 주세요. CONTRIBUTING.md를 보세요.');
  process.exit(1);
}

const rulesFile = path.join(root, 'content.private.mjs');
if (!existsSync(rulesFile)) {
  console.error('content.private.mjs가 없어서 멈췄어요. 이 파일이 비공개 문서를 막아요. content.private.example.mjs를 복사해 채워 주세요.');
  process.exit(1);
}
const rules = await import(pathToFileURL(rulesFile).href);

const SQL = `
BEGIN READ ONLY;
SET statement_timeout = '30s';
SELECT json_build_object(
  'categories', (SELECT json_agg(json_build_object('id', id, 'slug', slug, 'title', title, 'titleEn', title_en) ORDER BY sort_order, slug) FROM wiki_categories WHERE archived_at IS NULL),
  'topics', (SELECT json_agg(json_build_object('id', id, 'category', category_id, 'slug', slug, 'title', title, 'titleEn', title_en, 'summary', summary, 'summaryEn', summary_en, 'overview', overview_md, 'overviewEn', overview_en) ORDER BY sort_order, slug) FROM wiki_topics WHERE archived_at IS NULL),
  'sections', (SELECT json_agg(json_build_object('id', id, 'topic', topic_id, 'slug', slug, 'title', title, 'titleEn', title_en) ORDER BY sort_order, slug) FROM wiki_sections WHERE archived_at IS NULL),
  'pages', (SELECT json_agg(json_build_object('id', id, 'topic', topic_id, 'section', section_id, 'slug', slug, 'title', title, 'titleEn', title_en, 'summary', summary, 'kind', kind, 'difficulty', difficulty, 'tags', tags, 'body', body_md, 'asOf', to_char(as_of, 'YYYY-MM-DD'), 'reviewAfter', to_char(review_after, 'YYYY-MM-DD'), 'revision', revision) ORDER BY sort_order, slug) FROM wiki_pages WHERE archived_at IS NULL),
  'links', (SELECT json_agg(json_build_object('from', from_page_id, 'to', to_page_id, 'kind', kind, 'reason', reason) ORDER BY sort_order) FROM wiki_links WHERE archived_at IS NULL),
  'sources', (SELECT json_agg(json_build_object('page', page_id, 'title', title, 'url', url, 'publisher', publisher, 'kind', kind, 'accessed', to_char(accessed_on, 'YYYY-MM-DD')) ORDER BY sort_order) FROM wiki_sources WHERE archived_at IS NULL),
  'translations', (SELECT json_agg(json_build_object('page', page_id, 'title', title, 'summary', summary, 'body', body_md, 'sourceRevision', source_revision)) FROM wiki_page_translations WHERE locale = 'en' AND archived_at IS NULL),
  'assets', (SELECT count(*) FROM wiki_assets)
);
ROLLBACK;
`;

const out = execFileSync('/bin/sh', ['-c', command], { input: SQL, maxBuffer: 256 * 1024 * 1024, encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] });
const raw = JSON.parse(out.slice(out.indexOf('{'), out.lastIndexOf('}') + 1));
if (raw.assets > 0) {
  console.error(`그림 파일 ${raw.assets}개는 아직 가져오지 못해요. pull-content.mjs에 그림 내려받기를 더한 뒤 다시 돌려 주세요.`);
  process.exit(1);
}

const { files, report } = publish(raw, rules, (process.env.PRIVATE_WORDS ?? '').split(',').map((w) => w.trim()).filter(Boolean));

// Written beside the old copy first, then swapped in, so a stop halfway leaves content/ as it was.
const staging = mkdtempSync(path.join(tmpdir(), 'wiki-content-'));
for (const [name, text] of files) {
  const file = path.join(staging, name);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, text);
}
const target = path.join(root, 'content');
if (existsSync(target)) rmSync(target, { recursive: true });
cpSync(staging, target, { recursive: true });
rmSync(staging, { recursive: true });
console.log(report.join('\n'));
