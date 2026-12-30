"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { onOpenLightbox, type LightboxRequest } from "@/lib/events";

const Lightbox = dynamic(() => import("./lightbox"), { ssr: false });

/** One lightbox for the whole site, loaded the first time it is needed. */
export function LightboxHost() {
  const [request, setRequest] = useState<LightboxRequest | null>(null);
  useEffect(() => onOpenLightbox(setRequest), []);
  return request && <Lightbox {...request} onClose={() => setRequest(null)} />;
}
