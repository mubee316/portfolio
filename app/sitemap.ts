import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${siteUrl}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/notes/cleaning-up-six-production-sites`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
  ];
}
