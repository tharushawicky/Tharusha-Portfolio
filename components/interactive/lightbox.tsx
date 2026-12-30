"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, m, MotionConfig } from "framer-motion";
import { ChevronLeft, ChevronRight, LoaderCircle, X } from "lucide-react";
import type { LightboxRequest } from "@/lib/events";
import { cn } from "@/lib/utils";

const control =
  "grid size-11 place-items-center rounded-control text-foreground/80 transition-colors hover:bg-white/10 hover:text-foreground";

/**
 * Fullscreen viewer for one or more photographs. The native dialog traps and
 * restores focus and closes on Escape.
 */
export default function Lightbox({
  images,
  index: first,
  title,
  onClose,
}: LightboxRequest & { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(first);
  const [direction, setDirection] = useState(0);
  const [loaded, setLoaded] = useState<string | null>(null);
  const press = useRef<{ x: number; y: number } | null>(null);
  const image = images[index];
  const many = images.length > 1;
  /** Small screenshots keep a readable size and scroll sideways on phones. */
  const natural = image.width && image.height ? image : null;

  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) el.showModal();
  }, []);

  function go(step: number) {
    if (!many) return;
    setDirection(step);
    setIndex((i) => (i + step + images.length) % images.length);
  }
  function release(event: PointerEvent) {
    const from = press.current;
    press.current = null;
    if (!from || natural) return;
    const dx = event.clientX - from.x;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(event.clientY - from.y))
      go(dx < 0 ? 1 : -1);
  }

  return (
    <dialog
      ref={dialog}
      aria-label={title + (many ? " photo gallery" : "")}
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(1);
        else if (event.key === "ArrowLeft") go(-1);
        else return;
        event.preventDefault();
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-background/95 text-foreground"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-2 py-2 pr-2 pl-5 md:pr-4 md:pl-8">
          <p className="mr-auto truncate font-medium">{title}</p>
          {many && (
            <p
              className="px-2 font-mono text-sm text-muted-foreground"
              aria-live="polite"
            >
              <span className="sr-only">Image </span>
              {index + 1} <span aria-hidden="true">/</span>
              <span className="sr-only">of</span> {images.length}
            </p>
          )}
          <button
            type="button"
            autoFocus
            aria-label="Close gallery"
            onClick={() => dialog.current?.close()}
            className={control}
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <MotionConfig
          reducedMotion="user"
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            className="relative min-h-0 grow touch-pan-y overflow-hidden select-none"
            onPointerDown={(e) => {
              press.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerUp={release}
            onPointerCancel={() => (press.current = null)}
            onClick={(e) => {
              if (e.target === e.currentTarget) dialog.current?.close();
            }}
          >
            <AnimatePresence initial={false} custom={direction}>
              <m.div
                key={image.src}
                custom={direction}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d * 56 }),
                  show: { opacity: 1, x: 0 },
                  leave: (d: number) => ({ opacity: 0, x: d * -56 }),
                }}
                initial="enter"
                animate="show"
                exit="leave"
                className={cn(
                  "absolute inset-0",
                  natural
                    ? "flex touch-auto items-center overflow-x-auto"
                    : "pointer-events-none md:inset-x-20",
                )}
              >
                {natural ? (
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    quality={90}
                    draggable={false}
                    onLoad={() => setLoaded(image.src)}
                    style={{
                      width: `max(${(image.width ?? 0) * 0.9}px, min(100% - 4rem, ${(image.width ?? 0) * 1.4}px))`,
                    }}
                    className="mx-auto h-auto max-w-none rounded-control"
                  />
                ) : (
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="100vw"
                    draggable={false}
                    onLoad={() => setLoaded(image.src)}
                    className="object-contain"
                  />
                )}
              </m.div>
            </AnimatePresence>
            {loaded !== image.src && (
              <LoaderCircle
                role="status"
                aria-label="Loading image"
                className="pointer-events-none absolute inset-0 m-auto size-7 text-muted-foreground motion-safe:animate-spin"
              />
            )}
            {many && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() => go(-1)}
                  className={cn(
                    control,
                    "absolute top-1/2 left-4 -translate-y-1/2 max-md:hidden",
                  )}
                >
                  <ChevronLeft className="size-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => go(1)}
                  className={cn(
                    control,
                    "absolute top-1/2 right-4 -translate-y-1/2 max-md:hidden",
                  )}
                >
                  <ChevronRight className="size-6" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </MotionConfig>

        <div className="flex min-h-20 items-center gap-3 px-5 py-3 md:justify-center md:px-8 md:text-center">
          <p className="mr-auto text-[0.9375rem] leading-snug md:mr-0">
            {image.caption}
            {image.credit && (
              <span className="block text-sm text-muted-foreground">
                Photograph: {image.credit}
              </span>
            )}
          </p>
          {many && (
            <div className="flex md:hidden">
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => go(-1)}
                className={control}
              >
                <ChevronLeft className="size-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => go(1)}
                className={control}
              >
                <ChevronRight className="size-6" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
