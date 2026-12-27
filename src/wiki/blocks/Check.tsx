import { useState } from 'react';
import type { WikiNode } from '../model/wikiDomain';
import { useBlockPage, type BlockProps } from './block';

const WORDS = {
  ko: { check: '확인', open: '답 보기', close: '답 숨기기', answer: '답' },
  en: { check: 'Check', open: 'Show answer', close: 'Hide answer', answer: 'Answer' },
};

/** First paragraph = the question; everything after it is the answer, hidden until asked. */
export function Check({ node, render }: BlockProps) {
  const { lang, print } = useBlockPage();
  const w = WORDS[lang];
  const [open, setOpen] = useState(print);
  const [first, ...rest] = node.children;
  let question: WikiNode[] = [];
  let answer: WikiNode[] = rest;
  if (first?.kind === 'markdown') {
    const parts = first.text.trim().split(/\n\s*\n/);
    question = [{ kind: 'markdown', text: parts[0] }];
    const remaining = parts.slice(1).join('\n\n');
    answer = remaining ? [{ kind: 'markdown', text: remaining }, ...rest] : rest;
  } else if (first) answer = node.children;
  return (
    <div className="wiki-check">
      <div className="wiki-check__question">
        <span className="wiki-check__label">{w.check}</span>
        {render(question)}
      </div>
      {answer.length ? (
        <>
          {print ? (
            <span className="wiki-print-label">{w.answer}</span>
          ) : (
            <button type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
              {open ? w.close : w.open}
            </button>
          )}
          {open ? (
            <div className="wiki-check__answer">
              {render(answer)}
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
