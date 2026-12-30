import type { BrandIconName } from "./brand-icons";

export type SocialLink = {
  id: "github" | "linkedin" | "medium" | "devto";
  label: string;
  /** Call to action used in the closing section. */
  action: string;
  href: string;
};

export const socialLinks: (SocialLink & { id: BrandIconName })[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    action: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/tharushawickramaarachchi/",
  },
  {
    id: "github",
    label: "GitHub",
    action: "Explore GitHub",
    href: "https://github.com/tharushawicky",
  },
  {
    id: "medium",
    label: "Medium",
    action: "Read on Medium",
    href: "https://medium.com/@tharushawickramaarachchi2003",
  },
  {
    id: "devto",
    label: "DEV",
    action: "Follow on DEV",
    href: "https://dev.to/tharusha_wickramaarachchi",
  },
];

export const social = Object.fromEntries(
  socialLinks.map((link) => [link.id, link.href]),
) as Record<SocialLink["id"], string>;
