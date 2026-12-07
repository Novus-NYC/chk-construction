import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Facade restoration, roofing and waterproofing, concrete work and interior remodeling for residential and commercial buildings in NY, NJ and CT.",
}

// Temporary placeholder. Full page is built in a later milestone.
export default function ServicesPage() {
  return (
    <section className="container py-24">
      <h1 className="font-display text-h2 font-extrabold uppercase">Services</h1>
    </section>
  )
}
