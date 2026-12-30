import type { PortfolioImage } from "@/data/images";

/** Small typed event bus for features that live in separate client islands. */
type Events = {
  "tw:ping": undefined;
  "tw:palette": undefined;
  "tw:lightbox": { images: PortfolioImage[]; index: number; title: string };
};
export type LightboxRequest = Events["tw:lightbox"];

function emit<K extends keyof Events>(name: K, detail?: Events[K]) {
  window.dispatchEvent(new CustomEvent(name, { detail }));
}
function on<K extends keyof Events>(
  name: K,
  handler: (detail: Events[K]) => void,
) {
  const listener = (event: Event) =>
    handler((event as CustomEvent<Events[K]>).detail);
  window.addEventListener(name, listener);
  return () => window.removeEventListener(name, listener);
}

export const ping = () => emit("tw:ping");
export const onPing = (handler: () => void) => on("tw:ping", handler);
export const openPalette = () => emit("tw:palette");
export const onOpenPalette = (handler: () => void) => on("tw:palette", handler);
export const openLightbox = (request: LightboxRequest) =>
  emit("tw:lightbox", request);
export const onOpenLightbox = (handler: (request: LightboxRequest) => void) =>
  on("tw:lightbox", handler);
