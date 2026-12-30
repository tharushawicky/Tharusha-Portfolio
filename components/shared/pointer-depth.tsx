"use client";

import type { PointerEvent, ReactNode } from "react";

/**
 * Reports the pointer's place within this element as two CSS variables from
 * -1 to 1. The stylesheet decides what moves. Inert on touch and with
 * reduced motion.
 */
export function PointerDepth({
  x,
  y,
  className,
  children,
}: {
  x: `--${string}`;
  y: `--${string}`;
  className?: string;
  children: ReactNode;
}) {
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = event.currentTarget;
    const box = el.getBoundingClientRect();
    const at = (value: number) => (value * 2 - 1).toFixed(3);
    el.style.setProperty(x, at((event.clientX - box.left) / box.width));
    el.style.setProperty(y, at((event.clientY - box.top) / box.height));
  };
  const reset = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.removeProperty(x);
    event.currentTarget.style.removeProperty(y);
  };
  return (
    <div className={className} onPointerMove={move} onPointerLeave={reset}>
      {children}
    </div>
  );
}
