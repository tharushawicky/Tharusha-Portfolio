"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ping } from "@/lib/events";
import { complete, runCommand, type TerminalLine } from "@/lib/terminal";
import { cn } from "@/lib/utils";

type Entry = { id: number; input: string; lines: TerminalLine[] };
const suggestions = ["help", "projects", "skills", "certifications", "contact"];
const opening: Entry[] = [
  { id: 0, input: "whoami", lines: runCommand("whoami").lines },
  {
    id: 1,
    input: "projects",
    lines: [
      ...runCommand("projects").lines.slice(0, -1),
      { text: "Type help, or pick a command below.", tone: "muted" },
    ],
  },
];

export function Terminal() {
  const [entries, setEntries] = useState<Entry[]>(opening);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(0);
  const nextId = useRef(2);
  const input = useRef<HTMLInputElement>(null);
  const screen = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (entries === opening) return;
    screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [entries]);

  function run(command: string) {
    const { lines, effect } = runCommand(command);
    setValue("");
    if (command.trim()) {
      const next = [...history, command];
      setHistory(next);
      setCursor(next.length);
    }
    if (effect?.type === "clear") return setEntries([]);
    setEntries((all) => [
      ...all.slice(-40),
      { id: nextId.current++, input: command, lines },
    ]);
    if (effect?.type === "visit")
      window.open(effect.href, "_blank", "noopener,noreferrer");
    if (effect?.type === "ping") {
      document.getElementById("home")?.scrollIntoView();
      window.setTimeout(ping, 900);
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Tab" && !event.shiftKey) {
      // Tab only stays here when it has something to complete.
      const completed = complete(value);
      if (completed) {
        event.preventDefault();
        setValue(completed);
      }
    } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      if (event.altKey || !history.length) return;
      event.preventDefault();
      const step = event.key === "ArrowUp" ? -1 : 1;
      const next = Math.min(history.length, Math.max(0, cursor + step));
      setCursor(next);
      setValue(history[next] ?? "");
    } else if (event.key === "l" && event.ctrlKey) {
      event.preventDefault();
      setEntries([]);
    }
  }

  return (
    <div className="flex h-full flex-col font-mono text-[0.8125rem] leading-[1.9]">
      <div className="border-b px-5 py-3 text-muted-foreground">
        visitor@portfolio: ~
      </div>
      <div
        ref={screen}
        role="log"
        aria-label="Terminal output"
        tabIndex={0}
        onClick={() => {
          if (!getSelection()?.toString())
            input.current?.focus({ preventScroll: true });
        }}
        className="h-60 grow overflow-y-auto overscroll-contain px-5 py-4"
      >
        {entries.map((entry) => (
          <div key={entry.id} className="mb-3">
            <div>
              <span className="text-primary">$</span> {entry.input}
            </div>
            {entry.lines.map((l, i) => (
              <div
                key={i}
                className={cn(
                  "break-words whitespace-pre-wrap text-foreground/80",
                  l.tone === "title" && "text-foreground",
                  l.tone === "muted" && "text-muted-foreground",
                  l.tone === "error" && "text-pulse",
                )}
              >
                {l.href ? (
                  <a
                    className="link inline-block py-1 text-primary"
                    href={l.href}
                    {...(l.href.startsWith("http") && {
                      target: "_blank",
                      rel: "noreferrer",
                    })}
                  >
                    {l.text}
                  </a>
                ) : (
                  l.text
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
      <form
        className="flex items-center gap-2 border-t px-5 focus-within:bg-white/[0.03]"
        onSubmit={(event) => {
          event.preventDefault();
          run(value);
        }}
      >
        <span aria-hidden="true" className="text-primary">
          $
        </span>
        <span className="relative grow">
          <input
            ref={input}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={onKeyDown}
            aria-label="Terminal command"
            aria-describedby="terminal-help"
            autoCapitalize="none"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="go"
            className="peer h-12 w-full bg-transparent text-base caret-primary outline-none md:text-[0.8125rem]"
          />
          {!value && (
            <span
              aria-hidden="true"
              className="caret pointer-events-none absolute top-1/2 left-0 h-4 w-2 -translate-y-1/2 bg-primary peer-focus:hidden"
            />
          )}
        </span>
        <span id="terminal-help" className="sr-only">
          Up and down arrows recall commands. Tab completes a command.
        </span>
      </form>
      <div className="flex flex-wrap gap-x-1 border-t px-3 py-2">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => run(s)}
            className="h-10 rounded-control px-2.5 text-muted-foreground transition-colors hover:bg-raised hover:text-foreground"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
