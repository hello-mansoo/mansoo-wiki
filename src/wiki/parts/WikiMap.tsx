import { useMemo, useState } from 'react';
import type { WikiLinkKind } from '../model/wikiDomain';
import { WIKI_PAIR_WORDS, wikiLinkPair, wikiReadableLinks } from '../model/wikiConnections';
import { useWikiWords } from '../reader/wikiWords';
import type { WikiPageStub, WikiTopicLink } from '../model/wikiTypes';
import type { WikiLang } from '../reader/wikiView';
import { useWikiNavigate, WikiLink } from './WikiLink';

type Link = WikiTopicLink;

/**
 * A topic map: pages laid out left → right by how much they build on ("read first" and "next" edges, longest path from a page with no
 * prerequisite), problems and cases after the concepts they apply. Each line names its kind; the reasons are listed
 * under the drawing. Narrow screens get the same layers as a list.
 */
export function wikiMapLayers(pages: WikiPageStub[], links: Link[]) {
  const ids = new Set(pages.map((p) => p.id));
  const after = new Map<string, string[]>(); // a → b means b comes after a
  const add = (a: string, b: string) => {
    if (!ids.has(a) || !ids.has(b) || a === b) return;
    after.set(a, [...(after.get(a) ?? []), b]);
  };
  for (const l of links) {
    if (l.kind === 'builds_on') add(l.toId, l.fromId);
    else if (l.kind === 'then' || l.kind === 'applies') add(l.fromId, l.toId);
  }
  const layer = new Map<string, number>();
  const visiting = new Set<string>();
  const depth = (id: string): number => {
    if (layer.has(id)) return layer.get(id)!;
    if (visiting.has(id)) return 0; // a cycle: ignore the back edge
    visiting.add(id);
    let d = 0;
    for (const [a, bs] of after) if (bs.includes(id)) d = Math.max(d, depth(a) + 1);
    visiting.delete(id);
    layer.set(id, d);
    return d;
  };
  pages.forEach((p) => depth(p.id));
  const columns: WikiPageStub[][] = [];
  for (const p of pages) (columns[layer.get(p.id)!] ??= []).push(p);
  return columns.filter(Boolean);
}

const KIND_STYLE: Record<WikiLinkKind, { stroke: string; dash?: string }> = {
  builds_on: { stroke: 'var(--ui-accent-hover)' },
  then: { stroke: 'var(--ui-muted)', dash: '7 5' },
  applies: { stroke: 'var(--ui-warning)', dash: '2 5' },
  contrasts: { stroke: 'var(--ui-running)', dash: '1 6' },
  related: { stroke: 'var(--ui-success)', dash: '1 6' },
};

/** As much of a name as a box holds: 14 Korean letters, or 20 Latin ones (measured on every name here). */
function fitting(name: string) {
  const letters = Array.from(name);
  let room = 14;
  const end = letters.findIndex((letter) => (room -= letter > '\u1100' ? 1 : 0.68) < 0);
  return end < 0 ? name : `${letters.slice(0, end - 1).join('').trimEnd()}…`;
}

export function WikiMap({ pages, links: stored, lang }: { pages: WikiPageStub[]; links: Link[]; lang: WikiLang }) {
  const links = useMemo(() => wikiReadableLinks(stored), [stored]);
  const words = useWikiWords();
  const navigate = useWikiNavigate();
  // The drawing holds pages that take part in a link; every page still appears in the layer list below it.
  const linked = useMemo(() => {
    const ids = new Set(links.flatMap((l) => [l.fromId, l.toId]));
    return pages.filter((p) => ids.has(p.id));
  }, [pages, links]);
  const columns = useMemo(() => wikiMapLayers(linked, links), [linked, links]);
  const allLayers = useMemo(() => wikiMapLayers(pages, links), [pages, links]);
  const [hover, setHover] = useState<number | null>(null);
  const W = 168, H = 40, GX = 64, GY = 14;
  const pos = new Map<string, { x: number; y: number }>();
  columns.forEach((col, c) => col.forEach((p, r) => pos.set(p.id, { x: c * (W + GX), y: r * (H + GY) })));
  const width = Math.max(1, columns.length * (W + GX) - GX);
  const height = Math.max(H, ...columns.map((col) => col.length * (H + GY) - GY));
  const drawn = links.filter((l) => pos.has(l.fromId) && pos.has(l.toId));
  return (
    <div className="wiki-map">
      <div className="wiki-map__legend" aria-hidden="true">
        {(['builds_on', 'then', 'applies'] as WikiLinkKind[]).map((k) => (
          <span key={k}>
            <svg width="30" height="8">
              <line x1="0" y1="4" x2="30" y2="4" stroke={KIND_STYLE[k].stroke} strokeWidth="2.2" strokeDasharray={KIND_STYLE[k].dash} />
            </svg>
            {WIKI_PAIR_WORDS[lang][k]}
          </span>
        ))}
      </div>
      {linked.length ? <div className="wiki-map__scroll">
        <svg viewBox={`-4 -4 ${width + 8} ${height + 8}`} width={width + 8} role="img" aria-label={words.mapView.label(pages.length, drawn.length)}>
          <defs>
            {Object.entries(KIND_STYLE).map(([k, s]) => (
              <marker key={k} id={`wiki-arrow-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M0,0L10,5L0,10z" fill={s.stroke} />
              </marker>
            ))}
          </defs>
          {drawn.map((l, i) => {
            const before = l.kind === 'builds_on' ? pos.get(l.toId)! : pos.get(l.fromId)!;
            const later = l.kind === 'builds_on' ? pos.get(l.fromId)! : pos.get(l.toId)!;
            const same = before.x === later.x;
            const x1 = same ? before.x + W / 2 : before.x + W, y1 = same ? before.y + H : before.y + H / 2;
            const x2 = same ? later.x + W / 2 : later.x - 2, y2 = same ? later.y - 2 : later.y + H / 2;
            const s = KIND_STYLE[l.kind];
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={s.stroke}
                strokeWidth={hover === i ? 3.5 : 1.8}
                strokeDasharray={s.dash}
                opacity={hover === null || hover === i ? 1 : 0.2}
                markerEnd={l.kind === 'contrasts' || l.kind === 'related' ? undefined : `url(#wiki-arrow-${l.kind})`}
              />
            );
          })}
          {linked.map((p) => {
            const at = pos.get(p.id);
            if (!at) return null;
            return (
              <g key={p.id} className={`wiki-map__node wiki-map__node--${p.kind}`} transform={`translate(${at.x},${at.y})`} onClick={() => navigate(`/${p.id}`)}>
                <rect width={W} height={H} rx="9" />
                <text x={W / 2} y={H / 2 + 5} textAnchor="middle">
                  {fitting(p.title)}
                </text>
                <title>{p.title}</title>
              </g>
            );
          })}
        </svg>
      </div> : null}
      <ol className="wiki-map__layers">
        {allLayers.map((col, c) => (
          <li key={c}>
            <span className="wiki-muted">{words.mapView.stage(c + 1)}</span>
            {col.map((p) => (
              <WikiLink key={p.id} href={`/${p.id}`}>
                {p.title}
              </WikiLink>
            ))}
          </li>
        ))}
      </ol>
      {drawn.length ? (
        <details className="wiki-map__reasons">
          <summary>{words.mapView.why(drawn.length)}</summary>
          <ul>
            {drawn.map((l, i) => {
              // Read in order: what comes first → what comes after (↔ when neither comes first), then what kind of tie it is.
              const pair = wikiLinkPair(l);
              return (
                <li key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} tabIndex={0}>
                  <span className="wiki-pair">
                    <strong>{pair.first.title}</strong>
                    <span className="wiki-pair__arrow" aria-hidden="true">
                      {pair.ordered ? '→' : '↔'}
                    </span>
                    <strong>{pair.second.title}</strong>
                    <span className={`wiki-pair__tag wiki-pair__tag--${l.kind}`}>{WIKI_PAIR_WORDS[lang][l.kind]}</span>
                  </span>
                  <p>{l.reason}</p>
                </li>
              );
            })}
          </ul>
        </details>
      ) : null}
    </div>
  );
}
