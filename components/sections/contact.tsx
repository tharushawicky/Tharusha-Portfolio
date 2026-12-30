import { ArrowUp, Download, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social-links";
import { cvHref } from "@/lib/assets";
import { BrandIcon } from "@/components/shared/brand-icon";
import { Magnetic } from "@/components/shared/magnetic";
import { Monogram } from "@/components/shared/monogram";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <footer
      id="contact"
      tabIndex={-1}
      data-scene="closing"
      className="relative mt-[var(--section-gap)] outline-none"
    >
      <div className="wrap pt-12 pb-[clamp(13rem,34svh,21rem)]">
        <h2
          className="max-w-[16ch] text-[clamp(2rem,4.4vw,3.75rem)] leading-[1.04] font-semibold tracking-[-0.04em]"
          data-reveal
        >
          Let’s build something meaningful.
        </h2>
        {profile.availabilityDetail && (
          <p className="mt-5 max-w-[52ch] text-[length:var(--text-lead)] leading-relaxed text-foreground/80">
            {profile.availabilityDetail}
          </p>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          {profile.email && (
            <Magnetic>
              <Button asChild>
                <a href={"mailto:" + profile.email}>
                  <Mail aria-hidden="true" /> Email me
                </a>
              </Button>
            </Magnetic>
          )}
          {socialLinks.map((link, i) => (
            <Magnetic key={link.id}>
              <Button
                asChild
                variant={i === 0 && !profile.email ? "default" : "outline"}
              >
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  <BrandIcon name={link.id} /> {link.action}
                  <span className="sr-only">, opens in a new tab</span>
                </a>
              </Button>
            </Magnetic>
          ))}
          {cvHref && (
            <Button asChild variant="outline">
              <a href={cvHref} download>
                <Download aria-hidden="true" /> Download CV
              </a>
            </Button>
          )}
        </div>
      </div>
      <div className="border-t bg-background/85">
        <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-1 py-4 text-[0.9375rem] text-muted-foreground">
          <Monogram className="w-8 text-primary" />
          <span className="mr-auto">{profile.name}</span>
          <a
            href="#main"
            className="group inline-flex min-h-11 items-center gap-2 transition-colors hover:text-foreground"
          >
            Back to top
            <ArrowUp
              className="size-4 transition-transform duration-300 group-hover:-translate-y-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
