"use client";

import type { PointerEvent, ReactNode } from "react";

/** Pulls its child a few pixels toward the mouse. Inert on touch. */
export function Magnetic({ children }: { children: ReactNode }) {
  const move = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType !== "mouse") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = event.currentTarget;
    const box = el.getBoundingClientRect();
    const x = (event.clientX - box.left - box.width / 2) * 0.18;
    const y = (event.clientY - box.top - box.height / 2) * 0.28;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  return (
    <span
      className="inline-flex transition-transform duration-300 ease-out"
      onPointerMove={move}
      onPointerLeave={(event) => (event.currentTarget.style.transform = "")}
    >
      {children}
    </span>
  );
}
