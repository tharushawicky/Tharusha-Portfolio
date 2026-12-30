import type { ReactNode } from "react";

export function SectionHeading({
  title,
  children,
}: {
  title: string;
  /** A short introduction or an action, set beside the heading. */
  children?: ReactNode;
}) {
  return (
    <div className="mb-10 grid gap-x-16 gap-y-4 md:mb-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
      <h2 className="title" data-reveal>
        {title}
      </h2>
      {children}
    </div>
  );
}
