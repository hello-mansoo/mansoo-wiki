import { useState } from 'react';
import { Check, ChevronRight, Download, LoaderCircle, Trash2 } from 'lucide-react';
import { offlinePlan, type OfflineManifest, type OfflineMeta } from '../model/offlinePlan';
import type { WikiTreePage, WikiTreeTopic } from '../model/wikiTypes';
import { useWikiLabel } from '../reader/labels';
import { topics } from '../reader/tree';
import { useWikiWords } from '../reader/wikiWords';
import { sizeOf } from './sizeOf';

type Props = { meta: OfflineMeta; manifest: OfflineManifest | null; busy: string[]; onDownload: (id: string) => void; onRemove: (id: string) => void };

/** Every topic with its pages: which are in this browser, how large, and a button to keep or remove each. */
export function WikiOfflineList(props: Props) {
  const O = useWikiWords().offlinePanel;
  return (
    <section className="wiki-offline__list" aria-labelledby="wiki-offline-list">
      <h3 id="wiki-offline-list">{O.list}</h3>
      <p className="wiki-muted">{O.listHint}</p>
      <ul>
        {topics.map((topic) => (
          <TopicRow key={topic.slug} topic={topic} {...props} />
        ))}
      </ul>
    </section>
  );
}

function TopicRow({ topic, ...props }: Props & { topic: WikiTreeTopic }) {
  const { meta, manifest, busy, onDownload, onRemove } = props;
  const O = useWikiWords().offlinePanel;
  const L = useWikiLabel();
  const [open, setOpen] = useState(false);
  const title = L(topic.title, topic.titleEn);
  const pages = topic.sections.flatMap((s) => s.pages);
  const have = pages.filter((page) => meta.have.pages[page.id]);
  const size = have.reduce((sum, page) => sum + (manifest?.topics[topic.slug]?.pages[page.slug]?.[1] ?? 0), 0);
  const waiting = manifest !== null && (have.length < pages.length || offlinePlan(manifest, meta, topic.slug).fetch.length > 0);
  return (
    <li>
      <div className="wiki-offline__row">
        <button type="button" className="wiki-offline__open" aria-expanded={open} onClick={() => setOpen(!open)}>
          <ChevronRight size={16} aria-hidden="true" />
          <span>{title}</span>
          <span className="wiki-muted">
            {have.length}/{pages.length}
            {size ? ` · ${sizeOf(size)}` : ''}
          </span>
        </button>
        <IconButton label={O.get(title)} off={!waiting} busy={busy.includes(topic.slug)} icon={Download} onPress={() => onDownload(topic.slug)} />
        <IconButton label={O.remove(title)} off={!have.length} icon={Trash2} onPress={() => onRemove(topic.slug)} />
      </div>
      {open
        ? topic.sections.map((section) => (
            <div key={section.slug} className="wiki-offline__pages">
              <h4>{L(section.title, section.titleEn)}</h4>
              <ul>
                {section.pages.map((page) => (
                  <PageRow key={page.id} page={page} topic={topic.slug} {...props} />
                ))}
              </ul>
            </div>
          ))
        : null}
    </li>
  );
}

function PageRow({ page, topic, meta, manifest, busy, onDownload, onRemove }: Props & { page: WikiTreePage; topic: string }) {
  const O = useWikiWords().offlinePanel;
  const L = useWikiLabel();
  const title = L(page.title, page.titleEn);
  const [hash, size] = manifest?.topics[topic]?.pages[page.slug] ?? [];
  const mine = meta.have.pages[page.id];
  return (
    <li className="wiki-offline__row" data-saved={Boolean(mine)}>
      <span className="wiki-offline__page">
        <Check size={16} aria-hidden="true" />
        <span>{title}</span>
        <span className="wiki-muted">
          {mine && hash && mine !== hash ? `${O.changed} · ` : ''}
          {size ? sizeOf(size) : ''}
        </span>
      </span>
      {mine ? (
        <IconButton key="one" label={O.remove(title)} icon={Trash2} onPress={() => onRemove(page.id)} />
      ) : (
        <IconButton key="one" label={O.get(title)} off={!hash} busy={busy.includes(page.id)} icon={Download} onPress={() => onDownload(page.id)} />
      )}
    </li>
  );
}

/** Stays in its place and keeps the keyboard when there is nothing to do; the second press of a double click does not undo the first. */
function IconButton({ label, icon: Icon, off = false, busy = false, onPress }: { label: string; icon: typeof Download; off?: boolean; busy?: boolean; onPress: () => void }) {
  return (
    <button type="button" className="wiki-offline__icon" aria-label={label} title={label} aria-disabled={off || busy} aria-busy={busy} onClick={(event) => void (!off && !busy && event.detail < 2 && onPress())}>
      {busy ? <LoaderCircle size={18} aria-hidden="true" className="wiki-spin" /> : <Icon size={18} aria-hidden="true" />}
    </button>
  );
}
