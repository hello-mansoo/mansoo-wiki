'use client';
import { useMemo } from 'react';
import { WikiCrossTopic } from './WikiLinkRows';
import { WikiMap } from './WikiMap';
import { WikiMarkdown } from './WikiMarkdown';
import { Column, useTopicTitle, useWikiLabel } from './WikiShell';
import type { WikiTopicView } from './wikiTypes';
import { figureTextScale, useWikiView } from './wikiView';
import { useWikiWords } from './wikiWords';

export function WikiTopic({ data }: { data: WikiTopicView }) {
  const w = useWikiWords();
  const view = useWikiView();
  const L = useWikiLabel();
  const topicTitle = useTopicTitle();
  const lang = view.pageLang;
  const { topic: t } = data;
  // The map and the rows name pages in the language being read.
  const { pages, links } = useMemo(() => {
    if (lang === 'ko') return data;
    return {
      pages: data.pages.map((p) => ({ ...p, title: p.titleEn || p.title })),
      links: data.links.map((l) => ({ ...l, fromTitle: l.fromTitleEn || l.fromTitle, toTitle: l.toTitleEn || l.toTitle })),
    };
  }, [data, lang]);
  const inTopic = useMemo(() => links.filter((l) => l.fromTopic === t.slug && l.toTopic === t.slug), [links, t.slug]);
  const english = lang === 'en' && t.overviewEn;
  return (
    <Column wide>
      <header className="wiki-hero">
        <p className="wiki-kicker">
          <span className="wiki-count" aria-label={w.pages(pages.length)}>
            {w.pageCount(pages.length)}
          </span>
        </p>
        <h1>{L(t.title, t.titleEn)}</h1>
        <p className="wiki-en">{L(t.titleEn, t.title)}</p>
        {t.summary ? <p className="wiki-summary">{L(t.summary, t.summaryEn)}</p> : null}
      </header>
      {t.overview ? <WikiMarkdown body={english ? t.overviewEn : t.overview} lang={english ? 'en' : 'ko'} figure={view.figure} textScale={figureTextScale(view.font)} /> : null}
      <h2 id="map">{w.map}</h2>
      <WikiMap pages={pages} links={inTopic} lang={lang} />
      <WikiCrossTopic topic={t.slug} links={links} lang={lang} topicTitle={topicTitle} />
    </Column>
  );
}
