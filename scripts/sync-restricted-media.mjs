/**
 * Photos marked `published: false` in data/events.ts must never reach /public.
 * This runs before `dev` and `build`: approved photos are copied from
 * media/restricted to /public, and unapproved ones are taken back out.
 */
import { copyFileSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { events } from "../data/events.ts";

const root = join(import.meta.dirname, "..");
let failed = false;

for (const image of events.flatMap((event) => event.images)) {
  if (image.published === undefined) continue;
  const held = join(
    root,
    "media/restricted",
    image.src.replace("/images/", ""),
  );
  const live = join(root, "public", image.src);
  if (image.published) {
    if (existsSync(live)) continue;
    if (!existsSync(held)) {
      console.error(`Approved photo not found: ${held}`);
      failed = true;
      continue;
    }
    mkdirSync(dirname(live), { recursive: true });
    copyFileSync(held, live);
    console.log(`Published ${image.src}`);
  } else if (existsSync(live)) {
    // Only delete the public copy when the held one is safe.
    if (existsSync(held)) {
      rmSync(live);
      console.log(`Withdrew ${image.src}`);
    } else {
      console.error(
        `${image.src} is not approved but sits in /public. Move it to media/restricted.`,
      );
      failed = true;
    }
  }
}
if (failed) process.exit(1);
