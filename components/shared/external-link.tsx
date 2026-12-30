import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Underlined text link to another site, with an arrow that leans outward. */
export function ExternalLink({
  href,
  context,
  className,
  children,
}: {
  href: string;
  /** Extra words for screen readers, such as which project this is. */
  context?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "link group/ext inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem]",
        className,
      )}
    >
      {children}
      <span className="sr-only">
        {context ? " " + context : ""}, opens in a new tab
      </span>
      <ArrowUpRight
        className="size-4 transition-transform duration-300 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}
