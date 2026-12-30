"use client";

import { useId } from "react";
import { m, MotionConfig } from "framer-motion";
import { cn } from "@/lib/utils";

/** Single-choice control with a sliding indicator. */
export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}) {
  const id = useId();
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ type: "spring", stiffness: 420, damping: 38 }}
    >
      <div
        role="group"
        aria-label={label}
        className={cn("flex flex-wrap gap-1", className)}
      >
        {options.map((option) => {
          const on = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(option.value)}
              className={cn(
                "relative h-10 rounded-control px-3.5 text-sm transition-colors",
                on
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {on && (
                <m.span
                  layoutId={id}
                  className="absolute inset-0 rounded-control border border-border-strong bg-raised"
                />
              )}
              <span className="relative">{option.label}</span>
            </button>
          );
        })}
      </div>
    </MotionConfig>
  );
}
