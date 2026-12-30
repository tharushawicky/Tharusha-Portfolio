"use client";

import type { ReactNode } from "react";
import { LazyMotion } from "framer-motion";

const features = () => import("@/lib/motion-features").then((m) => m.default);

/** Loads layout animation after the page is interactive. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={features} strict>
      {children}
    </LazyMotion>
  );
}
