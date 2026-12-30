"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { Field as Engine } from "@/lib/field/engine";
import { onPing } from "@/lib/events";

/**
 * One fixed canvas behind the whole site. Sections declare the shape they
 * want with data-scene and the points travel between them as you scroll.
 * It loads when the page is idle and rests whenever no scene is near.
 */
export function Field() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engine = useRef<Engine | null>(null);
  const near = useRef(false);
  const [state, setState] = useState<"idle" | "ready" | "failed">("idle");
  const pathname = usePathname();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fail = () => {
      engine.current?.stop();
      document.documentElement.dataset.nogl = "";
      setState("failed");
    };
    const load = async () => {
      const { createField } = await import("@/lib/field/engine");
      if (cancelled) return;
      const created = await createField(canvas, still);
      if (cancelled) return created?.destroy();
      if (!created) return fail();
      engine.current = created;
      setState("ready");
      if (near.current && !document.hidden) created.start();
    };
    const start = () => load().catch(() => !cancelled && fail());
    // Everything readable comes first; the drawing starts once it is there.
    const whenIdle = () => {
      if ("requestIdleCallback" in window)
        requestIdleCallback(start, { timeout: 2500 });
      else setTimeout(start, 400);
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });

    const onVisible = () =>
      near.current && !document.hidden
        ? engine.current?.start()
        : engine.current?.stop();
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element;
      if (
        target.closest('[data-scene="terrain"], [data-scene="closing"]') &&
        !target.closest("a, button")
      )
        engine.current?.ripple(event.clientX, event.clientY);
    };
    const onLost = (event: Event) => {
      event.preventDefault();
      fail();
    };
    canvas.addEventListener("webglcontextlost", onLost);
    document.addEventListener("visibilitychange", onVisible);
    document.addEventListener("click", onClick);
    const offPing = onPing(() => engine.current?.ripple());
    return () => {
      cancelled = true;
      window.removeEventListener("load", whenIdle);
      canvas.removeEventListener("webglcontextlost", onLost);
      document.removeEventListener("visibilitychange", onVisible);
      document.removeEventListener("click", onClick);
      offPing();
      engine.current?.destroy();
      engine.current = null;
    };
  }, []);

  useEffect(() => {
    engine.current?.scan();
    const inView = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) inView.add(entry.target);
          else inView.delete(entry.target);
        near.current = inView.size > 0;
        if (near.current && !document.hidden) engine.current?.start();
        else engine.current?.stop();
      },
      { rootMargin: "20% 0px" },
    );
    document
      .querySelectorAll("[data-scene]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // Without WebGL both terrains keep moving, drawn in 2D. Reduced motion
  // gets the still picture from globals.css instead.
  useEffect(() => {
    if (state !== "failed") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    let cancelled = false;
    const waves = new Map<HTMLElement, () => void>();
    let watcher: MutationObserver | undefined;
    let queued = 0;
    import("@/lib/field/wave-2d").then(
      ({ startWave }) => {
        if (cancelled) return;
        // Runs again whenever the page changes, so a replaced section or a lost
        // canvas always gets its wave back.
        const attach = () => {
          queued = 0;
          for (const [scene, stop] of waves)
            if (!scene.isConnected || !scene.querySelector(":scope > canvas")) {
              stop();
              waves.delete(scene);
            }
          document
            .querySelectorAll<HTMLElement>(
              '[data-scene="terrain"], [data-scene="closing"]',
            )
            .forEach((scene) => {
              if (waves.has(scene)) return;
              const stop = startWave(scene);
              if (stop) waves.set(scene, stop);
            });
          if (waves.size) root.dataset.wave = "";
        };
        attach();
        watcher = new MutationObserver(() => {
          queued ||= requestAnimationFrame(attach);
        });
        watcher.observe(document.body, { childList: true, subtree: true });
      },
      () => {},
    );
    return () => {
      cancelled = true;
      watcher?.disconnect();
      cancelAnimationFrame(queued);
      waves.forEach((stop) => stop());
      delete root.dataset.wave;
    };
  }, [state, pathname]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-ready={state === "ready" ? "" : undefined}
      hidden={state === "failed"}
      className="field pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh w-full"
    />
  );
}
