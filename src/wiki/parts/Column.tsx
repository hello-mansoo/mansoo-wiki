import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { routeOf, useAddress } from '../reader/address';
import { useWikiLabel } from '../reader/labels';
import { categoryOf, findTopic } from '../reader/tree';
import { useWikiWords } from '../reader/wikiWords';
import { WikiLink } from './WikiLink';

function Crumbs() {
  const w = useWikiWords();
  const L = useWikiLabel();
  const topic = findTopic(routeOf(useAddress()).topic);
  if (!topic) return null;
  const category = categoryOf(topic);
  return (
    <nav className="wiki-crumbs" aria-label={w.path}>
      <span>
        <WikiLink href="/">Wiki</WikiLink>
      </span>
      {category ? (
        <span>
          <ChevronRight size={14} aria-hidden="true" />
          <span>{L(category.title, category.titleEn)}</span>
        </span>
      ) : null}
      <span>
        <ChevronRight size={14} aria-hidden="true" />
        <WikiLink href={`/${topic.slug}`}>{L(topic.title, topic.titleEn)}</WikiLink>
      </span>
    </nav>
  );
}

/** The page column, with the path on top; "wide" pages (home, topic) use the whole width, and only a page has the rail. */
export function Column({ children, rail, wide }: { children: ReactNode; rail?: ReactNode; wide?: boolean }) {
  return (
    <>
      <article className={`wiki-main${wide ? ' wiki-main--wide' : ''}`}>
        <div className="wiki-main__inner">
          <Crumbs />
          {children}
        </div>
      </article>
      {rail ? <aside className="wiki-rail">{rail}</aside> : null}
    </>
  );
}
