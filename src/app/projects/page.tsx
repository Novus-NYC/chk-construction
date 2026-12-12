import type { Metadata } from "next"
import Image from "next/image"
import { Suspense } from "react"
import CtaBand from "@/lib/components/cta-band"
import PageHero from "@/lib/components/page-hero"
import { ConfirmTag, Placeholder } from "@/lib/components/placeholder"
import BeforeAfter from "@/lib/components/projects/before-after"
import ProjectGrid, { ProjectGridFromUrl } from "@/lib/components/projects/project-grid"
import Reveal from "@/lib/components/reveal"
import SectionHeading from "@/lib/components/section-heading"
import { projectLog } from "@/lib/content"
import { clientFacts, showDrafts } from "@/lib/drafts"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description: "Facade, roofing and interior work by CHK Construction crews on buildings across the Tri-State area.",
  path: "/projects",
})

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        page="Projects"
        sheet="3"
        title="Work on the ground."
        lead="Real CHK crews on real buildings across the Tri-State area. Filter by trade to see the kind of work you need."
      />

      <section aria-labelledby="project-photos" className="bg-paper py-16 md:py-24">
        <div className="container">
          <h2 id="project-photos" className="sr-only">
            Project photos
          </h2>
          <Suspense fallback={<ProjectGrid />}>
            <ProjectGridFromUrl />
          </Suspense>
        </div>
      </section>

      {/* Project log */}
      <section id="project-log" className="bg-grid-dark scroll-mt-24 py-20 text-white md:py-28">
        <div className="container">
          <SectionHeading eyebrow="Project log" title="Addresses we've worked on." tone="dark" className="mb-12" />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {projectLog.map((project, index) => (
              <li key={project.address}>
                <Reveal delay={index * 60} className="flex h-full flex-col border-t-[3px] border-amber bg-charcoal-700">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={project.building.src}
                      alt={project.building.alt}
                      fill
                      sizes="(min-width: 1024px) 290px, (min-width: 640px) 45vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col px-6 pb-7 pt-5">
                    <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-steel-300">
                      P-{index + 1} · {project.area}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-extrabold">{project.address}</h3>
                    {(project.scopeConfirmed || showDrafts) && (
                      <p className="mt-2 text-steel-100">
                        {project.scope} {!project.scopeConfirmed && <ConfirmTag className="ml-1 text-amber" />}
                      </p>
                    )}
                    {(project.details || showDrafts) && (
                      <dl className="mt-5 grid grid-cols-[88px_minmax(0,1fr)] gap-x-3 gap-y-2 border-t border-steel-600 pt-4 text-[15px]">
                        <dt className="text-steel-300">Building</dt>
                        <dd>{project.details?.building ?? <Placeholder>type</Placeholder>}</dd>
                        <dt className="text-steel-300">Duration</dt>
                        <dd>{project.details?.duration ?? <Placeholder>weeks</Placeholder>}</dd>
                        <dt className="text-steel-300">Result</dt>
                        <dd>{project.details?.result ?? <Placeholder>one line</Placeholder>}</dd>
                      </dl>
                    )}
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Before and after: real photos, a draft placeholder, or hidden (see drafts.ts) */}
      {(clientFacts.beforeAfter || showDrafts) && (
      <section className="bg-white py-20 md:py-28">
        <div className="container grid items-center gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Before & after" title="Drag to see the difference." />
            <p className="mt-6 text-lg leading-relaxed text-steel-600">
              {clientFacts.beforeAfter?.project ?? (
                <>
                  <Placeholder>Project name</Placeholder>, <Placeholder>address</Placeholder>
                </>
              )}
            </p>
            <p className="mt-2 text-lg leading-relaxed text-steel-600">
              {clientFacts.beforeAfter?.summary ?? <Placeholder wrap>One line on what CHK did</Placeholder>}
            </p>
            {!clientFacts.beforeAfter && (
              <p className="mt-6 max-w-[420px] border-l-2 border-orange pl-4 text-[15px] leading-relaxed text-steel-600">
                Needs one before photo and one after photo, taken from the same spot.
              </p>
            )}
          </div>
          <Reveal>
            <BeforeAfter photos={clientFacts.beforeAfter} />
          </Reveal>
        </div>
      </section>
      )}

      <CtaBand />
    </>
  )
}
