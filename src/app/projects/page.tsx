import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Facade, roofing and interior work by CHK Construction crews on buildings across the Tri-State area.",
}

// Temporary placeholder. Full page is built in a later milestone.
export default function ProjectsPage() {
  return (
    <section className="container py-24">
      <h1 className="font-display text-h2 font-extrabold uppercase">Projects</h1>
    </section>
  )
}
