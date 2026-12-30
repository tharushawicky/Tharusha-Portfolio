import type { ProjectCaseStudy } from "@/data/projects";

export function Evaluation({
  evaluation,
}: {
  evaluation: NonNullable<ProjectCaseStudy["evaluation"]>;
}) {
  return (
    <div>
      <dl className="grid gap-x-16 gap-y-10 md:grid-cols-2">
        {evaluation.results.map((result) => (
          <div key={result.title} data-reveal="bars" className="flex flex-col">
            <dt className="text-muted-foreground">{result.title}</dt>
            <dd className="mt-2 text-[clamp(2.25rem,4vw,3.25rem)] leading-tight font-semibold tracking-[-0.04em] tabular-nums">
              {result.value}
            </dd>
            {/* One track: solid is the result, the tick is where it began. */}
            <dd aria-hidden="true" className="relative mt-5 h-2.5">
              <span className="absolute inset-0 rounded-full bg-white/[0.08]" />
              <span
                className="bar absolute inset-y-0 left-0 origin-left rounded-full bg-primary"
                style={{ width: result.after + "%" }}
              />
              <span
                className="absolute -inset-y-1 w-0.5 -translate-x-full bg-foreground"
                style={{ left: result.before + "%" }}
              />
            </dd>
            <dd className="mt-4 leading-relaxed text-muted-foreground">
              {result.note}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 text-[0.9375rem] text-muted-foreground">
        {evaluation.note}
      </p>
    </div>
  );
}
