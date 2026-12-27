import type { Metadata } from 'next';
import { SiteScripts } from '@/analytics/SiteScripts';
import { WikiMissing } from '@/wiki/screens/WikiMissing';
import { WikiShell } from '@/wiki/shell/WikiShell';

/** One file for both languages, made before anyone asks for it. */
export const metadata: Metadata = { title: '없는 페이지 · Page not found' };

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
