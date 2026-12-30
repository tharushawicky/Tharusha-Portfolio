import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { PortfolioImage } from "@/data/images";

/**
 * True when the file exists in /public with exactly this casing, so a name
 * that only works on Windows or macOS fails here and not in production.
 */
function inPublic(src: string) {
  let folder = join(process.cwd(), "public");
  for (const part of src.split("/").filter(Boolean)) {
    if (!existsSync(folder) || !readdirSync(folder).includes(part))
      return false;
    folder = join(folder, part);
  }
  return true;
}

/** Published images that really exist. Call from Server Components only. */
export function available(images: PortfolioImage[] = []): PortfolioImage[] {
  return images.filter((image) => {
    if (image.published === false) return false;
    if (inPublic(image.src)) return true;
    console.warn("Missing image, skipped: public" + image.src);
    return false;
  });
}

export const cvHref = inPublic("/cv.pdf") ? "/cv.pdf" : null;
