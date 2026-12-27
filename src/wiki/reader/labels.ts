import { topics } from './tree';
import { useWikiView } from './wikiView';

/** In English mode a name shows its English form when it has one. */
export function useWikiLabel() {
  const { pageLang } = useWikiView();
  return (ko: string, en?: string | null) => (pageLang === 'en' && en ? en : ko);
}

const titles = new Map(topics.map((t) => [t.slug, t]));
export function useTopicTitle() {
  const L = useWikiLabel();
  return (slug: string) => {
    const topic = titles.get(slug);
    return topic ? L(topic.title, topic.titleEn) : slug;
  };
}
