#!/usr/bin/env node
// npm run content:pull
// Copies the wiki from the private database (one read-only transaction) into content/, leaving out what
// content.private.mjs holds back. Private text never reaches this repository: exclusions and rewrites run before
// anything is written, and a leftover private word stops the pull with nothing written.
// A change contributed here is kept (merge-content.mjs). `npm run content:pull -- <file>` takes the source for that file.
// .env.local: WIKI_DB_COMMAND = the shell command that runs psql on stdin; PRIVATE_WORDS = extra words, comma separated.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { blobId, blobText, planPull } from './merge-content.mjs';
import { publish } from './publish.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const command = process.env.WIKI_DB_COMMAND;
if (!command) {
  console.error('.env.local에 WIKI_DB_COMMAND(표준 입력으로 psql을 돌리는 명령)를 적어 주세요. CONTRIBUTING.md를 보세요.');
  process.exit(1);
}
const words = (process.env.PRIVATE_WORDS ?? '').split(',').map((word) => word.trim()).filter(Boolean);
if (!words.length) {
  console.error('.env.local에 PRIVATE_WORDS(공개하면 안 되는 말, 쉼표로 나눔)를 적어 주세요. 비어 있으면 남은 말을 찾아낼 수 없어서 멈췄어요.');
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

const { files, report } = publish(raw, rules, words);

const target = path.join(root, 'content');
const here = new Map();
if (existsSync(target))
  for (const entry of readdirSync(target, { recursive: true, withFileTypes: true }))
    // moved.json is this site's own: the source knows only where a page is now
    if (entry.isFile() && !entry.name.startsWith('.') && entry.name !== 'moved.json') {
      const file = path.join(entry.parentPath, entry.name);
      here.set(path.relative(target, file).split(path.sep).join('/'), readFileSync(file, 'utf8'));
    }
const memory = path.join(target, '.pulled.json');
const pulled = existsSync(memory) ? JSON.parse(readFileSync(memory, 'utf8')) : {};
const useSource = new Set(process.argv.slice(2).filter((name) => !name.startsWith('-')).map((name) => name.replace(/^content\//, '')));

const plan = planPull({ pulled, here, source: files, useSource, baseText: (id) => blobText(id, root) });
if (plan.clashes.length) {
  console.error(`여기와 원본에서 같은 곳이 함께 바뀌어서 멈췄어요. 아무것도 쓰지 않았어요.\n${plan.clashes.map((name) => `  content/${name}`).join('\n')}`);
  console.error(`여기서 바뀐 내용을 원본에 옮긴 뒤, 원본을 쓸 파일을 적어 다시 돌려 주세요.\n  npm run content:pull -- ${plan.clashes.join(' ')}`);
  process.exit(1);
}
for (const name of plan.remove) rmSync(path.join(target, name));
for (const [name, text] of plan.write) {
  const file = path.join(target, name);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, text);
}
// Last, so a stop halfway is finished by the next pull.
mkdirSync(target, { recursive: true });
writeFileSync(memory, `${JSON.stringify(Object.fromEntries([...files].map(([name, text]) => [name, blobId(text)]).sort(([a], [b]) => (a < b ? -1 : 1))), null, 1)}\n`);
console.log(report.join('\n'));
console.log(`파일 ${plan.write.size}개를 쓰고 ${plan.remove.length}개를 지웠어요.`);
const waiting = [...plan.kept, ...plan.merged].sort();
if (waiting.length) console.log(`여기서 바뀐 ${waiting.length}개는 지켰어요. 원본에도 옮겨 주세요.\n${waiting.map((name) => `  content/${name}`).join('\n')}`);
