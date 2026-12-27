// One step of a figure as an <svg>. It is plain markup, so the server writes the finished picture into the page and
// nothing is measured or moved once the page is on screen. Two looks from the same data: "lecture" is a clean textbook
// figure (straight lines, flat fills), "hand" is a hand-drawn whiteboard (rough.js).
import type { CSSProperties, ReactNode } from "react";
import rough from "roughjs";
import type { SketchEl, SketchFrame } from "./wikiSketch";

export type SketchStyle = "lecture" | "hand";
type Shape = Exclude<SketchEl, { type: "text" }>;

function seedOf(key: string) {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619) >>> 0;
  return (h % 2147483000) + 1;
}

/** Same thing, same look → not drawn in again. Position is left out on purpose: a queue box that slides is not "new". */
const keyOf = (el: SketchEl) => [el.id, el.type, el.tone, "fill" in el ? (el.fill ?? "") : "", el.type === "text" ? el.text : ""].join("|");

const FILL_OPACITY: Record<string, number> = { board: 1, yellow: 0.55, blue: 0.16, red: 0.16, done: 1, gray: 0.35, ink: 0.08, mute: 0.2 };
const round = (v: number) => Math.round(v * 100) / 100;

function arrowHead(x: number, y: number, x2: number, y2: number, size: number): Array<[number, number]> {
  const a = Math.atan2(y2 - y, x2 - x);
  return [
    [x2, y2],
    [x2 - size * Math.cos(a - 0.45), y2 - size * Math.sin(a - 0.45)],
    [x2 - size * Math.cos(a + 0.45), y2 - size * Math.sin(a + 0.45)],
  ];
}

/** A stroke of a new thing traces itself (`pathLength` 1, so the style sheet needs no real length); a fill fades in. */
const PEN = { className: "sk-draw", pathLength: 1 };
const FADE = { className: "sk-fade" };

function cleanShape(el: Shape): ReactNode {
  const width = (el.width ?? 2) * 0.85;
  if (el.type === "line") {
    const head = el.arrow ? Math.max(9, width * 4.5) : 0;
    const len = Math.hypot(el.x2 - el.x, el.y2 - el.y) || 1;
    const [ex, ey] = [el.x2 - ((el.x2 - el.x) / len) * head * 0.8, el.y2 - ((el.y2 - el.y) / len) * head * 0.8];
    return (
      <>
        <line x1={round(el.x)} y1={round(el.y)} x2={round(ex)} y2={round(ey)} stroke="currentColor" strokeWidth={width} strokeLinecap="round" {...PEN} />
        {el.arrow ? <polygon points={arrowHead(el.x, el.y, el.x2, el.y2, head).map((p) => p.map(round).join(",")).join(" ")} fill="currentColor" {...FADE} /> : null}
      </>
    );
  }
  const filled = el.type !== "ellipse" && el.fill;
  const stroked = el.type === "ellipse" || el.stroke !== false;
  // A fill is a tint (labels on top stay readable); only "done" and "board" are opaque.
  const paint = {
    fill: filled ? "currentColor" : "none",
    fillOpacity: filled ? (FILL_OPACITY[el.tone] ?? 0.3) : undefined,
    stroke: stroked ? "currentColor" : undefined,
    strokeWidth: stroked ? width : undefined,
    ...(stroked ? PEN : FADE),
  };
  if (el.type === "circle") return <circle cx={round(el.x)} cy={round(el.y)} r={round(el.d / 2)} {...paint} />;
  if (el.type === "ellipse") return <ellipse cx={round(el.x)} cy={round(el.y)} rx={round(el.w / 2)} ry={round(el.h / 2)} {...paint} />;
  return <rect x={round(el.x)} y={round(el.y)} width={round(el.w)} height={round(el.h)} rx={5} {...paint} />;
}

function roughShape(el: Shape): ReactNode {
  const pen = rough.generator();
  const filled = "fill" in el && el.fill;
  const solid = "fill" in el && el.fill === "solid";
  const options = {
    seed: seedOf(el.id),
    roughness: 1.2,
    bowing: 1.1,
    stroke: "stroke" in el && el.stroke === false ? "none" : "currentColor",
    strokeWidth: el.width ?? 2,
    fill: filled ? "currentColor" : undefined,
    fillStyle: solid ? "solid" : "hachure",
    hachureGap: 4,
    fillWeight: 2.4,
  };
  const shapes = () => {
    if (el.type === "circle") return [pen.circle(el.x, el.y, el.d, options)];
    if (el.type === "ellipse") return [pen.ellipse(el.x, el.y, el.w, el.h, options)];
    if (el.type === "rect") return [pen.rectangle(el.x, el.y, el.w, el.h, options)];
    const lines = [pen.line(el.x, el.y, el.x2, el.y2, options)];
    if (!el.arrow) return lines;
    const [tip, a, b] = arrowHead(el.x, el.y, el.x2, el.y2, Math.max(10, (el.width ?? 2) * 4.5));
    return [...lines, pen.line(tip[0], tip[1], a[0], a[1], options), pen.line(tip[0], tip[1], b[0], b[1], options)];
  };
  return shapes()
    .flatMap((shape) => pen.toPaths(shape))
    .map((path, i) => (
      <path
        key={i}
        d={path.d}
        fill={path.fill ?? "none"}
        fillOpacity={solid ? (FILL_OPACITY[el.tone] ?? 0.3) : undefined}
        stroke={path.stroke === "none" ? undefined : path.stroke}
        strokeWidth={path.stroke === "none" ? undefined : path.strokeWidth}
        {...(path.stroke === "none" ? FADE : PEN)}
      />
    ));
}

const LAYERS = ["under", "mid", "top"] as const;
const layerOf = (el: SketchEl) => el.layer ?? (el.type === "text" ? "top" : "mid");

type Props = {
  frame: SketchFrame;
  width: number;
  height: number;
  style: SketchStyle;
  label: string;
  className?: string;
  /** What changed since this step is drawn in: strokes trace themselves, fills and words fade in. Left out, nothing moves. */
  after?: SketchFrame | "nothing";
};

export function SketchPicture({ frame, width, height, style, label, className, after }: Props) {
  const seen = new Set(after && after !== "nothing" ? after.els.map(keyOf) : []);
  return (
    <svg className={className} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
      {LAYERS.map((layer) => (
        <g key={layer}>
          {frame.els
            .filter((el) => layerOf(el) === layer)
            .map((el) => {
              const key = keyOf(el);
              const isNew = after != null && !seen.has(key);
              return (
                <g key={key} className={`sk-${el.tone}${isNew ? " sk-pen" : ""}`} style={isNew ? ({ "--d": `${Math.round((el.order ?? 0) * 170)}ms` } as CSSProperties) : undefined}>
                  {el.type !== "text" ? (
                    style === "hand" ? roughShape(el) : cleanShape(el)
                  ) : (
                    // The hand-written reading font draws small, so the style sheet sets its words larger (--sk-words).
                    <text x={round(el.x)} y={round(el.y)} textAnchor={el.anchor ?? "middle"} dominantBaseline="middle" className={el.halo ? "sk-halo" : undefined} style={{ fontSize: `calc(var(--sk-words) * ${round(el.size)}px)` }}>
                      {el.text}
                    </text>
                  )}
                </g>
              );
            })}
        </g>
      ))}
    </svg>
  );
}
