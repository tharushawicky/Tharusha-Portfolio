"use client";

import { useEffect, useRef } from "react";

const GAP = 42;
const REACH = 190;
const FRAME = 1000 / 40;
/** Highest dot opacity, kept low so text in front stays easy to read. */
const REST = 0.24;
const LIT = 0.5;

/**
 * A quiet lattice of points behind every page. It drifts slower than the
 * content, gathers light around the pointer, stretches while scrolling and
 * ripples on a click. It dims wherever a [data-scene] has its own drawing.
 */
export function Backdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0, power: 0, target: 0 };
    const ripple = { x: 0, y: 0, age: 9 };
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let time = 0;
    let scroll = window.scrollY;
    let speed = 0;

    function draw() {
      const c = context!;
      c.clearRect(0, 0, width, height);
      c.fillStyle = c.strokeStyle = "#75efae";
      const scenes = [...document.querySelectorAll("[data-scene]")]
        .map((el) => el.getBoundingClientRect())
        .filter((box) => box.bottom > -200 && box.top < height + 200);

      const shift = scroll * 0.35;
      const firstRow = Math.floor(shift / GAP) - 1;
      const rows = Math.ceil(height / GAP) + 3;
      const cols = Math.ceil(width / GAP) + 2;
      const stretch = Math.min(16, Math.abs(speed) * 0.012);
      // The row above, kept to join lit neighbours with fine lines.
      let above: { x: number; y: number; near: number }[] = [];

      for (let r = 0; r < rows; r++) {
        const row = firstRow + r;
        const baseY = row * GAP - shift;
        let dim = 1;
        for (const box of scenes) {
          const inside = Math.min(baseY - box.top, box.bottom - baseY);
          dim = Math.min(
            dim,
            1 - 0.75 * Math.min(1, Math.max(0, inside / 140)),
          );
        }
        const current: typeof above = [];
        for (let k = 0; k < cols; k++) {
          const baseX = (k - 0.5 + (row % 2 ? 0.5 : 0)) * GAP;
          const swell = Math.sin(k * 0.42 + time * 0.5 + row * 0.23);
          let x = baseX;
          let y = baseY + swell * 4;

          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const distance = Math.hypot(dx, dy) || 1;
          const t = Math.max(0, 1 - distance / REACH);
          const near = t * t * (3 - 2 * t) * mouse.power;
          x += (dx / distance) * near * 15;
          y += (dy / distance) * near * 15;

          let wave = 0;
          if (ripple.age < 1.8) {
            const off =
              Math.hypot(x - ripple.x, y - ripple.y) - ripple.age * 520;
            wave = Math.exp(-(off * off) / 2600) * (1 - ripple.age / 1.8);
          }
          const alpha =
            (REST * (0.65 + 0.35 * swell) + near * (LIT - REST) + wave * 0.35) *
            dim;
          const size = 1.5 + near * 1.3 + wave;
          c.globalAlpha = alpha;
          c.fillRect(
            x - size / 2,
            y - (size + stretch) / 2,
            size,
            size + stretch,
          );

          const point = { x, y, near: near * dim };
          const joins = [
            current[k - 1],
            above[k],
            above[row % 2 ? k + 1 : k - 1],
          ];
          for (const other of joins) {
            const strength = other ? Math.min(point.near, other.near) : 0;
            if (strength < 0.08) continue;
            c.globalAlpha = strength * 0.3;
            c.beginPath();
            c.moveTo(point.x, point.y);
            c.lineTo(other.x, other.y);
            c.stroke();
          }
          current.push(point);
        }
        above = current;
      }
      c.globalAlpha = 1;
    }

    function loop(now: number) {
      frame = requestAnimationFrame(loop);
      if (now - last < FRAME - 4) return;
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      time += dt;
      ripple.age += dt;
      const ease = 1 - Math.exp(-dt * 8);
      if (dt) {
        const step = (window.scrollY - scroll) * ease;
        speed += (step / dt - speed) * ease;
        scroll += step;
      }
      mouse.x += (mouse.tx - mouse.x) * ease;
      mouse.y += (mouse.ty - mouse.y) * ease;
      mouse.power += (mouse.target - mouse.power) * ease;
      draw();
    }
    const run = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (!still && !document.hidden) frame = requestAnimationFrame(loop);
    };
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (mouse.power < 0.02) {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
      }
      mouse.tx = event.clientX;
      mouse.ty = event.clientY;
      mouse.target = 1;
    };
    const onLeave = () => {
      mouse.target = 0;
    };
    const onClick = (event: MouseEvent) => {
      // Keyboard clicks report no position.
      if (event.detail)
        Object.assign(ripple, { x: event.clientX, y: event.clientY, age: 0 });
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const root = document.documentElement;
    if (!still) {
      window.addEventListener("pointermove", onMove, { passive: true });
      root.addEventListener("pointerleave", onLeave);
      window.addEventListener("click", onClick);
      document.addEventListener("visibilitychange", run);
      run();
    }
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("click", onClick);
      document.removeEventListener("visibilitychange", run);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 -z-20 h-lvh w-full"
    />
  );
}
