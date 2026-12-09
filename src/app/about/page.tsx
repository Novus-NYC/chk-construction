import type { Metadata } from "next"
import Image from "next/image"
import type { ReactNode } from "react"
import CtaBand from "@/lib/components/cta-band"
import PageHero from "@/lib/components/page-hero"
import { Placeholder, PhotoPlaceholder } from "@/lib/components/placeholder"
import ProcessSteps from "@/lib/components/process-steps"
import Reveal from "@/lib/components/reveal"
import RoofMark from "@/lib/components/roof-mark"
import SectionHeading, { Eyebrow } from "@/lib/components/section-heading"
import { projectPhotos } from "@/lib/content"
import { clientFacts, showDrafts } from "@/lib/drafts"
import { pageMetadata } from "@/lib/metadata"
import { site } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: `${site.name} has handled facade, roofing, concrete and interior work across ${site.serviceArea.long} since ${site.foundedYear}.`,
  path: "/about",
})

// Mission and vision, lightly trimmed from chkconstruction.com.
const mission =
  "To deliver superior craftsmanship in every project, from facade restorations to interior remodels, with quality and reliability clients can count on."
const vision = "To create structures that stand the test of time and make life better for the communities and people who use them."

// Based on the four commitments listed on chkconstruction.com's Services page.
const promises = [
  { title: "Trusted solutions", body: "Honest answers about what your building needs, and what it doesn't." },
  { title: "Excellence in the details", body: "Building with precision and delivering quality we put our name on." },
  { title: "Reliable and on time", body: "Timely, efficient project management from the first call to the final walk-through." },
  { title: "Built to last", body: "Durable materials and methods chosen for decades, not seasons." },
]

// Fallback for the wide slot when there's no team photo.
const leadPhoto = projectPhotos.find((photo) => photo.src.includes("seven-story-facade"))!

// A team photo slot (wide), then two job photos, in a wide / narrow / narrow rhythm.
const strip = ["courtyard-brick-repair", "fire-escape-brick"].map(
  (name) => projectPhotos.find((photo) => photo.src.includes(name))!,
)

type Credential = { title: string; detail: ReactNode }

// Credentials strip. Items with a missing fact show a placeholder in drafts and
// are dropped otherwise (see drafts.ts).
const credentials = ([
  (clientFacts.licenseNumber || showDrafts) && {
    title: "Licensed & insured",
    detail: <>NYC DOB license #{clientFacts.licenseNumber ?? <Placeholder>number</Placeholder>}</>,
  },
  (clientFacts.jobsCompleted || showDrafts) && {
    title: "Jobs completed",
    detail: (
      <>
        {clientFacts.jobsCompleted ?? <Placeholder>XXX</Placeholder>}+ homes, apartment and commercial buildings
      </>
    ),
  },
  { title: `Based in ${site.address.city}, Queens`, detail: `Serving ${site.serviceArea.long}` },
] as (Credential | false | null | "" | 0)[]).filter((item): item is Credential => Boolean(item))

export default function AboutPage() {
  return (
    <>
      <PageHero
        page="About"
        sheet="1"
        title={`Tri-State builders since ${site.foundedYear}.`}
        lead="Building with precision, delivering quality and upholding integrity on every job, from one stoop to a seven-story facade."
      />

      {/* Story */}
      <section className="bg-paper py-20 md:py-28">
        <div className="container grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-20">
          <Reveal>
            <p
              className="bg-gradient-to-r from-orange to-amber bg-clip-text font-display text-[clamp(5rem,13vw,10rem)] font-extrabold leading-none tracking-[-0.04em] text-transparent"
            >
              {site.foundedYear}
            </p>
            <p className="mt-4 font-display text-xs font-bold uppercase tracking-label text-steel-600">
              Year established
            </p>
          </Reveal>

          <div>
            <SectionHeading eyebrow="Our story" title="Built on quality, integrity and reliability." />
            <p className="mt-6 max-w-[640px] text-lg leading-relaxed text-steel-600">
              For more than 25 years, {site.name} has worked for homeowners, property managers and businesses across{" "}
              {site.serviceArea.long}. One team handles facade restoration, roofing and waterproofing, concrete work and
              interior remodeling, so a single crew can see a building through from the outside in.
            </p>
            {/* Owner story: real text, a draft placeholder, or hidden (see drafts.ts). */}
            {(clientFacts.ownerStory || showDrafts) && (
              <p className="mt-5 max-w-[640px] text-lg leading-relaxed text-steel-600">
                {clientFacts.ownerStory ?? (
                  <Placeholder wrap>Two or three sentences from the owner: how CHK started, who runs it, what they&apos;re proud of</Placeholder>
                )}
              </p>
            )}

            <dl className="mt-10 grid gap-8 border-t-[1.5px] border-charcoal pt-8 sm:grid-cols-2">
              <div>
                <dt className="font-display text-xs font-bold uppercase tracking-label text-orange-deep">Our mission</dt>
                <dd className="mt-3 leading-relaxed">{mission}</dd>
              </div>
              <div>
                <dt className="font-display text-xs font-bold uppercase tracking-label text-orange-deep">Our vision</dt>
                <dd className="mt-3 leading-relaxed">{vision}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Photo strip */}
        <div className="container mt-16 grid grid-cols-2 gap-3 md:mt-20 md:grid-cols-[1.3fr_1fr_1fr] md:gap-4">
          {/* Team photo once CHK sends one; a placeholder while drafting; otherwise a job photo (see drafts.ts). */}
          <Reveal className="col-span-2 md:col-span-1">
            <div className="relative aspect-[4/3] md:aspect-auto md:h-[320px]">
              {clientFacts.teamPhoto || !showDrafts ? (
                <Image
                  src={clientFacts.teamPhoto ?? leadPhoto.src}
                  alt={clientFacts.teamPhoto ? "The CHK Construction crew together on a job site" : leadPhoto.alt}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <PhotoPlaceholder label="Team photo" note="The CHK crew together on a job site" />
              )}
            </div>
          </Reveal>
          {strip.map((photo, index) => (
            <Reveal key={photo.src} delay={(index + 1) * 60}>
              <div className="relative aspect-square md:aspect-auto md:h-[320px]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Credentials */}
      {/* TODO(client): license number and number of jobs completed. */}
      <section aria-label="Credentials" className="bg-charcoal text-white">
        <ul className={`container grid divide-y divide-steel-700 sm:divide-x sm:divide-y-0 ${credentials.length === 3 ? "sm:grid-cols-3" : credentials.length === 2 ? "sm:grid-cols-2" : ""}`}>
          {credentials.map((item) => (
            <li key={item.title} className="flex gap-4 py-6 sm:px-6 sm:first:pl-0 sm:last:pr-0">
              <RoofMark className="mt-1.5 h-3 w-[18px] shrink-0" />
              <div>
                <p className="font-display font-bold uppercase tracking-[0.04em]">{item.title}</p>
                <p className="mt-1 text-[15px] text-steel-100">{item.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Promises */}
      <section className="bg-white py-20 md:py-28">
        <div className="container">
          <SectionHeading eyebrow="What we stand for" title="Four promises on every job." className="mb-12" />
          <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((promise, index) => (
              <li key={promise.title}>
                <Reveal delay={index * 60} className="border-t-2 border-orange pt-5">
                  <span className="font-display text-sm font-extrabold text-orange-deep">{index + 1}</span>
                  <h3 className="mt-2 font-display text-lg font-extrabold uppercase leading-snug">{promise.title}</h3>
                  <p className="mt-2 leading-relaxed text-steel-600">{promise.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How we work */}
      <section className="bg-grid-dark py-20 text-white md:py-28">
        <div className="container grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <div>
            <SectionHeading eyebrow="How we work" title="Listen. Plan. Build." tone="dark" />
            <p className="mt-6 max-w-[440px] text-lg leading-relaxed text-steel-100">
              Every job follows the same three steps, whether it&apos;s one stoop or a seven-story facade. You know
              what&apos;s happening, what it costs and when it will be done.
            </p>
          </div>
          <ProcessSteps />
        </div>
      </section>

      {/* Where we work */}
      <section className="bg-white py-20 md:py-28">
        <div className="container grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* container-type lets the state names size to the panel's width (cqi units). */}
          <Reveal className="[container-type:inline-size]">
            <div className="bg-grid-dark relative px-6 py-12 text-white sm:px-12 sm:py-16">
              <p className="font-display text-xs font-bold uppercase tracking-label text-amber">Service area</p>
              <ul className="mt-6 grid gap-1 font-display text-[clamp(1.75rem,8.5cqi,4rem)] font-extrabold uppercase leading-none">
                <li>New York</li>
                <li className="text-amber">New Jersey</li>
                <li>Connecticut</li>
              </ul>
              <p className="mt-8 border-t border-steel-700 pt-5 text-steel-100">
                Office: {site.address.city}, Queens
              </p>
            </div>
          </Reveal>

          <div>
            <Eyebrow className="mb-4">Where we work</Eyebrow>
            <h2 className="font-display text-h2 font-extrabold uppercase">
              Based in {site.address.city}. Working across three states.
            </h2>
            <p className="mt-6 max-w-[520px] text-lg leading-relaxed text-steel-600">
              Our office is at {site.address.street} in {site.address.city}, Queens. From there our crews cover the five
              boroughs, New Jersey and Connecticut.
            </p>
            <a
              href={site.mapsHref}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex py-3 font-display text-sm font-bold uppercase tracking-[0.06em] underline decoration-orange decoration-2 underline-offset-[6px] transition-colors hover:text-orange-deep"
            >
              Get directions →<span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
