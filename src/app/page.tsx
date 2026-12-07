import Image from "next/image"
import Link from "next/link"
import ButtonLink from "@/lib/components/button-link"
import ConcreteDrawing from "@/lib/components/concrete-drawing"
import ContactDetails from "@/lib/components/contact-details"
import EstimateForm from "@/lib/components/estimate-form"
import FramedImage from "@/lib/components/framed-image"
import ElevationHero from "@/lib/components/home/elevation-hero"
import Reviews from "@/lib/components/home/reviews"
import ProcessSteps from "@/lib/components/process-steps"
import Reveal from "@/lib/components/reveal"
import SectionHeading, { Eyebrow } from "@/lib/components/section-heading"
import { formatPostDate, posts, projectLog, projectPhotos, services } from "@/lib/content"
import { pageMetadata } from "@/lib/metadata"
import { site } from "@/lib/site"

// No title here, so the layout default title is used.
export const metadata = pageMetadata({
  description: `Facade restoration, roofing and waterproofing, concrete work and interior remodeling across ${site.serviceArea.long} since ${site.foundedYear}.`,
  path: "/",
})

// Three photos for the homepage project mosaic: one tall, two square.
const mosaic = ["fire-escape-brick", "rooftop-rigging", "exterior-wall-coating"].map(
  (name) => projectPhotos.find((photo) => photo.src.includes(name))!,
)

// The angled bottom edge on service card images, like a roof pitch.
const angledCrop = "[clip-path:polygon(0_0,100%_0,100%_86%,0_100%)]"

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
            aside={
              <ButtonLink href="/services" variant="text">
                All services →
              </ButtonLink>
            }
            className="mb-12 md:mb-14"
          />

          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <li key={service.id}>
                <Reveal delay={index * 90} className="h-full">
                  <Link
                    href={`/services#${service.id}`}
                    className="group flex h-full flex-col bg-white transition-shadow hover:shadow-[0_0_0_2px_#F28A22]"
                  >
                    <div className={`relative aspect-square ${angledCrop}`}>
                      {service.photo ? (
                        <Image
                          src={service.photo.src}
                          alt={service.photo.alt}
                          fill
                          sizes="(min-width: 1024px) 290px, (min-width: 640px) 45vw, 100vw"
                          className="object-cover"
                        />
                      ) : (
                        <ConcreteDrawing className="h-full" />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col gap-2.5 px-6 pb-7 pt-2">
                      <span className="font-display text-sm font-extrabold text-orange-deep">{index + 1}</span>
                      <h3 className="font-display text-[22px] font-extrabold uppercase leading-tight transition-colors group-hover:text-orange-deep">
                        {service.title}
                      </h3>
                      <p className="leading-relaxed text-steel-600">{service.summary}</p>
                      <span className="mt-auto pt-2 font-display text-[13px] font-bold uppercase tracking-[0.06em]">
                        Explore {service.title.toLowerCase()} →
                      </span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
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
        <div className="container grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <div>
            <SectionHeading eyebrow="Project log" title="On the job across the city." />
            <ul className="mt-9 border-t-[1.5px] border-charcoal">
              {projectLog.map((project) => (
                <li
                  key={project.address}
                  className="flex justify-between gap-4 border-b border-steel-200 py-[18px] last:border-b-[1.5px] last:border-charcoal"
                >
                  <span className="font-display text-[17px] font-bold">{project.address}</span>
                  <span className="text-steel-600">{project.area}</span>
                </li>
              ))}
            </ul>
            <ButtonLink href="/projects" variant="text" className="mt-6">
              All projects →
            </ButtonLink>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {mosaic.map((photo, index) => (
              <Reveal
                key={photo.src}
                delay={index * 100}
                className={index === 0 ? "sm:row-span-2" : ""}
              >
                <figure className={`relative h-full ${index === 0 ? "aspect-square sm:aspect-auto sm:min-h-[420px]" : "aspect-square"}`}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <figcaption className="absolute bottom-0 left-0 border-t-[3px] border-orange bg-charcoal px-3.5 py-2.5 text-sm text-white">
                    {photo.title}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Reviews />

      {/* Blog */}
      <section id="notes" className="bg-paper py-20 md:py-24">
        <div className="container grid gap-12 lg:grid-cols-[340px_minmax(0,1fr)]">
          <div>
            <SectionHeading eyebrow="Field notes" title="From the blog." />
            <ButtonLink href="/blog" variant="text" className="mt-6">
              All posts →
            </ButtonLink>
          </div>
          <ul className="border-b-[1.5px] border-charcoal">
            {posts.slice(0, 2).map((post, index) => (
              <li key={post.href} className={index === 0 ? "border-t-[1.5px] border-charcoal" : "border-t border-steel-200"}>
                <a
                  href={post.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid gap-2 py-7 sm:grid-cols-[150px_minmax(0,1fr)_auto] sm:items-baseline sm:gap-8"
                >
                  <time dateTime={post.date} className="font-display text-xs font-bold uppercase tracking-[0.16em] text-steel-600">
                    {formatPostDate(post.date)}
                  </time>
                  <span className="font-display text-xl font-bold leading-snug transition-colors group-hover:text-orange-deep sm:text-[22px]">
                    {post.title}
                    <span className="sr-only"> (opens on chkconstruction.com in a new tab)</span>
                  </span>
                  <span aria-hidden="true" className="hidden text-2xl text-orange transition-transform group-hover:translate-x-1 sm:block">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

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
          </div>
          <Reveal>
            <EstimateForm />
          </Reveal>
        </div>
      </section>
    </>
  )
}
