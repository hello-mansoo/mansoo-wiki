import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
// Korean particles right after **bold** (e.g. "**잎(Leaf)**은") break plain CommonMark emphasis; this keeps them bold.
import remarkCjkFriendly from "remark-cjk-friendly";
import { Children, createContext, isValidElement, useContext, useMemo, useState, type ComponentProps, type KeyboardEvent, type ReactElement, type ReactNode } from "react";
import { MermaidDiagram } from "@/ui/MermaidDiagram";
import { WikiLink } from "./WikiLink";
import { parseWikiBlocks, wikiHeadingId, wikiSketchSource, WikiFormatError, type WikiNode } from "./wikiDomain";
import { WikiSketch, WikiSketchPrint } from "./WikiFigure";
import type { WikiFigure, WikiLang } from "./wikiView";

// One "~" is a range (0~255), not a strike-through; only "~~" strikes.
const PLUGINS: ComponentProps<typeof ReactMarkdown>["remarkPlugins"] = [[remarkGfm, { singleTilde: false }], remarkCjkFriendly];

/**
 * The page's language and figure look, plus which number each picture gets ("그림 N"). `print` lays the page out for a
 * PDF: every fold, step and answer open, every figure step side by side, no controls.
 */
type Ctx = { lang: WikiLang; figure: WikiFigure; textScale: number; figures: Map<WikiNode, number>; print: boolean };
const MarkdownContext = createContext<Ctx>({ lang: "ko", figure: "lecture", textScale: 1, figures: new Map(), print: false });

const WORDS = {
  ko: {
    callout: { why: "이유", edge: "경계", assume: "가정" } as Record<string, string>,
    output: "실행 결과",
    code: "코드",
    copy: "복사",
    copied: "복사됨",
    steps: (n: number) => `단계 상자, ${n}단계`,
    allSteps: (n: number) => `전체 ${n}단계`,
    stepOf: (i: number, n: number) => `${i} / ${n} 단계`,
    oneByOne: "한 단계씩",
    showAll: "모두 펼치기",
    prev: "이전",
    next: "다음",
    predictOpen: "다음 상태를 먼저 예측해 보고 답 보기",
    predictClose: "예측 답 숨기기",
    predictAnswer: "예측해 볼 답",
    check: "확인",
    answer: "답 보기",
    answerLabel: "답",
    hide: "답 숨기기",
    unreadable: "블록을 읽지 못해 원문 그대로 보여 줍니다",
    more: "더 보기",
  },
  en: {
    callout: { why: "Why", edge: "Careful", assume: "Assumption" } as Record<string, string>,
    output: "Output",
    code: "Code",
    copy: "Copy",
    copied: "Copied",
    steps: (n: number) => `Step box, ${n} steps`,
    allSteps: (n: number) => `All ${n} steps`,
    stepOf: (i: number, n: number) => `Step ${i} of ${n}`,
    oneByOne: "One at a time",
    showAll: "Show all",
    prev: "Back",
    next: "Next",
    predictOpen: "Predict the next state, then show the answer",
    predictClose: "Hide the answer",
    predictAnswer: "Answer to predict",
    check: "Check",
    answer: "Show answer",
    answerLabel: "Answer",
    hide: "Hide answer",
    unreadable: "A block could not be read, so the text is shown as written",
    more: "More",
  },
};
const useWords = () => WORDS[useContext(MarkdownContext).lang];

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement(node)) return textOf((node as ReactElement<{ children?: ReactNode }>).props.children);
  return "";
}

/** Markdown components shared by every chunk. */
const components: Components = {
  // Same id as wikiHeadings(), so the "이 페이지" list can jump here. A repeated heading shares the first one's id.
  h2: ({ children }) => <h2 id={wikiHeadingId(textOf(children).replace(/[*_`]/g, ""))}>{children}</h2>,
  a: ({ href, children }) => {
    if (href?.startsWith("/")) return <WikiLink href={href}>{children}</WikiLink>;
    const external = Boolean(href && /^https?:/.test(href));
    return (
      <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
        {children}
      </a>
    );
  },
  // eslint-disable-next-line @next/next/no-img-element -- pictures in a page body have no known size
  img: ({ alt, src }) => <img alt={alt ?? ""} src={src} loading="lazy" referrerPolicy="no-referrer" />,
  table: ({ children }) => (
    <div className="wiki-table">
      <table>{children}</table>
    </div>
  ),
  pre: ({ children }) => {
    const child = Children.toArray(children)[0];
    if (isValidElement(child)) {
      const code = child as ReactElement<{ className?: string; children?: ReactNode }>;
      const language = code.props.className?.match(/language-([\w-]+)/)?.[1] ?? "";
      const source = textOf(code.props.children).replace(/\n$/, "");
      if (language === "mermaid") return <Diagram source={source} />;
      return <CodeBlock language={language} source={source} />;
    }
    return <pre>{children}</pre>;
  },
};

function Diagram({ source }: { source: string }) {
  return <MermaidDiagram source={source} lang={useContext(MarkdownContext).lang} />;
}

function CodeBlock({ language, source }: { language: string; source: string }) {
  const [copied, setCopied] = useState(false);
  const w = useWords();
  return (
    <figure className="wiki-code">
      <figcaption>
        <span>{language === "text" ? w.output : language || w.code}</span>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard?.writeText(source).then(() => {
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1500);
            });
          }}
        >
          {copied ? w.copied : w.copy}
        </button>
      </figcaption>
      <pre>
        <code>{source}</code>
      </pre>
    </figure>
  );
}

function Chunks({ nodes }: { nodes: WikiNode[] }) {
  return (
    <>
      {nodes.map((node, index) =>
        node.kind === "markdown" ? (
          <ReactMarkdown key={index} remarkPlugins={PLUGINS} components={components}>
            {node.text}
          </ReactMarkdown>
        ) : (
          <Block key={index} node={node} />
        ),
      )}
    </>
  );
}

function Block({ node }: { node: Extract<WikiNode, { kind: "block" }> }) {
  const ctx = useContext(MarkdownContext);
  const w = WORDS[ctx.lang];
  if (node.name === "sketch" && ctx.print)
    return <WikiSketchPrint source={wikiSketchSource(node)} figureNo={ctx.figures.get(node) ?? 1} lang={ctx.lang} figure={ctx.figure} textScale={ctx.textScale} />;
  if (node.name === "sketch")
    return <WikiSketch source={wikiSketchSource(node)} figureNo={ctx.figures.get(node) ?? 1} lang={ctx.lang} figure={ctx.figure} textScale={ctx.textScale} />;
  if (node.name === "fold") return <Fold node={node} />;
  if (node.name === "steps") return <StepBox steps={node.children.filter((c): c is Extract<WikiNode, { kind: "block" }> => c.kind === "block" && c.name === "step")} />;
  if (node.name === "predict") return <Predict node={node} />;
  if (node.name === "check") return <Check node={node} />;
  if (node.name === "compare")
    return (
      <div className="wiki-compare">
        {node.children.map((col, index) =>
          col.kind === "block" ? (
            <div key={index} className="wiki-compare__col">
              <Chunks nodes={col.children} />
            </div>
          ) : null,
        )}
      </div>
    );
  if (node.name in w.callout)
    return (
      <aside className={`wiki-callout wiki-callout--${node.name}`}>
        <span className="wiki-callout__label">{w.callout[node.name]}</span>
        <Chunks nodes={node.children} />
      </aside>
    );
  return <Chunks nodes={node.children} />;
}

/** A folded box: the first bold line is its label, the rest opens on tap (e.g. "JavaScript를 안다면"). */
function Fold({ node }: { node: Extract<WikiNode, { kind: "block" }> }) {
  const w = useWords();
  const print = useContext(MarkdownContext).print;
  const [first, ...rest] = node.children;
  let label = w.more;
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
      <div className="wiki-fold__body">
        <Chunks nodes={body} />
      </div>
    </details>
  );
}

/** One step at a time with previous/next and arrow keys, or every step stacked ("모두 펼치기"). */
function StepBox({ steps }: { steps: Array<Extract<WikiNode, { kind: "block" }>> }) {
  const w = useWords();
  const print = useContext(MarkdownContext).print;
  const [index, setIndex] = useState(0);
  const [all, setAll] = useState(print);
  const last = steps.length - 1;
  const go = (next: number) => setIndex(Math.max(0, Math.min(last, next)));
  const onKey = (event: KeyboardEvent<HTMLElement>) => {
    if (all) return;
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
            <li key={i}>
              <Chunks nodes={step.children} />
            </li>
          ))}
        </ol>
      ) : (
        <>
          <div className="wiki-steps__dots" aria-hidden="true">
            {steps.map((_, i) => (
              <span key={i} className={i === index ? "active" : i < index ? "done" : undefined} />
            ))}
          </div>
          <div className="wiki-steps__body" key={index}>
            <Chunks nodes={steps[index].children} />
          </div>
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

function Predict({ node }: { node: Extract<WikiNode, { kind: "block" }> }) {
  const w = useWords();
  const print = useContext(MarkdownContext).print;
  const [open, setOpen] = useState(print);
  return (
    <div className="wiki-predict">
      {print ? (
        <span className="wiki-print-label">{w.predictAnswer}</span>
      ) : (
        <button type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          {open ? w.predictClose : w.predictOpen}
        </button>
      )}
      {open ? (
        <div className="wiki-predict__answer">
          <Chunks nodes={node.children} />
        </div>
      ) : null}
    </div>
  );
}

/** First paragraph = the question; everything after it is the answer, hidden until asked. */
function Check({ node }: { node: Extract<WikiNode, { kind: "block" }> }) {
  const w = useWords();
  const print = useContext(MarkdownContext).print;
  const [open, setOpen] = useState(print);
  const [first, ...rest] = node.children;
  let question: WikiNode[] = [];
  let answer: WikiNode[] = rest;
  if (first?.kind === "markdown") {
    const parts = first.text.trim().split(/\n\s*\n/);
    question = [{ kind: "markdown", text: parts[0] }];
    const remaining = parts.slice(1).join("\n\n");
    answer = remaining ? [{ kind: "markdown", text: remaining }, ...rest] : rest;
  } else if (first) answer = node.children;
  return (
    <div className="wiki-check">
      <div className="wiki-check__question">
        <span className="wiki-check__label">{w.check}</span>
        <Chunks nodes={question} />
      </div>
      {answer.length ? (
        <>
          {print ? (
            <span className="wiki-print-label">{w.answerLabel}</span>
          ) : (
            <button type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
              {open ? w.hide : w.answer}
            </button>
          )}
          {open ? (
            <div className="wiki-check__answer">
              <Chunks nodes={answer} />
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  );
}

/** A page body: GitHub-flavoured Markdown plus the wiki's ::: blocks. A body that fails to parse is shown as plain text. */
export function WikiMarkdown({
  body,
  lang = "ko",
  figure = "lecture",
  textScale = 1,
  print = false,
}: {
  body: string;
  lang?: WikiLang;
  figure?: WikiFigure;
  textScale?: number;
  print?: boolean;
}) {
  const parsed = useMemo(() => {
    try {
      return { nodes: parseWikiBlocks(body), error: null as string | null };
    } catch (error) {
      return { nodes: [{ kind: "markdown", text: body }] as WikiNode[], error: error instanceof WikiFormatError ? error.message : "본문을 읽지 못했습니다" };
    }
  }, [body]);
  const ctx = useMemo(() => {
    const figures = new Map<WikiNode, number>();
    const walk = (nodes: WikiNode[]) => nodes.forEach((n) => n.kind === "block" && (n.name === "sketch" ? figures.set(n, figures.size + 1) : walk(n.children)));
    walk(parsed.nodes);
    return { lang, figure, textScale, figures, print };
  }, [parsed, lang, figure, textScale, print]);
  return (
    <MarkdownContext.Provider value={ctx}>
      <div className="wiki-body" lang={lang}>
        {parsed.error ? (
          <p className="wiki-body__error">
            {WORDS[lang].unreadable}: {parsed.error}
          </p>
        ) : null}
        <Chunks nodes={parsed.nodes} />
      </div>
    </MarkdownContext.Provider>
  );
}
