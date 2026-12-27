import { useContext, useState } from 'react';
import { FileDown, LoaderCircle } from 'lucide-react';
import { tell } from '@/lib/readerEvents';
import { OfflineContext } from './WikiLink';
import type { WikiFigure, WikiLang } from '../reader/wikiView';
import { useWikiWords } from '../reader/wikiWords';

/** A small PDF button on every page. The site prints its own paper layout of the page (/print) on A4 and sends it back. */
export function WikiPdfButton({ id, title, lang, figure }: { id: string; title: string; lang: WikiLang; figure: WikiFigure }) {
  const w = useWikiWords();
  const offline = useContext(OfflineContext);
  const [making, setMaking] = useState(false);
  const [failed, setFailed] = useState(false);
  const make = async () => {
    setMaking(true);
    setFailed(false);
    try {
      const response = await fetch(`/api/pdf/${id}/${lang}-${figure}`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const href = URL.createObjectURL(await response.blob());
      const a = document.createElement('a');
      a.href = href;
      a.download = `${title.replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim()}.pdf`;
      a.click();
      tell('pdf_downloaded');
      setTimeout(() => URL.revokeObjectURL(href), 30_000);
    } catch {
      setFailed(true);
    } finally {
      setMaking(false);
    }
  };
  const label = offline ? w.pdfOffline : making ? w.pdfMaking : w.pdf;
  return (
    <>
      <button type="button" className="wiki-icon-link wiki-pdf" aria-label={label} title={label} aria-busy={making || undefined} disabled={offline || making} onClick={make}>
        {making ? <LoaderCircle size={18} aria-hidden="true" className="wiki-pdf__spin" /> : <FileDown size={18} aria-hidden="true" />}
      </button>
      {failed ? (
        <span className="wiki-pdf__error" role="alert">
          {w.pdfFailed}
        </span>
      ) : null}
    </>
  );
}
