import type { Metadata } from 'next';
import { WikiHome } from '@/wiki/WikiHome';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Page() {
  return <WikiHome />;
}
