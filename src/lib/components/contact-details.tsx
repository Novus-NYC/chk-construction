import { site } from "@/lib/site"

type ContactDetailsProps = {
  tone?: "light" | "dark"
}

// Call / Email / Office / Hours list used on the homepage and Contact page.
export default function ContactDetails({ tone = "light" }: ContactDetailsProps) {
  const { address } = site
  const termClass = `pt-1 font-display text-xs font-bold uppercase tracking-label ${
    tone === "dark" ? "text-steel-300" : "text-steel-600"
  }`
  const linkClass = `font-semibold underline-offset-4 transition-colors hover:underline ${
    tone === "dark" ? "hover:text-amber" : "hover:text-orange-deep"
  }`

  return (
    <dl className="grid grid-cols-[88px_minmax(0,1fr)] gap-x-4 gap-y-4 text-[17px] sm:grid-cols-[100px_minmax(0,1fr)]">
      <dt className={termClass}>Call</dt>
      <dd>
        <a href={site.phone.href} className={linkClass}>
          {site.phone.display}
        </a>
      </dd>

      <dt className={termClass}>Email</dt>
      <dd className="break-words">
        <a href={`mailto:${site.email}`} className={linkClass}>
          {site.email}
        </a>
      </dd>

      <dt className={termClass}>Office</dt>
      <dd>
        <address className="not-italic leading-normal">
          {address.street}
          <br />
          {address.city}, {address.region} {address.postalCode}
        </address>
      </dd>

      <dt className={termClass}>Hours</dt>
      <dd>{site.hours.full}</dd>
    </dl>
  )
}
