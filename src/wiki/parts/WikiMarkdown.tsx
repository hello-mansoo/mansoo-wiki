import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
// Korean particles right after **bold** (e.g. "**잎(Leaf)**은") break plain CommonMark emphasis; this keeps them bold.
import remarkCjkFriendly from 'remark-cjk-friendly';
import { Children, isValidElement, useMemo, useState, type ComponentProps, type ReactElement, type ReactNode } from 'react';
import { MermaidDiagram } from '@/ui/MermaidDiagram';
import { WikiLink } from './WikiLink';
import { BlockPageContext, useBlockPage, type BlockPage } from '../blocks/block';
import { blockRule } from '../model/blockRules';
import { BLOCK_VIEWS } from '../blocks/views';
import { parseWikiBlocks, wikiHeadingId, WikiFormatError, type WikiNode } from '../model/wikiDomain';
import type { WikiFigure, WikiLang } from '../reader/wikiView';

// One "~" is a range (0~255), not a strike-through; only "~~" strikes.
const PLUGINS: ComponentProps<typeof ReactMarkdown>['remarkPlugins'] = [[remarkGfm, { singleTilde: false }], remarkCjkFriendly];

const WORDS = {
  ko: {
    output: '실행 결과', code: '코드', copy: '복사', copied: '복사됨', notCopied: '복사하지 못했어요', unreadable: '블록을 읽지 못해 원문 그대로 보여 줍니다',
    diagram: { title: '흐름도', rest: '흐름', zoom: '확대 축소', zoomIn: '확대', zoomOut: '축소', fit: '전체 보기', hint: '드래그 이동 · 휠/두 손가락 확대', caption: '드래그로 이동하고 +/− 또는 휠·두 손가락으로 확대할 수 있어요.' },
  },
  en: {
    output: 'Output', code: 'Code', copy: 'Copy', copied: 'Copied', notCopied: 'Could not copy', unreadable: 'A block could not be read, so the text is shown as written',
    diagram: { title: 'Flowchart', rest: 'Flow', zoom: 'Zoom', zoomIn: 'Zoom in', zoomOut: 'Zoom out', fit: 'Fit all', hint: 'Drag to move · wheel or two fingers to zoom', caption: 'Drag to move, and use +/−, the wheel or two fingers to zoom.' },
  },
};

function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (isValidElement(node)) return textOf((node as ReactElement<{ children?: ReactNode }>).props.children);
  return '';
}

/** Markdown components shared by every chunk. */
const components: Components = {
  // Same id as wikiHeadings(), so the "이 페이지" list can jump here. A repeated heading shares the first one's id.
  h2: ({ children }) => <h2 id={wikiHeadingId(textOf(children).replace(/[*_`]/g, ''))}>{children}</h2>,
  a: ({ href, children }) => {
    if (href?.startsWith('/')) return <WikiLink href={href}>{children}</WikiLink>;
    const external = Boolean(href && /^https?:/.test(href));
    return (
      <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
        {children}
      </a>
    );
  },
  // eslint-disable-next-line @next/next/no-img-element -- pictures in a page body have no known size
  img: ({ alt, src }) => <img alt={alt ?? ''} src={src} loading="lazy" referrerPolicy="no-referrer" />,
  table: ({ children }) => (
    <div className="wiki-table">
      <table>{children}</table>
    </div>
  ),
  pre: ({ children }) => {
    const child = Children.toArray(children)[0];
    if (isValidElement(child)) {
      const code = child as ReactElement<{ className?: string; children?: ReactNode }>;
      const language = code.props.className?.match(/language-([\w-]+)/)?.[1] ?? '';
      const source = textOf(code.props.children).replace(/\n$/, '');
      if (language === 'mermaid') return <Diagram source={source} />;
      return <CodeBlock language={language} source={source} />;
    }
    return <pre>{children}</pre>;
  },
};

function Diagram({ source }: { source: string }) {
  return <MermaidDiagram source={source} words={WORDS[useBlockPage().lang].diagram} />;
}

function CodeBlock({ language, source }: { language: string; source: string }) {
  const [copied, setCopied] = useState<'copied' | 'notCopied' | null>(null);
  const w = WORDS[useBlockPage().lang];
  return (
    <figure className="wiki-code">
      <figcaption>
        <span>{language === 'text' ? w.output : language || w.code}</span>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(source);
              setCopied('copied');
            } catch {
              // There is no clipboard without https, and a browser may refuse.
              setCopied('notCopied');
            }
            window.setTimeout(() => setCopied(null), 1500);
          }}
        >
          {w[copied ?? 'copy']}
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
      {nodes.map((node, index) => {
        if (node.kind === 'markdown')
          return (
            <ReactMarkdown key={index} remarkPlugins={PLUGINS} components={components}>
              {node.text}
            </ReactMarkdown>
          );
        const View = BLOCK_VIEWS[node.name];
        return <View key={index} node={node} render={render} />;
      })}
    </>
  );
}
const render = (nodes: WikiNode[]) => <Chunks nodes={nodes} />;

/** A page body: GitHub-flavoured Markdown plus the wiki's ::: blocks. A body that fails to parse is shown as plain text. */
export function WikiMarkdown({
  body,
  lang = 'ko',
  figure = 'lecture',
  print = false,
}: {
  body: string;
  lang?: WikiLang;
  figure?: WikiFigure;
  print?: boolean;
}) {
  const parsed = useMemo(() => {
    try {
      return { nodes: parseWikiBlocks(body), error: null as string | null };
    } catch (error) {
      return { nodes: [{ kind: 'markdown', text: body }] as WikiNode[], error: error instanceof WikiFormatError ? error.message : '본문을 읽지 못했습니다' };
    }
  }, [body]);
  const page = useMemo((): BlockPage => {
    const figures = new Map<WikiNode, number>();
    const walk = (nodes: WikiNode[]) => nodes.forEach((n) => n.kind === 'block' && (blockRule(n.name)?.picture ? figures.set(n, figures.size + 1) : walk(n.children)));
    walk(parsed.nodes);
    return { lang, figure, figures, print };
  }, [parsed, lang, figure, print]);
  return (
    <BlockPageContext.Provider value={page}>
      <div className="wiki-body" lang={lang}>
        {parsed.error ? (
          <p className="wiki-body__error">
            {WORDS[lang].unreadable}: {parsed.error}
          </p>
        ) : null}
        <Chunks nodes={parsed.nodes} />
      </div>
    </BlockPageContext.Provider>
  );
}
