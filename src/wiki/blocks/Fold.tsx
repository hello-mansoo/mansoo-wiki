import type { WikiNode } from "../model/wikiDomain";
import { useBlockPage, type BlockProps } from "./block";

const WORDS = { ko: { more: "더 보기" }, en: { more: "More" } };

/** A folded box: the first bold line is its label, the rest opens on tap (e.g. "JavaScript를 안다면"). */
export function Fold({ node, render }: BlockProps) {
  const { lang, print } = useBlockPage();
  const [first, ...rest] = node.children;
  let label = WORDS[lang].more;
  let body: WikiNode[] = node.children;
  if (first?.kind === "markdown") {
    const lines = first.text.replace(/^\n+/, "").split("\n");
    const m = /^\*\*(.+?)\*\*\s*$/.exec(lines[0] ?? "");
    if (m) {
      label = m[1];
      const remaining = lines.slice(1).join("\n");
      body = remaining.trim() ? [{ kind: "markdown", text: remaining }, ...rest] : rest;
    }
  }
  return (
    <details className="wiki-fold" open={print || undefined}>
      <summary>{label}</summary>
      <div className="wiki-fold__body">{render(body)}</div>
    </details>
  );
}
