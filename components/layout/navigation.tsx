"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, MotionConfig } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import { sections } from "@/data/navigation";
import { profile } from "@/data/profile";
import { useActiveSection } from "@/hooks/use-active-section";
import { openPalette } from "@/lib/events";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/shared/magnetic";
import { Monogram } from "@/components/shared/monogram";
import { Button } from "@/components/ui/button";

const links = sections.filter((s) => s.id !== "contact");

export function Navigation() {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pending = useRef<string | null>(null);

  /** The collapsing menu can cancel a smooth scroll, so finish it after. */
  function settle() {
    if (!pending.current) return;
    document.getElementById(pending.current)?.scrollIntoView();
    pending.current = null;
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ type: "spring", stiffness: 380, damping: 36 }}
    >
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
        <a
          href="#main"
          className="absolute top-4 left-5 z-10 -translate-y-24 rounded-control bg-primary px-4 py-3 text-sm font-medium text-background focus:translate-y-0"
        >
          Skip to content
        </a>
        <div
          className={cn(
            "relative mx-auto overflow-hidden rounded-card border transition-[max-width,background-color,border-color,box-shadow] duration-500 ease-out",
            scrolled || open
              ? "max-w-[68rem]"
              : "max-w-[calc(var(--container-page)+2rem)]",
            scrolled || open
              ? "border-border-strong bg-background/80 shadow-float backdrop-blur-xl backdrop-saturate-150"
              : "border-transparent",
          )}
        >
          <div
            className={cn(
              "relative flex items-center justify-between gap-4 pr-2 pl-4 transition-[height] duration-500 ease-out",
              scrolled ? "h-14" : "h-16",
            )}
          >
            <Link
              href="/#home"
              aria-label={profile.name + ", home"}
              className="-ml-2 grid h-11 place-items-center px-2 transition-colors hover:text-primary"
            >
              <Monogram className="w-9" />
            </Link>
            <nav
              aria-label="Main"
              className="absolute left-1/2 -translate-x-1/2 max-lg:hidden"
            >
              <ul className="flex">
                {links.map((s) => (
                  <li key={s.id}>
                    <Link
                      href={"/#" + s.id}
                      aria-current={active === s.id ? "location" : undefined}
                      className={cn(
                        "relative block px-3.5 py-2.5 text-[0.9375rem] transition-colors hover:text-foreground",
                        active === s.id
                          ? "text-foreground"
                          : "text-muted-foreground",
                      )}
                    >
                      {active === s.id && (
                        <m.span
                          layoutId="nav-active"
                          className="absolute inset-x-1 inset-y-1 -z-10 rounded-control bg-white/[0.09]"
                        />
                      )}
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={openPalette}
                aria-keyshortcuts="Control+K Meta+K"
                className="flex h-10 min-w-10 items-center justify-center gap-2 rounded-control px-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Search className="size-4" aria-hidden="true" />
                <span className="sr-only">Search</span>
                <kbd className="font-mono text-xs max-xl:hidden">Ctrl K</kbd>
              </button>
              <span className="max-sm:hidden">
                <Magnetic>
                  <Button asChild size="sm">
                    <Link href="/#contact">Let’s Connect</Link>
                  </Button>
                </Magnetic>
              </span>
              <button
                ref={toggle}
                type="button"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen(!open)}
                className="grid size-11 place-items-center rounded-control lg:hidden"
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>
          <AnimatePresence initial={false} onExitComplete={settle}>
            {open && (
              <m.nav
                id="mobile-menu"
                aria-label="Mobile"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="lg:hidden"
              >
                <ul className="max-h-[calc(100svh-6rem)] overflow-y-auto border-t px-4 py-3">
                  {sections.map((s, i) => (
                    <m.li
                      key={s.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 * i }}
                    >
                      <Link
                        href={"/#" + s.id}
                        onClick={() => {
                          pending.current = s.id;
                          setOpen(false);
                        }}
                        className="block py-2.5 text-2xl font-medium tracking-[-0.03em]"
                      >
                        {s.label}
                      </Link>
                    </m.li>
                  ))}
                </ul>
              </m.nav>
            )}
          </AnimatePresence>
          <span
            aria-hidden="true"
            className={cn(
              "progress absolute inset-x-0 bottom-0 h-px bg-primary transition-opacity",
              !scrolled && "opacity-0",
            )}
          />
        </div>
      </header>
    </MotionConfig>
  );
}
