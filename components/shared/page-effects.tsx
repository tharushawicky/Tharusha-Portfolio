"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { sections } from "@/data/navigation";

/**
 * One place for page-wide listeners: scroll reveals, pausing off-screen
 * loops, pointer-following light and Alt+Arrow section navigation.
 */
export function PageEffects() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.dataset.hydrated = "";
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            entry.target.setAttribute("data-in", "");
            reveal.unobserve(entry.target);
          }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    const live = new IntersectionObserver((entries) => {
      for (const entry of entries)
        entry.target.setAttribute(
          "data-live",
          entry.isIntersecting ? "on" : "off",
        );
    });
    document
      .querySelectorAll("[data-reveal]")
      .forEach((el) => reveal.observe(el));
    document.querySelectorAll("[data-live]").forEach((el) => live.observe(el));
    return () => {
      reveal.disconnect();
      live.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    const light = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const el = (event.target as Element).closest<HTMLElement>(".spot");
      if (!el) return;
      const box = el.getBoundingClientRect();
      el.style.setProperty("--mx", event.clientX - box.left + "px");
      el.style.setProperty("--my", event.clientY - box.top + "px");
    };
    const keys = (event: KeyboardEvent) => {
      if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
        return;
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      const stops = sections
        .flatMap((s) => [s.id, ...(s.also ?? [])])
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);
      if (stops.length < 2) return;
      event.preventDefault();
      // Distance from each section's own scroll resting point.
      const rest = parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop,
      );
      const tops = stops.map(
        (el) =>
          el.getBoundingClientRect().top -
          rest -
          parseFloat(getComputedStyle(el).scrollMarginTop),
      );
      const down = event.key === "ArrowDown";
      const index = down
        ? tops.findIndex((top) => top > 8)
        : tops.findLastIndex((top) => top < -8);
      const target = stops[index];
      if (!target) return;
      target.scrollIntoView();
      target.focus({ preventScroll: true });
    };
    document.addEventListener("pointermove", light, { passive: true });
    document.addEventListener("keydown", keys);
    return () => {
      document.removeEventListener("pointermove", light);
      document.removeEventListener("keydown", keys);
    };
  }, []);

  return null;
}
