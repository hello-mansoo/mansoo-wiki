import type { Metadata } from 'next';
import { Suspense } from 'react';
import { WikiOfflineView } from '@/wiki/WikiOfflineView';
import { WikiShell } from '@/wiki/WikiShell';

export const metadata: Metadata = { title: { absolute: 'Mansoo Wiki' }, robots: { index: false } };

/** Never opened by its own address: public/sw.js shows it for any page when the site cannot be reached. */
export default function Page() {
  return (
    <WikiShell standIn="offline">
      <Suspense>
        <WikiOfflineView />
      </Suspense>
    </WikiShell>
  );
}
