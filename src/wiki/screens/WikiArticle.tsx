'use client';
import { useEffect, useMemo, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { WikiBottomBar } from './WikiBottomBar';
import { WIKI_PAGE_LINK_WORDS, wikiPageSides } from '../model/wikiConnections';
import { WIKI_LINK_KINDS, wikiHeadings, type WikiLinkKind } from '../model/wikiDomain';
import { dayOf } from '../reader/dates';
import { rememberRecent } from '../reader/wikiJournal';
import { WikiLink } from '../parts/WikiLink';
import { WikiLinkRow } from '../parts/WikiLinkRows';
import { WikiMarkdown } from '../parts/WikiMarkdown';
import { WikiPdfButton } from '../parts/WikiPdfButton';
import { Column } from '../parts/Column';
import { useTopicTitle, useWikiLabel } from '../reader/labels';
import type { WikiPageStub, WikiPageView } from '../model/wikiTypes';
import { setWikiView, useWikiView, type WikiLang } from '../reader/wikiView';
import { useWikiWords, WIKI_WORDS } from '../reader/wikiWords';
import { useHydrated } from '@/lib/localStore';
import { tell } from '@/lib/readerEvents';

/** Counts once that the last part of the text came on screen. Google's own scroll event sees only the first page of a visit. */
function useReadToEnd(lang: WikiLang) {
  const told = useRef(false);
  useEffect(() => {
    const end = document.querySelector('.wiki-main .wiki-body')?.lastElementChild;
    if (!end || told.current) return;
    const watch = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      watch.disconnect();
      told.current = true;
      tell('read_to_end');
    });
    watch.observe(end);
    return () => watch.disconnect();
  }, [lang]);
}

type Group = { label: string; kind: WikiLinkKind; items: WikiPageView['outgoing'] };

function linkGroups(view: WikiPageView, lang: WikiLang) {
  const words = WIKI_PAGE_LINK_WORDS[lang];
  const groups: Group[] = [];
  const sides = wikiPageSides(view.page.kind, view.outgoing, view.incoming);
  for (const kind of WIKI_LINK_KINDS) {
    const out = sides.outgoing.filter((l) => l.kind === kind);
    const inc = sides.incoming.filter((l) => l.kind === kind);
    if (kind === 'contrasts' || kind === 'related') {
      const items = [...out, ...inc].filter((l, i, all) => all.findIndex((x) => x.page.id === l.page.id) === i);
      if (items.length) groups.push({ label: words[kind].out, kind, items });
    } else {
      if (out.length) groups.push({ label: words[kind].out, kind, items: out });
      if (inc.length) groups.push({ label: words[kind].in, kind, items: inc });
    }
  }
  return groups;
}

/** Under the title: a one-tap language switch, and what happens when the English version is missing or older. */
function LangLine({ en, lang }: { en: WikiPageView['en']; lang: WikiLang }) {
  const w = useWikiWords();
  if (lang === 'en' && !en)
    return (
      <p className="wiki-lang-line">
        {w.noEnglish}{' '}
        <button type="button" onClick={() => setWikiView({ lang: 'ko' })}>
          {w.keepKorean}
        </button>
      </p>
    );
  if (!en) return null;
  if (lang === 'en')
    return (
      <p className="wiki-lang-line">
        {en.stale ? <span className="wiki-pill wiki-pill--warn">{w.staleEnglish}</span> : null}
        <button type="button" onClick={() => setWikiView({ lang: 'ko' })}>
          {w.readKorean}
        </button>
      </p>
    );
  return (
    <p className="wiki-lang-line">
      <button type="button" lang="en" onClick={() => setWikiView({ lang: 'en' })}>
        Read in English
      </button>
    </p>
  );
}

export function WikiArticle({ view }: { view: WikiPageView }) {
  const w = useWikiWords();
  const prefs = useWikiView();
  const L = useWikiLabel();
  const topicTitle = useTopicTitle();
  const hydrated = useHydrated();
  const p = view.page;
  // English when the reader reads in English and the page has it; otherwise Korean, with a line saying why.
  const en = prefs.pageLang === 'en' ? view.en : null;
  const lang: WikiLang = en ? 'en' : 'ko';
  useReadToEnd(lang);
  const body = en?.body ?? p.body;
  const headings = useMemo(() => wikiHeadings(body), [body]);
  const groups = useMemo(() => linkGroups(view, lang), [view, lang]);
  const nameOf = (stub: WikiPageStub) => (en && stub.titleEn ? stub.titleEn : stub.title);
  // "Today" is the reader's, not the day the page was built.
  const stale = hydrated && p.reviewAfter && p.reviewAfter < dayOf(new Date());
  useEffect(() => {
    rememberRecent(p.id);
  }, [p.id]);

  const toc = headings.length ? (
    <ul className="wiki-toc">
      {headings.map((h) => (
        <li key={h.id}>
          <a href={`#${h.id}`}>{h.text}</a>
        </li>
      ))}
      {groups.length ? (
        <li>
          <a href="#links">{w.connections}</a>
        </li>
      ) : null}
    </ul>
  ) : null;
  const rail = (
    <>
      {toc ? (
        <section>
          <h2 className="wiki-rail__title">{w.onThisPage}</h2>
          {toc}
        </section>
      ) : null}
      {groups.length ? (
        <section>
          <h2 className="wiki-rail__title">{w.connections}</h2>
          <ul className="wiki-rail__links">
            {groups.slice(0, 5).map((g) => (
              <li key={g.label}>
                <span className="wiki-rail__label">{g.label}</span>
                {g.items.slice(0, 3).map((item) => (
                  <WikiLink key={item.page.id} href={`/${item.page.id}`}>
                    <span>{nameOf(item.page)}</span>
                    {item.page.topic !== p.topic ? <small>{topicTitle(item.page.topic)}</small> : null}
                  </WikiLink>
                ))}
                {g.items.length > 3 ? (
                  <a className="wiki-rail__more" href="#links">
                    {w.more(g.items.length - 3)}
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
  return (
    <Column rail={rail}>
      <header className="wiki-hero">
        <p className="wiki-meta">
          <span className="wiki-pill">{w.kind[p.kind] ?? p.kind}</span>
          {p.difficulty ? <span className="wiki-pill">{w.difficulty(p.difficulty)}</span> : null}
          {p.asOf ? <span className={`wiki-pill${stale ? ' wiki-pill--warn' : ''}`}>{stale ? w.stale(p.asOf) : w.asOf(p.asOf)}</span> : null}
          {p.sectionTitle ? <span className="wiki-muted">{L(p.sectionTitle, p.sectionTitleEn)}</span> : null}
          <span className="wiki-meta__actions">
            <WikiPdfButton id={p.id} title={en?.title ?? p.title} lang={lang} figure={prefs.figure} />
          </span>
        </p>
        <h1 lang={lang}>{en?.title ?? p.title}</h1>
        <p className="wiki-en">{en ? p.title : p.titleEn}</p>
        <p className="wiki-summary">{en?.summary ?? p.summary}</p>
        <LangLine en={view.en} lang={prefs.pageLang} />
      </header>
      {toc ? (
        <details className="wiki-toc-inline">
          <summary>{w.onThisPage}</summary>
          {toc}
        </details>
      ) : null}
      <WikiMarkdown body={body} lang={lang} figure={prefs.figure} />
      {groups.length ? (
        <section className="wiki-links" aria-labelledby="links">
          <h2 id="links">{w.connections}</h2>
          {groups.map((g) => (
            <div key={g.label} className="wiki-conn">
              <h3 className="wiki-conn__title">{g.label}</h3>
              <ul className="wiki-rows">
                {g.items.map((item) => (
                  <WikiLinkRow key={item.page.id} href={`/${item.page.id}`} title={nameOf(item.page)} tag={item.page.topic !== p.topic ? topicTitle(item.page.topic) : null} reason={item.reason} />
                ))}
              </ul>
            </div>
          ))}
        </section>
      ) : null}
      <WikiSources sources={view.sources} lang={prefs.pageLang} />
      <WikiBottomBar page={p} previous={view.previous} next={view.next} nameOf={nameOf} />
      <nav className="wiki-pager" aria-label={w.prevNext}>
        {view.previous ? (
          <WikiLink href={`/${view.previous.id}`}>
            <ChevronLeft size={16} aria-hidden="true" />
            <span>
              <small>{w.previous}</small>
              {nameOf(view.previous)}
            </span>
          </WikiLink>
        ) : (
          <span />
        )}
        {view.next ? (
          <WikiLink className="wiki-pager__next" href={`/${view.next.id}`}>
            <span>
              <small>{w.next}</small>
              {nameOf(view.next)}
            </span>
            <ChevronRight size={16} aria-hidden="true" />
          </WikiLink>
        ) : null}
      </nav>
    </Column>
  );
}

/** Where the page's facts come from. On paper the address is written out, since nothing can be tapped there. */
export function WikiSources({ sources, lang, print }: { sources: WikiPageView['sources']; lang: WikiLang; print?: boolean }) {
  const w = WIKI_WORDS[lang];
  if (!sources.length) return null;
  return (
    <section className="wiki-sources">
      <h2 id="sources">{w.sources}</h2>
      <ol>
        {sources.map((s, i) => (
          <li key={i}>
            {s.url && !print ? (
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.title}
              </a>
            ) : (
              s.title
            )}
            {s.publisher ? <span className="wiki-muted"> · {s.publisher}</span> : null}
            {s.accessed ? <span className="wiki-muted"> · {w.checked(s.accessed)}</span> : null}
            {s.url && print ? <span className="wiki-print__url">{s.url}</span> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
