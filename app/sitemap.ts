import type { MetadataRoute } from "next";
import { portfolioData } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl }, ...portfolioData.en.projects.map(({ id }) => ({ url: `${siteUrl}/projects/${id}` }))];
}
