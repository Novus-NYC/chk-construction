"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { projectPhotos, services, type Service } from "@/lib/content"

type Filter = "all" | Service["id"]

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "facade", label: "Facade" },
  { id: "roofing", label: "Roofing" },
  { id: "concrete", label: "Concrete" },
  { id: "interior", label: "Interior" },
]

const categoryLabel = (id: Service["id"]) => services.find((service) => service.id === id)?.title ?? id

// Job photo grid with trade filters. Client component: it remembers the selected filter.
export default function ProjectGrid() {
  const [active, setActive] = useState<Filter>("all")
  const visible = active === "all" ? projectPhotos : projectPhotos.filter((photo) => photo.category === active)
  const countFor = (id: Filter) =>
    id === "all" ? projectPhotos.length : projectPhotos.filter((photo) => photo.category === id).length

  return (
    <div>
      <div role="group" aria-label="Filter projects by trade" className="flex gap-3 overflow-x-auto pb-1">
        {filters.map((filter) => {
          const selected = active === filter.id
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(filter.id)}
              className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-sm border-[1.5px] px-4 font-display text-xs font-bold uppercase tracking-[0.08em] transition-colors ${
                selected
                  ? "border-charcoal bg-charcoal text-white"
                  : "border-charcoal text-charcoal hover:bg-charcoal hover:text-white"
              }`}
            >
              {filter.label}
              <span className={selected ? "text-amber" : "text-orange-deep"}>{countFor(filter.id)}</span>
            </button>
          )
        })}
      </div>

      <p role="status" className="sr-only">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      {visible.length > 0 ? (
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((photo) => (
            <li key={photo.src} className="bg-white">
              <div className="relative aspect-square border-b-[3px] border-orange">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1280px) 290px, (min-width: 1024px) 31vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="px-3 pb-4 pt-3 sm:px-5 sm:pb-6 sm:pt-4">
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.1em] text-orange-deep sm:tracking-[0.16em]">
                  {categoryLabel(photo.category)}
                </p>
                <h3 className="mt-1.5 font-display text-[15px] font-bold leading-snug sm:text-[17px]">{photo.title}</h3>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 border-[1.5px] border-dashed border-steel-500 px-6 py-14 text-center">
          <p className="font-display text-lg font-bold">No photos in this trade yet.</p>
          <p className="mt-2 text-steel-600">
            See what this work covers on the{" "}
            <Link href={`/services#${active}`} className="font-semibold underline underline-offset-4 hover:text-orange-deep">
              Services page
            </Link>
            .
          </p>
        </div>
      )}
    </div>
  )
}
