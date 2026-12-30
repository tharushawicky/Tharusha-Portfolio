"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { onOpenPalette } from "@/lib/events";

const CommandPalette = dynamic(() => import("./command-palette"), {
  ssr: false,
});

/** Listens for Ctrl/Cmd+K and loads the palette on first use. */
export function PaletteHost() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    const off = onOpenPalette(() => setOpen(true));
    return () => {
      window.removeEventListener("keydown", onKey);
      off();
    };
  }, []);
  return open ? <CommandPalette onClose={() => setOpen(false)} /> : null;
}
