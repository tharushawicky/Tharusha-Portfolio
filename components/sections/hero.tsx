import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import { portrait, profile } from "@/data/profile";
import { available, cvHref } from "@/lib/assets";
import { Magnetic } from "@/components/shared/magnetic";
import { PointerDepth } from "@/components/shared/pointer-depth";
import { SocialLinks } from "@/components/shared/social-links";
import { Button } from "@/components/ui/button";

const at = (ms: number) => ({ "--at": ms + "ms" }) as CSSProperties;

export function Hero() {
  const [photo] = available([portrait]);
  return (
    <section
      id="home"
      tabIndex={-1}
      data-scene="terrain"
      className="relative overflow-clip outline-none"
    >
      <PointerDepth
        x="--px"
        y="--py"
        className="wrap grid pt-24 lg:min-h-[min(100svh,46.5rem)] lg:grid-cols-[auto_1fr] lg:items-center lg:pt-20 lg:pb-8"
      >
        <div className="relative z-10">
          <p className="lift text-[0.9375rem] leading-relaxed" style={at(100)}>
            <span className="font-medium text-primary">{profile.role}</span>
            <br />
            <span className="text-muted-foreground">{profile.university}</span>
          </p>
          <h1 className="mt-4 md:mt-5" aria-label={profile.name}>
            <span aria-hidden="true" className="unmask block" style={at(200)}>
              <span className="hero-name">{profile.firstName}</span>
            </span>
            <span aria-hidden="true" className="unmask block" style={at(320)}>
              <span className="hero-name">{profile.lastName}</span>
            </span>
          </h1>
          <div className="lift mt-5 md:mt-7" style={at(100)}>
            <p className="max-w-[30ch] text-[clamp(1.1875rem,1.6vw,1.5rem)] leading-[1.28] font-medium tracking-[-0.02em] text-balance">
              {profile.headline}
            </p>
            <p className="mt-3 max-w-[50ch] text-[length:var(--text-lead)] leading-relaxed text-foreground/75">
              {profile.intro}
            </p>
          </div>
          <div
            className="fade-up mt-7 flex flex-wrap items-center gap-3 md:mt-8"
            style={at(750)}
          >
            <Magnetic>
              <Button asChild>
                <a href="#projects">
                  Explore My Work
                  <ArrowDown
                    className="group-hover/button:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild variant="outline">
                <a href="#contact">Let’s Connect</a>
              </Button>
            </Magnetic>
            {cvHref && (
              <Button asChild variant="outline">
                <a href={cvHref} download>
                  Download CV <Download aria-hidden="true" />
                </a>
              </Button>
            )}
            <SocialLinks className="max-sm:-ml-3 max-sm:w-full" />
          </div>
        </div>

        {photo && (
          <div className="relative flex items-center justify-center max-lg:mx-auto max-lg:mt-4 max-lg:w-full max-lg:max-w-xs">
            <div
              aria-hidden="true"
              className="portrait-light absolute inset-0"
            />
            <div
              className="appear relative w-full max-w-[34rem] lg:w-[min(80%,54svh,26rem)] lg:max-w-none lg:shrink-0"
              style={at(450)}
            >
              <div className="portrait-figure">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 1024px) 30rem, 20rem"
                  loading="eager"
                  fetchPriority="high"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        )}
      </PointerDepth>
    </section>
  );
}
