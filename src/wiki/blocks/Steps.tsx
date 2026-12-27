import { useState, type KeyboardEvent } from "react";
import { useBlockPage, type BlockNode, type BlockProps } from "./block";

const WORDS = {
  ko: {
    steps: (n: number) => `단계 상자, ${n}단계`,
    allSteps: (n: number) => `전체 ${n}단계`,
    stepOf: (i: number, n: number) => `${i} / ${n} 단계`,
    oneByOne: "한 단계씩",
    showAll: "모두 펼치기",
    prev: "이전",
    next: "다음",
  },
  en: {
    steps: (n: number) => `Step box, ${n} steps`,
    allSteps: (n: number) => `All ${n} steps`,
    stepOf: (i: number, n: number) => `Step ${i} of ${n}`,
    oneByOne: "One at a time",
    showAll: "Show all",
    prev: "Back",
    next: "Next",
  },
};

/** One step at a time with previous/next and arrow keys, or every step stacked ("모두 펼치기"). */
export function Steps({ node, render }: BlockProps) {
  const { lang, print } = useBlockPage();
  const w = WORDS[lang];
  const steps = node.children.filter((c): c is BlockNode => c.kind === "block" && c.name === "step");
  const [index, setIndex] = useState(0);
  const [all, setAll] = useState(print);
  const last = steps.length - 1;
  const go = (next: number) => setIndex(Math.max(0, Math.min(last, next)));
  const onKey = (event: KeyboardEvent<HTMLElement>) => {
    // A figure inside a step turns its own steps.
    if (all || event.defaultPrevented) return;
    if (event.key === "ArrowRight") {
      go(index + 1);
      event.preventDefault();
    } else if (event.key === "ArrowLeft") {
      go(index - 1);
      event.preventDefault();
    }
  };
  if (!steps.length) return null;
  return (
    <section className="wiki-steps" tabIndex={0} onKeyDown={onKey} aria-label={w.steps(steps.length)}>
      <header className="wiki-steps__head">
        <span className="wiki-steps__count" aria-live="polite">
          {all ? w.allSteps(steps.length) : w.stepOf(index + 1, steps.length)}
        </span>
        {print ? null : (
          <button type="button" className="wiki-steps__toggle" aria-pressed={all} onClick={() => setAll((value) => !value)}>
            {all ? w.oneByOne : w.showAll}
          </button>
        )}
      </header>
      {all ? (
        <ol className="wiki-steps__all">
          {steps.map((step, i) => (
            <li key={i}>{render(step.children)}</li>
          ))}
        </ol>
      ) : (
        <>
          <div className="wiki-steps__dots" aria-hidden="true">
            {steps.map((_, i) => (
              <span key={i} className={i === index ? "active" : i < index ? "done" : undefined} />
            ))}
          </div>
          <div className="wiki-steps__body" key={index}>{render(steps[index].children)}</div>
          <div className="wiki-steps__nav">
            <button type="button" onClick={() => go(index - 1)} disabled={index === 0}>
              {w.prev}
            </button>
            <button type="button" className="primary" onClick={() => go(index + 1)} disabled={index === last}>
              {w.next}
            </button>
          </div>
        </>
      )}
    </section>
  );
}
