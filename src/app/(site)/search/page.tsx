import type { Metadata } from 'next';
import { Suspense } from 'react';
import { WikiSearchPage } from '@/wiki/WikiSearchView';

export const metadata: Metadata = { title: '검색', robots: { index: false } };

export default function Page() {
  return (
    <Suspense>
      <WikiSearchPage />
    </Suspense>
  );
}
