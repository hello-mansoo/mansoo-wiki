import { readFileSync } from 'node:fs';
import path from 'node:path';
import { searchWiki, type WikiSearchDoc } from '@/wiki/model/wikiSearch';

let docs: WikiSearchDoc[] | undefined;

/** POST, so the words travel in the body: addresses end up in logs and in monitoring. */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { q?: unknown; lang?: unknown } | null;
  docs ??= JSON.parse(readFileSync(path.join(process.cwd(), 'src/generated/search.json'), 'utf8')) as WikiSearchDoc[];
  const view = searchWiki(docs, typeof body?.q === 'string' ? body.q : '', body?.lang === 'en' ? 'en' : 'ko');
  return Response.json(view, { headers: { 'Cache-Control': 'no-store' } });
}
