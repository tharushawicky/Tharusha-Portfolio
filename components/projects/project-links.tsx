import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { BrandIcon } from "@/components/shared/brand-icon";
import { Magnetic } from "@/components/shared/magnetic";
import { Button } from "@/components/ui/button";

/** Only verified links render. */
export function ProjectLinks({
  project,
  caseLabel,
  size,
}: {
  project: Project;
  /** Adds a button to the case study, with this text. */
  caseLabel?: string;
  size?: "sm";
}) {
  if (!caseLabel && !project.githubUrl && !project.demoUrl) return null;
  const hidden = <span className="sr-only"> for {project.title}</span>;
  return (
    <div className="flex flex-wrap gap-3">
      {caseLabel && (
        <Magnetic>
          <Button asChild>
            <Link href={"/projects/" + project.id}>
              {caseLabel}
              {hidden}
              <ArrowRight
                className="group-hover/button:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Button>
        </Magnetic>
      )}
      {project.githubUrl && (
        <Button asChild variant="outline" size={size}>
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            <BrandIcon name="github" /> GitHub
            {hidden}
          </a>
        </Button>
      )}
      {project.demoUrl && (
        <Button asChild variant="outline" size={size}>
          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
            Live demo
            {hidden}
            <ArrowUpRight aria-hidden="true" />
          </a>
        </Button>
      )}
    </div>
  );
}
