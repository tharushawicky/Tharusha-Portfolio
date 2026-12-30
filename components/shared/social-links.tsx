import { socialLinks } from "@/data/social-links";
import { cn } from "@/lib/utils";
import { BrandIcon } from "./brand-icon";

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex", className)}>
      {socialLinks.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="grid size-11 place-items-center rounded-control text-muted-foreground transition-colors hover:text-primary"
          >
            <BrandIcon name={link.id} className="size-5" />
            <span className="sr-only">{link.label}, opens in a new tab</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
