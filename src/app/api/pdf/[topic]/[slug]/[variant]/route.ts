import { printPdf } from '@/lib/printPdf';
import { findPage } from '@/wiki/reader/tree';

export const maxDuration = 60;

/**
 * One page as an A4 PDF. The address says everything (page, language, figure style), so each file is made once per
 * deployment and then comes from the CDN; anything else in the address is refused before a browser starts. That includes
 * the same address spelled differently (`%63s` for `cs`): the CDN keeps each spelling apart, so each would start a browser.
 */
export async function GET(request: Request, { params }: { params: Promise<{ topic: string; slug: string; variant: string }> }) {
  const { topic, slug, variant } = await params;
  const { pathname, search } = new URL(request.url);
  const found = findPage(`${topic}/${slug}`);
  if (!found || !/^(ko|en)-(lecture|hand)$/.test(variant) || search || pathname !== `/api/pdf/${found.page.id}/${variant}`) return new Response(null, { status: 404 });
  const { page } = found;
  try {
    const bytes = await printPdf(`${page.id}/${variant}`);
    const name = `${variant.startsWith('en') && page.hasEn ? page.titleEn : page.title}.pdf`;
    return new Response(bytes as BodyInit, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="wiki.pdf"; filename*=UTF-8''${encodeURIComponent(name)}`,
        'Cache-Control': 'public, max-age=3600, s-maxage=31536000',
        'X-Robots-Tag': 'noindex',
      },
    });
  } catch (error) {
    console.error('pdf failed', page.id, variant, error);
    return new Response(null, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
}
