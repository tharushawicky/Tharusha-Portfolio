import type { MetadataRoute } from "next";
import { featuredProjects } from "@/data/projects";
import { siteUrl } from "@/lib/site";

/** Empty until a domain is configured, since sitemaps need absolute URLs. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  return [
    { url: siteUrl },
    ...featuredProjects.map((p) => ({ url: siteUrl + "/projects/" + p.id })),
  ];
}
