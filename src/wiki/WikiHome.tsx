'use client';
import { useState } from 'react';
import { BookOpen, Check, PencilLine } from 'lucide-react';
import { AlpacaReading } from '@/alpaca/Alpaca';
import { SITE } from '@/lib/site';
import { findPage, topics, totalPages, tree } from './tree';
import { useRecent, useWikiJournal } from './wikiJournal';
import { WikiLink } from './WikiLink';
import { Column, Progress, understoodIn, useTopicTitle, useUnderstood, useWikiLabel } from './WikiShell';
import { useWikiWords } from './wikiWords';

const WEEK = 7 * 86_400_000;

function Shelf({ title, hint, items }: { title: string; hint?: string; items: Array<{ id: string; meta?: string }> }) {
  const L = useWikiLabel();
  const topicTitle = useTopicTitle();
  // A page that left the wiki keeps its marks here but has nothing to open.
  const rows = items.flatMap(({ id, meta }) => {
    const found = findPage(id);
    return found ? [{ ...found, meta }] : [];
  });
  if (!rows.length) return null;
  return (
    <section className="wiki-shelf">
      <h2>{title}</h2>
      {hint ? <p className="wiki-muted">{hint}</p> : null}
      <div className="wiki-shelf__row">
        {rows.map(({ page, topic, meta }) => (
          <WikiLink key={page.id} className="wiki-shelf__item" href={`/${page.id}`}>
            <span className="wiki-tag">{topicTitle(topic.slug)}</span>
            <strong>{L(page.title, page.hasEn ? page.titleEn : null)}</strong>
            {meta ? <small>{meta}</small> : null}
          </WikiLink>
        ))}
      </div>
    </section>
  );
}

export function WikiHome() {
  const w = useWikiWords();
  const L = useWikiLabel();
  const recent = useRecent();
  const journal = useWikiJournal();
  const read = useUnderstood();
  const [opened] = useState(() => Date.now());
  const entries = Object.entries(journal.pages);
  const lastOf = (marks: Array<{ at: string }>) => marks[marks.length - 1].at;
  const again = entries
    .filter(([, e]) => e.marks.length && opened - Date.parse(lastOf(e.marks)) > WEEK)
    .sort(([, a], [, b]) => lastOf(a.marks).localeCompare(lastOf(b.marks)))
    .slice(0, 8);
  const noted = entries.filter(([, e]) => e.note).sort(([, a], [, b]) => b.note!.updatedAt.localeCompare(a.note!.updatedAt));
  const understood = topics.reduce((n, t) => n + understoodIn(t, read), 0);
  return (
    <Column wide>
      <header className="wiki-home-head wiki-cover">
        <div className="wiki-cover__text">
          <h1>{SITE.name}</h1>
          <p>{w.cover}</p>
          <div className="wiki-home-stats" aria-label={w.myWiki}>
            <span className="wiki-stat">
              <BookOpen size={16} aria-hidden="true" />
              {w.statPages} <strong>{totalPages}</strong>
            </span>
            <span className="wiki-stat">
              <Check size={16} aria-hidden="true" />
              {w.statUnderstood} <strong>{understood}</strong>
            </span>
            <span className="wiki-stat">
              <PencilLine size={16} aria-hidden="true" />
              {w.statNotes} <strong>{noted.length}</strong>
            </span>
          </div>
        </div>
        <AlpacaReading className="wiki-cover__alpaca" />
      </header>
      <Shelf title={w.recent} items={recent.map((id) => ({ id }))} />
      <Shelf title={w.again} hint={w.againHint} items={again.map(([id, e]) => ({ id, meta: w.timesUnderstood(e.marks.length) }))} />
      <Shelf title={w.noted} items={noted.slice(0, 12).map(([id]) => ({ id }))} />
      {tree.categories.map((c) => (
        <section key={c.slug} className="wiki-home-category">
          <h2>{L(c.title, c.titleEn)}</h2>
          <div className="wiki-topic-cards">
            {c.topics.map((t) => (
              <WikiLink key={t.slug} className="wiki-topic-card" href={`/${t.slug}`}>
                <span className="wiki-topic-card__top">
                  <strong>{L(t.title, t.titleEn)}</strong>
                  <span className="wiki-count" aria-label={w.pages(t.pageCount)}>
                    {t.pageCount}
                  </span>
                </span>
                <span className="wiki-topic-card__en">{L(t.titleEn, t.title)}</span>
                <span className="wiki-topic-card__summary">{L(t.summary, t.summaryEn)}</span>
                <Progress done={understoodIn(t, read)} total={t.pageCount} />
              </WikiLink>
            ))}
          </div>
        </section>
      ))}
    </Column>
  );
}
