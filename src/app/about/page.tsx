import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About",
  description:
    "CHK Construction Corp. has handled facade, roofing, concrete and interior work across New York, New Jersey and Connecticut since 1999.",
}

// Temporary placeholder. Full page is built in a later milestone.
export default function AboutPage() {
  return (
    <section className="container py-24">
      <h1 className="font-display text-h2 font-extrabold uppercase">About</h1>
    </section>
  )
}
