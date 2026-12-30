import { onPing } from "@/lib/events";
import { groundAt, terrainCamera } from "./ground";
import { FOCAL } from "./shaders";

/**
 * The hero and closing terrains drawn with plain 2D canvas, for browsers without WebGL.
 * Chrome turns WebGL off after a few graphics crashes, so this is not rare.
 * The shape and camera follow terrain() in shaders.ts, with fewer points.
 */
const COLS = 170;
const ROWS = 64;
const LEVELS = 32;
const FRAME = 1000 / 30;

const fract = (x: number) => x - Math.floor(x);
const clamp = (x: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
const smooth = (from: number, to: number, x: number) => {
  const t = clamp((x - from) / (to - from));
  return t * t * (3 - 2 * t);
};

function hash(x: number, y: number) {
  let a = fract(x * 123.34);
  let b = fract(y * 456.21);
  const d = a * (a + 45.32) + b * (b + 45.32);
  a += d;
  b += d;
  return fract(a * b);
}
function noise(x: number, y: number) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fade = (f: number) => f * f * f * (f * (f * 6 - 15) + 10);
  const u = fade(x - ix);
  const v = fade(y - iy);
  const top = hash(ix, iy) * (1 - u) + hash(ix + 1, iy) * u;
  const bottom = hash(ix, iy + 1) * (1 - u) + hash(ix + 1, iy + 1) * u;
  return top * (1 - v) + bottom * v;
}

/** Green in the shade, mint in the light, close to white on the crests. */
const styles = Array.from({ length: LEVELS }, (_, i) => {
  const t = i / (LEVELS - 1);
  const mint = smooth(0.05, 0.6, t);
  const white = smooth(0.7, 1, t) * 0.6;
  const channel = (deep: number, light: number, crest: number) => {
    const base = deep + (light - deep) * mint;
    return Math.round((base + (crest - base) * white) * 255);
  };
  return `rgb(${channel(0.04, 0.447, 0.95)} ${channel(0.33, 0.96, 1)} ${channel(0.24, 0.682, 0.97)} / ${t.toFixed(3)})`;
});

const WARM = "rgb(255 178 158)";

/** Draws behind a terrain scene and returns a function that removes it. */
export function startWave(scene: HTMLElement) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) return null;
  const closing = scene.dataset.scene === "closing";
  canvas.ariaHidden = "true";
  canvas.className =
    "pointer-events-none absolute bottom-0 left-0 -z-10 w-full";
  scene.append(canvas);
  const mouse = { x: 0, z: 3, tx: 0, tz: 3, power: 0, target: 0 };
  const ripple = { x: 0, z: 3, age: 99 };
  const heights = new Float32Array(COLS * ROWS);
  let width = 0;
  let height = 0;
  let horizon = new Float32Array(0);
  let frame = 0;
  let last = 0;
  let time = 14;
  let visible = true;

  function draw() {
    if (!width || !height) return;
    const aspect = width / height;
    const halfWidth = clamp((aspect / 0.82) * 3.4, 2.9, 7.5);
    const peak = closing ? 0 : aspect < 1 ? 1.3 : 1;
    const cam = terrainCamera(closing, aspect);
    const near = (x: number, z: number) =>
      mouse.power * Math.exp(-1.2 * ((x - mouse.x) ** 2 + (z - mouse.z) ** 2));
    const xAt = (c: number) => (c / (COLS - 1) - 0.5) * 2 * halfWidth;
    const zAt = (r: number) => {
      const a = r / (ROWS - 1);
      return a * a * 7 + a * 1.2;
    };
    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < COLS; c++) {
        const x = xAt(c);
        const z = zAt(r);
        const qx = (x - halfWidth * 0.47) / 1.6;
        const qz = (z - 3.1) / 1.5;
        heights[r * COLS + c] =
          noise(x * 0.46 + time * 0.045, z * 0.5 + time * 0.06) * 1.15 +
          noise(x * 1.15 - time * 0.07, z * 0.95) * 0.3 +
          peak *
            Math.exp(-qx * qx - qz * qz) *
            (2.05 + 0.16 * Math.sin(time * 0.35)) +
          near(x, z) * 0.6;
        if (ripple.age < 4) {
          const d = Math.hypot(x - ripple.x, z - ripple.z) - ripple.age * 3.2;
          heights[r * COLS + c] +=
            0.55 * Math.sin(d * 5) * Math.exp(-d * d * 2.2 - ripple.age * 0.95);
        }
      }

    context!.clearRect(0, 0, width, height);
    horizon.fill(height);
    const cos = Math.cos(cam.pitch);
    const sin = Math.sin(cam.pitch);
    const dx = xAt(1) - xAt(0);
    // Near rows first: a point below the ridge line so far is hidden.
    for (let r = 0; r < ROWS - 1; r++) {
      const depth = r / (ROWS - 1);
      const z = zAt(r);
      const dz = zAt(r + 1) - z;
      const rowFog = smooth(1, 0.5, depth) * smooth(0, 0.07, depth);
      const route = hash(depth * 91.7, 3.1);
      const speed = 0.035 + 0.065 * hash(depth * 17.3, 8.8);
      let beforeX = 0;
      let beforeY = 0;
      for (let c = 0; c < COLS - 1; c++) {
        const k = r * COLS + c;
        const h = heights[k];
        const cy = h - cam.y;
        const cz = z - cam.z;
        const vz = Math.max(cz * cos - cy * sin, 0.05);
        const across = (xAt(c) * cam.scale * FOCAL) / (vz * aspect);
        const up = ((cy * cos + cz * sin) * cam.scale * FOCAL) / vz - cam.drop;
        const sx = (across + 1) * 0.5 * width;
        const sy = (1 - up) * 0.5 * height;

        const column = Math.floor(sx);
        const shown =
          column >= 0 && column < width && sy <= horizon[column] + 5;
        if (c)
          for (
            let x = Math.max(0, Math.ceil(beforeX));
            x <= Math.min(width - 1, sx);
            x++
          ) {
            const t = (x - beforeX) / (sx - beforeX || 1);
            horizon[x] = Math.min(horizon[x], beforeY + (sy - beforeY) * t);
          }
        beforeX = sx;
        beforeY = sy;
        if (!shown) continue;

        const nx = (h - heights[k + 1]) / dx;
        const nz = (h - heights[k + COLS]) / dz;
        const length = Math.sqrt(nx * nx + 1 + nz * nz);
        const side = Math.max(0, (nx * -0.789 + 0.526 - nz * 0.316) / length);
        const rim = Math.max(0, (nx * 0.866 + 0.325 + nz * 0.379) / length);
        const glow = near(xAt(c), z);
        const light = 0.3 + side * 1.15 + rim * rim * 0.8 + glow * 0.5;
        const a = c / (COLS - 1);
        // Quiet behind the copy on the left, as in the shader.
        const quiet = closing
          ? 1
          : aspect < 1
            ? 0.75
            : Math.min(
                1,
                0.18 + 0.82 * smooth(-0.42, 0.12, across) + glow * 0.4,
              );
        // Small lights travel along some of the rows.
        const packet =
          route > 0.7
            ? fract(c / (COLS - 1) - time * speed + route * 9) ** 40
            : 0;
        const alpha =
          rowFog *
          smooth(0, 0.04, a) *
          smooth(1, 0.96, a) *
          quiet *
          (light + packet);
        const level = Math.round(clamp(alpha) * (LEVELS - 1));
        if (!level) continue;
        const size = clamp(
          (height * 0.0095 * (1 + light * 0.3 + packet)) / vz,
          1.2,
          4,
        );
        context!.fillStyle = packet > 0.4 && route > 0.9 ? WARM : styles[level];
        context!.fillRect(sx - size / 2, sy - size / 2, size, size);
      }
    }
  }

  function loop(now: number) {
    frame = requestAnimationFrame(loop);
    if (now - last < FRAME - 2) return;
    const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
    const ease = 1 - Math.exp(-dt * 5);
    last = now;
    time += dt;
    ripple.age += dt;
    mouse.x += (mouse.tx - mouse.x) * ease;
    mouse.z += (mouse.tz - mouse.z) * ease;
    mouse.power += (mouse.target - mouse.power) * ease;
    draw();
  }
  function update() {
    const run = visible && !document.hidden;
    if (run && !frame) {
      last = 0;
      frame = requestAnimationFrame(loop);
    } else if (!run) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  function toGround(event: MouseEvent) {
    const box = canvas.getBoundingClientRect();
    return groundAt(
      ((event.clientX - box.left) / width) * 2 - 1,
      1 - ((event.clientY - box.top) / height) * 2,
      width / height,
      closing,
    );
  }
  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || !frame) return;
    const { x, z } = toGround(event);
    mouse.tx = x;
    mouse.tz = z;
    mouse.target = 1;
  };
  const onLeave = () => {
    mouse.target = 0;
  };
  const onClick = (event: MouseEvent) => {
    if ((event.target as Element).closest("a, button")) return;
    Object.assign(ripple, toGround(event), { age: 0 });
  };

  const resize = new ResizeObserver(() => {
    width = canvas.width = scene.clientWidth;
    height = canvas.height = closing
      ? window.innerHeight
      : Math.min(scene.clientHeight, window.innerHeight);
    canvas.style.height = height + "px";
    horizon = new Float32Array(width);
    draw();
  });
  resize.observe(scene);
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  seen.observe(scene);
  document.addEventListener("visibilitychange", update);
  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  scene.addEventListener("click", onClick);
  const offPing = onPing(() => {
    Object.assign(ripple, { x: 0, z: 2.6, age: 0 });
  });
  update();

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    seen.disconnect();
    document.removeEventListener("visibilitychange", update);
    window.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    scene.removeEventListener("click", onClick);
    offPing();
    canvas.remove();
  };
}
