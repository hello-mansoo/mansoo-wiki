import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';
import { topics } from '@/wiki/reader/tree';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', ...topics.flatMap((t) => [t.slug, ...t.sections.flatMap((s) => s.pages.map((p) => p.id))])].map((path) => ({ url: `${siteUrl}/${path}` }));
}
