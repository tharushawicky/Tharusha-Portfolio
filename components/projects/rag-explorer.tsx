"use client";

import { useState } from "react";
import { ragConcepts, ragPipeline } from "@/data/diagrams";
import { NodeDiagram } from "@/components/interactive/node-diagram";
import { Segmented } from "@/components/interactive/segmented";

const views = { concepts: ragConcepts, pipeline: ragPipeline };
type View = keyof typeof views;

export function RagExplorer({ initial = "concepts" }: { initial?: View }) {
  const [view, setView] = useState<View>(initial);
  return (
    <div data-live="off" className="px-4 pt-4 md:px-7 md:pt-6">
      <Segmented
        label="Diagram view"
        value={view}
        onChange={setView}
        options={[
          { value: "concepts", label: ragConcepts.title },
          { value: "pipeline", label: ragPipeline.title },
        ]}
      />
      <NodeDiagram
        key={view}
        diagram={views[view]}
        shape={view === "concepts" ? "graph" : "boxes"}
        className="mt-3"
      />
    </div>
  );
}
