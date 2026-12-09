import { site } from "@/lib/site"

// Non-breaking spaces so "8:00 PM" and "Suite #5" never split across lines.
function keepTogether(text: string) {
  return text.replace(/ (AM|PM|#)/g, " $1")
}

const termClass = "font-display text-xs font-bold uppercase tracking-label text-steel-300"
const linkClass = "font-semibold underline decoration-steel-500 underline-offset-4 transition-colors hover:text-amber hover:decoration-amber"

// Call / Email / Office / Hours as one row on a charcoal strip (Contact page, above the form).
// Stacks to two columns on tablets and one on phones.
export default function ContactDetails() {
  const { address } = site

  return (
    <dl className="mb-8 grid gap-x-8 gap-y-4 bg-charcoal px-6 py-6 sm:gap-y-6 sm:py-7 lg:mb-10 text-[17px] text-white sm:grid-cols-2 sm:px-10 lg:grid-cols-[auto_auto_auto_auto] lg:justify-between">
      <div>
        <dt className={termClass}>Call</dt>
        <dd className="mt-1.5">
          <a href={site.phone.href} className={`${linkClass} whitespace-nowrap`}>
            {site.phone.display}
          </a>
        </dd>
      </div>

      <div className="min-w-0">
        <dt className={termClass}>Email</dt>
        <dd className="mt-1.5 break-words">
          <a href={`mailto:${site.email}`} className={linkClass}>
            {site.email}
          </a>
        </dd>
      </div>

      <div>
        <dt className={termClass}>Office</dt>
        <dd className="mt-1.5">
          {/* Tapping the address opens CHK's Google Maps listing. */}
          <address className="not-italic leading-normal">
            <a href={site.mapsHref} target="_blank" rel="noreferrer" className={linkClass}>
              {keepTogether(address.street)}, {address.city}
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
          </address>
        </dd>
      </div>

      <div>
        <dt className={termClass}>Hours</dt>
        <dd className="mt-1.5">{keepTogether(site.hours.full)}</dd>
      </div>
    </dl>
  )
}
