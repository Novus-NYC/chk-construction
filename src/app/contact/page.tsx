import type { Metadata } from "next"
import ContactDetails from "@/lib/components/contact-details"
import EstimateForm from "@/lib/components/estimate-form"
import PageHero from "@/lib/components/page-hero"
import Reveal from "@/lib/components/reveal"
import SectionHeading, { Eyebrow } from "@/lib/components/section-heading"
import { services } from "@/lib/content"
import { pageMetadata } from "@/lib/metadata"
import { site } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: `Request an estimate from ${site.name} Call ${site.phone.display} or visit ${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}.`,
  path: "/contact",
})

const nextSteps = [
  { title: "We call you back", body: "We listen to what's going on and ask a few questions about the building." },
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
        <div className="container grid items-start gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-12">
          <EstimateForm variant="full" defaultService={preselected} />

          <aside aria-labelledby="reach-us" className="grid gap-6">
            <div className="bg-charcoal px-6 py-8 text-white sm:px-9 sm:py-10">
              <Eyebrow tone="dark" className="mb-6">
                <span id="reach-us">Reach us directly</span>
              </Eyebrow>
              <ContactDetails tone="dark" />
              <div className="mt-6 flex gap-6 border-t border-steel-700 pt-5">
                {site.social.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold underline underline-offset-4 transition-colors hover:text-amber"
                  >
                    {social.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="relative aspect-[4/3] bg-steel-200">
              <iframe
                title={`Map showing ${site.name} at ${site.address.street}, ${site.address.city}`}
                src={site.mapsEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
            <a
              href={site.mapsHref}
              target="_blank"
              rel="noreferrer"
              className="-my-1 justify-self-start py-2 font-display text-sm font-bold uppercase tracking-[0.06em] underline decoration-orange decoration-2 underline-offset-[6px] transition-colors hover:text-orange-deep"
            >
              Open in Google Maps →<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </aside>
        </div>
      </section>

      {/* What happens next */}
      <section className="bg-white py-20 md:py-28">
        <div className="container">
          <SectionHeading eyebrow="What happens next" title="From your message to a plan." className="mb-12" />
          <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
            {nextSteps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 100} className="border-t-2 border-orange pt-5">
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
