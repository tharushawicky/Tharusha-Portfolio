"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { certifications } from "@/data/certifications";
import { sections } from "@/data/navigation";
import { events } from "@/data/events";
import { projects } from "@/data/projects";
import { socialLinks } from "@/data/social-links";
import { cn } from "@/lib/utils";

type Item = { group: string; label: string; hint?: string; href: string };

const items: Item[] = [
  ...sections.map((s) => ({
    group: "Go to",
    label: s.label,
    href: "/#" + s.id,
  })),
  { group: "Go to", label: "Skills", href: "/#skills" },
  { group: "Go to", label: "Terminal", href: "/#terminal" },
  ...projects.map((p) => ({
    group: "Projects",
    label: p.title,
    hint: p.caseStudy ? "Case study" : "Project",
    href: p.caseStudy ? "/projects/" + p.id : "/#" + p.id,
  })),
  ...certifications.map((c) => ({
    group: "Certifications",
    label: c.title,
    hint: c.issuer,
    href: "/#certifications",
  })),
  ...events.map((e) => ({
    group: "Community",
    label: e.title,
    href: "/#community",
  })),
  ...socialLinks.map((link) => ({
    group: "Links",
    label: link.label,
    hint: "New tab",
    href: link.href,
  })),
];

export default function CommandPalette({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return items.filter((item) => {
      const text =
        `${item.label} ${item.group} ${item.hint ?? ""}`.toLowerCase();
      return words.every((w) => text.includes(w));
    });
  }, [query]);

  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) el.showModal();
  }, []);
  useEffect(() => {
    document
      .getElementById("palette-" + index)
      ?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [index]);

  function choose(item: Item | undefined) {
    if (!item) return;
    dialog.current?.close();
    if (item.href.startsWith("http"))
      window.open(item.href, "_blank", "noopener,noreferrer");
    else router.push(item.href);
  }

  return (
    <dialog
      ref={dialog}
      aria-label="Command palette"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
      className="m-auto mt-[12vh] w-[min(40rem,calc(100%-2rem))] overflow-hidden rounded-card border border-border-strong bg-card text-foreground shadow-float"
    >
      <div className="flex items-center gap-3 border-b px-5">
        <Search
          className="size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          autoFocus
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={
            results.length ? "palette-" + index : undefined
          }
          aria-label="Search the portfolio"
          placeholder="Search projects, credentials, links"
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setIndex(0);
          }}
          onKeyDown={(event) => {
            const last = results.length - 1;
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setIndex((i) => (i >= last ? 0 : i + 1));
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setIndex((i) => (i <= 0 ? Math.max(0, last) : i - 1));
            } else if (event.key === "Enter") {
              event.preventDefault();
              choose(results[index]);
            }
          }}
          className="h-14 w-full bg-transparent outline-none placeholder:text-muted-foreground"
        />
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="h-10 rounded-control px-2 text-sm text-muted-foreground hover:text-foreground"
        >
          Close
        </button>
      </div>
      <ul
        id="palette-list"
        role="listbox"
        aria-label="Results"
        className="max-h-[min(26rem,56vh)] overflow-y-auto overscroll-contain p-2"
      >
        {results.map((item, i) => (
          <li
            key={item.group + item.label}
            id={"palette-" + i}
            role="option"
            aria-selected={i === index}
            onPointerMove={() => setIndex(i)}
            onClick={() => choose(item)}
            className={cn(
              "flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-control px-3 py-2",
              i === index && "bg-white/[0.08]",
            )}
          >
            <span className="leading-snug">{item.label}</span>
            <span className="shrink-0 text-[0.8125rem] text-muted-foreground">
              {item.hint ?? item.group}
            </span>
          </li>
        ))}
      </ul>
      {!results.length && (
        <p className="px-5 pb-6 text-muted-foreground" role="status">
          Nothing matches “{query}”. Try a project name or an issuer.
        </p>
      )}
      <p className="border-t px-5 py-3 text-[0.8125rem] text-muted-foreground max-sm:hidden">
        Arrow keys to move, Enter to open, Esc to close. Alt + ↑ or ↓ jumps
        between sections anywhere on the page.
      </p>
    </dialog>
  );
}
