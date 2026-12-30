import { ViewTransition, type ReactNode } from "react";
import Image from "next/image";
import type { PortfolioImage } from "@/data/images";
import type { FeaturedProject } from "@/data/projects";
import { available } from "@/lib/assets";
import { ZoomButton } from "@/components/shared/zoom-button";
import { cn } from "@/lib/utils";
import { AgentSignals } from "./agent-signals";
import { BrowserPreview } from "./browser-preview";
import { Conveyor } from "./conveyor";
import { ProjectLinks } from "./project-links";

/** The team and machine first, the poster and sorting logic beside them. */
function PrototypeVisual({
  images,
  title,
}: {
  images: PortfolioImage[];
  title: string;
}) {
  const [main, second] = images;
  if (!main) return <Conveyor />;
  return (
    <div className="grid gap-3 sm:grid-cols-[1.35fr_1fr]">
      <ZoomButton
        images={images}
        title={title}
        label={"Enlarge photo: " + main.alt}
        className="relative block aspect-[4/3.7] overflow-hidden rounded-card sm:aspect-auto sm:min-h-[27rem]"
      >
        <span data-reveal="image" className="absolute inset-0 overflow-hidden">
          <Image
            src={main.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 420px, 92vw"
            style={{ objectPosition: main.objectPosition }}
            className="photo object-cover"
          />
        </span>
      </ZoomButton>
      <div className="grid gap-3 sm:grid-rows-[1fr_auto]">
        {second && (
          <ZoomButton
            images={images}
            index={1}
            title={title}
            label={"Enlarge: " + second.alt}
            className="relative block min-h-36 overflow-hidden rounded-card max-sm:hidden"
          >
            <Image
              src={second.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 300px, 46vw"
              className="photo object-cover brightness-90"
            />
          </ZoomButton>
        )}
        <div className="flex flex-col justify-center rounded-card border bg-card p-4">
          <Conveyor />
          <p className="mt-1 text-[0.8125rem] text-muted-foreground">
            Simulated sorting logic
          </p>
        </div>
      </div>
    </div>
  );
}

function visualFor(project: FeaturedProject): ReactNode {
  const images = available(project.images);
  if (project.id === "mediassist-ai") return <AgentSignals />;
  if (project.id === "intellisort")
    return <PrototypeVisual images={images} title={project.title} />;
  return (
    images[0] && <BrowserPreview image={images[0]} title={project.title} />
  );
}

export function ProjectShowcase({
  project,
  flip,
}: {
  project: FeaturedProject;
  /** Puts the visual on the left on wide screens. */
  flip: boolean;
}) {
  return (
    <article
      className={cn(
        "grid items-center gap-x-14 gap-y-8 py-12 lg:py-14 xl:gap-x-20",
        flip ? "lg:grid-cols-[7fr_5fr]" : "lg:grid-cols-[5fr_7fr]",
        project.caseStudy.accent === "pulse" && "accent-pulse",
      )}
    >
      <div className={cn(flip && "lg:order-2")}>
        <p className="text-sm text-[var(--accent)]">{project.category}</p>
        <ViewTransition
          name={"title-" + project.id}
          share="morph"
          default="none"
        >
          <h3 className="mt-3 text-[clamp(1.875rem,3vw,2.625rem)] leading-tight font-semibold tracking-[-0.035em]">
            {project.title}
          </h3>
        </ViewTransition>
        {project.subtitle && (
          <p className="mt-1 text-lg text-foreground/85">{project.subtitle}</p>
        )}
        <p className="mt-4 max-w-[52ch] leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        {project.context && (
          <p className="mt-3 text-[0.9375rem] text-foreground/80">
            {project.context}
          </p>
        )}
        <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
          {(project.highlights ?? project.technologies).map((name) => (
            <li key={name} className="chip">
              {name}
            </li>
          ))}
        </ul>
        <div className="mt-7">
          <ProjectLinks project={project} caseLabel="View Case Study" />
        </div>
      </div>
      <div className="min-w-0">{visualFor(project)}</div>
    </article>
  );
}
