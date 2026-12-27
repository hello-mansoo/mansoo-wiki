import type { Metadata } from 'next';
import { SiteScripts } from '@/analytics/SiteScripts';
import { WikiMissing } from '@/wiki/screens/WikiMissing';
import { WikiShell } from '@/wiki/shell/WikiShell';

export const metadata: Metadata = { title: '없는 페이지' };

export default function NotFound() {
  return (
    <>
      <WikiShell standIn="missing">
        <WikiMissing />
      </WikiShell>
      <SiteScripts />
    </>
  );
}
