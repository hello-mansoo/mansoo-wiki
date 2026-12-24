import type { Metadata } from 'next';
import { WikiPrintView } from '@/wiki/WikiPrintView';
import '@/styles/print.css';

export const metadata: Metadata = { robots: { index: false } };

/** The paper layout of one page, read by /api/pdf. */
export default function Page() {
  return <WikiPrintView />;
}
