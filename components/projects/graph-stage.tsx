"use client";

import { useEffect, useState, type ReactNode } from "react";
import { graphNodes } from "@/data/graph";
import { fieldState } from "@/lib/field/state";
import { cn } from "@/lib/utils";

/**
 * The knowledge graph beside the case study's introduction. The points are
 * drawn by the shared field; the labels are real buttons that follow them.
 */
export function GraphStage({ children }: { children: ReactNode }) {
  const [picked, setPicked] = useState<string | null>(null);
  const node = graphNodes.find((n) => n.id === picked);

  useEffect(() => {
    fieldState.nodes = new Set(picked ? [picked, "core"] : []);
    fieldState.paused = picked !== null;
    return () => {
      fieldState.nodes = new Set();
      fieldState.paused = false;
    };
  }, [picked]);

  return (
    <div data-scene="graph" data-graph className="graph-scene relative">
      <div className="graph-labels absolute inset-x-0 top-0 h-svh cursor-grab overflow-hidden select-none active:cursor-grabbing">
        <div role="group" aria-label="Knowledge graph topics">
          {graphNodes.map((n) => (
            <button
              key={n.id}
              type="button"
              data-node={n.id}
              aria-pressed={picked === n.id}
              onClick={() => setPicked(picked === n.id ? null : n.id)}
              onPointerEnter={(e) =>
                e.pointerType === "mouse" && setPicked(n.id)
              }
              onPointerLeave={(e) =>
                e.pointerType === "mouse" && setPicked(null)
              }
              onFocus={(e) =>
                e.currentTarget.matches(":focus-visible") && setPicked(n.id)
              }
              className={cn(
                "graph-label absolute top-0 left-0 min-h-9 rounded-control px-2 text-[0.8125rem] font-medium whitespace-nowrap transition-[color,background-color] duration-300 md:text-sm",
                picked === n.id && "bg-primary text-background",
              )}
            >
              {n.label}
            </button>
          ))}
        </div>
      </div>
      <div className="wrap pointer-events-none relative flex min-h-[min(100svh,58rem)] flex-col justify-end pt-24 pb-10 lg:justify-center [&_:is(a,button)]:pointer-events-auto">
        <div className="max-lg:pt-[46svh] lg:max-w-[42%]">{children}</div>
        <p
          aria-live="polite"
          className="mt-8 max-w-[42ch] text-[0.9375rem] leading-relaxed text-muted-foreground lg:absolute lg:right-0 lg:bottom-10 lg:text-right"
        >
          {node
            ? node.text
            : "Drag to turn the graph, or pick a topic. A concept drawing of the project’s knowledge, not a screenshot."}
        </p>
      </div>
    </div>
  );
}
