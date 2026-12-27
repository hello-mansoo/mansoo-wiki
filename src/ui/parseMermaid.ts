import type { SystemDiagram, SystemEdge, SystemGroup, SystemNode, SystemTone } from "./systemDiagram";

const tones: SystemTone[] = ["market", "engine", "risk", "money", "report", "learn", "store", "human"];

function stableId(value: string) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return `diagram-${(hash >>> 0).toString(36)}`;
}

function plainText(value: string) {
  return value
    .replace(/<br\s*\/?\s*>/gi, "\n")
    .replace(/<\/?small>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();
}

type DraftNode = { id: string; label: string; sub?: string };
type DraftGroup = { id: string; label: string; nodes: DraftNode[] };

/** Reads the flowchart subset the pages use; anything else returns null and is shown as code. `rest` names the boxes outside every group. */
export function parseMermaid(source: string, rest: string): SystemDiagram | null {
  const lines = source.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const header = /^(?:flowchart|graph)\s+(LR|RL|TB|TD|BT)$/i.exec(lines[0] ?? "");
  if (!header) return null;
  const direction = header[1].toUpperCase();
  const groups: DraftGroup[] = [];
  const loose: DraftGroup = { id: "ungrouped", label: rest, nodes: [] };
  let activeGroup: DraftGroup | null = null;
  const edges: SystemEdge[] = [];

  for (const line of lines.slice(1)) {
    const group = /^subgraph\s+([\w:-]+)(?:\s*\["([\s\S]*)"\]|\s+(.+))?$/i.exec(line);
    if (group) {
      activeGroup = { id: group[1], label: plainText(group[2] ?? group[3] ?? group[1]), nodes: [] };
      groups.push(activeGroup);
      continue;
    }
    if (/^end$/i.test(line)) {
      activeGroup = null;
      continue;
    }

    const edge = /^([\w:-]+)\s*(<-->|-->|-\.->|---)\s*(?:\|([^|]+)\|\s*)?([\w:-]+)$/.exec(line);
    if (edge) {
      const item: SystemEdge = { from: edge[1], to: edge[4], label: edge[3] ? plainText(edge[3]) : undefined, dashed: edge[2] === "-.->" };
      edges.push(item);
      if (edge[2] === "<-->") edges.push({ ...item, from: item.to, to: item.from });
      continue;
    }

    const node = /^([\w:-]+)\s*(?:\["([\s\S]*)"\]|\[([^\]]+)\]|\("([\s\S]*)"\)|\(([^)]+)\)|\{"([\s\S]*)"\})$/.exec(line);
    if (!node) continue;
    const text = plainText(node[2] ?? node[3] ?? node[4] ?? node[5] ?? node[6] ?? node[1]);
    const [label, ...detail] = text.split("\n");
    (activeGroup ?? loose).nodes.push({ id: node[1], label, sub: detail.join(" · ") || undefined });
  }

  if (loose.nodes.length) groups.push(loose);
  const allNodeIds = new Set(groups.flatMap((group) => group.nodes.map((node) => node.id)));
  const validEdges = edges.filter((edge) => allNodeIds.has(edge.from) && allNodeIds.has(edge.to));
  if (!allNodeIds.size) return null;

  const columnCount = direction === "TB" || direction === "TD" || direction === "BT"
    ? Math.min(2, groups.length)
    : Math.min(3, groups.length);
  const groupWidth = 290;
  const columnGap = 54;
  const rowGap = 44;
  const groupHeights = groups.map((group) => 58 + Math.max(1, group.nodes.length) * 96);
  const rowTops: number[] = [];
  for (let row = 0; row < Math.ceil(groups.length / columnCount); row += 1) {
    const previousTop = rowTops[row - 1] ?? 0;
    const previousHeight = row === 0 ? 0 : Math.max(...groupHeights.slice((row - 1) * columnCount, row * columnCount));
    rowTops[row] = row === 0 ? 10 : previousTop + previousHeight + rowGap;
  }

  const renderedGroups: SystemGroup[] = [];
  const renderedNodes: SystemNode[] = [];
  groups.forEach((group, index) => {
    const column = index % columnCount;
    const row = Math.floor(index / columnCount);
    const x = 10 + column * (groupWidth + columnGap);
    const y = rowTops[row];
    const tone = tones[index % tones.length];
    renderedGroups.push({ id: group.id, label: group.label, x, y, w: groupWidth, h: groupHeights[index], tone });
    group.nodes.forEach((node, nodeIndex) => {
      renderedNodes.push({
        id: node.id,
        label: node.label,
        sub: node.sub,
        x: x + 25,
        y: y + 42 + nodeIndex * 96,
        w: groupWidth - 50,
        h: 76,
        tone,
      });
    });
  });

  return {
    id: stableId(source),
    groups: renderedGroups,
    nodes: renderedNodes,
    edges: validEdges,
  };
}
