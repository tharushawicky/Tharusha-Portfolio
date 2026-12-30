/** Matches the camera used in engine.ts when it projects labels. */
export const FOCAL = 1.45;
/** How far the hero terrain sits below the middle of a wide screen. */
export const HERO_DROP = 0.4;

/**
 * Every point can take part in each formation:
 * 0 terrain, 1 knowledge graph, 2 heartbeat ribbons, 3 agent signals laid
 * over DOM rows, 4 the closing terrain. The page blends two at a time.
 */
export const vertex = `
precision highp float;
attribute vec2 a;
attribute vec4 b;
attribute vec3 r;
uniform float uTime, uAspect, uSize, uHalfWidth, uPeak, uRise, uScroll;
uniform float uFrom, uTo, uMix, uMesh, uOffline, uPassages;
uniform vec3 uMouse, uRipple, uGraph;
uniform vec2 uRot;
uniform vec3 uShift;
uniform float uNode[21];
uniform vec4 uLane[5];
uniform float uLaneOn[5];
varying vec4 vColor;

const vec3 DEEP = vec3(.04, .33, .24);
const vec3 MINT = vec3(.447, .96, .682);
const vec3 CORAL = vec3(1., .615, .52);
const vec3 EMBER = vec3(.42, .13, .1);
const vec3 WHITE = vec3(.95, 1., .97);

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float ground(vec2 p, float peak) {
  float h = noise(p * vec2(.46, .5) + vec2(uTime * .045, uTime * .06)) * 1.15;
  h += noise(p * vec2(1.15, .95) - vec2(uTime * .07, 0.)) * .3;
  vec2 q = (p - vec2(uHalfWidth * .47, 3.1)) / vec2(1.6, 1.5);
  h += peak * exp(-dot(q, q)) * (2.05 + .16 * sin(uTime * .35));
  h *= uRise * (1. - uScroll * .35);
  vec2 m = p - uMouse.xy;
  h += uMouse.z * .6 * exp(-dot(m, m) * 1.3);
  float d = distance(p, uRipple.xy) - uRipple.z * 3.2;
  h += .55 * sin(d * 5.) * exp(-d * d * 2.2) * exp(-uRipple.z * .95);
  return h;
}

void terrain(float closing, out vec3 v, out vec4 c, out float s) {
  vec2 p = vec2((a.x - .5) * 2. * uHalfWidth, a.y * a.y * 7. + a.y * 1.2);
  float peak = uPeak * (1. - closing);
  float h = ground(p, peak);
  float e = .06;
  vec3 n = normalize(vec3(h - ground(p + vec2(e, 0), peak), e,
                          h - ground(p + vec2(0, e), peak)));
  float side = max(dot(n, normalize(vec3(-.75, .5, -.3))), 0.);
  float rim = max(dot(n, normalize(vec3(.8, .3, .35))), 0.);
  vec2 m = p - uMouse.xy;
  float glow = uMouse.z * exp(-dot(m, m) * 1.1);
  float light = .12 + side * .95 + rim * rim * .75 + glow * .45;

  float route = hash(vec2(a.y * 91.7, 3.1));
  float speed = mix(.035, .1, hash(vec2(a.y * 17.3, 8.8)));
  float packet = step(.7, route) * pow(fract(a.x - uTime * speed + route * 9.), 40.);
  float warm = step(.9, route);

  vec3 cam = mix(vec3(0., 2.55 - uScroll * .9, -3.1 + uScroll * 2.6),
                 vec3(0., 1.55, -2.6), closing);
  float pitch = mix(.3 - uScroll * .12, .16, closing);
  float scale = mix(.82, .74, closing), drop = mix(uAspect < 1. ? .62 : ${HERO_DROP}, .3, closing);
  v = vec3(p.x, h, p.y) - cam;
  float co = cos(pitch), si = sin(pitch);
  v = vec3(v.x, v.y * co + v.z * si, v.z * co - v.y * si);
  float z = max(v.z, .05);
  v.xy *= scale;
  v.y -= (drop - mix(uShift.x, uShift.y, closing)) * z / ${FOCAL};

  float fog = smoothstep(0., .1, a.x) * smoothstep(1., .9, a.x)
    * smoothstep(1., .5, a.y) * smoothstep(0., .07, a.y) * smoothstep(.2, .9, v.z);
  // Quiets the ground behind the hero copy, which sits on the left.
  float across = v.x * ${FOCAL} / (z * uAspect);
  float quiet = uAspect < 1. ? .75 : mix(.16, 1., smoothstep(-.42, .12, across));
  fog *= mix(min(1., quiet + glow * .4), 1., closing);

  vec3 col = mix(DEEP, MINT, smoothstep(.1, .8, light));
  col = mix(col, WHITE, smoothstep(.75, 1.25, light) * .7);
  col = mix(col, mix(WHITE, CORAL, warm), packet);
  // Shallow depth of field: near points swell and soften.
  float blur = max(0., 2.6 - v.z) * .75;
  s = (1. + packet * (1.3 + warm) + light * .3) * (1. + blur) / z;
  c = vec4(col, fog * min(1., light * .95 + packet) / (1. + blur * blur * 1.6));
}

void graph(out vec3 v, out vec4 c, out float s) {
  float id = floor(b.w), t = fract(b.w);
  bool cloud = id > 29.5, edge = !cloud && id > 9.5;
  float on = uNode[int(cloud ? id - 30. : id)];
  vec3 p = b.xyz;
  p += .02 * sin(uTime * .8 + r * 40.);
  float cy = cos(uRot.x), sy = sin(uRot.x), cp = cos(uRot.y), sp = sin(uRot.y);
  p = vec3(p.x * cy + p.z * sy, p.y, p.z * cy - p.x * sy);
  p = vec3(p.x, p.y * cp - p.z * sp, p.z * cp + p.y * sp);
  float near = 1. - smoothstep(-1.5, 1.5, p.z);
  v = vec3(p.xy, p.z + uGraph.z);
  v.xy += uGraph.xy * vec2(uAspect, 1.) * v.z / ${FOCAL};
  float alpha;
  s = .4;
  if (cloud) {
    alpha = mix(.1, .5, uPassages) * (.3 + .7 * on);
    s = .42 + uPassages * .12;
  } else if (edge) {
    float head = fract(t - uTime * .22 + id * .37);
    float flow = pow(head, 14.);
    alpha = .1 + on * .26 + flow * (.15 + on * .6);
    s = .36 + flow * .5;
  } else alpha = .16 + on * .34;
  vec3 col = mix(DEEP * 1.6, MINT, .25 + .75 * on);
  c = vec4(mix(col, WHITE, near * near * on * .35), alpha * (.35 + .8 * near));
  s /= v.z * .42;
}

float bump(float x, float at, float w) { x = (x - at) / w; return exp(-x * x); }
float beat(float x, float w) {
  float f = fract(x);
  return .11 * bump(f, .2, .04) - .12 * bump(f, .37 - w, .013 + w * .5)
    + bump(f, .4, .013 + w) - .3 * bump(f, .43 + w, .015 + w * .5)
    + .2 * bump(f, .65, .055);
}

void ribbons(out vec3 v, out vec4 c, out float s) {
  float lane = min(4., floor(a.y * 5.)), q = fract(a.y * 5.) - .5;
  float x = (a.x - .5) * 2.;
  float phase = a.x * 3. - uTime * .22 - lane * .23;
  float body = cos(q * 3.1415);
  float h = beat(phase, .03) * (.75 + .25 * body) * uRise;
  v = vec3(x * uHalfWidth * .95, h * .95 + .12, 1.3 + lane * .95 + q * .72) - vec3(0., 1.05, -2.4);
  float co = cos(.17), si = sin(.17);
  v = vec3(v.x, v.y * co + v.z * si, v.z * co - v.y * si);
  float sweep = pow(fract(a.x * 1. - uTime * .16 - lane * .29), 5.);
  float fog = smoothstep(0., .12, a.x) * smoothstep(1., .88, a.x);
  c = vec4(mix(mix(EMBER, CORAL, .3 + sweep + max(h, 0.) * .5), WHITE, sweep * sweep * .5),
           fog * smoothstep(-.62, -.2, v.y * 1.45 / v.z) * (.3 + sweep * .8 + max(h, 0.) * .45) * (.35 + .65 * body) * (1. - lane * .13));
  s = (1. + sweep * .7) / v.z;
  v.y += uShift.z * v.z / ${FOCAL};
}

void lanes(out vec3 v, out vec4 c, out float s) {
  float l = min(4., floor(a.y * 5.)), q = fract(a.y * 5.);
  vec4 box = uLane[int(l)];
  float on = uLaneOn[int(l)];
  float u = a.x + q * .0066;
  float h = beat(u * mix(4., 2., step(uAspect, 1.)) - uTime * .2 - l * .31, 0.);
  h = mix(h, floor(h * 7. + .5) / 7., uOffline);
  float glow = (r.y - .5) * (r.x > .55 ? .022 : .004);
  vec2 at = vec2(mix(box.x, box.y, u), box.z + h * box.w * mix(.55, 1., on) + glow);
  v = vec3(at.x * uAspect, at.y, 1.) * 3. / vec3(${FOCAL}, ${FOCAL}, 1.);
  float sweep = pow(fract(u - uTime * .14 - l * .27), 4.);
  float fog = smoothstep(0., .06, a.x) * smoothstep(1., .94, a.x);
  c = vec4(mix(CORAL, WHITE, sweep * sweep * .4 * on),
           fog * mix(.03, .07 + sweep * .32, on) * (r.x > .55 ? .22 : .9));
  s = .26 + sweep * on * .14;
}

void form(float k, out vec3 v, out vec4 c, out float s) {
  if (k < .5) terrain(0., v, c, s);
  else if (k < 1.5) graph(v, c, s);
  else if (k < 2.5) ribbons(v, c, s);
  else if (k < 3.5) lanes(v, c, s);
  else terrain(1., v, c, s);
}

void main() {
  vec3 v; vec4 c; float s;
  form(uFrom, v, c, s);
  if (uMix > 0.) {
    vec3 v2; vec4 c2; float s2;
    form(uTo, v2, c2, s2);
    // Each point leaves at its own moment, so shapes dissolve and re-form.
    float m = smoothstep(r.x * .5, .5 + r.x * .5, uMix);
    v = mix(v, v2, m) + (r - .5) * vec3(1.5, 1.2, 1.2) * sin(m * 3.1415) * .8;
    c = mix(c, c2, m);
    s = mix(s, s2, m);
  }
  vColor = c;
  float n = .1, f = 24.;
  gl_Position = vec4(v.x * ${FOCAL} / uAspect, v.y * ${FOCAL},
    (f + n) / (f - n) * v.z - 2. * f * n / (f - n), v.z);
  gl_PointSize = min(uSize * s, uSize * 2.4);
}`;

export const fragment = `
precision mediump float;
uniform float uMesh, uAlpha;
varying vec4 vColor;
void main() {
  if (uMesh > .5) { gl_FragColor = vec4(0.); return; }
  float d = length(gl_PointCoord - .5);
  float alpha = smoothstep(.5, .26, d) * vColor.a * uAlpha;
  gl_FragColor = vec4(vColor.rgb * alpha, alpha);
}`;
