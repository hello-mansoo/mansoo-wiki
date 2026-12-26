import type { Metadata } from 'next';
import { readPage } from '@/wiki/readContent';
import { topics } from '@/wiki/tree';
import { WikiArticle } from '@/wiki/WikiArticle';

type Props = { params: Promise<{ topic: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => topics.flatMap((t) => t.sections.flatMap((s) => s.pages.map((p) => ({ topic: t.slug, slug: p.slug }))));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic, slug } = await params;
  const { page } = await readPage(topic, slug);
  return { title: page.title, description: page.summary, alternates: { canonical: `/${page.id}` } };
}

export default async function Page({ params }: Props) {
  const { topic, slug } = await params;
  const view = await readPage(topic, slug);
  return <WikiArticle key={view.page.id} view={view} />;
}
