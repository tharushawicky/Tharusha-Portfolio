"use client";

import { useState } from "react";
import { mediDiagram } from "@/data/diagrams";
import { NodeDiagram } from "@/components/interactive/node-diagram";
import { Segmented } from "@/components/interactive/segmented";

export function AgentExplorer() {
  const [mode, setMode] = useState<"online" | "offline">("online");
  return (
    <div data-live="off" className="px-4 pt-4 md:px-7 md:pt-6">
      <Segmented
        label="Operating mode"
        value={mode}
        onChange={setMode}
        options={[
          { value: "online", label: "Online" },
          { value: "offline", label: "Offline demo" },
        ]}
      />
      <NodeDiagram
        diagram={mediDiagram(mode)}
        shape="boxes"
        className="mt-3 h-[34rem] md:h-[27rem]"
      />
    </div>
  );
}
