import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { drawSketchFrame, type SketchStyle } from "./sketchDraw";
import { buildWikiSketch, parseWikiSketch, sketchNoteText, WikiSketchError, type SketchFrame, type SketchSpec, type WikiLang } from "./wikiSketch";

/** Words of the picture's own controls, in the page's language (not the screen's). */
const WORDS = {
  ko: {
    figure: "그림",
    prev: "이전",
    next: "다음",
    restart: "처음부터",
    start: "출발점",
    guessOn: "넘기기 전에 맞혀 보기",
    check: "확인하고 넘기기",
    right: "맞았어요!",
    wrong: (a: string) => `아쉬워요. 정답은 ${a}예요.`,
    all: "모든 단계 한눈에 보기 (마지막 상태 포함)",
    final: "마지막 상태",
    values: "값 (쉼표로 구분)",
    target: "목표",
    rerun: "다시 돌리기",
    badValues: "정수(-999~999)를 2~10개, 쉼표로 적어 주세요.",
    sorted: "이 그림은 값이 작은 것부터 커지는 순서여야 해요.",
    broken: "그림을 그리지 못했어요",
    pick: "골라 주세요",
  },
  en: {
    figure: "Figure",
    prev: "Back",
    next: "Next",
    restart: "Restart",
    start: "Start at",
    guessOn: "Guess before each step",
    check: "Check and go on",
    right: "Right!",
    wrong: (a: string) => `Not quite. The answer is ${a}.`,
    all: "See every step at once (final state included)",
    final: "final state",
    values: "Values (comma separated)",
    target: "Target",
    rerun: "Run again",
    badValues: "Give 2 to 10 whole numbers between -999 and 999, separated by commas.",
    sorted: "This picture needs the values in ascending order.",
    broken: "This picture could not be drawn",
    pick: "Pick one or more",
  },
} as const;

const letter = (i: number) => `(${String.fromCharCode(97 + (i % 26))})`;
const reduceMotion = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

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

function Thumb({ frame, width, height, style, textScale, label, final }: { frame: SketchFrame; width: number; height: number; style: SketchStyle; textScale: number; label: string; final: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  useLayoutEffect(() => {
    if (ref.current) drawSketchFrame(ref.current, frame, { width, height, prev: new Set(), animate: false, style, textScale, reduceMotion: true });
  }, [frame, width, height, style, textScale]);
  return (
    <figure className={final ? "final" : undefined}>
      <svg ref={ref} role="img" aria-label={label} />
      <figcaption>{label}</figcaption>
    </figure>
  );
}

type Props = { source: string; figureNo: number; lang: WikiLang; figure: SketchStyle; textScale: number };

/** For a PDF: every step side by side with its note, the final state marked, then the caption. */
export function WikiSketchPrint({ source, figureNo, lang, figure, textScale }: Props) {
  const w = WORDS[lang];
  const built = useMemo(() => {
    try {
      const spec = parseWikiSketch(source);
      return { spec, ...buildWikiSketch(spec, { lang, narrow: false }) };
    } catch (error) {
      return { error: error instanceof WikiSketchError ? error.problems.join("; ") : String(error) };
    }
  }, [source, lang]);
  if ("error" in built)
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
            textScale={textScale}
            final={i === last}
            label={`${letter(i)} ${f.title}${i === last ? ` · ${w.final}` : ""} — ${sketchNoteText(f.note)}`}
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

/** A `::: sketch` block: one picture stepped by hand, with guesses, every step side by side, and a rerun. */
export function WikiSketch({ source, figureNo, lang, figure, textScale }: Props) {
  const w = WORDS[lang];
  const parsed = useMemo((): { spec: SketchSpec | null; error: string | null } => {
    try {
      return { spec: parseWikiSketch(source), error: null };
    } catch (error) {
      return { spec: null, error: error instanceof WikiSketchError ? error.problems.join("; ") : String(error) };
    }
  }, [source]);
  const box = useRef<HTMLElement>(null);
  const [narrow, setNarrow] = useState(false);
  const [start, setStart] = useState<string>();
  const [values, setValues] = useState<number[]>();
  const [target, setTarget] = useState<number>();
  const built = useMemo(() => (parsed.spec ? buildWikiSketch(parsed.spec, { lang, narrow, start, values, target }) : null), [parsed.spec, lang, narrow, start, values, target]);
  const [index, setIndex] = useState(0);
  const [guessOn, setGuessOn] = useState(false);
  const [asking, setAsking] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [result, setResult] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [draft, setDraft] = useState(() => {
    const s = parsed.spec;
    return s?.kind === "array" ? { values: s.values.join(", "), target: s.target == null ? "" : String(s.target), error: "" } : { values: "", target: "", error: "" };
  });
  const svg = useRef<SVGSVGElement>(null);
  const prevKeys = useRef(new Set<string>());
  const mode = useRef<"still" | "fwd" | "fresh">("still");
  const seen = useRef(false);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setNarrow(el.clientWidth < 560);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const last = built ? built.frames.length - 1 : 0;
  const at = Math.min(index, last);
  const frame = built?.frames[at];

  useLayoutEffect(() => {
    if (!built || !frame || !svg.current) return;
    const how = mode.current;
    mode.current = "still";
    prevKeys.current = drawSketchFrame(svg.current, frame, {
      width: built.width,
      height: built.height,
      prev: how === "fwd" ? prevKeys.current : new Set(),
      animate: how !== "still",
      style: figure,
      textScale,
      reduceMotion: reduceMotion(),
    });
  }, [built, frame, figure, textScale]);

  // The first time the picture scrolls into view it draws itself once.
  useEffect(() => {
    const el = box.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      if (seen.current || !entries.some((e) => e.isIntersecting) || !built || !frame || !svg.current) return;
      seen.current = true;
      prevKeys.current = drawSketchFrame(svg.current, frame, { width: built.width, height: built.height, prev: new Set(), animate: true, style: figure, textScale, reduceMotion: reduceMotion() });
      io.disconnect();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [built, frame, figure, textScale]);

  if (!parsed.spec || !built || !frame) {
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
    mode.current = next === at + 1 ? "fwd" : "still";
    setIndex(next);
  };
  const onNext = () => {
    if (at >= last) return;
    if (guessOn && frame.guess && !asking) {
      setAsking(true);
      setPicked([]);
      setResult("");
      return;
    }
    setResult("");
    go(at + 1);
  };
  const onCheck = () => {
    const g = frame.guess!;
    const mine = [...picked].sort();
    const ok = mine.length === g.answer.length && [...g.answer].sort().every((v, k) => v === mine[k]);
    setResult(ok ? w.right : w.wrong(g.answer.join(", ")));
    setAsking(false);
    go(at + 1);
  };
  const restart = () => {
    mode.current = "fresh";
    setAsking(false);
    setResult("");
    setIndex(0);
    if (at === 0 && svg.current) {
      prevKeys.current = drawSketchFrame(svg.current, built.frames[0], { width: built.width, height: built.height, prev: new Set(), animate: true, style: figure, textScale, reduceMotion: reduceMotion() });
      mode.current = "still";
    }
  };
  const onKey = (event: KeyboardEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("input, select, textarea")) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      onNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setAsking(false);
      go(at - 1);
    }
  };
  const rerunValues = () => {
    const list = draft.values.split(/[,\s]+/).filter(Boolean).map(Number);
    const ok = list.length >= 2 && list.length <= 10 && list.every((v) => Number.isInteger(v) && Math.abs(v) <= 999);
    if (!ok) return setDraft((d) => ({ ...d, error: w.badValues }));
    if (spec.kind === "array" && spec.algorithm !== "insertion-sort" && list.some((v, i) => i > 0 && v < list[i - 1])) return setDraft((d) => ({ ...d, error: w.sorted }));
    const t = Number(draft.target);
    setDraft((d) => ({ ...d, error: "" }));
    mode.current = "fresh";
    setValues(list);
    if (draft.target.trim() && Number.isInteger(t) && Math.abs(t) <= 1998) setTarget(t);
    setIndex(0);
    setAsking(false);
    setResult("");
  };
  const g = frame.guess;
  const controls = built.controls;

  return (
    <figure className={`wiki-sketch wiki-sketch--${figure}`} ref={box} tabIndex={0} onKeyDown={onKey} aria-label={`${w.figure} ${figureNo}`}>
      <div className="wiki-sketch__board">
        <svg ref={svg} role="img" aria-label={sketchNoteText(frame.note)} />
      </div>
      <p className="wiki-sketch__note" aria-live="polite">
        <span className="wiki-sketch__step">{letter(at)}</span> <SketchNote note={frame.note} />
      </p>
      {frame.state ? <p className="wiki-sketch__state">{frame.state}</p> : null}
      {asking && g ? (
        <div className="wiki-sketch__guess">
          <p>
            {g.ask} <span className="wiki-muted">{g.multi ? w.pick : ""}</span>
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
            {w.start}{" "}
            <select
              value={controls.start}
              onChange={(e) => {
                mode.current = "fresh";
                setStart(e.target.value);
                setIndex(0);
                setAsking(false);
                setResult("");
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
                textScale={textScale}
                final={i === last}
                label={`${letter(i)} ${f.title}${i === last ? ` · ${w.final}` : ""} — ${sketchNoteText(f.note)}`}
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
