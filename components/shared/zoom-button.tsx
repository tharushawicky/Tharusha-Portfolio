"use client";

import type { ReactNode } from "react";
import type { PortfolioImage } from "@/data/images";
import { openLightbox } from "@/lib/events";
import { cn } from "@/lib/utils";

/** Opens the shared lightbox at one image of a set. */
export function ZoomButton({
  images,
  index = 0,
  title,
  label,
  className,
  children,
}: {
  images: PortfolioImage[];
  index?: number;
  title: string;
  /** Accessible name. Leave out when the children already say it. */
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={label}
      onClick={() => openLightbox({ images, index, title })}
      className={cn("group/zoom text-left", className)}
    >
      {children}
    </button>
  );
}
