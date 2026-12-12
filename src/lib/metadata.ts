import type { Metadata } from "next"
import { site } from "@/lib/site"

// Homepage title, also the fallback for pages without their own title.
export const defaultTitle = `${site.name} | Facade, Roofing, Concrete and Interior Contractors`

// 1200×630 image shown when a page is shared on social media or in messages.
const previewImage = {
  url: "/images/og-image.jpg",
  width: 1200,
  height: 630,
  alt: `${site.name} logo beside a crew restoring a seven-story brick facade`,
}

type PageMetadataInput = {
  // Short page name, e.g. "About". Leave out for the homepage.
  title?: string
  description: string
  // Route path, e.g. "/about".
  path: string
}

// Title, description, canonical URL and social preview tags for one page.
export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : defaultTitle

  return {
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      locale: "en_US",
      type: "website",
      images: [previewImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [previewImage],
    },
  }
}
