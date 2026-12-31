import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Lightbulb, ListTree, NotebookPen } from 'lucide-react';
import { tell } from '@/lib/readerEvents';
import { Drawer } from '@/ui/Drawer';
import { daysBetween } from '../reader/dates';
import { holdVersion } from '../reader/newVersion';
import { addMark, entryOf, removeLastMark, saveNote, useWikiJournal, type WikiMark, type WikiNote } from '../reader/wikiJournal';
import { useWikiNavigate } from '../parts/WikiLink';
import { useShell } from '../shell/WikiShell';
import type { WikiPageStub, WikiPageView } from '../model/wikiTypes';
import { useWikiWords } from '../reader/wikiWords';

const daysSince = (at: string) => daysBetween(new Date(at), new Date());

/**
 * A floating bottom bar for reading: contents, note, "이해했어요" with how many times this page was understood, and
 * previous/next. A translucent capsule over the page, inside the safe area.
 */
export function WikiBottomBar({ page, previous, next, nameOf }: { page: WikiPageView['page']; previous: WikiPageStub | null; next: WikiPageStub | null; nameOf: (stub: WikiPageStub) => string }) {
  const W = useWikiWords();
  const navigate = useWikiNavigate();
  const { openContents } = useShell();
  const { marks, note } = entryOf(useWikiJournal(), page.id);
  const [toast, setToast] = useState<string | null>(null);
  const [sheet, setSheet] = useState<'note' | 'mark' | null>(null);
  // Closing a sheet, also by accident, keeps what was typed in it for as long as this page is open.
  const [noteDraft, setNoteDraft] = useState<string | null>(null);
  const [comment, setComment] = useState('');
  const unsaved = Boolean(comment) || (noteDraft !== null && noteDraft !== (note?.body ?? ''));
  useEffect(() => {
    holdVersion(unsaved);
    return () => holdVersion(false);
  }, [unsaved]);
  const timer = useRef<number>(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const say = (text: string) => {
    setToast(text);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 4000);
  };
  const count = marks.length;
  const close = () => setSheet(null);
  const undo = () => say(removeLastMark(page.id) ? W.bar.undone : W.bar.notKept);
  return (
    <>
      <nav className="wiki-bar" aria-label={W.bar.tools}>
        <button type="button" className="wiki-bar__toc" onClick={openContents} aria-label={W.bar.contents}>
          <ListTree size={20} aria-hidden="true" />
          <span>{W.bar.contents}</span>
        </button>
        <button type="button" onClick={() => setSheet('note')} aria-haspopup="dialog" aria-label={note ? W.bar.noteHas : W.bar.note} className={note ? 'has' : undefined}>
          <NotebookPen size={20} aria-hidden="true" />
          <span>{W.bar.note}</span>
        </button>
        <button type="button" onClick={() => setSheet('mark')} className={`wiki-bar__read${count ? ' has' : ''}`} aria-haspopup="dialog" aria-label={count ? W.bar.understoodCount(count) : W.bar.understood}>
          <Lightbulb size={20} aria-hidden="true" />
          <span>{count ? W.bar.understoodShort(count) : W.bar.understood}</span>
        </button>
        <button type="button" onClick={() => previous && navigate(`/${previous.id}`)} disabled={!previous} aria-label={previous ? W.bar.previousOf(nameOf(previous)) : W.bar.noPrevious}>
          <ChevronLeft size={20} aria-hidden="true" />
          <span>{W.bar.previous}</span>
        </button>
        <button type="button" onClick={() => next && navigate(`/${next.id}`)} disabled={!next} aria-label={next ? W.bar.nextOf(nameOf(next)) : W.bar.noNext}>
          <ChevronRight size={20} aria-hidden="true" />
          <span>{W.bar.next}</span>
        </button>
      </nav>
      {toast || count ? (
        <div className="wiki-bar__status" role="status">
          {toast ?? W.bar.status(count, W.ago(daysSince(marks[count - 1].at)))}
          {count ? (
            <button type="button" onClick={undo}>
              {W.bar.undo}
            </button>
          ) : null}
        </div>
      ) : null}
      {sheet === 'mark' ? (
        <JourneySheet
          marks={marks}
          text={comment}
          setText={setComment}
          onMark={() => {
            const kept = addMark(page.id, page.hash, comment);
            if (kept) tell('understood');
            say(kept ? W.bar.marked(count + 1) : W.bar.notKept);
            setComment('');
            close();
          }}
          onUndo={undo}
          onClose={close}
        />
      ) : null}
      {sheet === 'note' ? (
        <NoteSheet
          note={note}
          text={noteDraft ?? note?.body ?? ''}
          setText={setNoteDraft}
          onSave={(body) => {
            say(!saveNote(page.id, body) ? W.bar.notKept : body.trim() ? W.bar.noteSaved : W.bar.noteDeleted);
            setNoteDraft(null);
            close();
          }}
          onClose={close}
        />
      ) : null}
    </>
  );
}

type Typed = { text: string; setText: (text: string) => void; onClose: () => void };

function NoteSheet({ note, text, setText, onSave, onClose }: Typed & { note: WikiNote | null; onSave: (body: string) => void }) {
  const W = useWikiWords();
  const changed = text !== (note?.body ?? '');
  return (
    <Drawer open title={W.note.title} onClose={onClose} closeLabel={W.note.close}>
      <div className="wiki-sheet-form">
        <textarea
          aria-label={W.note.field}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={W.note.placeholder}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && changed) onSave(text);
          }}
        />
        <p className="wiki-muted">{note ? W.note.lastSaved(new Date(note.updatedAt).toLocaleString(W.locale)) : W.note.where}</p>
        <div className="wiki-sheet-form__actions">
          <button type="button" onClick={onClose}>
            {W.note.closeButton}
          </button>
          <button type="button" className="primary" onClick={() => onSave(text)} disabled={!changed}>
            {W.note.save}
          </button>
        </div>
      </div>
    </Drawer>
  );
}

/**
 * "이해했어요" and the journey of every earlier one: how many times, when, and what was written then.
 * Oldest first, so the line reads as the path taken; a gap in days and a changed page are marked on the way.
 */
function JourneySheet({ marks, text, setText, onMark, onUndo, onClose }: Typed & { marks: WikiMark[]; onMark: () => void; onUndo: () => void }) {
  const W = useWikiWords();
  const dateOf = (iso: string) => new Date(iso).toLocaleDateString(W.locale, { year: 'numeric', month: 'long', day: 'numeric' });
  return (
    <Drawer open title={W.journey.title} onClose={onClose} closeLabel={W.journey.close} className="wiki-journey">
      <div className="wiki-journey__compose">
        <textarea
          aria-label={W.journey.field}
          value={text}
          maxLength={1000}
          rows={3}
          onChange={(e) => setText(e.target.value)}
          placeholder={W.journey.placeholder}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) onMark();
          }}
        />
        <button type="button" className="primary" onClick={onMark}>
          {marks.length ? W.journey.nth(marks.length + 1) : W.journey.first}
        </button>
      </div>
      {marks.length ? (
        <section className="wiki-journey__path" aria-label={W.journey.sofar(marks.length)}>
          <h3>
            {W.journey.sofar(marks.length)} <span className="wiki-muted">{W.journey.since(dateOf(marks[0].at))}</span>
          </h3>
          <ol>
            {marks.map((mark, i) => {
              const before = marks[i - 1];
              const gap = before ? daysBetween(new Date(before.at), new Date(mark.at)) : 0;
              return (
                <li key={mark.id}>
                  <span className="wiki-journey__dot" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <p className="wiki-journey__when">
                      <strong>{W.journey.ordinal(i + 1)}</strong> · {dateOf(mark.at)} ({W.ago(daysSince(mark.at))})
                      {gap > 0 ? <span className="wiki-tag">{W.journey.gap(gap)}</span> : null}
                      {before && mark.hash !== before.hash ? <span className="wiki-tag">{W.journey.edited}</span> : null}
                    </p>
                    {mark.comment ? <p className="wiki-journey__comment">{mark.comment}</p> : <p className="wiki-muted">{W.journey.noComment}</p>}
                  </div>
                </li>
              );
            })}
          </ol>
          <button type="button" className="wiki-journey__undo" onClick={onUndo}>
            {W.journey.undoLast}
          </button>
        </section>
      ) : (
        <p className="wiki-muted">{W.journey.empty}</p>
      )}
    </Drawer>
  );
}
