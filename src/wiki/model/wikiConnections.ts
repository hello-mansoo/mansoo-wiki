import type { WikiLang } from '../sketch/index.ts';
import { WIKI_LINK_KINDS, type WikiLinkKind } from './wikiDomain.ts';
import type { WikiLinkView, WikiPageView, WikiTopicLink } from './wikiTypes.ts';

/**
 * How links read on a topic page ("A 먼저 볼 것 B" in small coloured text between two blue titles was hard
 * to read). A link is stored from one page to another; a reader wants it from their side instead: "read this first",
 * "this uses it", "easy to confuse". These helpers turn stored links into that reading.
 */
export type WikiLinkEnd = { id: string; topic: string; slug: string; title: string };

const ANCHORED = new Set(['problem', 'case']);

/**
 * One fact can be stored twice: a concept page lists a problem under `applies`, and the problem page lists the concept
 * under `builds_on`. A problem or case that builds on a concept is that concept applied there, so it reads as `applies`
 * from the concept (and a record page, a case, links the concepts it uses the same way).
 */
export function wikiNormalizeLink<L extends WikiTopicLink>(l: L): L {
  if (l.kind !== 'builds_on' || !ANCHORED.has(l.fromKind) || ANCHORED.has(l.toKind)) return l;
  return {
    ...l,
    kind: 'applies',
    fromId: l.toId,
    fromTopic: l.toTopic,
    fromSlug: l.toSlug,
    fromTitle: l.toTitle,
    fromKind: l.toKind,
    toId: l.fromId,
    toTopic: l.fromTopic,
    toSlug: l.fromSlug,
    toTitle: l.fromTitle,
    toKind: l.fromKind,
  };
}

/** Stored links in reading form, each fact once (the first reason stands). */
export function wikiReadableLinks<L extends WikiTopicLink>(links: L[]): L[] {
  const seen = new Set<string>();
  const out: L[] = [];
  for (const raw of links) {
    const l = wikiNormalizeLink(raw);
    const symmetric = l.kind === 'contrasts' || l.kind === 'related';
    const key = symmetric ? `${l.kind}|${[l.fromId, l.toId].sort().join('|')}` : `${l.kind}|${l.fromId}|${l.toId}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(l);
  }
  return out;
}

type PageSide = { kind: WikiLinkKind; reason: string; page: { id: string; kind: string } };

/** One page's own links in reading form (see wikiNormalizeLink), each other page once per kind and direction. */
export function wikiPageSides<S extends PageSide>(pageKind: string, outgoing: S[], incoming: S[]): { outgoing: S[]; incoming: S[] } {
  const anchoredHere = ANCHORED.has(pageKind);
  const out: S[] = [];
  const inc: S[] = [];
  for (const l of outgoing) {
    if (l.kind === 'builds_on' && anchoredHere && !ANCHORED.has(l.page.kind)) inc.push({ ...l, kind: 'applies' });
    else out.push(l);
  }
  for (const l of incoming) {
    if (l.kind === 'builds_on' && ANCHORED.has(l.page.kind) && !anchoredHere) out.push({ ...l, kind: 'applies' });
    else inc.push(l);
  }
  const once = (list: S[]) => {
    const seen = new Set<string>();
    return list.filter((l) => !seen.has(`${l.kind}|${l.page.id}`) && Boolean(seen.add(`${l.kind}|${l.page.id}`)));
  };
  return { outgoing: once(out), incoming: once(inc) };
}

/** What a page in another topic is to this topic. */
export type WikiCrossRelation = 'before' | 'uses' | 'after' | 'usedBy' | 'contrasts' | 'related';
export const WIKI_CROSS_ORDER: WikiCrossRelation[] = ['before', 'uses', 'after', 'usedBy', 'contrasts', 'related'];

const fromEnd = (l: WikiTopicLink): WikiLinkEnd => ({ id: l.fromId, topic: l.fromTopic, slug: l.fromSlug, title: l.fromTitle });
const toEnd = (l: WikiTopicLink): WikiLinkEnd => ({ id: l.toId, topic: l.toTopic, slug: l.toSlug, title: l.toTitle });

/**
 * The stored directions: `builds_on` from → to means "from needs to first"; `then` means "to comes after from";
 * `applies` means "to (a problem or case) uses from (a concept)". `hereIsFrom` says which end is in this topic.
 */
export function wikiCrossRelation(kind: WikiLinkKind, hereIsFrom: boolean): WikiCrossRelation {
  if (kind === 'builds_on') return hereIsFrom ? 'before' : 'after';
  if (kind === 'then') return hereIsFrom ? 'after' : 'before';
  if (kind === 'applies') return hereIsFrom ? 'usedBy' : 'uses';
  return kind;
}

export type WikiCrossRow = { other: WikiLinkEnd; here: WikiLinkEnd[]; reason: string };
export type WikiCrossGroup = { relation: WikiCrossRelation; rows: WikiCrossRow[] };

/**
 * Links that leave the topic, grouped by what the other page is to this topic. A page in another topic linked from
 * several pages here is one row that names them all; the first reason stands for the row.
 */
export function wikiCrossGroups(topic: string, links: WikiTopicLink[]): WikiCrossGroup[] {
  const groups = new Map<WikiCrossRelation, Map<string, WikiCrossRow>>();
  for (const l of wikiReadableLinks(links)) {
    const fromHere = l.fromTopic === topic;
    if (fromHere === (l.toTopic === topic)) continue; // inside the topic (the map shows those) or not touching it
    const relation = wikiCrossRelation(l.kind, fromHere);
    const other = fromHere ? toEnd(l) : fromEnd(l);
    const here = fromHere ? fromEnd(l) : toEnd(l);
    const rows = groups.get(relation) ?? new Map<string, WikiCrossRow>();
    groups.set(relation, rows);
    const row = rows.get(other.id);
    if (!row) rows.set(other.id, { other, here: [here], reason: l.reason.trim() });
    else if (!row.here.some((h) => h.id === here.id)) row.here.push(here);
  }
  return WIKI_CROSS_ORDER.filter((r) => groups.has(r)).map((relation) => ({
    relation,
    rows: [...groups.get(relation)!.values()].sort((a, b) => a.other.topic.localeCompare(b.other.topic) || a.other.title.localeCompare(b.other.title, 'ko')),
  }));
}

/** A link inside one topic, in reading order: what comes first, then what comes after (or a pair with no order). */
export function wikiLinkPair(l: WikiTopicLink): { first: WikiLinkEnd; second: WikiLinkEnd; ordered: boolean } {
  if (l.kind === 'builds_on') return { first: toEnd(l), second: fromEnd(l), ordered: true };
  return { first: fromEnd(l), second: toEnd(l), ordered: l.kind === 'then' || l.kind === 'applies' };
}

type Words = { title: string; hint: string };
export const WIKI_CROSS_WORDS: Record<WikiLang, Record<WikiCrossRelation, Words>> = {
  ko: {
    before: { title: '먼저 읽어 두면 좋아요', hint: '이 토픽 문서를 읽기 전에 알아 두면 편한 다른 토픽 문서예요.' },
    uses: { title: '이 토픽이 빌려 쓰는 개념', hint: '이 토픽의 문제·사례가 기대는 다른 토픽 개념이에요.' },
    after: { title: '이어서 읽어 볼 만해요', hint: '이 토픽을 바탕으로 하는 다른 토픽 문서예요.' },
    usedBy: { title: '이 토픽 개념이 쓰이는 곳', hint: '이 토픽 개념을 쓰는 다른 토픽의 문제·사례예요.' },
    contrasts: { title: '헷갈리기 쉬운 짝', hint: '이름이나 모양이 비슷해서 섞이기 쉬운 다른 토픽 문서예요.' },
    related: { title: '다른 분야의 같은 원리', hint: '분야는 달라도 같은 생각으로 움직이는 문서예요.' },
  },
  en: {
    before: { title: 'Read these first', hint: 'Pages in other topics that make this topic easier to follow.' },
    uses: { title: 'Ideas this topic borrows', hint: "Concepts from other topics that this topic's problems and cases rely on." },
    after: { title: 'Read next', hint: 'Pages in other topics that build on this one.' },
    usedBy: { title: 'Where these ideas are used', hint: "Problems and cases in other topics that use this topic's ideas." },
    contrasts: { title: 'Easy to confuse', hint: 'Pages in other topics that look alike but work differently.' },
    related: { title: 'Same idea, other fields', hint: 'Pages in other fields that run on the same idea.' },
  },
};

/** What one stored link kind is called on the page that lists it, and on the page it points to. */
export const WIKI_PAGE_LINK_WORDS: Record<WikiLang, Record<WikiLinkKind, { out: string; in: string }>> = {
  ko: {
    builds_on: { out: '먼저 읽어 두면 좋아요', in: '이 문서를 바탕으로 해요' },
    then: { out: '다음에 읽어요', in: '이 문서 전에 읽어요' },
    applies: { out: '이 개념을 쓰는 문제·사례', in: '여기서 쓰는 개념' },
    contrasts: { out: '헷갈리기 쉬운 짝', in: '헷갈리기 쉬운 짝' },
    related: { out: '다른 분야의 같은 원리', in: '다른 분야의 같은 원리' },
  },
  en: {
    builds_on: { out: 'Read these first', in: 'Builds on this page' },
    then: { out: 'Read next', in: 'Read before this page' },
    applies: { out: 'Problems and cases that use this', in: 'Ideas used here' },
    contrasts: { out: 'Easy to confuse', in: 'Easy to confuse' },
    related: { out: 'Same idea, other fields', in: 'Same idea, other fields' },
  },
};

export type WikiLinkGroup = { label: string; kind: WikiLinkKind; items: WikiLinkView[] };
/** The links of one page as it lists them: a heading for each kind, and the pages under it. */
export function wikiLinkGroups(view: Pick<WikiPageView, 'page' | 'outgoing' | 'incoming'>, lang: WikiLang): WikiLinkGroup[] {
  const words = WIKI_PAGE_LINK_WORDS[lang];
  const sides = wikiPageSides(view.page.kind, view.outgoing, view.incoming);
  return WIKI_LINK_KINDS.flatMap((kind) => {
    const [out, inc] = [sides.outgoing, sides.incoming].map((side) => side.filter((l) => l.kind === kind));
    // These two read the same from both pages
    const both = kind === 'contrasts' || kind === 'related';
    const groups = both
      ? [{ label: words[kind].out, kind, items: [...out, ...inc].filter((l, i, all) => all.findIndex((x) => x.page.id === l.page.id) === i) }]
      : [{ label: words[kind].out, kind, items: out }, { label: words[kind].in, kind, items: inc }];
    return groups.filter(({ items }) => items.length);
  });
}

/** The short tag on a pair inside a topic. */
export const WIKI_PAIR_WORDS: Record<WikiLang, Record<WikiLinkKind, string>> = {
  ko: { builds_on: '먼저 읽기', then: '다음 순서', applies: '문제·사례에 쓰임', contrasts: '헷갈리는 짝', related: '같은 원리' },
  en: { builds_on: 'Read first', then: 'Next in order', applies: 'Used in a problem', contrasts: 'Easy to confuse', related: 'Same idea' },
};
