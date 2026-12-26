import type { Metadata } from 'next';
import { readTopic } from '@/wiki/readContent';
import { topics } from '@/wiki/tree';
import { WikiTopic } from '@/wiki/WikiTopic';

type Props = { params: Promise<{ topic: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => topics.map((t) => ({ topic: t.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic } = await readTopic((await params).topic);
  return { title: topic.title, description: topic.summary, alternates: { canonical: `/${topic.slug}` } };
}

export default async function Page({ params }: Props) {
  return <WikiTopic data={await readTopic((await params).topic)} />;
}
