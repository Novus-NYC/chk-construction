import { site } from "@/lib/site"

// Temporary placeholder. Homepage sections are built in a later milestone.
export default function HomePage() {
  return (
    <section className="container py-24">
      <h1 className="font-display text-hero font-extrabold uppercase">{site.name}</h1>
    </section>
  )
}
