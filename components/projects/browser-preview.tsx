import Image from "next/image";
import { Expand } from "lucide-react";
import type { PortfolioImage } from "@/data/images";
import { PointerDepth } from "@/components/shared/pointer-depth";
import { ZoomButton } from "@/components/shared/zoom-button";

/** A real screenshot, uncropped, in a minimal window that tilts slightly. */
export function BrowserPreview({
  image,
  title,
}: {
  image: PortfolioImage;
  title: string;
}) {
  return (
    <PointerDepth
      x="--tx"
      y="--ty"
      className="glow mx-auto w-full max-w-[32rem]"
    >
      <div data-reveal="image">
        <ZoomButton
          images={[image]}
          title={title}
          label={"Enlarge screenshot: " + image.alt}
          className="block w-full"
        >
          <span className="tilt block overflow-hidden rounded-card border border-border-strong bg-raised shadow-float">
            <span className="flex h-9 items-center gap-1.5 px-4">
              {[0, 1, 2].map((dot) => (
                <span key={dot} className="size-2 rounded-full bg-white/20" />
              ))}
              <span className="ml-3 text-[0.8125rem] text-muted-foreground">
                {title}
              </span>
              <Expand
                aria-hidden="true"
                className="ml-auto size-3.5 text-muted-foreground transition-colors group-hover/zoom:text-primary"
              />
            </span>
            <Image
              src={image.src}
              alt=""
              width={image.width}
              height={image.height}
              quality={90}
              sizes="(min-width: 640px) 512px, 92vw"
              className="h-auto w-full"
            />
          </span>
        </ZoomButton>
      </div>
    </PointerDepth>
  );
}
