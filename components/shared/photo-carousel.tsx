"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import type { PortfolioImage } from "@/data/images";
import { useStill } from "@/hooks/use-still";
import { cn } from "@/lib/utils";
import { ZoomButton } from "./zoom-button";

const INTERVAL = 3000;

/**
 * Event photos that move on by themselves. They rest off screen, under the
 * pointer, with keyboard focus inside, and when motion is reduced.
 */
export function PhotoCarousel({
  images,
  start = 0,
  title,
  contain = false,
  className,
}: {
  images: PortfolioImage[];
  start?: number;
  title: string;
  /** Show whole images instead of cropping them. For posters. */
  contain?: boolean;
  className?: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(start);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const still = useStill();
  const many = images.length > 1;
  const running = many && visible && !paused && !held && !still;

  useEffect(() => {
    if (!frame.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      if (document.hidden || document.querySelector("dialog[open]")) return;
      setActive((i) => (i + 1) % images.length);
    }, INTERVAL);
    return () => clearInterval(timer);
  }, [running, active, images.length]);

  const current = images[active];
  return (
    <div
      ref={frame}
      role="group"
      aria-label={title + " photos"}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
      className={cn("relative overflow-hidden rounded-card", className)}
    >
      <ZoomButton
        images={images}
        index={active}
        title={title}
        label={`Open ${title} photos: ${current.alt}`}
        className="absolute inset-0 block size-full"
      >
        <span data-reveal="image" className="absolute inset-0 block">
          {images.map((image, i) => (
            <span
              key={image.src}
              data-slide={i === active ? "on" : "off"}
              className={cn(
                "absolute inset-0 overflow-hidden transition-opacity duration-700 motion-reduce:transition-none",
                i === active ? "opacity-100" : "opacity-0",
              )}
            >
              {/* Upright photos stand whole on a blurred copy of themselves. */}
              {image.tall && (
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="160px"
                  className="scale-125 object-cover opacity-45 blur-2xl"
                />
              )}
              <Image
                src={image.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 740px, 92vw"
                style={{ objectPosition: image.objectPosition }}
                className={cn(
                  "photo",
                  contain || image.tall ? "object-contain" : "object-cover",
                )}
              />
            </span>
          ))}
        </span>
      </ZoomButton>
      {many && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/80 to-transparent px-4 pt-12 pb-3">
          <p className="mr-auto truncate text-sm text-white/90 max-sm:hidden">
            {current.caption}
          </p>
          <div className="pointer-events-auto flex items-center max-sm:mx-auto">
            {images.map((image, i) => (
              <button
                key={image.src}
                type="button"
                aria-label={`Show photo ${i + 1} of ${images.length}`}
                aria-current={i === active || undefined}
                onClick={() => setActive(i)}
                className="group/dot grid h-6 min-w-6 place-items-center"
              >
                <span
                  className={cn(
                    "block h-1.5 rounded-full transition-[width,background-color] duration-300",
                    i === active
                      ? "w-5 bg-primary"
                      : "w-1.5 bg-white/50 group-hover/dot:bg-white",
                  )}
                />
              </button>
            ))}
            {!still && (
              <button
                type="button"
                aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                onClick={() => setPaused(!paused)}
                className="ml-1 grid size-8 place-items-center rounded-full text-white/80 transition-colors hover:text-white"
              >
                {paused ? (
                  <Play className="size-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="size-3.5" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
