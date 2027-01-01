import { useContext, type ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { routeOf, useAddress } from '../reader/address';
import { useWikiLabel } from '../reader/labels';
import { usePlain, usePlainAddress } from '../reader/plainly';
import { categoryOf, findTopic } from '../reader/tree';
import { useWikiWords } from '../reader/wikiWords';
import { OfflineContext, WikiLink } from './WikiLink';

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

/** The page column, with the path on top; "wide" pages (home, topic) use the whole width, and only a page has the rail. In the place of the page may stand the same as plain Markdown; the page stays there unseen, as the reader left it. */
export function Column({ children, rail, wide }: { children: ReactNode; rail?: ReactNode; wide?: boolean }) {
  const w = useWikiWords();
  const plain = usePlainAddress();
  const text = usePlain(useContext(OfflineContext) ? null : plain);
  return (
    <>
      <article className={`wiki-main${wide ? ' wiki-main--wide' : ''}`} data-plain={text ? '' : undefined}>
        <div className="wiki-main__inner">
          <Crumbs />
          {text ? (
            <section className="wiki-plain" aria-label={w.languages.markdown}>
              <pre>{text}</pre>
            </section>
          ) : null}
          {children}
        </div>
      </article>
      {rail ? <aside className="wiki-rail">{rail}</aside> : null}
    </>
  );
}
