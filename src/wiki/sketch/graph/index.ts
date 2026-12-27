// `kind: "graph"`: an algorithm running on dots and lines.
import { entryOf, heightFor, ID, namesOf, num } from '../helpers.ts';
import type { SketchKind } from '../model.ts';
import { bfs } from './bfs.ts';
import { graphBoard, type GraphAlgorithm, type GraphInput } from './board.ts';
import { dfs } from './dfs.ts';
import { dijkstra } from './dijkstra.ts';

/** Every graph algorithm a page may name. A new one goes here; the check, the types and the tests follow from it. */
export const GRAPH_ALGORITHMS = { bfs, dfs, dijkstra } satisfies Record<string, GraphAlgorithm>;

export type GraphSpec = GraphInput & { kind: 'graph'; algorithm: keyof typeof GRAPH_ALGORITHMS };

function check(spec: Record<string, unknown>, problems: string[]) {
  const algorithm = entryOf<GraphAlgorithm>(GRAPH_ALGORITHMS, spec.algorithm);
  if (!algorithm) problems.push(`algorithm: ${namesOf(GRAPH_ALGORITHMS)}`);
  const nodes = Array.isArray(spec.nodes) ? spec.nodes : [];
  if (nodes.length < 2 || nodes.length > 12) problems.push('nodes: 2~12개');
  const ids = new Set<string>();
  const withXY = nodes.filter((n) => n && typeof n === 'object').length;
  if (withXY && withXY !== nodes.length) problems.push('nodes: 좌표는 모두 주거나 모두 빼기');
  for (const n of nodes) {
    const id = typeof n === 'string' ? n : (n as { id?: unknown })?.id;
    if (typeof id !== 'string' || !ID.test(id)) problems.push(`nodes: 이름 ${String(id)}`);
    else if (ids.has(id)) problems.push(`nodes: ${id} 두 번`);
    else ids.add(id);
    if (typeof n === 'object' && n && !(num((n as { x: unknown }).x, -1000, 1000) && num((n as { y: unknown }).y, -1000, 1000))) problems.push(`nodes: ${id} 좌표`);
  }
  const edges = Array.isArray(spec.edges) ? spec.edges : [];
  if (!edges.length || edges.length > 24) problems.push('edges: 1~24개');
  const drawn = new Set<string>();
  for (const e of edges) {
    if (!Array.isArray(e) || e.length < 2 || e.length > 3 || !ids.has(e[0]) || !ids.has(e[1]) || e[0] === e[1]) problems.push(`edges: ${JSON.stringify(e)}`);
    else if (algorithm?.weighted ? !num(e[2], 0, 999) : e.length === 3 && !num(e[2], 0, 999)) problems.push(`edges: ${JSON.stringify(e)} 비용 0~999`);
    else {
      const line = (spec.directed ? [e[0], e[1]] : [e[0], e[1]].sort()).join(' → ');
      if (drawn.has(line)) problems.push(`edges: ${line} 두 번`);
      drawn.add(line);
    }
  }
  if (typeof spec.start !== 'string' || !ids.has(spec.start)) problems.push('start: nodes 중 하나');
  if (spec.directed != null && typeof spec.directed !== 'boolean') problems.push('directed: true|false');
}

export const graph: SketchKind<GraphSpec> = {
  check,
  build(spec, options) {
    const algorithm: GraphAlgorithm = GRAPH_ALGORITHMS[spec.algorithm];
    const { board, width, height } = graphBoard(spec, algorithm.weighted, options);
    const frames = algorithm.run(board);
    return { width, height: heightFor(frames, height), frames, controls: { starts: board.ids, start: board.start } };
  },
};
