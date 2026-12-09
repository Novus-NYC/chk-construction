import type { Metadata } from "next"
import ButtonLink from "@/lib/components/button-link"
import CtaBand from "@/lib/components/cta-band"
import FramedImage from "@/lib/components/framed-image"
import PageHero from "@/lib/components/page-hero"
import Reveal from "@/lib/components/reveal"
import RoofMark from "@/lib/components/roof-mark"
import SectionHeading, { Eyebrow } from "@/lib/components/section-heading"
import ServiceDrawing from "@/lib/components/service-drawing"
import SectorSkyline from "@/lib/components/services/sector-skyline"
import ViolationsCallout, { showViolationsCallout } from "@/lib/components/violations-callout"
import { projectPhotos, services } from "@/lib/content"
import { pageMetadata } from "@/lib/metadata"
import { site } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Facade restoration, roofing and waterproofing, concrete work and interior remodeling for residential and commercial buildings in NY, NJ and CT.",
  path: "/services",
})

// Action-specific labels for each service's estimate button.
const estimateLabels: Record<(typeof services)[number]["id"], string> = {
  facade: "Get a facade estimate",
  roofing: "Get a roofing estimate",
  concrete: "Get a concrete estimate",
  interior: "Get an interior estimate",
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        page="Services"
        sheet="2"
        title="Four trades. One crew."
        lead={`Facade restoration, roofing and waterproofing, concrete work and interior remodeling for residential and commercial buildings across ${site.serviceArea.long}.`}
      />

      {/* Jump links to each service */}
      <nav aria-label="Services on this page" className="border-b border-steel-200 bg-paper">
        <ul className="container flex gap-3 overflow-x-auto py-4">
          {services.map((service, index) => (
            <li key={service.id} className="shrink-0">
              <a
                href={`#${service.id}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-sm border-[1.5px] border-charcoal px-4 font-display text-xs font-bold uppercase tracking-[0.08em] transition-colors hover:bg-charcoal hover:text-white"
              >
                <span className="text-orange-deep">{index + 1}</span>
                {service.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {services.map((service, index) => {
        const flip = index % 2 === 1
        return (
          <section
            key={service.id}
            id={service.id}
            aria-labelledby={`${service.id}-title`}
            className={`py-20 md:py-28 ${flip ? "bg-white" : "bg-paper"}`}
          >
            <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <Reveal className={flip ? "lg:order-2" : ""}>
                <FramedImage aspect="aspect-square" frame={flip ? "left" : "right"}>
                  <ServiceDrawing service={service.id} className="h-full" />
                </FramedImage>
              </Reveal>

              <div>
                <Eyebrow className="mb-4">Service {index + 1}</Eyebrow>
                <h2 id={`${service.id}-title`} className="font-display text-h2 font-extrabold uppercase">
                  {service.title}
                </h2>
                <p className="mt-3 font-display font-semibold text-orange-deep">{service.tagline}</p>
                <p className="mt-5 max-w-[560px] text-lg leading-relaxed text-steel-600">{service.intro}</p>

                <h3 className="mt-9 border-b-[1.5px] border-charcoal pb-2 font-display text-xs font-bold uppercase tracking-label">
                  Typical work
                </h3>
                <ul>
                  {service.typicalWork.map((item) => (
                    <li key={item} className="flex items-center gap-3 border-b border-steel-200 py-3">
                      <RoofMark className="h-2.5 w-4" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <ButtonLink href={`${site.estimateHref}?service=${service.id}`}>
                    {estimateLabels[service.id]} →
                  </ButtonLink>
                  {/* Proof next to the claim: link to this trade's job photos, if there are any. */}
                  {projectPhotos.some((photo) => photo.category === service.id) && (
                    <ButtonLink href={`/projects?trade=${service.id}`} variant="text">
                      See {service.id} photos →
                    </ButtonLink>
                  )}
                </div>
              </div>
            </div>
          </section>
        )
      })}

      {/* Compliance work (hidden until CHK confirms, see drafts.ts) */}
      {showViolationsCallout && (
        <section aria-label="Violations and facade inspections" className="bg-white pb-20 md:pb-28">
          <div className="container">
            <Reveal>
              <ViolationsCallout />
            </Reveal>
          </div>
        </section>
      )}

      {/* Who we build for */}
      <section className="bg-grid-light border-t border-steel-200 py-20 md:py-28">
        <div className="container">
          <SectionHeading
            eyebrow="Who we build for"
            title={
              <>
                From one-family homes
                <br className="hidden md:block" /> to the whole block.
              </>
            }
            aside={
              <p className="max-w-[380px] text-[17px] leading-relaxed text-steel-600">
                Residential and commercial work across {site.serviceArea.long}.
              </p>
            }
            className="mb-10 md:mb-14"
          />
          <SectorSkyline />
        </div>
      </section>

      <CtaBand />
    </>
  )
}
