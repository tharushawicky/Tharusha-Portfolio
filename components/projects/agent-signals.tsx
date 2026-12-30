"use client";

import { useEffect, useState } from "react";
import { mediDiagram } from "@/data/diagrams";
import { fieldState } from "@/lib/field/state";
import { Segmented } from "@/components/interactive/segmented";
import { cn } from "@/lib/utils";

/**
 * Five agents, five signals in one panel. The shared field draws each trace
 * along its row, so the panel stays transparent.
 */
export function AgentSignals() {
  const [mode, setMode] = useState<"online" | "offline">("online");
  const [active, setActive] = useState<number | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const { nodes } = mediDiagram(mode);
  const source = nodes.find((n) => n.id === "source");
  const agents = nodes.filter((n) => n.id !== "source" && n.id !== "core");
  const shown = active ?? picked;
  const note = shown === null ? source : agents[shown];

  useEffect(() => {
    fieldState.lane = shown;
    fieldState.offline = mode === "offline";
    return () => {
      fieldState.lane = null;
      fieldState.offline = false;
    };
  }, [shown, mode]);

  return (
    <div
      data-scene="lanes"
      className="rounded-card border border-border-strong"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b py-2 pr-2 pl-5">
        <p className="text-[0.9375rem] font-medium">Five specialized agents</p>
        <Segmented
          label="Operating mode"
          value={mode}
          onChange={setMode}
          options={[
            { value: "online", label: "Online" },
            { value: "offline", label: "Offline demo" },
          ]}
        />
      </div>
      <ul onPointerLeave={() => setActive(null)} className="px-5">
        {agents.map((agent, i) => (
          <li key={agent.id} className="border-b last:border-0">
            <button
              type="button"
              aria-pressed={picked === i}
              onClick={() => setPicked(picked === i ? null : i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              className={cn(
                "grid min-h-14 w-full grid-cols-[8.5rem_1fr] items-center gap-4 text-left transition-opacity duration-500 sm:grid-cols-[10rem_1fr]",
                shown !== null && shown !== i && "opacity-45",
              )}
            >
              <span className="font-medium">{agent.label}</span>
              <span data-lane={i} aria-hidden="true" className="lane h-11" />
            </button>
          </li>
        ))}
      </ul>
      <p
        aria-live="polite"
        className="min-h-[4.5rem] border-t px-5 py-3 text-[0.9375rem] leading-normal text-muted-foreground"
      >
        <strong className="font-medium text-foreground">{note?.label}.</strong>{" "}
        {note?.text}
      </p>
    </div>
  );
}
