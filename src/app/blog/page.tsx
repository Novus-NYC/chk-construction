import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes from CHK Construction on building upkeep, roofing, facades and NYC compliance.",
}

// Temporary placeholder. Full page is built in a later milestone.
export default function BlogPage() {
  return (
    <section className="container py-24">
      <h1 className="font-display text-h2 font-extrabold uppercase">Blog</h1>
    </section>
  )
}
