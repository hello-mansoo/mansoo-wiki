// The table of contents: every topic, section and page title. It ships with the screen, so moving around needs no request.
import raw from '@/generated/tree.json';
import type { WikiTree, WikiTreePage, WikiTreeTopic } from '../model/wikiTypes';

export const tree = raw as WikiTree;
export const topics = tree.categories.flatMap((c) => c.topics);
export const totalPages = topics.reduce((n, t) => n + t.pageCount, 0);

const topicBySlug = new Map(topics.map((t) => [t.slug, t]));
const pageById = new Map<string, { page: WikiTreePage; topic: WikiTreeTopic }>(
  topics.flatMap((topic) => topic.sections.flatMap((s) => s.pages.map((page) => [page.id, { page, topic }] as const))),
);
export const findTopic = (slug: string | null) => (slug ? topicBySlug.get(slug) ?? null : null);
export const findPage = (id: string) => pageById.get(id) ?? null;
export const categoryOf = (topic: WikiTreeTopic) => tree.categories.find((c) => c.topics.includes(topic)) ?? null;
