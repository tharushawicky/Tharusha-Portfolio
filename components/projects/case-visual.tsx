import Image from "next/image";
import type { ReactNode } from "react";
import type { FeaturedProject } from "@/data/projects";
import { available } from "@/lib/assets";
import { ZoomButton } from "@/components/shared/zoom-button";
import { AgentExplorer } from "./agent-explorer";
import { BrowserPreview } from "./browser-preview";
import { Conveyor } from "./conveyor";
import { RagExplorer } from "./rag-explorer";

function Panel({ note, children }: { note: string; children: ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-card border bg-surface">
      {children}
      <figcaption className="border-t px-5 py-3 text-sm text-muted-foreground md:px-7">
        {note}
      </figcaption>
    </figure>
  );
}
const concept =
  "Concept diagram drawn from the project’s features and stack. Not a screenshot.";

/** The main evidence for each project: real images first, then a diagram. */
export function CaseVisual({ project }: { project: FeaturedProject }) {
  const images = available(project.images);
  if (project.id === "unicare-ai")
    return (
      <div className="space-y-14">
        {images[0] && (
          <div>
            <BrowserPreview image={images[0]} title={project.title} />
          </div>
        )}
        <Panel note={concept}>
          <RagExplorer initial="pipeline" />
        </Panel>
      </div>
    );
  if (project.id === "mediassist-ai")
    return (
      <Panel note={concept}>
        <AgentExplorer />
      </Panel>
    );
  return (
    <div className="space-y-6">
      {images.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2">
          {images.map((image, i) => (
            <figure key={image.src}>
              <ZoomButton
                images={images}
                index={i}
                title={project.title}
                label={"Enlarge: " + image.alt}
                className="relative block aspect-[4/3.6] w-full overflow-hidden rounded-card"
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  loading={i === 0 ? "eager" : "lazy"}
                  sizes="(min-width: 768px) 620px, 92vw"
                  style={{ objectPosition: image.objectPosition }}
                  className="photo object-cover"
                />
              </ZoomButton>
              <figcaption className="mt-3 text-[0.9375rem] text-muted-foreground">
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
      <Panel note="An interactive simulation of the sorting logic. The numbers are not measurements from the hardware.">
        <div className="mx-auto max-w-4xl p-5 md:p-8">
          <h2 className="subtitle mb-4">Try the sorting logic</h2>
          <Conveyor controls />
        </div>
      </Panel>
    </div>
  );
}
