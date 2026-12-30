import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

// Only the home page lives on this domain; every other path redirects to the main website.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: new URL("/", siteConfig.url).toString(), changeFrequency: "weekly", priority: 1 }];
}
