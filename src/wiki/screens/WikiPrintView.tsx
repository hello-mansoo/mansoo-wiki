'use client';
import { useEffect, useMemo, useState } from 'react';
import { WikiSources } from './WikiArticle';
import { WikiMarkdown } from '../parts/WikiMarkdown';
import type { WikiPageView } from '../model/wikiTypes';
import type { WikiFigure, WikiLang } from '../reader/wikiView';
import { WIKI_WORDS } from '../reader/wikiWords';
import { useHydrated } from '@/lib/localStore';
import { fontFolder, READING_FONTS } from '@/lib/readingFonts';

/** `/print#algorithms/bfs/ko-lecture`: the page as printed, with every fold, step and answer open and every figure step side by side. */
function readAddress() {
  const [topic, slug, variant = ''] = window.location.hash.slice(1).split('/');
  const [lang, figure] = variant.split('-');
  return { id: `${topic}/${slug}`, lang: (lang === 'en' ? 'en' : 'ko') as WikiLang, figure: (figure === 'hand' ? 'hand' : 'lecture') as WikiFigure };
}

const FONTS: Record<WikiFigure, string[]> = { lecture: [], hand: [`${fontFolder(READING_FONTS.hand)}/font.css`] };
const cssText = (text: string) => `"${text.replace(/["\\]/g, '\\$&').replace(/\s+/g, ' ')}"`;

export function WikiPrintView() {
  const hydrated = useHydrated();
  const address = useMemo(() => (hydrated ? readAddress() : null), [hydrated]);
  const [view, setView] = useState<WikiPageView | null>(null);
  useEffect(() => {
    if (!address) return;
    fetch(`/data/pages/${address.id}.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then(setView, () => (document.documentElement.dataset.print = 'failed'));
  }, [address]);
  useEffect(() => {
    if (!view) return;
    // Ready once the figures are drawn and every font the page uses has arrived.
    const pictures = Array.from(document.images, (i) => i.decode().catch(() => undefined));
    requestAnimationFrame(() => requestAnimationFrame(() => void Promise.all([document.fonts.ready, ...pictures]).then(() => (document.documentElement.dataset.print = 'ready'))));
  }, [view]);
  if (!view || !address) return null;
  const p = view.page;
  const en = address.lang === 'en' ? view.en : null;
  const lang: WikiLang = en ? 'en' : 'ko';
  const w = WIKI_WORDS[lang];
  const title = en?.title ?? p.title;
  const kind = w.kind[p.kind] ?? p.kind;
  return (
    <>
      <title>{title}</title>
      {FONTS[address.figure].map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="print" />
      ))}
      <style>{`@page{size:A4;margin:14mm 14mm 16mm;@bottom-left{content:${cssText(title)}}@bottom-right{content:counter(page) " / " counter(pages)}}`}</style>
      <article className="wiki-print" lang={lang}>
        <header className="wiki-print__head">
          <p className="wiki-print__meta">
            {[en ? p.topicTitleEn || p.topicTitle : p.topicTitle, en ? p.sectionTitleEn || p.sectionTitle : p.sectionTitle, kind, p.asOf ? w.asOf(p.asOf) : null].filter(Boolean).join(' · ')}
          </p>
          <h1>{title}</h1>
          <p className="wiki-en">{en ? p.title : p.titleEn}</p>
          <p className="wiki-summary">{en?.summary ?? p.summary}</p>
        </header>
        <WikiMarkdown body={en?.body ?? p.body} lang={lang} figure={address.figure} print />
        <WikiSources sources={view.sources} lang={lang} print />
      </article>
    </>
  );
}
