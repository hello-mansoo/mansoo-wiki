import { readFileSync } from 'node:fs';
import path from 'node:path';
import { searchWiki, type WikiSearchDoc } from '@/wiki/wikiSearch';

let docs: WikiSearchDoc[] | undefined;

/** The same words give the same answer until the next deployment, which also empties the CDN. */
export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  docs ??= JSON.parse(readFileSync(path.join(process.cwd(), 'src/generated/search.json'), 'utf8')) as WikiSearchDoc[];
  const view = searchWiki(docs, params.get('q') ?? '', params.get('lang') === 'en' ? 'en' : 'ko');
  return Response.json(view, { headers: { 'Cache-Control': 'public, max-age=300, s-maxage=86400' } });
}
