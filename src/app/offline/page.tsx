import type { Metadata } from 'next';
import { Suspense } from 'react';
import { SITE } from '@/lib/site';
import { WikiOfflineView } from '@/wiki/screens/WikiOfflineView';
import { WikiShell } from '@/wiki/shell/WikiShell';

export const metadata: Metadata = { title: { absolute: SITE.name }, robots: { index: false } };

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
