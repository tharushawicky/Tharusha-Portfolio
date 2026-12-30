import { graphEdges, graphNodes } from "@/data/graph";
import { groundAt } from "./ground";
import { FOCAL, fragment, vertex } from "./shaders";
import { fieldState } from "./state";

export type Field = {
  start: () => void;
  stop: () => void;
  /** Re-reads the page's [data-scene] elements after a navigation. */
  scan: () => void;
  ripple: (clientX?: number, clientY?: number) => void;
  destroy: () => void;
};

const FORMS = { terrain: 0, graph: 1, ribbons: 2, lanes: 3, closing: 4 };
type FormName = keyof typeof FORMS;
const clamp = (x: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));

/** Repeatable randomness, so every visit composes the same picture. */
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

/** Assigns each point a place in the knowledge graph. */
function graphTargets(count: number) {
  const random = seeded(41);
  const out = new Float32Array(count * 4);
  const slots = [0, 0, 0, ...graphNodes.map((_, i) => i)];
  for (let i = 0; i < count; i++) {
    const kind = random();
    const angle = random() * Math.PI * 2;
    const y = random() * 2 - 1;
    const ring = Math.sqrt(1 - y * y);
    const dir = [Math.cos(angle) * ring, y, Math.sin(angle) * ring];
    if (kind < 0.4) {
      const n = slots[Math.floor(random() * slots.length)];
      const at = graphNodes[n].at;
      // Two nested shells read as volume without any shading.
      const radius = at[3] * (random() < 0.68 ? 1 : 0.55);
      for (let k = 0; k < 3; k++) out[i * 4 + k] = at[k] + dir[k] * radius;
      out[i * 4 + 3] = n + 0.5;
    } else if (kind < 0.66) {
      const e = Math.floor(random() * graphEdges.length);
      const from = graphNodes[graphEdges[e][0]].at;
      const to = graphNodes[graphEdges[e][1]].at;
      const t = random();
      const spread = 0.006 + 0.012 * Math.sin(t * Math.PI);
      for (let k = 0; k < 3; k++)
        out[i * 4 + k] = from[k] + (to[k] - from[k]) * t + dir[k] * spread;
      out[i * 4 + 3] = 10 + e + t * 0.98;
    } else {
      const n = Math.floor(random() * graphNodes.length);
      const at = graphNodes[n].at;
      const radius = at[3] * 1.25 + Math.pow(random(), 1.6) * 0.62;
      for (let k = 0; k < 3; k++) out[i * 4 + k] = at[k] + dir[k] * radius;
      out[i * 4 + 3] = 30 + n + 0.5;
    }
  }
  return out;
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

/** Waits for the driver's compiler threads instead of blocking the page. */
async function linked(gl: WebGLRenderingContext, program: WebGLProgram) {
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  if (parallel)
    for (let i = 0; i < 200; i++) {
      if (gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR))
        break;
      await new Promise((resolve) => setTimeout(resolve, 30));
    }
  return Boolean(gl.getProgramParameter(program, gl.LINK_STATUS));
}

export async function createField(
  canvas: HTMLCanvasElement,
  still: boolean,
): Promise<Field | null> {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;
  const program = gl.createProgram();
  const vs = compile(gl, gl.VERTEX_SHADER, vertex);
  const fs = compile(gl, gl.FRAGMENT_SHADER, fragment);
  if (!program || !vs || !fs) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!(await linked(gl, program))) return null;
  gl.useProgram(program);

  // Rows divide by five so that each agent signal owns whole rows.
  const small = window.innerWidth < 768;
  const cols = small ? 150 : 300;
  const rows = small ? 85 : 130;
  const count = cols * rows;
  const grid = new Float32Array(count * 2);
  const noise = new Float32Array(count * 3);
  const random = seeded(7);
  for (let k = 0; k < count; k++) {
    grid[k * 2] = (k % cols) / (cols - 1);
    grid[k * 2 + 1] = Math.floor(k / cols) / (rows - 1);
    for (let j = 0; j < 3; j++) noise[k * 3 + j] = random();
  }
  const indices = new Uint16Array((cols - 1) * (rows - 1) * 6);
  for (let r = 0, i = 0; r < rows - 1; r++)
    for (let c = 0; c < cols - 1; c++, i += 6) {
      const k = r * cols + c;
      indices[i] = k;
      indices[i + 1] = indices[i + 3] = k + 1;
      indices[i + 2] = indices[i + 5] = k + cols;
      indices[i + 4] = k + cols + 1;
    }
  const buffers: (WebGLBuffer | null)[] = [];
  const attribute = (name: string, data: Float32Array, size: number) => {
    const buffer = gl.createBuffer();
    buffers.push(buffer);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const at = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, size, gl.FLOAT, false, 0, 0);
  };
  attribute("a", grid, 2);
  attribute("b", graphTargets(count), 4);
  attribute("r", noise, 3);
  const indexBuffer = gl.createBuffer();
  buffers.push(indexBuffer);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

  const locations = new Map<string, WebGLUniformLocation | null>();
  const at = (name: string) => {
    if (!locations.has(name))
      locations.set(name, gl.getUniformLocation(program, name));
    return locations.get(name) ?? null;
  };
  const set = (name: string, ...v: number[]) => {
    if (v.length === 1) gl.uniform1f(at(name), v[0]);
    else if (v.length === 2) gl.uniform2f(at(name), v[0], v[1]);
    else gl.uniform3f(at(name), v[0], v[1], v[2]);
  };
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  gl.polygonOffset(1.5, 3);

  let scenes: { el: HTMLElement; form: number }[] = [];
  let labels: { el: HTMLElement; node: number; opacity: number }[] = [];
  let laneEls: HTMLElement[] = [];
  let width = 1;
  let height = 1;
  let aspect = 1;
  let halfWidth = 5;
  let dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75);
  let frame = 0;
  let last = 0;
  // Start mid-motion so the first frame is already a composed picture.
  let time = 14;
  let elapsed = 0;
  let rippleAge = 99;
  let slowFrames = 0;
  let scroll = window.scrollY;
  let blank = false;
  /** The closing terrain has its own camera, so the pointer needs to know. */
  let closing = false;
  /** How far each drawing has moved with its section, in screen heights. */
  const shift = { hero: 0, closing: 0, graph: 0, ribbons: 0 };
  const ripple = { x: 0, z: 3 };
  const mouse = { x: 0, z: 3, tx: 0, tz: 3, power: 0, target: 0 };
  const look = { x: 0, y: 0, tx: 0, ty: 0 };
  const turn = { yaw: 0, velocity: 0, dragging: false, x: 0 };
  const nodeOn = new Float32Array(21);
  const laneOn = new Float32Array(5).fill(1);
  const lane = new Float32Array(20);
  let passages = 0;
  let offline = 0;

  function scan() {
    scenes = [...document.querySelectorAll<HTMLElement>("[data-scene]")].map(
      (el) => ({
        el,
        form: FORMS[el.dataset.scene as FormName] ?? 0,
      }),
    );
    labels = [...document.querySelectorAll<HTMLElement>("[data-node]")].map(
      (el) => ({
        el,
        node: graphNodes.findIndex((n) => n.id === el.dataset.node),
        opacity: -1,
      }),
    );
    laneEls = [...document.querySelectorAll<HTMLElement>("[data-lane]")];
    scroll = window.scrollY;
    if (!frame) draw(0);
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    aspect = width / height;
    halfWidth = clamp((aspect / 0.82) * 3.4, 2.9, 7.5);
    gl!.viewport(0, 0, canvas.width, canvas.height);
    if (!frame) draw(0);
  }

  /** Which formation the viewport's middle is in, and how far into the next. */
  function stage() {
    const middle = window.innerHeight / 2;
    const lag = scroll - window.scrollY;
    const span = window.innerHeight * 0.75;
    let from = -1;
    let to = -1;
    let mix = 0;
    let alpha = 0;
    let heroScroll = 0;
    let nearest = Infinity;
    scenes.forEach((scene, i) => {
      const box = scene.el.getBoundingClientRect();
      if (scene.form === FORMS.terrain) shift.hero = -box.top / height;
      if (scene.form === FORMS.graph) shift.graph = -box.top / height;
      // The heartbeat rests in the space under the introduction.
      if (scene.form === FORMS.ribbons)
        shift.ribbons =
          0.49 - (box.bottom - window.innerHeight * 0.17) / height;
      if (scene.form === FORMS.closing)
        shift.closing = (window.innerHeight - box.bottom) / height;
      const top = box.top - lag;
      const bottom = box.bottom - lag;
      const away = Math.max(0, top - middle, middle - bottom);
      if (away <= nearest) {
        nearest = away;
        from = scene.form;
        alpha = clamp(1.05 - away / (middle * 0.8));
      }
      if (scene.form === 0) heroScroll = clamp(-top / (box.height || 1));
      const before = scenes[i - 1];
      if (!before || before.form === scene.form) return;
      if (top - (before.el.getBoundingClientRect().bottom - lag) > middle)
        return;
      const t = (middle + span / 2 - top) / span;
      if (t > 0 && t < 1) {
        from = before.form;
        to = scene.form;
        mix = t;
      }
    });
    if (to < 0) to = from;
    // With reduced motion, shapes swap instead of flying apart.
    if (still) {
      from = mix > 0.5 ? to : from;
      mix = 0;
      heroScroll = 0;
    }
    return { from, to, mix, alpha, heroScroll };
  }

  const wide = () => width >= 1024;
  function graphCamera() {
    const share = wide() ? 0.6 : 0.95;
    const z =
      Math.max((1.42 * FOCAL) / 0.84, (1.62 * FOCAL) / (aspect * share)) + 0.7;
    return {
      x: wide() ? 0.4 : 0,
      y: (wide() ? 0.02 : 0.32) + shift.graph * 2,
      z,
    };
  }

  function placeLabels(weight: number, yaw: number, pitch: number) {
    const cam = graphCamera();
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);
    const host = labels[0]?.el.parentElement?.getBoundingClientRect();
    // The caption bows out as soon as its scene starts to leave.
    if (host)
      labels[0].el.parentElement?.parentElement?.style.setProperty(
        "--pinned",
        host.top < -8 ? "0" : "1",
      );
    for (const label of labels) {
      const opacity = clamp((weight - 0.8) * 5);
      if (opacity !== label.opacity) {
        label.opacity = opacity;
        label.el.style.setProperty("--shown", String(opacity));
      }
      if (!opacity || !host) continue;
      const [x, y, z, radius] = graphNodes[label.node].at;
      const px = x * cy + z * sy;
      const pz = z * cy - x * sy;
      const py = y * cp - pz * sp - radius - 0.06;
      const depth = pz * cp + y * sp + cam.z;
      const nx = (px * FOCAL) / aspect / depth + cam.x;
      const ny = (py * FOCAL) / depth + cam.y;
      const half = label.el.offsetWidth / 2 + 8;
      const left = clamp((nx + 1) * 0.5 * width, half, width - half);
      label.el.style.transform = `translate(${left - host.left}px, ${(1 - ny) * 0.5 * height - host.top}px) translate(-50%, 0)`;
    }
  }

  function draw(dt: number) {
    if (!scenes.length) return clear();
    time += dt;
    elapsed += dt;
    rippleAge += dt;
    const ease = still || !dt ? 1 : 1 - Math.exp(-dt * 5);
    // Wheel steps land as one glide; long jumps skip straight there.
    const gap = window.scrollY - scroll;
    scroll +=
      still || !dt || Math.abs(gap) > window.innerHeight * 2.5
        ? gap
        : gap * (1 - Math.exp(-dt * 9));
    const { from, to, mix, alpha, heroScroll } = stage();
    const weight = (form: number) =>
      (from === form ? 1 - mix : 0) + (to === form ? mix : 0);
    const graphWeight = Math.min(1, weight(FORMS.graph));
    closing = weight(FORMS.closing) > 0.5;

    if (!turn.dragging) {
      turn.velocity *= Math.exp(-dt * 2.5);
      turn.yaw += turn.velocity * dt;
      if (!still && graphWeight && !fieldState.paused) turn.yaw += dt * 0.07;
    }
    look.x += (look.tx - look.x) * ease;
    look.y += (look.ty - look.y) * ease;
    const yaw = Math.sin(turn.yaw) * 0.75 + look.x * 0.22;
    const pitch = 0.12 + look.y * 0.14;
    placeLabels(graphWeight, yaw, pitch);
    if (alpha <= 0) return clear();
    blank = false;

    mouse.x += (mouse.tx - mouse.x) * ease;
    mouse.z += (mouse.tz - mouse.z) * ease;
    mouse.power += (mouse.target - mouse.power) * ease;
    passages += ((fieldState.passages ? 1 : 0) - passages) * ease;
    offline += ((fieldState.offline ? 1 : 0) - offline) * ease;
    const all = fieldState.nodes.size === 0;
    const lit = (n: number) => all || fieldState.nodes.has(graphNodes[n].id);
    for (let i = 0; i < 21; i++) {
      const pair = graphEdges[i - 10];
      const target =
        i < 10 ? lit(i) : fieldState.links || (lit(pair[0]) && lit(pair[1]));
      nodeOn[i] += ((target ? 1 : 0) - nodeOn[i]) * ease;
    }
    for (let i = 0; i < 5; i++) {
      const target =
        fieldState.lane === null || fieldState.lane === i ? 1 : 0.15;
      laneOn[i] += (target - laneOn[i]) * ease;
    }
    if (weight(FORMS.lanes) && laneEls.length === 5)
      laneEls.forEach((el, i) => {
        const box = el.getBoundingClientRect();
        lane[i * 4] = (box.left / width) * 2 - 1;
        lane[i * 4 + 1] = (box.right / width) * 2 - 1;
        lane[i * 4 + 2] = 1 - ((box.top + box.height * 0.66) / height) * 2;
        lane[i * 4 + 3] = (box.height / height) * 1.1;
      });

    const cam = graphCamera();
    const rise = still ? 1 : 1 - Math.pow(1 - Math.min(1, elapsed / 2.4), 4);
    gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT);
    set("uTime", time);
    set("uAspect", aspect);
    set("uHalfWidth", halfWidth);
    set("uPeak", aspect < 1 ? 1.3 : 1);
    set("uRise", rise);
    set("uScroll", heroScroll * 0.35);
    set("uShift", shift.hero * 2, shift.closing * 2, shift.ribbons * 2);
    set("uSize", canvas.height * (small ? 0.0145 : 0.0122));
    set("uFrom", from);
    set("uTo", to);
    set("uMix", mix);
    set("uAlpha", Math.min(1, alpha));
    set("uPassages", passages);
    set("uOffline", offline);
    set("uMouse", mouse.x, mouse.z, mouse.power);
    set("uRipple", ripple.x, ripple.z, rippleAge);
    set("uGraph", cam.x, cam.y, cam.z);
    set("uRot", yaw, pitch);
    gl!.uniform1fv(at("uNode[0]"), nodeOn);
    gl!.uniform4fv(at("uLane[0]"), lane);
    gl!.uniform1fv(at("uLaneOn[0]"), laneOn);

    // Depth-only pass hides the points behind each ridge of the terrain.
    if (!mix && (from === FORMS.terrain || from === FORMS.closing)) {
      set("uMesh", 1);
      gl!.colorMask(false, false, false, false);
      gl!.enable(gl!.POLYGON_OFFSET_FILL);
      gl!.drawElements(gl!.TRIANGLES, indices.length, gl!.UNSIGNED_SHORT, 0);
      gl!.disable(gl!.POLYGON_OFFSET_FILL);
      gl!.colorMask(true, true, true, true);
    }
    set("uMesh", 0);
    gl!.depthMask(false);
    gl!.drawArrays(gl!.POINTS, 0, count);
    gl!.depthMask(true);
  }

  function clear() {
    if (!blank) gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT);
    blank = true;
  }

  function loop(now: number) {
    const raw = last ? (now - last) / 1000 : 0.016;
    last = now;
    // Step resolution down when the device cannot keep up.
    slowFrames = raw > 0.028 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
    if (slowFrames > 24 && dpr > 0.75) {
      dpr = Math.max(0.75, dpr * 0.75);
      slowFrames = 0;
      resize();
    }
    draw(Math.min(raw, 0.05));
    frame = requestAnimationFrame(loop);
  }

  /** Cast a screen point onto whichever terrain is showing. */
  function toGround(clientX: number, clientY: number) {
    const offset = closing ? shift.closing : shift.hero;
    return groundAt(
      (clientX / width) * 2 - 1,
      1 - (clientY / height + offset) * 2,
      aspect,
      closing,
    );
  }

  function onMove(event: PointerEvent) {
    if (turn.dragging) {
      const dx = (event.clientX - turn.x) / width;
      turn.x = event.clientX;
      turn.yaw += dx * 4;
      turn.velocity = clamp(dx * 90, -2.5, 2.5);
      return;
    }
    if (event.pointerType !== "mouse") return;
    look.tx = (event.clientX / width) * 2 - 1;
    look.ty = (event.clientY / height) * 2 - 1;
    const hit = toGround(event.clientX, event.clientY);
    mouse.target = 1;
    mouse.tx = hit.x;
    mouse.tz = hit.z;
  }
  const onLeave = () => {
    mouse.target = 0;
  };
  function onDown(event: PointerEvent) {
    const target = event.target as Element;
    if (!target.closest("[data-graph]") || target.closest("a, button")) return;
    turn.dragging = true;
    turn.x = event.clientX;
  }
  const onUp = () => {
    turn.dragging = false;
  };
  const onScroll = () => draw(0);

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  if (still) window.addEventListener("scroll", onScroll, { passive: true });
  else {
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointercancel", onUp);
  }
  scan();
  resize();

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    if (!still) clear();
  };
  return {
    start() {
      if (!still && !frame) frame = requestAnimationFrame(loop);
    },
    stop,
    scan,
    ripple(clientX, clientY) {
      if (still) return;
      const hit =
        clientX !== undefined && clientY !== undefined
          ? toGround(clientX, clientY)
          : { x: 0, z: 2.6 };
      ripple.x = hit.x;
      ripple.z = hit.z;
      rippleAge = 0;
    },
    destroy() {
      stop();
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointercancel", onUp);
      buffers.forEach((buffer) => gl.deleteBuffer(buffer));
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(program);
    },
  };
}
