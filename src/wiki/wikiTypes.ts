import type { WikiLinkKind } from './wikiDomain.ts';

export type WikiPageStub = { id: string; topic: string; slug: string; title: string; titleEn: string; summary: string; kind: string; hasEn: boolean };

export type WikiTreePage = { id: string; slug: string; title: string; titleEn: string; hasEn: boolean };
export type WikiTreeTopic = {
  slug: string;
  title: string;
  titleEn: string;
  summary: string;
  summaryEn: string;
  pageCount: number;
  sections: Array<{ slug: string; title: string; titleEn: string; pages: WikiTreePage[] }>;
};
export type WikiTree = { categories: Array<{ slug: string; title: string; titleEn: string; topics: WikiTreeTopic[] }> };

export type WikiLinkView = { kind: WikiLinkKind; reason: string; page: WikiPageStub };
export type WikiPageView = {
  page: {
    /** `topic/slug`, the page's address and the key of a reader's own marks. */
    id: string;
    topic: string;
    topicTitle: string;
    topicTitleEn: string;
    sectionTitle: string;
    sectionTitleEn: string;
    slug: string;
    title: string;
    titleEn: string;
    summary: string;
    kind: string;
    difficulty: number | null;
    tags: string[];
    body: string;
    asOf: string | null;
    reviewAfter: string | null;
    hash: string;
  };
  outgoing: WikiLinkView[];
  incoming: WikiLinkView[];
  sources: Array<{ title: string; url: string | null; publisher: string; accessed: string | null }>;
  previous: WikiPageStub | null;
  next: WikiPageStub | null;
  /** The English version, and whether the Korean page changed after it was translated. */
  en: { title: string; summary: string; body: string; stale: boolean } | null;
};

export type WikiTopicLink = {
  kind: WikiLinkKind;
  reason: string;
  fromId: string;
  fromTopic: string;
  fromSlug: string;
  fromTitle: string;
  fromTitleEn: string;
  fromKind: string;
  toId: string;
  toTopic: string;
  toSlug: string;
  toTitle: string;
  toTitleEn: string;
  toKind: string;
};
export type WikiTopicView = {
  topic: { slug: string; title: string; titleEn: string; summary: string; summaryEn: string; overview: string; overviewEn: string };
  pages: WikiPageStub[];
  links: WikiTopicLink[];
};

export type WikiSearchResult = { id: string; title: string; titleEn: string; summary: string; topicTitle: string; topicTitleEn: string; snippet: string };
export type WikiSearchView = { query: string; results: WikiSearchResult[] };
