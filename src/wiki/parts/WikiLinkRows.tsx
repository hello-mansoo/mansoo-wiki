import { useState, type ReactNode } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { WikiLink } from './WikiLink';
import { WIKI_CROSS_WORDS, wikiCrossGroups, type WikiCrossGroup } from '../model/wikiConnections';
import type { WikiTopicLink } from '../model/wikiTypes';
import { WIKI_WORDS } from '../reader/wikiWords';
import type { WikiLang } from '../reader/wikiView';

/** One link as a row you tap: the page's title, its topic when that differs, why to go there, and where it ties in. */
export function WikiLinkRow({ href, title, tag, reason, sub }: { href: string; title: string; tag?: string | null; reason?: string; sub?: ReactNode }) {
  return (
    <li>
      <WikiLink className="wiki-row" href={href}>
        <span className="wiki-row__body">
          <span className="wiki-row__title">
            {title}
            {tag ? <span className="wiki-tag">{tag}</span> : null}
          </span>
          {reason ? <span className="wiki-row__reason">{reason}</span> : null}
          {sub ? <span className="wiki-row__sub">{sub}</span> : null}
        </span>
        <ChevronRight className="wiki-row__chev" size={18} aria-hidden="true" />
      </WikiLink>
    </li>
  );
}

const FIRST_ROWS = 5;

function CrossGroup({ group, lang, topicTitle }: { group: WikiCrossGroup; lang: WikiLang; topicTitle: (slug: string) => string }) {
  const [all, setAll] = useState(false);
  const words = WIKI_CROSS_WORDS[lang][group.relation];
  const w = WIKI_WORDS[lang].cross;
  const rows = all ? group.rows : group.rows.slice(0, FIRST_ROWS);
  const more = group.rows.length - FIRST_ROWS;
  return (
    <div className="wiki-conn">
      <h3 className="wiki-conn__title">
        {words.title}
        <span className="wiki-conn__count">{group.rows.length}</span>
      </h3>
      <p className="wiki-conn__hint">{words.hint}</p>
      <ul className="wiki-rows">
        {rows.map((r) => {
          const here = r.here[0].title;
          const rest = r.here.length - 1;
          return (
            <WikiLinkRow
              key={r.other.id}
              href={`/${r.other.topic}/${r.other.slug}`}
              title={r.other.title}
              tag={topicTitle(r.other.topic)}
              reason={r.reason}
              sub={w.here(here, rest)}
            />
          );
        })}
      </ul>
      {more > 0 ? (
        <button type="button" className="wiki-conn__more" aria-expanded={all} onClick={() => setAll((v) => !v)}>
          {all ? w.less : w.more(more)}
          <ChevronDown size={16} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

/** A topic's links to other topics, grouped by what each page is to this topic. */
export function WikiCrossTopic({ topic, links, lang, topicTitle }: { topic: string; links: WikiTopicLink[]; lang: WikiLang; topicTitle: (slug: string) => string }) {
  const groups = wikiCrossGroups(topic, links);
  const w = WIKI_WORDS[lang].cross;
  if (!groups.length) return null;
  return (
    <section className="wiki-cross" aria-labelledby="across">
      <h2 id="across">{w.title}</h2>
      <p className="wiki-muted">{w.hint}</p>
      {groups.map((g) => (
        <CrossGroup key={g.relation} group={g} lang={lang} topicTitle={topicTitle} />
      ))}
    </section>
  );
}
