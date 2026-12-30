import { Images } from "lucide-react";
import type { CommunityEvent } from "@/data/events";
import type { PortfolioImage } from "@/data/images";
import { cn } from "@/lib/utils";
import { PhotoCarousel } from "./photo-carousel";
import { ZoomButton } from "./zoom-button";

export function EventCard({
  event,
  images,
  className,
}: {
  event: CommunityEvent;
  /** Published images that exist. An empty list shows a lettered cover. */
  images: PortfolioImage[];
  className?: string;
}) {
  const index = Math.max(
    0,
    images.findIndex((image) => image.src === event.coverImage),
  );
  const cover = images[index];
  const frame =
    "relative block h-[clamp(17rem,27vw,23rem)] w-full overflow-hidden rounded-card";
  const label =
    images.length > 1 ? `View Gallery (${images.length})` : "View Poster";

  return (
    <article className={cn("flex flex-col", className)}>
      {cover ? (
        <PhotoCarousel
          images={images}
          start={index}
          title={event.title}
          contain={event.coverFit === "contain"}
          className={cn(frame, event.coverFit === "contain" && "bg-[#010b26]")}
        />
      ) : (
        <div
          aria-hidden="true"
          className={cn(
            frame,
            "spot flex items-end border bg-surface bg-[radial-gradient(70%_90%_at_85%_10%,rgb(52_211_153/0.17),transparent)] p-7 md:p-9",
          )}
        >
          <span className="max-w-[14ch] text-[clamp(1.875rem,3.4vw,3rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-foreground/90">
            {event.subtitle ?? event.title}
          </span>
        </div>
      )}
      <div className="mt-5 flex grow flex-col items-start">
        <h3 className="subtitle">{event.title}</h3>
        {cover && event.subtitle && (
          <p className="mt-1 text-lg text-foreground/85">{event.subtitle}</p>
        )}
        <p className="mt-2 text-[0.9375rem]">
          {event.role}
          <span className="block text-muted-foreground">
            {[event.organization, event.date].filter(Boolean).join(" · ")}
          </span>
        </p>
        <p className="mt-3 max-w-[60ch] leading-relaxed text-muted-foreground">
          {event.description}
        </p>
        {cover && (
          <ZoomButton
            images={images}
            index={index}
            title={event.title}
            className="link mt-2 inline-flex min-h-11 items-center gap-2 text-[0.9375rem]"
          >
            <Images className="size-4" aria-hidden="true" />
            {label}
            <span className="sr-only"> for {event.title}</span>
          </ZoomButton>
        )}
      </div>
    </article>
  );
}
