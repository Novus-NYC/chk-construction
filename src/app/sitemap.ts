import type { MetadataRoute } from "next"
import { navLinks, site } from "@/lib/site"

// Served at /sitemap.xml so search engines can find every page.
export default function sitemap(): MetadataRoute.Sitemap {
  return navLinks.map((link) => ({
    url: new URL(link.href, site.url).toString(),
  }))
}
