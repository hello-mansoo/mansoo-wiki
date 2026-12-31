import { tell } from '@/lib/readerEvents';
import type { WikiFigure, WikiLang } from './wikiView';

/** The site prints its own paper layout of a page (/print) on A4 and sends it back. It is saved under the title of the page. */
export async function downloadPdf(id: string, title: string, lang: WikiLang, figure: WikiFigure) {
  const response = await fetch(`/api/pdf/${id}/${lang}-${figure}`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const href = URL.createObjectURL(await response.blob());
  const a = document.createElement('a');
  a.href = href;
  a.download = `${title.replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim()}.pdf`;
  a.click();
  tell('pdf_downloaded');
  setTimeout(() => URL.revokeObjectURL(href), 30_000);
}
