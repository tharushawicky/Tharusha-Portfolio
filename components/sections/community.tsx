import { events } from "@/data/events";
import { leadership } from "@/data/leadership";
import { available } from "@/lib/assets";
import { EventCard } from "@/components/shared/event-card";
import { SectionHeading } from "@/components/shared/section-heading";

/** Wide and narrow frames alternate so the four events read as a spread. */
const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-5",
];

export function Community() {
  return (
    <section id="community" tabIndex={-1} className="wrap section">
      <SectionHeading title="Leadership & Community">
        <p className="max-w-[52ch] leading-relaxed text-muted-foreground">
          Volunteering with IEEE, KDU Explorers and the CSSL GenZ Chapter, and
          some of the events I helped to organize.
        </p>
      </SectionHeading>

      <ol className="mb-14 grid border-t md:grid-cols-3">
        {leadership.map((entry, i) => (
          <li
            key={entry.id}
            data-reveal="rise"
            style={{ "--i": i } as React.CSSProperties}
            className="border-b py-6 md:not-first:border-l md:not-first:pl-7 md:not-last:pr-7"
          >
            <h3 className="text-xl leading-snug font-medium tracking-[-0.02em]">
              {entry.organisation}
            </h3>
            <p className="mt-1 text-foreground/90">{entry.role}</p>
            {entry.dates && (
              <p className="mt-1 text-[0.9375rem] text-primary">
                {entry.dates}
              </p>
            )}
            {entry.description && (
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {entry.description}
              </p>
            )}
          </li>
        ))}
      </ol>

      <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12">
        {events.map((event, i) => (
          <EventCard
            key={event.id}
            event={event}
            images={available(event.images)}
            className={spans[i % spans.length]}
          />
        ))}
      </div>
    </section>
  );
}
