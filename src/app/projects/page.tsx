import type { Metadata } from "next"
import CtaBand from "@/lib/components/cta-band"
import PageHero from "@/lib/components/page-hero"
import ProjectGrid from "@/lib/components/projects/project-grid"
import Reveal from "@/lib/components/reveal"
import SectionHeading from "@/lib/components/section-heading"
import { projectLog } from "@/lib/content"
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
          <ProjectGrid />
        </div>
      </section>

      {/* Project log */}
      <section className="bg-grid-dark py-20 text-white md:py-28">
        <div className="container">
          <SectionHeading eyebrow="Project log" title="Addresses we've worked on." tone="dark" className="mb-12" />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {projectLog.map((project, index) => (
              <li key={project.address}>
                <Reveal delay={index * 90} className="h-full border-t-[3px] border-amber bg-charcoal-700 px-6 pb-7 pt-6">
                  <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-steel-300">
                    {project.area}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-extrabold">{project.address}</h3>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
