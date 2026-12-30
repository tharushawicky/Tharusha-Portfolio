import Image from "next/image";
import { interests, profile, universityPhoto } from "@/data/profile";
import { timeline } from "@/data/education";
import { available } from "@/lib/assets";
import { Terminal } from "@/components/interactive/terminal";

function Timeline() {
  return (
    <div data-reveal="line" className="relative pl-7">
      <span
        aria-hidden="true"
        className="timeline-line absolute top-2 bottom-2 left-[5px] w-px bg-gradient-to-b from-primary to-white/10"
      />
      <ol className="space-y-9">
        {timeline.map((entry) => (
          <li key={entry.id} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-[0.4rem] -left-7 size-[11px] rounded-full border-2 border-primary bg-background"
            />
            <p className="text-sm text-muted-foreground">{entry.kind}</p>
            <h4 className="mt-1.5 text-xl leading-snug font-medium tracking-[-0.02em]">
              {entry.title}
            </h4>
            <p className="mt-1">{entry.role}</p>
            <ul className="mt-1 text-muted-foreground">
              {[...(entry.dates ? [entry.dates] : []), ...entry.details].map(
                (detail) => (
                  <li key={detail}>{detail}</li>
                ),
              )}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function About() {
  const [photo] = available([universityPhoto]);
  return (
    <section id="about" tabIndex={-1} className="wrap section">
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[5fr_7fr] lg:items-center xl:gap-x-20">
        {photo && (
          <div
            data-reveal="image"
            className="relative aspect-[4/4.6] overflow-hidden rounded-card max-lg:max-h-[30rem] max-lg:w-full"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 36rem, 92vw"
              style={{ objectPosition: photo.objectPosition }}
              className="drift object-cover brightness-95 saturate-[0.88]"
            />
          </div>
        )}
        <div>
          <h2 className="title" data-reveal>
            About me
          </h2>
          <p className="mt-6 max-w-[58ch] text-[clamp(1.125rem,1.5vw,1.3125rem)] leading-[1.6] text-foreground/90">
            {profile.about}
          </p>
          <h3 className="mt-9 text-lg font-medium">Professional interests</h3>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {interests.map((interest) => (
              <li
                key={interest}
                className="rounded-control border bg-surface px-3.5 py-2 text-[0.9375rem] transition-colors duration-200 hover:border-primary/50"
              >
                {interest}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-16 grid gap-x-14 gap-y-12 lg:grid-cols-[5fr_7fr] lg:items-center xl:gap-x-20">
        <div>
          <h3 className="subtitle mb-7">Education and development</h3>
          <Timeline />
        </div>
        <div
          id="terminal"
          tabIndex={-1}
          role="region"
          aria-label="Interactive terminal"
          className="spot min-w-0 scroll-mt-28 overflow-hidden rounded-card border bg-card outline-none"
        >
          <Terminal />
        </div>
      </div>
    </section>
  );
}
