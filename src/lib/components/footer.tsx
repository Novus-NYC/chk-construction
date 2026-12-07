import Link from "next/link"
import Logo from "@/lib/components/logo"
import NewsletterForm from "@/lib/components/newsletter-form"
import { navLinks, novusCredit, site } from "@/lib/site"

const headingClass = "mb-5 font-display text-xs font-bold uppercase tracking-label text-steel-300"
const linkClass = "text-steel-100 transition-colors hover:text-amber hover:underline"

// Site footer: brand block, page links, contact details, newsletter and credits.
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
            <p className="mt-5 inline-block rounded-full border-[1.5px] border-amber px-3 py-2 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-amber sm:px-4 sm:tracking-[0.16em]">
              Serving {site.serviceArea.short} since {site.foundedYear}
            </p>
          </div>

          {/* Page links */}
          <nav aria-labelledby="footer-explore">
            <h2 id="footer-explore" className={headingClass}>
              Explore
            </h2>
            <ul className="grid gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className={headingClass}>Contact</h2>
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
              <li className="mt-1 flex gap-5">
                {site.social.map((social) => (
                  <a key={social.href} href={social.href} target="_blank" rel="noreferrer" className={`${linkClass} inline-block py-1.5`}>
                    {social.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ))}
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h2 className={headingClass}>Newsletter</h2>
            <p className="mb-4 text-[15px] leading-normal text-steel-100">
              Building tips, NYC compliance updates and recent jobs from the CHK crew.
            </p>
            <NewsletterForm />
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
