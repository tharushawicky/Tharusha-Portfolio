import { FOCAL, HERO_DROP } from "./shaders";

/** The two terrain cameras, as in terrain() in shaders.ts. */
export function terrainCamera(closing: boolean, aspect: number) {
  return closing
    ? { y: 1.55, z: -2.6, pitch: 0.16, scale: 0.74, drop: 0.3 }
    : {
        y: 2.55,
        z: -3.1,
        pitch: 0.3,
        scale: 0.82,
        drop: aspect < 1 ? 0.62 : HERO_DROP,
      };
}

/**
 * Casts a point on screen (-1 to 1, y up) onto the terrain's mean plane.
 * Above the horizon it lands on the far ridge, so the ground always answers.
 */
export function groundAt(
  nx: number,
  ny: number,
  aspect: number,
  closing: boolean,
) {
  const cam = terrainCamera(closing, aspect);
  const vx = (nx * aspect) / FOCAL / cam.scale;
  const vy = (ny + cam.drop) / FOCAL / cam.scale;
  const dy = vy * Math.cos(cam.pitch) - Math.sin(cam.pitch);
  const dz = Math.max(0.2, Math.cos(cam.pitch) + vy * Math.sin(cam.pitch));
  const reach = dy < -0.05 ? cam.z + (dz * (0.6 - cam.y)) / dy : Infinity;
  const z = Math.min(5.5, Math.max(0.5, reach));
  return { x: (vx * (z - cam.z)) / dz, z };
}
