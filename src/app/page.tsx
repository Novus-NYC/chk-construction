import Link from "next/link"
import ButtonLink from "@/lib/components/button-link"
import ContactDetails from "@/lib/components/contact-details"
import EstimateForm from "@/lib/components/estimate-form"
import FramedImage from "@/lib/components/framed-image"
import MapEmbed from "@/lib/components/map-embed"
import ElevationHero from "@/lib/components/home/elevation-hero"
import ProjectLog from "@/lib/components/home/project-log"
import Reviews from "@/lib/components/home/reviews"
import ProcessSteps from "@/lib/components/process-steps"
import Reveal from "@/lib/components/reveal"
import SectionHeading, { Eyebrow } from "@/lib/components/section-heading"
import ServiceDrawing from "@/lib/components/service-drawing"
import ViolationsCallout from "@/lib/components/violations-callout"
import { services } from "@/lib/content"
import { pageMetadata } from "@/lib/metadata"
import { site } from "@/lib/site"

// No title here, so the layout default title is used.
export const metadata = pageMetadata({
  description: `Facade restoration, roofing and waterproofing, concrete work and interior remodeling across ${site.serviceArea.long} since ${site.foundedYear}.`,
  path: "/",
})

// The angled bottom edge on service card drawings, like a roof pitch (tall cards only).
const angledCrop = "sm:[clip-path:polygon(0_0,100%_0,100%_86%,0_100%)]"

export default function HomePage() {
  return (
    <>
      <ElevationHero />

      {/* What we do */}
      <section id="services" className="bg-paper py-20 md:py-28">
        <div className="container">
          <SectionHeading
            eyebrow="What we do"
            title={
              <>
                Four trades. One crew
                <br className="hidden md:block" /> that answers for all of them.
              </>
            }
            className="mb-10 md:mb-14"
          />

          {/* Phones: compact rows (small drawing beside the text). Larger screens: tall cards. */}
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {services.map((service, index) => (
              <li key={service.id}>
                <Reveal delay={index * 60} className="h-full">
                  <Link
                    href={`/services#${service.id}`}
                    className="group flex h-full items-stretch bg-white transition-shadow hover:shadow-[0_0_0_2px_#F28A22] sm:flex-col"
                  >
                    <div className={`relative aspect-square w-[104px] shrink-0 sm:w-auto ${angledCrop}`}>
                      <ServiceDrawing
                        service={service.id}
                        className="h-full transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-center gap-1 px-4 py-3 sm:justify-start sm:gap-2.5 sm:px-6 sm:pb-7 sm:pt-2">
                      <span className="hidden font-display text-sm font-extrabold text-orange-deep sm:block">{index + 1}</span>
                      <h3 className="font-display text-[17px] font-extrabold uppercase leading-tight transition-colors group-hover:text-orange-deep sm:text-[22px]">
                        {service.title}
                      </h3>
                      <p className="text-[15px] leading-snug text-steel-600 sm:text-base sm:leading-relaxed">{service.summary}</p>
                      <span className="mt-auto hidden items-center gap-2 pt-2 font-display text-[13px] font-bold uppercase tracking-[0.06em] underline decoration-orange decoration-2 underline-offset-[6px] sm:inline-flex">
                        Explore {service.title.toLowerCase()}
                        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
                          →
                        </span>
                      </span>
                    </div>
                    <span aria-hidden="true" className="self-center pr-4 text-xl text-orange sm:hidden">
                      →
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>

          <ButtonLink href="/services" variant="text" className="mt-6">
            All services →
          </ButtonLink>

          <Reveal>
            <ViolationsCallout className="mt-8" />
          </Reveal>
        </div>
      </section>

      {/* How we work */}
      <section id="process" className="bg-grid-dark py-20 text-white md:py-28">
        <div className="container grid items-center gap-16 lg:grid-cols-2 lg:gap-[72px]">
          <div>
            <SectionHeading eyebrow="How we work" title="Listen. Plan. Build." tone="dark" />
            <p className="mb-10 mt-6 max-w-[480px] text-lg leading-relaxed text-steel-100">
              Since 1999, every CHK job has followed the same three steps, whether it&apos;s one stoop or a
              seven-story facade.
            </p>
            <Reveal className="max-w-[520px]">
              <FramedImage
                src="/images/projects/seven-story-facade.jpg"
                alt="CHK crew on a suspended scaffold at the top of a seven-story brick apartment building"
                sizes="(min-width: 1024px) 520px, 90vw"
              />
            </Reveal>
          </div>
          <ProcessSteps />
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="bg-white py-20 md:py-28">
        <div className="container">
          <SectionHeading
            eyebrow="Project log"
            title="Buildings across the city."
            className="mb-10 md:mb-12"
          />
          <Reveal>
            <ProjectLog />
          </Reveal>
          <ButtonLink href="/projects" variant="text" className="mt-6">
            All projects →
          </ButtonLink>
        </div>
      </section>

      <Reviews />

      {/* Estimate */}
      <section id="estimate" className="bg-grid-light border-t border-steel-200 py-20 md:py-28">
        <div className="container grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <Eyebrow className="mb-4">Start a job</Eyebrow>
            <h2 className="font-display text-h2 font-extrabold uppercase">Tell us about the building.</h2>
            <p className="mb-10 mt-6 max-w-[440px] text-lg leading-relaxed text-steel-600">
              Send the address and what&apos;s going on. We&apos;ll get back to you to set up a site visit and an
              estimate.
            </p>
            <ContactDetails />
            <MapEmbed className="mt-10 aspect-[4/3] lg:aspect-[16/10]" />
          </div>
          <Reveal>
            <EstimateForm />
          </Reveal>
        </div>
      </section>
    </>
  )
}
