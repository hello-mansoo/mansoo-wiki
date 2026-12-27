import { useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { tell } from '@/lib/readerEvents';
import { SketchPicture } from './SketchPicture';
import { buildWikiSketch, canDraw, parseWikiSketch, sketchNoteText, WikiSketchError, type SketchFrame, type SketchSpec, type WikiFigure, type WikiLang } from '../sketch';

/** Words of the picture's own controls, in the page's language (not the screen's). */
const WORDS = {
  ko: {
    figure: '그림',
    prev: '이전',
    next: '다음',
    restart: '처음부터',
    start: '출발점',
    guessOn: '넘기기 전에 맞혀 보기',
    check: '확인하고 넘기기',
    right: '맞았어요!',
    wrong: (a: string) => `아쉬워요. 정답은 ${a}예요.`,
    all: '모든 단계 한눈에 보기 (마지막 상태 포함)',
    final: '마지막 상태',
    values: '값 (쉼표로 구분)',
    target: '목표',
    rerun: '다시 돌리기',
    badValues: '정수(-999~999)를 2~10개, 쉼표로 적어 주세요.',
    broken: '그림을 그리지 못했어요',
    pick: '골라 주세요',
  },
  en: {
    figure: 'Figure',
    prev: 'Back',
    next: 'Next',
    restart: 'Restart',
    start: 'Start at',
    guessOn: 'Guess before each step',
    check: 'Check and go on',
    right: 'Right!',
    wrong: (a: string) => `Not quite. The answer is ${a}.`,
    all: 'See every step at once (final state included)',
    final: 'final state',
    values: 'Values (comma separated)',
    target: 'Target',
    rerun: 'Run again',
    badValues: 'Give 2 to 10 whole numbers between -999 and 999, separated by commas.',
    broken: 'This picture could not be drawn',
    pick: 'Pick one or more',
  },
} as const;

const letter = (i: number) => `(${String.fromCharCode(97 + (i % 26))})`;

/** **bold**, ==mark== and `code` become elements; everything else stays text (React escapes it). */
export function SketchNote({ note }: { note: string }) {
  const parts: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|==(?=\S)(.+?)(?<=\S)==|`([^`]+)`/g;
  let at = 0;
  let k = 0;
  for (let m = re.exec(note); m; m = re.exec(note)) {
    if (m.index > at) parts.push(note.slice(at, m.index));
    parts.push(m[1] != null ? <b key={k++}>{m[1]}</b> : m[2] != null ? <mark key={k++}>{m[2]}</mark> : <code key={k++}>{m[3]}</code>);
    at = m.index + m[0].length;
  }
  if (at < note.length) parts.push(note.slice(at));
  return <>{parts}</>;
}

function Thumb({ frame, width, height, style, label, final }: { frame: SketchFrame; width: number; height: number; style: WikiFigure; label: string; final: boolean }) {
  return (
    <figure className={final ? 'final' : undefined}>
      <SketchPicture frame={frame} width={width} height={height} style={style} label={label} />
      <figcaption>{label}</figcaption>
    </figure>
  );
}

type Props = { source: string; figureNo: number; lang: WikiLang; figure: WikiFigure };

/** For a PDF: every step side by side with its note, the final state marked, then the caption. */
export function WikiSketchPrint({ source, figureNo, lang, figure }: Props) {
  const w = WORDS[lang];
  const built = useMemo(() => {
    try {
      const spec = parseWikiSketch(source);
      return { spec, ...buildWikiSketch(spec, { lang, narrow: false }) };
    } catch (error) {
      return { error: error instanceof WikiSketchError ? error.problems.join('; ') : String(error) };
    }
  }, [source, lang]);
  if ('error' in built)
    return (
      <p className="wiki-body__error">
        {w.broken}: {built.error}
      </p>
    );
  const last = built.frames.length - 1;
  return (
    <figure className={`wiki-sketch wiki-sketch--${figure} wiki-sketch--print`}>
      <div className="wiki-sketch__grid">
        {built.frames.map((f, i) => (
          <Thumb
            key={i}
            frame={f}
            width={built.width}
            height={built.height}
            style={figure}
            final={i === last}
            label={`${letter(i)} ${f.title}${i === last ? ` · ${w.final}` : ''} — ${sketchNoteText(f.note)}`}
          />
        ))}
      </div>
      {built.spec.caption ? (
        <figcaption className="wiki-sketch__caption">
          {w.figure} {figureNo}. {built.spec.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/** How the step on screen came about: by going on from the one before it, or by starting over. Otherwise nothing moves. */
type Move = { to: number; how: 'on' | 'over'; run: number } | null;

/**
 * A `::: sketch` block: one picture stepped by hand, with guesses, every step side by side, and a rerun. The picture is
 * in the page twice, laid out for a wide and for a narrow page, and the style sheet shows the one that fits.
 */
export function WikiSketch({ source, figureNo, lang, figure }: Props) {
  const w = WORDS[lang];
  const parsed = useMemo((): { spec: SketchSpec | null; error: string | null } => {
    try {
      return { spec: parseWikiSketch(source), error: null };
    } catch (error) {
      return { spec: null, error: error instanceof WikiSketchError ? error.problems.join('; ') : String(error) };
    }
  }, [source]);
  const [start, setStart] = useState<string>();
  const [values, setValues] = useState<number[]>();
  const [target, setTarget] = useState<number>();
  const pictures = useMemo(() => (parsed.spec ? ([false, true] as const).map((narrow) => buildWikiSketch(parsed.spec!, { lang, narrow, start, values, target })) : null), [parsed.spec, lang, start, values, target]);
  const built = pictures?.[0];
  const [index, setIndex] = useState(0);
  const [guessOn, setGuessOn] = useState(false);
  const [asking, setAsking] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [result, setResult] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [draft, setDraft] = useState(() => {
    const { values: list, target: goal } = built?.controls ?? {};
    return { values: list?.join(', ') ?? '', target: goal == null ? '' : String(goal), error: '' };
  });
  const [move, setMove] = useState<Move>(null);
  const finished = useRef(false);

  const last = built ? built.frames.length - 1 : 0;
  const at = Math.min(index, last);
  const frame = built?.frames[at];

  if (!parsed.spec || !pictures || !built || !frame) {
    return (
      <p className="wiki-body__error">
        {w.broken}: {parsed.error}
      </p>
    );
  }
  const spec = parsed.spec;

  const go = (to: number) => {
    const next = Math.max(0, Math.min(last, to));
    if (next === at) return;
    setMove(next === at + 1 ? { to: next, how: 'on', run: 0 } : null);
    setIndex(next);
    if (next === last && !finished.current) {
      finished.current = true;
      tell('figure_finished');
    }
  };
  const onNext = () => {
    if (at >= last) return;
    if (guessOn && frame.guess && !asking) {
      setAsking(true);
      setPicked([]);
      setResult('');
      return;
    }
    setResult('');
    go(at + 1);
  };
  const onCheck = () => {
    const g = frame.guess!;
    const mine = [...picked].sort();
    const ok = mine.length === g.answer.length && [...g.answer].sort().every((v, k) => v === mine[k]);
    setResult(ok ? w.right : w.wrong(g.answer.join(', ')));
    setAsking(false);
    go(at + 1);
  };
  const restart = () => {
    setMove((m) => ({ to: 0, how: 'over', run: (m?.run ?? 0) + 1 }));
    setAsking(false);
    setResult('');
    setIndex(0);
  };
  const onKey = (event: KeyboardEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest('input, select, textarea')) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      onNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setAsking(false);
      go(at - 1);
    }
  };
  const controls = built.controls;
  const rerunValues = () => {
    const list = draft.values.split(/[,\s]+/).filter(Boolean).map(Number);
    const ok = list.length >= 2 && list.length <= 10 && list.every((v) => Number.isInteger(v) && Math.abs(v) <= 999);
    if (!ok) return setDraft((d) => ({ ...d, error: w.badValues }));
    const typed = Number(draft.target);
    const goal = draft.target.trim() && Number.isInteger(typed) && Math.abs(typed) <= 1998 ? typed : controls.target;
    if (!canDraw(spec, { values: list, target: goal })) return setDraft((d) => ({ ...d, error: controls.needs ?? w.badValues }));
    setDraft((d) => ({ ...d, error: '' }));
    setValues(list);
    setTarget(goal);
    restart();
  };
  const g = frame.guess;
  const moved = move?.to === at ? move : null;

  return (
    <figure className={`wiki-sketch wiki-sketch--${figure}`} tabIndex={0} onKeyDown={onKey} aria-label={`${w.figure} ${figureNo}`}>
      <div className="wiki-sketch__board">
        {pictures.map(({ frames, width, height }, narrow) => (
          <SketchPicture
            key={`${narrow} ${moved?.run ?? 0}`}
            className={narrow ? 'wiki-sketch__narrow' : 'wiki-sketch__wide'}
            frame={frames[at]}
            width={width}
            height={height}
            style={figure}
            label={sketchNoteText(frame.note)}
            after={moved?.how === 'on' ? frames[at - 1] : moved ? 'nothing' : undefined}
          />
        ))}
      </div>
      <p className="wiki-sketch__note" aria-live="polite">
        <span className="wiki-sketch__step">{letter(at)}</span> <SketchNote note={frame.note} />
      </p>
      {frame.state ? <p className="wiki-sketch__state">{frame.state}</p> : null}
      {asking && g ? (
        <div className="wiki-sketch__guess">
          <p>
            {g.ask} <span className="wiki-muted">{g.multi ? w.pick : ''}</span>
          </p>
          <div className="wiki-sketch__chips">
            {g.choices.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={picked.includes(c)}
                onClick={() => setPicked((p) => (g.multi ? (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]) : [c]))}
              >
                {c}
              </button>
            ))}
          </div>
          <button type="button" className="primary" disabled={!picked.length} onClick={onCheck}>
            {w.check}
          </button>
        </div>
      ) : null}
      {result ? (
        <p className="wiki-sketch__result" role="status">
          {result}
        </p>
      ) : null}
      <div className="wiki-sketch__ctrl">
        <button type="button" onClick={() => (setAsking(false), go(at - 1))} disabled={at === 0}>
          ◀ {w.prev}
        </button>
        <button type="button" className="primary" onClick={onNext} disabled={at === last}>
          {w.next} ▶
        </button>
        <span className="wiki-sketch__count">
          {at + 1} / {last + 1}
        </span>
        <button type="button" onClick={restart}>
          {w.restart}
        </button>
        {controls.starts ? (
          <label>
            {w.start}{' '}
            <select
              value={controls.start}
              onChange={(e) => {
                setStart(e.target.value);
                restart();
              }}
            >
              {controls.starts.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        ) : null}
        <label>
          <input type="checkbox" checked={guessOn} onChange={(e) => setGuessOn(e.target.checked)} /> {w.guessOn}
        </label>
      </div>
      {controls.values ? (
        <div className="wiki-sketch__values">
          <label>
            {w.values}
            <input
              value={draft.values}
              inputMode="numeric"
              onChange={(e) => setDraft((d) => ({ ...d, values: e.target.value }))}
            />
          </label>
          {controls.target != null ? (
            <label>
              {w.target}
              <input value={draft.target} inputMode="numeric" onChange={(e) => setDraft((d) => ({ ...d, target: e.target.value }))} />
            </label>
          ) : null}
          <button type="button" onClick={rerunValues}>
            {w.rerun}
          </button>
          {draft.error ? <p className="wiki-body__error">{draft.error}</p> : null}
        </div>
      ) : null}
      <details className="wiki-sketch__all" open={showAll} onToggle={(e) => setShowAll((e.target as HTMLDetailsElement).open)}>
        <summary>{w.all}</summary>
        {showAll ? (
          <div className="wiki-sketch__grid">
            {built.frames.map((f, i) => (
              <Thumb
                key={i}
                frame={f}
                width={built.width}
                height={built.height}
                style={figure}
                final={i === last}
                label={`${letter(i)} ${f.title}${i === last ? ` · ${w.final}` : ''} — ${sketchNoteText(f.note)}`}
              />
            ))}
          </div>
        ) : null}
      </details>
      {spec.caption ? (
        <figcaption className="wiki-sketch__caption">
          {w.figure} {figureNo}. {spec.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
