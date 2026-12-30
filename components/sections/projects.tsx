import { demoProjects, featuredProjects, otherProjects } from "@/data/projects";
import { available } from "@/lib/assets";
import { DemoCard } from "@/components/projects/demo-card";
import { ProjectGlyph } from "@/components/projects/glyphs";
import { ProjectLinks } from "@/components/projects/project-links";
import { ProjectShowcase } from "@/components/projects/project-showcase";

export function Projects() {
  return (
    <section id="projects" tabIndex={-1} className="wrap relative outline-none">
      <h2 className="title pt-16 md:pt-20" data-reveal>
        Featured projects
      </h2>
      <div className="divide-y">
        {featuredProjects.map((project, i) => (
          <ProjectShowcase
            key={project.id}
            project={project}
            flip={i % 2 === 1}
          />
        ))}
      </div>

      <h3 className="subtitle mt-10">Try them live</h3>
      <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {demoProjects.map((project) => (
          <DemoCard
            key={project.id}
            project={project}
            image={available(project.images)[0]}
          />
        ))}
      </ul>

      <h3 className="subtitle mt-14">More projects</h3>
      <ul
        className="mt-5 grid border-t md:grid-cols-2 md:gap-x-12"
        data-live="off"
      >
        {otherProjects.map((project) => (
          <li
            key={project.id}
            id={project.id}
            className="project-row grid scroll-mt-28 grid-cols-[1fr_6.5rem] items-center gap-6 border-b py-6 sm:grid-cols-[1fr_9rem]"
          >
            <div>
              <h4 className="stretch text-[1.375rem] leading-tight font-medium tracking-[-0.025em]">
                {project.title}
              </h4>
              <p className="mt-1.5 max-w-[46ch] leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              {project.technologies.length > 0 && (
                <p className="mt-2 text-sm text-foreground/75">
                  {project.technologies.join(" · ")}
                </p>
              )}
              <div className="mt-3 empty:hidden">
                <ProjectLinks project={project} size="sm" />
              </div>
            </div>
            <ProjectGlyph id={project.id} />
          </li>
        ))}
      </ul>
    </section>
  );
}
