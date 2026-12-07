import type { Metadata } from "next"
import { Archivo, Montserrat } from "next/font/google"
import "./globals.css"
import Navbar from "@/lib/components/navbar"
import Footer from "@/lib/components/footer"
import { defaultTitle } from "@/lib/metadata"
import { site } from "@/lib/site"

// Display face: bold, uppercase headlines and labels.
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
})

// Body face: readable paragraphs, forms and lists.
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap",
})

export const metadata: Metadata = {
  // Turns relative paths (canonical URLs, preview image) into full URLs.
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: `%s | ${site.name}`,
  },
  description: `Facade restoration, roofing and waterproofing, concrete work and interior remodeling across ${site.serviceArea.long} since ${site.foundedYear}.`,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // suppressHydrationWarning: the inline script below adds the "js" class before React loads.
    <html lang="en" className={`${montserrat.variable} ${archivo.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        {/* Marks that JavaScript is running so scroll reveals may start hidden. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-amber focus:px-4 focus:py-3 focus:font-display focus:font-bold focus:text-charcoal"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
