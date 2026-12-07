import type { Metadata } from "next"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact",
  description: `Request an estimate from ${site.name} Call ${site.phone.display} or visit ${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}.`,
}

// Temporary placeholder. Full page is built in a later milestone.
export default function ContactPage() {
  return (
    <section className="container py-24">
      <h1 className="font-display text-h2 font-extrabold uppercase">Contact</h1>
    </section>
  )
}
