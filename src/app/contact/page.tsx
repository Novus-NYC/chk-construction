import type { Metadata } from "next"
import ContactDetails from "@/lib/components/contact-details"
import EstimateForm from "@/lib/components/estimate-form"
import PageHero from "@/lib/components/page-hero"
import { Placeholder } from "@/lib/components/placeholder"
import Reveal from "@/lib/components/reveal"
import SectionHeading from "@/lib/components/section-heading"
import { services } from "@/lib/content"
import { clientFacts, showDrafts } from "@/lib/drafts"
import { pageMetadata } from "@/lib/metadata"
import { site } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: `Request an estimate from ${site.name} Call ${site.phone.display} or visit ${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}.`,
  path: "/contact",
})

const nextSteps = [
  {
    title: "We call you back",
    // Callback time from drafts.ts; without it the step makes no time promise.
    body: (
      <>
        {clientFacts.callbackTime ? `Within ${clientFacts.callbackTime}. ` : showDrafts && (
          <>
            Within <Placeholder>1 business day</Placeholder>.{" "}
          </>
        )}
        We listen to what&apos;s going on and ask a few questions about the building.
      </>
    ),
  },
  { title: "We visit the site", body: "We look at the work in person, so the plan fits the real conditions." },
  { title: "You get an estimate", body: "A clear scope, price and schedule. Then we build." },
]

type ContactPageProps = {
  // e.g. /contact?service=roofing from a Services page button.
  searchParams: Promise<{ service?: string }>
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { service } = await searchParams
  const preselected = services.find((item) => item.id === service)?.title

  return (
    <>
      <PageHero
        page="Contact"
        sheet="5"
        title="Tell us about the building."
        lead="Send the address and what's going on. We'll call you back to set up a site visit and an estimate."
      />

      <section aria-labelledby="request-estimate" className="bg-grid-light py-16 md:py-24">
        <h2 id="request-estimate" className="sr-only">
          Request an estimate
        </h2>
        <div className="container">
          {/* Direct details first, in one short row, for people who would rather call. */}
          <ContactDetails />
          <EstimateForm defaultService={preselected} />
        </div>
      </section>

      {/* What happens next */}
      <section className="bg-white py-20 md:py-28">
        <div className="container">
          <SectionHeading eyebrow="What happens next" title="From your message to a plan." className="mb-12" />
          <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
            {nextSteps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 60} className="border-t-2 border-orange pt-5">
                  <span className="font-display text-sm font-extrabold text-orange-deep">{index + 1}</span>
                  <h3 className="mt-2 font-display text-xl font-extrabold uppercase">{step.title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-steel-600">{step.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
