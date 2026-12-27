import { usePathname } from 'next/navigation';
import { createContext, useContext } from 'react';
import { useHydrated } from '@/lib/localStore';
import { findTopic } from './tree';

export type WikiRoute = { topic: string | null; slug: string | null };
/** Which topic and page an address names. `/search` and unknown addresses name none. */
export function routeOf(pathname: string): WikiRoute {
  const [topic, slug, ...rest] = pathname.split('/').filter(Boolean).map((part) => part.toLowerCase());
  if (rest.length || !findTopic(topic ?? null)) return { topic: null, slug: null };
  return { topic, slug: slug ?? null };
}

/** One built page answers many addresses (the 404 and the offline screen), so it cannot know its own until React has started. */
export const StandInContext = createContext(false);

export function useAddress() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  // An English page is built under /en and shown at the page's one address (next.config.ts).
  return useContext(StandInContext) && !hydrated ? '/' : pathname.replace(/^\/en(?=\/|$)/, '') || '/';
}
