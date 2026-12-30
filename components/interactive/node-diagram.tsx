"use client";

import { useState, type CSSProperties } from "react";
import type { Diagram, DiagramNode } from "@/data/diagrams";
import { cn } from "@/lib/utils";

type Shape = "boxes" | "graph";

function edgePath(
  a: DiagramNode,
  b: DiagramNode,
  shape: Shape,
  narrow: boolean,
) {
  const [x1, y1, x2, y2] = narrow
    ? [a.mx, a.my, b.mx, b.my]
    : [a.x, a.y, b.x, b.y];
  if (shape === "graph") return `M${x1} ${y1}L${x2} ${y2}`;
  if (narrow || Math.abs(x2 - x1) < 8) {
    const mid = (y1 + y2) / 2;
    return `M${x1} ${y1}C${x1} ${mid} ${x2} ${mid} ${x2} ${y2}`;
  }
  const mid = (x1 + x2) / 2;
  return `M${x1} ${y1}C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`;
}

/** A keyboard-friendly node graph. Selecting a node explains it. */
export function NodeDiagram({
  diagram,
  shape,
  className,
}: {
  diagram: Diagram;
  shape: Shape;
  className?: string;
}) {
  const initial = diagram.nodes.find((n) => n.main) ?? diagram.nodes[0];
  const [activeId, setActiveId] = useState(initial.id);
  const active = diagram.nodes.find((n) => n.id === activeId) ?? initial;
  const byId = new Map(diagram.nodes.map((n) => [n.id, n]));
  const touches = (edge: [string, string]) => edge.includes(active.id);
  const isNear = (id: string) =>
    id === active.id || diagram.edges.some((e) => touches(e) && e.includes(id));

  return (
    <div>
      <div
        role="group"
        aria-label={diagram.title + " diagram"}
        className={cn("relative h-[30rem] md:h-[27rem]", className)}
      >
        {[false, true].map((narrow) => (
          <svg
            key={String(narrow)}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className={cn(
              "absolute inset-0 size-full",
              narrow ? "md:hidden" : "max-md:hidden",
            )}
          >
            {diagram.edges.map((edge, i) => {
              const from = byId.get(edge[0]);
              const to = byId.get(edge[1]);
              if (!from || !to) return null;
              const d = edgePath(from, to, shape, narrow);
              return (
                <g key={edge.join()}>
                  <path className="edge" data-on={touches(edge)} d={d} />
                  <path
                    className="packet"
                    data-on={touches(edge)}
                    d={d}
                    style={{ "--n": i } as CSSProperties}
                  />
                </g>
              );
            })}
          </svg>
        ))}
        {diagram.nodes.map((node) => {
          const on = node.id === active.id;
          return (
            <button
              key={node.id}
              type="button"
              aria-pressed={on}
              onClick={() => setActiveId(node.id)}
              onFocus={() => setActiveId(node.id)}
              onPointerEnter={(e) =>
                e.pointerType === "mouse" && setActiveId(node.id)
              }
              style={
                {
                  "--x-pos": node.x,
                  "--y-pos": node.y,
                  "--mx-pos": node.mx,
                  "--my-pos": node.my,
                } as CSSProperties
              }
              className={cn(
                "node absolute -translate-1/2 text-center transition-[background-color,border-color,color] duration-300",
                shape === "boxes"
                  ? "w-[min(8.25rem,47%)] rounded-control border bg-card px-2.5 py-2.5 md:w-max md:max-w-44 md:px-4"
                  : "flex items-center gap-2.5 whitespace-nowrap rounded-full border bg-card py-2 pl-2.5 pr-3.5",
                on
                  ? "border-[var(--accent)] bg-raised"
                  : isNear(node.id)
                    ? "border-border-strong"
                    : "border-border",
              )}
            >
              {shape === "graph" && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-2 rounded-full transition-colors duration-300",
                    on || node.main
                      ? "bg-[var(--accent)]"
                      : isNear(node.id)
                        ? "bg-foreground"
                        : "bg-muted-foreground/50",
                  )}
                />
              )}
              <span
                className={cn(
                  "block text-[0.8125rem] leading-tight font-medium md:text-sm",
                  !on && !isNear(node.id) && "text-muted-foreground",
                )}
              >
                {node.label}
              </span>
              {node.tech && (
                <span className="mt-1 block text-xs leading-snug text-muted-foreground">
                  {node.tech}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <p
        aria-live="polite"
        className="min-h-[7.5rem] max-w-[62ch] border-t py-5 leading-relaxed text-muted-foreground md:min-h-[5.5rem]"
      >
        <strong className="font-medium text-foreground">{active.label}.</strong>{" "}
        {active.text}
      </p>
    </div>
  );
}
