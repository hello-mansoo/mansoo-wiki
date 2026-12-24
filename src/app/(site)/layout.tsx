import type { ReactNode } from 'react';
import { SiteScripts } from '@/analytics/SiteScripts';
import { WikiShell } from '@/wiki/WikiShell';

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <WikiShell>{children}</WikiShell>
      <SiteScripts />
    </>
  );
}
