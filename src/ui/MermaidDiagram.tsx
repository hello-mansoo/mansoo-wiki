import { useMemo } from "react";
import { WIKI_WORDS } from "@/wiki/wikiWords";
import type { WikiLang } from "@/wiki/wikiView";
import { parseMermaid } from "./parseMermaid";
import { SystemDiagramCanvas } from "./SystemDiagramCanvas";

export function MermaidDiagram({ source, lang }: { source: string; lang: WikiLang }) {
  const words = WIKI_WORDS[lang].diagram;
  const diagram = useMemo(() => parseMermaid(source), [source]);
  if (!diagram) {
    return (
      <pre className="artifact-mermaid-fallback">
        <code className="language-mermaid">{source}</code>
      </pre>
    );
  }
  return (
    <figure className="artifact-mermaid">
      <SystemDiagramCanvas diagram={diagram} words={words} />
      <figcaption>{words.caption}</figcaption>
    </figure>
  );
}
