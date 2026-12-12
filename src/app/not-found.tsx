import type { Metadata } from "next"
import Link from "next/link"
import ButtonLink from "@/lib/components/button-link"
import { navLinks, site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Page not found",
}

// Shown for any URL that doesn't match a page.
export default function NotFound() {
  return (
    <section className="bg-grid-dark text-white">
      <div className="container py-20 md:py-28">
        <p className="font-display text-xs font-bold uppercase tracking-label text-amber">Error 404</p>
        <h1 className="mt-4 max-w-[680px] font-display text-hero font-extrabold uppercase">Nothing built here.</h1>
        <p className="mt-6 max-w-[520px] text-lg leading-relaxed text-steel-100">
          This page doesn&apos;t exist or has moved. Try one of these instead, or call us at{" "}
          <a href={site.phone.href} className="whitespace-nowrap font-semibold text-white underline underline-offset-4 hover:text-amber">
            {site.phone.display}
          </a>
          .
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href={site.estimateHref} variant="outlineLight">
            Get an estimate
          </ButtonLink>
        </div>
        <nav aria-label="Site pages" className="mt-12 border-t border-steel-700 pt-6">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 font-display text-sm font-bold uppercase tracking-[0.06em]">
            {navLinks.slice(1).map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-block py-2 transition-colors hover:text-amber">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
