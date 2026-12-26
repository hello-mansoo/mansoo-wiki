import { useState } from "react";
import { useBlockPage, type BlockProps } from "./block";

const WORDS = {
  ko: { open: "다음 상태를 먼저 예측해 보고 답 보기", close: "예측 답 숨기기", answer: "예측해 볼 답" },
  en: { open: "Predict the next state, then show the answer", close: "Hide the answer", answer: "Answer to predict" },
};

/** Inside a step: asks for the next state before it shows it. */
export function Predict({ node, render }: BlockProps) {
  const { lang, print } = useBlockPage();
  const w = WORDS[lang];
  const [open, setOpen] = useState(print);
  return (
    <div className="wiki-predict">
      {print ? (
        <span className="wiki-print-label">{w.answer}</span>
      ) : (
        <button type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          {open ? w.close : w.open}
        </button>
      )}
      {open ? (
        <div className="wiki-predict__answer">{render(node.children)}</div>
      ) : null}
    </div>
  );
}
