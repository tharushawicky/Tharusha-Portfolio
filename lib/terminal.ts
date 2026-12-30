import { certifications } from "@/data/certifications";
import { leadership } from "@/data/leadership";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { social, socialLinks } from "@/data/social-links";

export type TerminalLine = {
  text: string;
  tone?: "title" | "muted" | "error";
  href?: string;
};
export type TerminalEffect =
  { type: "clear" } | { type: "ping" } | { type: "visit"; href: string };
export type TerminalResult = {
  lines: TerminalLine[];
  effect?: TerminalEffect;
};

const line = (text: string, tone?: TerminalLine["tone"]): TerminalLine => ({
  text,
  tone,
});
const show = (...lines: TerminalLine[]): TerminalResult => ({ lines });

const visit = (label: string, href: string): TerminalResult => ({
  lines: [line("Opening " + label + " in a new tab."), { text: href, href }],
  effect: { type: "visit", href },
});

type Command = { help: string; run: (args: string[]) => TerminalResult };

/** Simulated commands only. Nothing here reaches an operating system. */
const commands: Record<string, Command> = {
  whoami: {
    help: "Who this is",
    run: () =>
      show(
        line(profile.name, "title"),
        line(profile.role + " at " + profile.universityShort),
      ),
  },
  about: {
    help: "Short introduction",
    run: () => show(line(profile.about)),
  },
  skills: {
    help: "Technologies and studied areas",
    run: () =>
      show(
        ...skillGroups.flatMap((g) => [
          line(g.name, "title"),
          line("  " + g.skills.map((s) => s.name).join(", ")),
        ]),
      ),
  },
  projects: {
    help: "List projects, or: projects <name>",
    run: ([query]) => {
      if (!query)
        return show(
          ...projects.map((p) =>
            p.caseStudy
              ? { text: p.title, href: "/projects/" + p.id }
              : line(p.title),
          ),
          line("Try: projects moodquest", "muted"),
        );
      const match = projects.find((p) =>
        (p.id + " " + p.title).toLowerCase().includes(query),
      );
      if (!match) return show(line("No project matches: " + query, "error"));
      return show(
        line(match.title, "title"),
        line(match.description),
        ...(match.technologies.length
          ? [line(match.technologies.join(", "), "muted")]
          : []),
      );
    },
  },
  education: {
    help: "University and faculty",
    run: () =>
      show(
        line(profile.university, "title"),
        line(profile.faculty),
        line(profile.department + ", " + profile.intake),
      ),
  },
  certifications: {
    help: "Certification titles",
    run: () =>
      show(
        ...certifications.map((c) => line(c.title + "  (" + c.issuer + ")")),
      ),
  },
  leadership: {
    help: "Volunteering roles",
    run: () =>
      show(
        ...leadership.map((l) =>
          line([l.role, l.organisation, l.dates].filter(Boolean).join(", ")),
        ),
      ),
  },
  contact: {
    help: "How to reach me",
    run: () =>
      show(
        ...socialLinks.map(({ href }) => ({ text: href, href })),
        ...(profile.email
          ? [{ text: profile.email, href: "mailto:" + profile.email }]
          : []),
      ),
  },
  github: { help: "Open GitHub", run: () => visit("GitHub", social.github) },
  linkedin: {
    help: "Open LinkedIn",
    run: () => visit("LinkedIn", social.linkedin),
  },
  medium: {
    help: "Open my articles",
    run: () => visit("Medium", social.medium),
  },
  dev: {
    help: "Open my DEV profile",
    run: () => visit("DEV", social.devto),
  },
  help: {
    help: "Show this list",
    run: () =>
      show(
        ...Object.entries(commands).map(([name, c]) =>
          line(name.padEnd(16) + c.help),
        ),
      ),
  },
  clear: {
    help: "Clear the screen",
    run: () => ({ lines: [], effect: { type: "clear" } }),
  },
};

/** Undocumented, for people who try things. */
const hidden: Record<string, Command["run"]> = {
  ping: () => ({
    lines: [
      line("PING tharusha: 1 packet transmitted, 1 received"),
      line("Watch the terrain.", "muted"),
    ],
    effect: { type: "ping" },
  }),
  sudo: () =>
    show(
      line("visitor is not in the sudoers file.", "error"),
      line("The front door is open, though. Try: contact", "muted"),
    ),
  ls: () => show(line("about  certifications  education  projects  skills")),
  pwd: () => show(line("/home/visitor/portfolio")),
  uname: () => show(line("Portfolio (simulated shell, no kernel was harmed)")),
  exit: () =>
    show(line("There is no exit. There is, however, contact.", "muted")),
};

export const commandNames = Object.keys(commands);

export function runCommand(input: string): TerminalResult {
  const [name = "", ...args] = input.trim().toLowerCase().split(/\s+/);
  if (!name) return show();
  if (Object.hasOwn(commands, name)) return commands[name].run(args);
  if (Object.hasOwn(hidden, name)) return hidden[name](args);
  return show(
    line("command not found: " + name, "error"),
    line("Type help to see what works here.", "muted"),
  );
}

export function complete(input: string): string | null {
  const value = input.trimStart().toLowerCase();
  if (!value) return null;
  const matches = commandNames.filter((c) => c.startsWith(value));
  if (!matches.length) return null;
  let prefix = matches[0];
  for (const m of matches)
    while (!m.startsWith(prefix)) prefix = prefix.slice(0, -1);
  return prefix.length > value.length ? prefix : null;
}
