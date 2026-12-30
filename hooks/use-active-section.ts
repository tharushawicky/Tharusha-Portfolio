"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { sections } from "@/data/navigation";

/** The section crossing the upper part of the viewport, if any. */
export function useActiveSection() {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const spied = sections.flatMap((s) =>
      [s.id, ...(s.also ?? [])].map((id) => ({ id, entry: s.id })),
    );
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        setActive(spied.findLast((s) => visible.has(s.id))?.entry ?? null);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    for (const { id } of spied) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => {
      observer.disconnect();
      setActive(null);
    };
  }, [pathname]);
  return active;
}
