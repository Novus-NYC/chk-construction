"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { projectLog } from "@/lib/content"

// Homepage project log. On desktop, hovering or focusing an address swaps the
// building photo beside it (photos are stacked and cross-faded, so nothing shifts).
// Phones can't hover, so each row shows its own thumbnail instead.
export default function ProjectLog() {
  const [active, setActive] = useState(0)
  const current = projectLog[active]

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-start lg:gap-14">
      <ul className="border-t-[1.5px] border-charcoal">
        {projectLog.map((project, index) => {
          const isActive = index === active
          return (
            <li key={project.address} className="border-b border-steel-200 last:border-b-[1.5px] last:border-charcoal">
              <Link
                href="/projects#project-log"
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                className="group grid grid-cols-[36px_minmax(0,1fr)_auto] items-center gap-x-3 py-4 lg:py-6"
              >
                <span
                  className={`font-display text-xs font-bold tracking-[0.1em] ${
                    isActive ? "lg:text-orange-deep" : ""
                  } text-steel-600`}
                >
                  P-{index + 1}
                </span>
                <span>
                  <span
                    className={`block font-display text-[17px] font-bold transition-colors group-hover:text-orange-deep ${
                      isActive ? "lg:text-orange-deep" : ""
                    }`}
                  >
                    {project.address}
                  </span>
                  <span className="text-steel-600">{project.area}</span>
                </span>

                {/* Phone and tablet: thumbnail */}
                <span className="relative block h-16 w-20 overflow-hidden lg:hidden">
                  <Image src={project.building.src} alt="" fill sizes="80px" className="object-cover" />
                </span>
                {/* Desktop: arrow on the active row */}
                <span
                  aria-hidden="true"
                  className={`hidden text-xl text-orange transition-[opacity,transform] motion-reduce:transition-none lg:block ${
                    isActive ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0"
                  }`}
                >
                  →
                </span>
              </Link>
            </li>
          )
        })}
      </ul>

      <figure className="relative hidden aspect-[3/2] overflow-hidden bg-charcoal lg:block">
        {projectLog.map((project, index) => (
          <Image
            key={project.address}
            src={project.building.src}
            alt={index === active ? project.building.alt : ""}
            aria-hidden={index !== active}
            fill
            sizes="640px"
            className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${
              index === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <figcaption className="absolute bottom-0 left-0 border-t-[3px] border-orange bg-charcoal px-4 py-3 text-white">
          <span className="block font-display text-xs font-bold uppercase tracking-label text-amber">P-{active + 1}</span>
          <span className="text-sm">
            {current.address}, {current.area}
          </span>
        </figcaption>
      </figure>
    </div>
  )
}
