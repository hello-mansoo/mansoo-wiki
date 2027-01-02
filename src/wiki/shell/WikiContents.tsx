import { useState, type KeyboardEvent } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import type { WikiTreeTopic } from '../model/wikiTypes';
import { Progress } from '../parts/Progress';
import { WikiLink } from '../parts/WikiLink';
import type { WikiRoute } from '../reader/address';
import { useWikiLabel } from '../reader/labels';
import { categoryOf, findTopic, tree } from '../reader/tree';
import { understoodIn, useUnderstood } from '../reader/understood';
import { useWikiWords } from '../reader/wikiWords';

function TopicLink({ topic, active = false, onPick }: { topic: WikiTreeTopic; active?: boolean; onPick?: () => void }) {
  const w = useWikiWords();
  const L = useWikiLabel();
  return (
    <WikiLink href={`/${topic.slug}`} aria-current={active ? 'true' : undefined} className={active ? 'active' : undefined} onClick={onPick}>
      <span>{L(topic.title, topic.titleEn)}</span>
      <span className="wiki-count" aria-label={w.pages(topic.pageCount)}>
        {topic.pageCount}
      </span>
    </WikiLink>
  );
}

/** The contents on the left: a picker for the topic, then its sections and pages. */
export function WikiContents({ route }: { route: WikiRoute }) {
  const w = useWikiWords();
  const L = useWikiLabel();
  const read = useUnderstood();
  const [picking, setPicking] = useState(false);
  const current = findTopic(route.topic);
  const category = current ? categoryOf(current) : null;
  // Closes the list alone: on a phone the contents around it are a window of their own.
  const closeOnEscape = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || !picking) return;
    event.preventDefault();
    setPicking(false);
  };
  return (
    <>
      {/* The topic picker: the current topic as a title that opens the list of every topic, in place. */}
      <button
        type="button"
        className="wiki-tree__switch"
        aria-expanded={picking}
        aria-controls="wiki-topic-list"
        onClick={(event) => {
          // Safari gives a pressed button no focus, and then Escape would not reach it.
          event.currentTarget.focus();
          setPicking(!picking);
        }}
        onKeyDown={closeOnEscape}
      >
        <span className="wiki-tree__switchlabel">
          <small>{category ? L(category.title, category.titleEn) : w.topic}</small>
          <strong>{current ? L(current.title, current.titleEn) : w.pickTopic}</strong>
        </span>
        <ChevronDown size={16} aria-hidden="true" className={picking ? 'wiki-tree__chev--open' : undefined} />
      </button>
      {picking ? (
        <div id="wiki-topic-list" className="wiki-topic-list" onKeyDown={closeOnEscape}>
          {tree.categories.map((c) => (
            <section key={c.slug} aria-label={L(c.title, c.titleEn)}>
              <h4>{L(c.title, c.titleEn)}</h4>
              {c.topics.map((t) => (
                <TopicLink key={t.slug} topic={t} active={t === current} onPick={() => setPicking(false)} />
              ))}
            </section>
          ))}
        </div>
      ) : current ? (
        <>
          <Progress done={understoodIn(current, read)} total={current.pageCount} />
          <div className="wiki-tree__sections">
            <WikiLink href={`/${current.slug}`} className={`wiki-tree__overview${route.slug ? '' : ' active'}`}>
              {w.overviewAndMap(L(current.title, current.titleEn))}
            </WikiLink>
            {current.sections.map((section) => (
              <section key={section.slug}>
                <h3>
                  <span>{L(section.title, section.titleEn)}</span>
                  <Progress done={section.pages.filter((p) => read.has(p.id)).length} total={section.pages.length} />
                </h3>
                <ul>
                  {section.pages.map((page) => (
                    <li key={page.slug}>
                      <WikiLink href={`/${page.id}`} aria-current={page.slug === route.slug ? 'page' : undefined} className={page.slug === route.slug ? 'active' : undefined}>
                        <span>{L(page.title, page.hasEn ? page.titleEn : null)}</span>
                        {/* The check has its place before it is there, so a title never breaks differently because of it. */}
                        {read.has(page.id) ? (
                          <span className="wiki-tree__read" aria-label={w.understood} title={w.understood}>
                            <Check size={13} aria-hidden="true" />
                          </span>
                        ) : (
                          <span className="wiki-tree__unread" />
                        )}
                      </WikiLink>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </>
      ) : (
        <div className="wiki-tree__sections">
          {tree.categories.map((c) => (
            <section key={c.slug}>
              <h3>{L(c.title, c.titleEn)}</h3>
              <ul>
                {c.topics.map((t) => (
                  <li key={t.slug}>
                    <TopicLink topic={t} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </>
  );
}
