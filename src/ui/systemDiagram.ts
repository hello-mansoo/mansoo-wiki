/** The diagram model the canvas draws: groups, nodes and edges with their places already worked out. */
export type SystemTone = "market" | "engine" | "risk" | "money" | "report" | "learn" | "store" | "human";
export type SystemGroup = { id: string; label: string; x: number; y: number; w: number; h: number; tone: SystemTone };
export type SystemNode = { id: string; label: string; sub?: string; x: number; y: number; w: number; h: number; tone: SystemTone };
export type SystemEdge = { from: string; to: string; label?: string; dashed?: boolean };
export type SystemDiagram = { id: string; groups: SystemGroup[]; nodes: SystemNode[]; edges: SystemEdge[] };

export function systemDiagramBounds(diagram: SystemDiagram) {
  let maxX = 0;
  let maxY = 0;
  for (const box of [...diagram.groups, ...diagram.nodes]) {
    maxX = Math.max(maxX, box.x + box.w);
    maxY = Math.max(maxY, box.y + box.h);
  }
  return { w: maxX + 20, h: maxY + 20 };
}
