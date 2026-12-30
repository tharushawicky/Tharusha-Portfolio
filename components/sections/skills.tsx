import type { CSSProperties } from "react";
import {
  BrainCircuit,
  Cloud,
  CodeXml,
  Cpu,
  Database,
  PanelsTopLeft,
} from "lucide-react";
import { brandColors } from "@/data/brand-icons";
import { skillGroups, type SkillGroup } from "@/data/skills";
import { BrandIcon } from "@/components/shared/brand-icon";

const icons: Record<SkillGroup["id"], typeof Cloud> = {
  languages: CodeXml,
  web: PanelsTopLeft,
  cloud: Cloud,
  ai: BrainCircuit,
  data: Database,
  iot: Cpu,
};

export function Skills() {
  return (
    <section id="skills" tabIndex={-1} className="wrap section">
      <h2 className="title mb-10 md:mb-12" data-reveal>
        Tech stack
      </h2>
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = icons[group.id];
          return (
            <li
              key={group.id}
              data-reveal="rise"
              style={{ "--i": i % 3 } as CSSProperties}
              className="spot rounded-card border bg-surface p-5 md:p-6"
            >
              <h3 className="flex items-center gap-3 text-lg font-medium tracking-[-0.015em]">
                <Icon className="size-5 text-primary" aria-hidden="true" />
                {group.name}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex h-9 items-center gap-2 rounded-control border bg-card px-3 text-sm font-medium transition-colors duration-200 hover:border-border-strong hover:bg-raised"
                  >
                    {skill.icon ? (
                      <span style={{ color: brandColors[skill.icon] }}>
                        <BrandIcon name={skill.icon} />
                      </span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-primary"
                      />
                    )}
                    {skill.name}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
