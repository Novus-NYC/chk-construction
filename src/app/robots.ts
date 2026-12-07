import type { MetadataRoute } from "next"
import { site } from "@/lib/site"

// Served at /robots.txt and points crawlers to the sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  }
}
