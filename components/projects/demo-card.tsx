"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play, X } from "lucide-react";
import type { PortfolioImage } from "@/data/images";
import type { Project } from "@/data/projects";
import { Button } from "@/components/ui/button";
import { ProjectLinks } from "./project-links";

/** The deployed app itself, loaded only once someone asks for it. */
function DemoDialog({
  title,
  url,
  onClose,
}: {
  title: string;
  url: string;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) el.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-label={title + " live demo"}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      className="m-auto h-[88dvh] max-h-none w-[min(76rem,94vw)] max-w-none overflow-hidden rounded-card border border-border-strong bg-card text-foreground shadow-float"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-2 border-b py-1.5 pr-1.5 pl-4">
          <p className="mr-auto truncate font-medium">{title}</p>
          <Button asChild variant="outline" size="sm">
            <a href={url} target="_blank" rel="noopener noreferrer">
              <span className="max-sm:sr-only">Open in new tab</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
          <button
            type="button"
            aria-label="Close demo"
            onClick={() => dialog.current?.close()}
            className="grid size-11 place-items-center rounded-control text-muted-foreground transition-colors hover:text-foreground"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="relative grow">
          <p className="absolute inset-0 grid place-items-center text-muted-foreground">
            Loading {title}…
          </p>
          <iframe
            src={url}
            title={title + " live demo"}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            referrerPolicy="no-referrer"
            className="absolute inset-0 size-full"
          />
        </div>
      </div>
    </dialog>
  );
}

/** A deployed project: its real screen, and a way to try it on the spot. */
export function DemoCard({
  project,
  image,
}: {
  project: Project & { demoUrl: string };
  image?: PortfolioImage;
}) {
  const [open, setOpen] = useState(false);
  return (
    <li
      id={project.id}
      className="spot flex scroll-mt-28 flex-col overflow-hidden rounded-card border bg-surface"
    >
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="group/zoom relative block aspect-video w-full overflow-hidden border-b bg-card"
      >
        {image && (
          <Image
            src={image.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 420px, (min-width: 768px) 46vw, 92vw"
            className="photo object-cover object-top"
          />
        )}
        <span className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent to-60%" />
        <span className="absolute bottom-3 left-3 inline-flex h-9 items-center gap-2 rounded-full bg-primary px-3.5 text-sm font-medium text-background transition-colors group-hover/zoom:bg-[#a5ffcf]">
          <Play className="size-3.5 fill-current" aria-hidden="true" />
          Try it live
          <span className="sr-only">: {project.title}</span>
        </span>
      </button>
      <div className="flex grow flex-col p-5">
        <h4 className="text-xl leading-tight font-medium tracking-[-0.02em]">
          {project.title}
        </h4>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        <ul
          aria-label="Technologies"
          className="mt-4 mb-5 flex flex-wrap gap-1.5"
        >
          {project.technologies.map((name) => (
            <li key={name} className="chip">
              {name}
            </li>
          ))}
        </ul>
        <div className="mt-auto">
          <ProjectLinks project={project} size="sm" />
        </div>
      </div>
      {open && (
        <DemoDialog
          title={project.title}
          url={project.demoUrl}
          onClose={() => setOpen(false)}
        />
      )}
    </li>
  );
}
