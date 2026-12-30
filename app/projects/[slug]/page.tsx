import { ViewTransition } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { featuredProjects, type FeaturedProject } from "@/data/projects";
import { CaseVisual } from "@/components/projects/case-visual";
import { Evaluation } from "@/components/projects/evaluation";
import { GraphStage } from "@/components/projects/graph-stage";
import { ProjectLinks } from "@/components/projects/project-links";
import { Contact } from "@/components/sections/contact";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  featuredProjects.map(({ id }) => ({ slug: id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = featuredProjects.find((p) => p.id === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      type: "article",
      title: project.title,
      description: project.description,
    },
  };
}

function Introduction({ project }: { project: FeaturedProject }) {
  return (
    <>
      <Link
        href="/#projects"
        className="group inline-flex min-h-11 items-center gap-2 text-[0.9375rem] text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft
          className="size-4 transition-transform group-hover:-translate-x-1"
          aria-hidden="true"
        />
        All projects
      </Link>
      <p className="mt-5 text-[0.9375rem] text-[var(--accent)]">
        {project.category}
      </p>
      <ViewTransition name={"title-" + project.id} share="morph" default="none">
        <h1 className="mt-2 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.05] font-semibold tracking-[-0.04em]">
          {project.title}
        </h1>
      </ViewTransition>
      {project.subtitle && (
        <p className="mt-2 text-xl text-foreground/90">{project.subtitle}</p>
      )}
      <p className="mt-5 max-w-[60ch] text-[length:var(--text-lead)] leading-relaxed text-foreground/80">
        {project.description}
      </p>
      {project.context && (
        <p className="mt-3 text-muted-foreground">{project.context}</p>
      )}
      <div className="mt-7">
        <ProjectLinks project={project} />
      </div>
    </>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = featuredProjects.findIndex((p) => p.id === slug);
  const project = featuredProjects[index];
  if (!project) notFound();
  const next = featuredProjects[(index + 1) % featuredProjects.length];
  const { overview, safeguards, evaluation, accent } = project.caseStudy;

  return (
    <>
      <main
        id="main"
        tabIndex={-1}
        className={cn("outline-none", accent === "pulse" && "accent-pulse")}
      >
        {project.id === "unicare-ai" ? (
          <GraphStage>
            <Introduction project={project} />
          </GraphStage>
        ) : (
          <header
            data-scene={accent === "pulse" ? "ribbons" : undefined}
            className={cn(
              "wrap pt-28 pb-6 md:pt-32",
              accent === "pulse" && "pb-[34svh]",
            )}
          >
            <Introduction project={project} />
          </header>
        )}

        <div className="wrap mt-6">
          <CaseVisual project={project} />
        </div>

        <section className="wrap mt-16 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {overview.map((part) => (
            <div key={part.heading}>
              <h2 className="subtitle">{part.heading}</h2>
              <p className="mt-3 max-w-[56ch] text-[length:var(--text-lead)] leading-relaxed text-muted-foreground">
                {part.text}
              </p>
            </div>
          ))}
        </section>

        {evaluation && (
          <section className="wrap mt-16 border-t pt-12">
            <h2 className="title mb-8" data-reveal>
              Development evaluation
            </h2>
            <Evaluation evaluation={evaluation} />
          </section>
        )}

        <section className="wrap mt-16 border-t pt-12">
          <h2 className="title mb-8" data-reveal>
            What it does
          </h2>
          <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {project.features?.map((feature) => (
              <div key={feature.title}>
                <dt className="text-lg font-medium">{feature.title}</dt>
                <dd className="mt-1.5 max-w-[42ch] leading-relaxed text-muted-foreground">
                  {feature.text}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="wrap mt-16 grid gap-x-16 gap-y-10 border-t pt-12 md:grid-cols-2">
          <div>
            <h2 className="subtitle">Built with</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((name) => (
                <li key={name} className="chip">
                  {name}
                </li>
              ))}
            </ul>
          </div>
          {safeguards && (
            <div>
              <h2 className="subtitle">{safeguards.heading}</h2>
              <ul className="mt-4 space-y-2 leading-relaxed text-muted-foreground">
                {safeguards.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.7em] h-px w-3 shrink-0 bg-[var(--accent)]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <nav aria-label="Next project" className="wrap mt-16">
          <Link
            href={"/projects/" + next.id}
            className="group flex items-end justify-between gap-8 border-y py-8"
          >
            <span>
              <span className="text-muted-foreground">Next project</span>
              <span className="title mt-2 block">{next.title}</span>
            </span>
            <ArrowRight
              className="mb-2 size-7 shrink-0 transition-transform duration-500 ease-out group-hover:translate-x-3"
              aria-hidden="true"
            />
          </Link>
        </nav>
      </main>
      <Contact />
    </>
  );
}
