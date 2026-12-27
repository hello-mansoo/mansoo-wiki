import { useMemo } from "react";
import { parseMermaid } from "./parseMermaid";
import { SystemDiagramCanvas, type DiagramWords } from "./SystemDiagramCanvas";

export function MermaidDiagram({ source, words }: { source: string; words: DiagramWords & { caption: string; rest: string } }) {
  const diagram = useMemo(() => parseMermaid(source, words.rest), [source, words.rest]);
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
