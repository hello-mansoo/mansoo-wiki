import { useEffect, useState, type ReactNode, type RefObject } from 'react';
import { Check, FileDown, ListChecks, LoaderCircle, Trash2 } from 'lucide-react';
import { Popover } from '@/ui/Popover';
import { SettingsGroup, SettingsLink, SettingsSection } from '@/ui/Settings';
import { offlinePart, type OfflineScope } from '../model/offlinePlan';
import type { WikiRoute } from '../reader/address';
import { useWikiLabel } from '../reader/labels';
import { downloadPdf } from '../reader/pdf';
import { findPage, findTopic, totalPages } from '../reader/tree';
import { useWikiView } from '../reader/wikiView';
import { useWikiWords } from '../reader/wikiWords';
import { sizeOf } from './sizeOf';
import { ALL, UPDATE, type OfflineCopy } from './useOfflineCopy';

type Props = { copy: OfflineCopy; route: WikiRoute; open: boolean; onClose: () => void; onPick: () => void; anchorRef: RefObject<HTMLElement | null> };

/** What the download button opens: this page, its topic or the whole wiki to read without a network, and the page as a PDF. */
export function WikiDownloads({ copy, route, open, onClose, onPick, anchorRef }: Props) {
  const w = useWikiWords();
  const L = useWikiLabel();
  const { refresh, plan, saved, update, error } = copy;
  const topic = findTopic(route.topic);
  const page = route.slug ? findPage(`${route.topic}/${route.slug}`)?.page ?? null : null;
  useEffect(() => {
    // The answers arrive later.
    if (open) void refresh();
  }, [open, refresh]);
  return (
    <Popover open={open} onClose={onClose} anchorRef={anchorRef} title={w.downloads.title} closeLabel={w.downloads.close} className="wiki-downloads" minWidth={360}>
      <div className="ui-settings">
        <SettingsSection id="wiki-downloads-read" title={w.downloads.read} caption={inSafari() ? w.downloads.safari : w.downloads.readHint}>
          <SettingsGroup>
            {page ? <PartRow copy={copy} scope={page.id} label={w.downloads.page} name={L(page.title, page.titleEn)} /> : null}
            {topic ? <PartRow copy={copy} scope={topic.slug} label={w.downloads.topic} name={L(topic.title, topic.titleEn)} /> : null}
            <PartRow copy={copy} scope={null} label={w.downloads.whole} name="" />
            {update && plan ? (
              <Row label={w.downloads.news} detail={w.offlinePanel.counts(plan.newPages, plan.changedPages, plan.removedPages, sizeOf(plan.bytes))}>
                <Get label={w.downloads.update} name={w.downloads.news} busy={copy.busy.includes(UPDATE)} onPress={() => copy.download(UPDATE, null)} />
              </Row>
            ) : null}
            <SettingsLink icon={<ListChecks size={18} />} label={w.downloads.pick} hint={w.offlinePanel.saved(saved, totalPages)} onClick={onPick} />
          </SettingsGroup>
        </SettingsSection>
        {error ? (
          <p className="wiki-error" role="alert">
            {error}
          </p>
        ) : null}
        {page ? (
          <SettingsSection id="wiki-downloads-file" title={w.downloads.file}>
            <SettingsGroup>
              <PdfRow key={page.id} id={page.id} title={L(page.title, page.titleEn)} hasEn={page.hasEn} />
            </SettingsGroup>
          </SettingsSection>
        ) : null}
      </div>
    </Popover>
  );
}

function Row({ label, detail, children }: { label: string; detail: string; children: ReactNode }) {
  return (
    <div className="wiki-downloads__row">
      <span className="ui-settings__linktext">
        <span className="ui-settings__label">{label}</span>
        <small>{detail}</small>
      </span>
      {children}
    </div>
  );
}

/** A page, a topic or everything: how much of it is here, a button to get the rest, and one to remove it. */
function PartRow({ copy, scope, label, name }: { copy: OfflineCopy; scope: OfflineScope; label: string; name: string }) {
  const w = useWikiWords();
  const D = w.downloads;
  const { manifest, meta, checking, progress } = copy;
  const id = scope ?? ALL;
  const busy = copy.busy.includes(id);
  const part = manifest ? offlinePart(manifest, meta, scope) : null;
  const here = part !== null && part.pages > 0 && part.due === 0;
  const old = part !== null && part.due > 0 && part.have === part.pages;
  const size = part ? sizeOf(part.bytes) : checking ? '…' : '';
  const count = !part || part.pages < 2 ? '' : part.have && part.have < part.pages ? D.some(part.have, part.pages) : w.pages(part.pages);
  const running = busy && scope === null && progress ? `${Math.round((progress.done / Math.max(1, progress.total)) * 100)}%` : '';
  return (
    <Row label={label} detail={[name, running || (old ? D.changed(part.due) : count), size].filter(Boolean).join(' · ')}>
      {here && !busy ? (
        <button type="button" className="wiki-offline__icon" aria-label={w.offlinePanel.remove(name || label)} title={w.offlinePanel.remove(name || label)} onClick={(event) => void (event.detail < 2 && copy.remove(id, scope))}>
          <Trash2 size={18} aria-hidden="true" />
        </button>
      ) : null}
      <Get label={old ? D.update : D.get} name={name || label} done={here ? D.saved : undefined} busy={busy} off={!part?.pages} onPress={() => copy.download(id, scope)} />
    </Row>
  );
}

function PdfRow({ id, title, hasEn }: { id: string; title: string; hasEn: boolean }) {
  const w = useWikiWords();
  const view = useWikiView();
  const [state, setState] = useState<'making' | 'failed' | null>(null);
  const make = () => {
    setState('making');
    downloadPdf(id, title, hasEn ? view.pageLang : 'ko', view.figure).then(
      () => setState(null),
      () => setState('failed'),
    );
  };
  return (
    <Row label={w.downloads.pdf} detail={state === 'making' ? w.pdfMaking : state === 'failed' ? w.pdfFailed : w.downloads.pdfHint}>
      <Get label={w.downloads.get} name={w.downloads.pdf} icon busy={state === 'making'} onPress={make} />
    </Row>
  );
}

/** Stays in its place and keeps the keyboard when there is nothing more to get. */
function Get({ label, name, done, icon = false, busy = false, off = false, onPress }: { label: string; name: string; done?: string; icon?: boolean; busy?: boolean; off?: boolean; onPress: () => void }) {
  const idle = Boolean(done) || busy || off;
  return (
    <button type="button" className="wiki-downloads__get" aria-label={`${name} ${done ?? label}`} aria-disabled={idle} aria-busy={busy} data-done={Boolean(done)} onClick={() => void (!idle && onPress())}>
      {busy ? <LoaderCircle size={16} aria-hidden="true" className="wiki-spin" /> : done ? <Check size={16} aria-hidden="true" /> : icon ? <FileDown size={16} aria-hidden="true" /> : null}
      {done ?? label}
    </button>
  );
}

/** An iPhone or iPad keeps what Safari saves apart from what the installed app saves. */
const inSafari = () => typeof navigator !== 'undefined' && navigator.maxTouchPoints > 1 && (navigator as { standalone?: boolean }).standalone === false;
