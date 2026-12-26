import type { BlockProps } from "./block";

/** Two or more columns side by side, one per `col` inside. */
export function Compare({ node, render }: BlockProps) {
  return (
    <div className="wiki-compare">
      {node.children.map((col, index) =>
        col.kind === "block" ? (
          <div key={index} className="wiki-compare__col">
            {render(col.children)}
          </div>
        ) : null,
      )}
    </div>
  );
}
