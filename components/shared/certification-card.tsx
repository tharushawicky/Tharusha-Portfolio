import type { CSSProperties } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import type { Certification } from "@/data/certifications";
import { available } from "@/lib/assets";
import { BrandIcon } from "./brand-icon";
import { ExternalLink } from "./external-link";
import { ZoomButton } from "./zoom-button";

/** A quiet tint of each issuer's own colour. */
const tints: Record<string, string> = {
  Microsoft: "#6cb8f0",
  GitHub: "#d3dae0",
  Cisco: "#5fd0e8",
  AWS: "#ffb155",
};

export function CertificationCard({ item }: { item: Certification }) {
  const scan = item.certificateImage;
  const [certificate] = scan
    ? available([{ src: scan, alt: item.title + " certificate" }])
    : [];
  return (
    <li
      className="spot flex items-start gap-3.5 rounded-card border bg-surface p-4"
      style={
        {
          "--accent": tints[item.issuer] ?? "var(--color-primary)",
        } as CSSProperties
      }
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-control border bg-card text-[var(--accent)]">
        {item.badgeImage ? (
          <Image src={item.badgeImage} alt="" width={28} height={28} />
        ) : (
          <BrandIcon name={item.icon} className="size-5" />
        )}
      </span>
      <div className="min-w-0">
        <h3 className="text-[0.9375rem] leading-snug font-medium">
          {item.title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {[item.issuer, item.code].filter(Boolean).join(" · ")}
        </p>
        {(certificate || item.verificationUrl) && (
          <div className="flex flex-wrap gap-x-4 text-sm">
            {certificate && (
              <ZoomButton
                images={[certificate]}
                title={item.title}
                className="link inline-flex min-h-9 items-center gap-1.5"
              >
                View certificate
                <span className="sr-only"> for {item.title}</span>
                <Expand className="size-3.5" aria-hidden="true" />
              </ZoomButton>
            )}
            {item.verificationUrl && (
              <ExternalLink
                href={item.verificationUrl}
                context={"for " + item.title}
              >
                Verify credential
              </ExternalLink>
            )}
          </div>
        )}
      </div>
    </li>
  );
}
