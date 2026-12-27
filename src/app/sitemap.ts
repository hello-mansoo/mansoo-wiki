import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';
import { topics } from '@/wiki/reader/tree';
import { FIXED_SCREENS } from '@/wiki/screens/fixedScreens';

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = Object.keys(FIXED_SCREENS).filter((address) => FIXED_SCREENS[address].findable);
  return [...fixed, ...topics.flatMap((t) => [`/${t.slug}`, ...t.sections.flatMap((s) => s.pages.map((p) => `/${p.id}`))])].map((address) => ({ url: siteUrl + address }));
}
