import 'server-only';
import type { Metadata } from 'next';
import { Suspense, type ReactNode } from 'react';
import { SiteScripts } from '@/analytics/SiteScripts';
import { SHARE, SITE } from '@/lib/site';
import { readPage, readTopic } from '@/wiki/screens/readContent';
import { topics } from '@/wiki/reader/tree';
import { wikiMarkdownPath } from '@/wiki/model/wikiMarkdown';
import { WikiArticle } from '@/wiki/screens/WikiArticle';
import { WikiHome } from '@/wiki/screens/WikiHome';
import { WikiSearchPage, WikiSearchWaiting } from '@/wiki/screens/WikiSearchPage';
import { WikiShell } from '@/wiki/shell/WikiShell';
import { WikiTopic } from '@/wiki/screens/WikiTopic';
import type { WikiLang } from '@/wiki/reader/wikiView';

// Every screen is built once in each language, (ko)/ and en/, so that it opens finished for everyone. Both have the same
// address: next.config.ts picks the file. The files there only say which language; what a screen is, is here.
type TopicProps = { params: Promise<{ topic: string }> };
type PageProps = { params: Promise<{ topic: string; slug: string }> };

/** What search engines and shared links say. A screen adds its own title and, where it has one, description. */
export const siteMetadata = (lang: WikiLang): Metadata => {
  const description = lang === 'en' ? SITE.descriptionEn : SITE.description;
  return { description, openGraph: { ...SHARE, locale: lang === 'en' ? 'en_US' : 'ko_KR' } };
};

/** The one address of a topic or a page, and its plain form for assistants (public/md/). */
const alternates = (id: string, lang: WikiLang) => ({ canonical: `/${id}`, types: { 'text/markdown': wikiMarkdownPath(id, lang) } });

export const siteLayout = (lang: WikiLang) =>
  function SiteLayout({ children }: { children: ReactNode }) {
    return (
      <>
        <WikiShell lang={lang}>{children}</WikiShell>
        <SiteScripts />
      </>
    );
  };

export const homeScreen = () => ({
  metadata: { alternates: { canonical: '/', types: { 'text/markdown': '/llms.txt' } } } satisfies Metadata,
  Screen: () => <WikiHome />,
});

export const searchScreen = (lang: WikiLang) => ({
  metadata: { title: lang === 'en' ? 'Search' : '검색', robots: { index: false } } satisfies Metadata,
  Screen: () => (
    <Suspense fallback={<WikiSearchWaiting />}>
      <WikiSearchPage />
    </Suspense>
  ),
});

export const topicScreen = (lang: WikiLang) => ({
  params: () => topics.map((t) => ({ topic: t.slug })),
  async metadata({ params }: TopicProps): Promise<Metadata> {
    const { topic: t } = await readTopic((await params).topic);
    const en = lang === 'en';
    return { title: (en && t.titleEn) || t.title, description: (en && t.summaryEn) || t.summary, alternates: alternates(t.slug, lang) };
  },
  Screen: async ({ params }: TopicProps) => <WikiTopic data={await readTopic((await params).topic)} />,
});

export const pageScreen = (lang: WikiLang) => ({
  params: () => topics.flatMap((t) => t.sections.flatMap((s) => s.pages.map((p) => ({ topic: t.slug, slug: p.slug })))),
  async metadata({ params }: PageProps): Promise<Metadata> {
    const { topic, slug } = await params;
    const { page, en } = await readPage(topic, slug);
    const { title, summary } = (lang === 'en' && en) || page;
    return { title, description: summary, alternates: alternates(page.id, en && lang === 'en' ? 'en' : 'ko') };
  },
  async Screen({ params }: PageProps) {
    const { topic, slug } = await params;
    const view = await readPage(topic, slug);
    return <WikiArticle key={view.page.id} view={view} />;
  },
});
