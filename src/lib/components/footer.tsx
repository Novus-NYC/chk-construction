import Link from "next/link"
import Logo from "@/lib/components/logo"
import ButtonLink from "@/lib/components/button-link"
import { Placeholder } from "@/lib/components/placeholder"
import SocialLinks from "@/lib/components/social-links"
import { clientFacts, showDrafts } from "@/lib/drafts"
import { navLinks, novusCredit, site } from "@/lib/site"

const headingClass = "mb-5 font-display text-xs font-bold uppercase tracking-label text-steel-300"
const linkClass = "text-steel-100 transition-colors hover:text-amber hover:underline"

// Column titles are <p>, not headings: they're small labels, and headings here
// would break the page's heading order for screen readers.
// Site footer: brand block, page links, contact details, an estimate prompt and credits.
export default function Footer() {
  const { address } = site

  return (
    <footer className="bg-charcoal-900 text-white">
      <div aria-hidden="true" className="h-1 bg-gradient-to-r from-orange to-amber" />

      <div className="container pb-8 pt-16 md:pt-[72px]">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_auto_minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-14">
          {/* Brand */}
          <div>
            <Link href="/" aria-label={`${site.name}, home`} className="inline-block">
              <Logo className="h-20 w-auto md:h-24" />
            </Link>
            <p className="mt-5 text-lg italic text-steel-100">{site.tagline}</p>
            <p className="mt-5 inline-block rounded-full border-[1.5px] border-amber px-3 py-2 font-display text-xs font-bold uppercase tracking-[0.12em] text-amber sm:px-4 sm:tracking-[0.16em]">
              Serving {site.serviceArea.short} since {site.foundedYear}
            </p>
          </div>

          {/* Page links */}
          <nav aria-labelledby="footer-explore">
            <p id="footer-explore" className={headingClass}>
              Explore
            </p>
            <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={`${linkClass} inline-block py-1.5`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <p className={headingClass}>Contact</p>
            <ul className="grid gap-3 leading-snug text-steel-100">
              <li>
                <a href={site.phone.href} className={linkClass}>
                  {site.phone.display}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className={linkClass}>
                  {site.email}
                </a>
              </li>
              <li>
                <address className="not-italic">
                  {address.street}
                  <br />
                  {address.city}, {address.region} {address.postalCode}
                </address>
              </li>
              <li>{site.hours.full}</li>
              <li className="mt-2">
                <SocialLinks labeled />
              </li>
            </ul>
          </div>

          {/* Start a job */}
          <div>
            <p className={headingClass}>Start a job</p>
            <p className="mb-6 text-[15px] leading-normal text-steel-100">
              Tell us about the building and we&apos;ll set up a site visit and an estimate.
            </p>
            <ButtonLink href={site.estimateHref}>Get an estimate</ButtonLink>
            {/* License line: real number, a draft placeholder, or hidden (see drafts.ts). */}
            {(clientFacts.licenseNumber || showDrafts) && (
              <p className="mt-8 border-t border-steel-700 pt-5 text-[15px] leading-normal text-steel-100">
                <span className="block font-display text-xs font-bold uppercase tracking-label text-amber">Licensed &amp; insured</span>
                NYC DOB license #{clientFacts.licenseNumber ?? <Placeholder>number</Placeholder>}
              </p>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-steel-700 pt-6 text-sm text-steel-300 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} All rights reserved.
          </p>
          <a href={novusCredit.href} target="_blank" rel="noreferrer" className="-my-1.5 self-start py-1.5 transition-colors hover:text-amber hover:underline">
            {novusCredit.label}
          </a>
        </div>
      </div>
    </footer>
  )
}
