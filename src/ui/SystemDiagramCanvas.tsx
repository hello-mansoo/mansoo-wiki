import { Maximize2, Minus, Plus } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { systemDiagramBounds, type SystemDiagram, type SystemNode } from "./systemDiagram";
import { layoutPx, layoutRect } from "./uiScale";

export type DiagramWords = { title: string; zoom: string; zoomIn: string; zoomOut: string; fit: string; hint: string };
type View = { x: number; y: number; k: number };
const MIN_K = 0.1;
const MAX_K = 3;

function clampK(k: number) { return Math.min(MAX_K, Math.max(MIN_K, k)); }

function anchor(node: SystemNode, side: "left" | "right" | "top" | "bottom") {
  const { w, h } = node;
  if (side === "left") return { x: node.x, y: node.y + h / 2 };
  if (side === "right") return { x: node.x + w, y: node.y + h / 2 };
  if (side === "top") return { x: node.x + w / 2, y: node.y };
  return { x: node.x + w / 2, y: node.y + h };
}

/** Pick the pair of sides that gives the straightest path between two boxes. */
function edgePath(from: SystemNode, to: SystemNode) {
  const fcx = from.x + from.w / 2, fcy = from.y + from.h / 2, tcx = to.x + to.w / 2, tcy = to.y + to.h / 2;
  const dx = tcx - fcx, dy = tcy - fcy;
  const horizontal = Math.abs(dx) * 0.8 > Math.abs(dy);
  const a = horizontal ? anchor(from, dx >= 0 ? "right" : "left") : anchor(from, dy >= 0 ? "bottom" : "top");
  const b = horizontal ? anchor(to, dx >= 0 ? "left" : "right") : anchor(to, dy >= 0 ? "top" : "bottom");
  const c1 = horizontal ? { x: a.x + (b.x - a.x) / 2, y: a.y } : { x: a.x, y: a.y + (b.y - a.y) / 2 };
  const c2 = horizontal ? { x: a.x + (b.x - a.x) / 2, y: b.y } : { x: b.x, y: a.y + (b.y - a.y) / 2 };
  const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  const at = (t: number) => {
    const u = 1 - t;
    return { x: u ** 3 * a.x + 3 * u ** 2 * t * c1.x + 3 * u * t ** 2 * c2.x + t ** 3 * b.x,
      y: u ** 3 * a.y + 3 * u ** 2 * t * c1.y + 3 * u * t ** 2 * c2.y + t ** 3 * b.y };
  };
  return { d: `M ${a.x} ${a.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${b.x} ${b.y}`, mid, at };
}

type Box = { x: number; y: number; w: number; h: number };
const overlaps = (a: Box, b: Box) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

/** Captions occupy free space along their own edge, never underneath a node or another caption. */
function diagramEdges(diagram: SystemDiagram) {
  const nodes = new Map(diagram.nodes.map((n) => [n.id, n]));
  const occupied: Box[] = diagram.nodes.map((n) => ({ x: n.x - 8, y: n.y - 8, w: n.w + 16, h: n.h + 16 }));
  return diagram.edges.map((edge) => {
    const from = nodes.get(edge.from)!, to = nodes.get(edge.to)!;
    const path = edgePath(from, to);
    if (!edge.label) return { edge, ...path, caption: null };
    const w = [...edge.label].reduce((sum, c) => sum + (c.charCodeAt(0) <= 127 ? 7 : 12), 16);
    for (const offset of [0, 24, -24, 48, -48, 80, -80, 120, -120, 180, -180, 260, -260]) {
      for (const t of [0.5, 0.4, 0.6, 0.3, 0.7, 0.2, 0.8]) {
        const point = path.at(t);
        const box = { x: point.x - w / 2, y: point.y - 14 + offset, w, h: 24 };
        if (box.x < 0 || box.y < 0 || occupied.some((other) => overlaps(box, other))) continue;
        occupied.push(box);
        return { edge, ...path, caption: { ...box, point } };
      }
    }
    // A dense graph still exposes every relationship in the node detail and generated document.
    return { edge, ...path, caption: null };
  });
}

/**
 * Pan/zoom canvas for a system diagram: HTML nodes (so text wraps and icons are ordinary DOM) over an SVG edge
 * layer, both inside one transformed surface. Wheel = zoom at cursor, drag = pan, two fingers = pinch, buttons
 * for keyboard/mobile. No library; mobile Safari safe (no foreignObject).
 */
export function SystemDiagramCanvas({ diagram, words }: { diagram: SystemDiagram; words: DiagramWords }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const bounds = useMemo(() => systemDiagramBounds(diagram), [diagram]);
  const [view, setView] = useState<View>({ x: 0, y: 0, k: 1 });
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<{ start: View; dist: number; center: { x: number; y: number } } | null>(null);

  const fit = useCallback((preferReadableStart = false) => {
    const el = viewportRef.current;
    if (!el) return;
    const pad = 16;
    const readableStart = preferReadableStart && el.clientWidth <= 600;
    const targetWidth = readableStart ? Math.min(bounds.w, 360) : bounds.w;
    const targetHeight = readableStart ? Math.min(bounds.h, 520) : bounds.h;
    const k = clampK(Math.min((el.clientWidth - pad * 2) / targetWidth, (el.clientHeight - pad * 2) / targetHeight));
    setView({
      k,
      x: readableStart ? pad : (el.clientWidth - bounds.w * k) / 2,
      y: Math.max(pad, (el.clientHeight - targetHeight * k) / 2),
    });
  }, [bounds]);

  useEffect(() => { fit(true); }, [fit, diagram.id]);
  useEffect(() => {
    const el = viewportRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => fit(true));
    observer.observe(el);
    return () => observer.disconnect();
  }, [fit]);

  const zoomAt = useCallback((factor: number, cx?: number, cy?: number) => {
    setView((current) => {
      const el = viewportRef.current;
      const px = cx ?? (el ? el.clientWidth / 2 : 0), py = cy ?? (el ? el.clientHeight / 2 : 0);
      const k = clampK(current.k * factor);
      const ratio = k / current.k;
      return { k, x: px - (px - current.x) * ratio, y: py - (py - current.y) * ratio };
    });
  }, []);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = layoutRect(el);
      zoomAt(Math.exp(-event.deltaY * 0.0015), layoutPx(event.clientX) - rect.left, layoutPx(event.clientY) - rect.top);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  // No pointer capture: capture would redirect the click to the viewport and swallow node clicks. The
  // gesture listens on window while a pointer is down, so panning past the viewport edge still works.
  const [gestureActive, setGestureActive] = useState(false);
  const onPointerDown = (event: React.PointerEvent) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    pointers.current.set(event.pointerId, { x: layoutPx(event.clientX), y: layoutPx(event.clientY) });
    const pts = [...pointers.current.values()];
    const center = pts.length >= 2 ? { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 } : { x: layoutPx(event.clientX), y: layoutPx(event.clientY) };
    const dist = pts.length >= 2 ? Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) : 0;
    gesture.current = { start: view, dist, center };
    setGestureActive(true);
  };
  useEffect(() => {
    if (!gestureActive) return;
    const move = (event: PointerEvent) => {
      if (!pointers.current.has(event.pointerId) || !gesture.current) return;
      pointers.current.set(event.pointerId, { x: layoutPx(event.clientX), y: layoutPx(event.clientY) });
      const pts = [...pointers.current.values()];
      const g = gesture.current;
      const rect = viewportRef.current ? layoutRect(viewportRef.current) : undefined;
      if (pts.length >= 2 && rect) {
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        const center = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
        const k = clampK(g.start.k * (g.dist ? dist / g.dist : 1));
        const ratio = k / g.start.k;
        const cx = g.center.x - rect.left, cy = g.center.y - rect.top;
        setView({ k, x: cx - (cx - g.start.x) * ratio + (center.x - g.center.x), y: cy - (cy - g.start.y) * ratio + (center.y - g.center.y) });
      } else {
        const dx = layoutPx(event.clientX) - g.center.x, dy = layoutPx(event.clientY) - g.center.y;
        setView({ k: g.start.k, x: g.start.x + dx, y: g.start.y + dy });
      }
    };
    const up = (event: PointerEvent) => {
      pointers.current.delete(event.pointerId);
      if (pointers.current.size === 0) { gesture.current = null; setGestureActive(false); return; }
      const pts = [...pointers.current.values()];
      setView((current) => { gesture.current = { start: current, dist: 0, center: { x: pts[0].x, y: pts[0].y } }; return current; });
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); };
  }, [gestureActive]);

  const edges = useMemo(() => diagramEdges(diagram), [diagram]);

  return (
    <div className="sysmap" aria-label={words.title}>
      <div className="sysmap__toolbar" role="toolbar" aria-label={words.zoom}>
        <button type="button" onClick={() => zoomAt(1.25)} aria-label={words.zoomIn}><Plus size={14} /></button>
        <button type="button" onClick={() => zoomAt(0.8)} aria-label={words.zoomOut}><Minus size={14} /></button>
        <button type="button" onClick={() => fit(false)} aria-label={words.fit}><Maximize2 size={14} /></button>
        <span className="sysmap__zoom">{Math.round(view.k * 100)}%</span>
        <span className="sysmap__hint">{words.hint}</span>
      </div>
      <div ref={viewportRef} className="sysmap__viewport" onPointerDown={onPointerDown}>
        <div className="sysmap__surface" style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.k})`, width: bounds.w, height: bounds.h }}>
          {diagram.groups.map((group) => (
            <div key={group.id} className={`sysmap__group tone-${group.tone}`} style={{ left: group.x, top: group.y, width: group.w, height: group.h }}>
              <span>{group.label}</span>
            </div>
          ))}
          <svg className="sysmap__edges" width={bounds.w} height={bounds.h} viewBox={`0 0 ${bounds.w} ${bounds.h}`} aria-hidden="true">
            <defs>
              <marker id={`arrow-${diagram.id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" className="sysmap__arrowhead" />
              </marker>
            </defs>
            {edges.map(({ edge, d, caption }, index) => {
              return (
                <g key={`${edge.from}-${edge.to}-${index}`} className={`sysmap__edge${edge.dashed ? " is-dashed" : ""}`}>
                  <path d={d} markerEnd={`url(#arrow-${diagram.id})`} />
                  {caption ? <>
                    <line className="sysmap__caption-leader" x1={caption.point.x} y1={caption.point.y} x2={caption.x + caption.w / 2} y2={caption.y + caption.h / 2} />
                    <rect className="sysmap__caption-bg" x={caption.x} y={caption.y} width={caption.w} height={caption.h} rx="4" />
                    <text x={caption.x + caption.w / 2} y={caption.y + 16} textAnchor="middle">{edge.label}</text>
                  </> : null}
                </g>
              );
            })}
          </svg>
          {diagram.nodes.map((node) => (
            <div key={node.id} className={`sysmap__node tone-${node.tone}`} style={{ left: node.x, top: node.y, width: node.w, height: node.h }}>
              <b>{node.label}</b>
              {node.sub ? <small>{node.sub}</small> : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
