"use client"

import Image from "next/image"
import { useState } from "react"
import { PhotoPlaceholder } from "@/lib/components/placeholder"
import type { BeforeAfterPair } from "@/lib/drafts"

type BeforeAfterProps = {
  // Photo paths from drafts.ts. Without them, both sides show placeholders.
  photos: BeforeAfterPair | null
}

// Before/after comparison: drag the handle (or use arrow keys on the slider) to
// reveal more of the "after" side.
export default function BeforeAfter({ photos }: BeforeAfterProps) {
  const [split, setSplit] = useState(50)

  return (
    // Real photos are portrait phone shots, so they get a 4:5 frame that keeps the whole room in view.
    <div
      className={`relative select-none overflow-hidden bg-charcoal ${
        photos ? "mx-auto aspect-[4/5] max-w-[540px]" : "aspect-[4/3] sm:aspect-[16/10]"
      }`}
    >
      {/* After (full width underneath) */}
      <div className="absolute inset-0">
        {photos ? (
          <Image src={photos.after} alt={photos.afterAlt} fill sizes="(min-width: 640px) 540px, 100vw" className="object-cover" />
        ) : (
          <PhotoPlaceholder label="After photo" note="Same angle as the before photo" align="end" className="bg-paper" />
        )}
      </div>
      {/* Before (clipped to the left of the handle) */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
        {photos ? (
          <Image src={photos.before} alt={photos.beforeAlt} fill sizes="(min-width: 640px) 540px, 100vw" className="object-cover" />
        ) : (
          <PhotoPlaceholder label="Before photo" tone="dark" align="start" className="bg-charcoal" />
        )}
      </div>

      {/* Labels */}
      <span className="absolute left-3 top-3 bg-charcoal px-3 py-1.5 font-display text-xs font-bold uppercase tracking-label text-white">
        Before
      </span>
      <span className="absolute right-3 top-3 bg-orange px-3 py-1.5 font-display text-xs font-bold uppercase tracking-label text-charcoal">
        After
      </span>

      {/* Handle */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 bg-orange" style={{ left: `${split}%` }}>
        <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-orange font-bold text-charcoal">
          ↔
        </span>
      </div>

      {/* The real control: an invisible range input across the whole image */}
      <input
        type="range"
        min={0}
        max={100}
        value={split}
        onChange={(event) => setSplit(Number(event.target.value))}
        aria-label="Before and after comparison. Higher values show more of the before photo."
        className="peer absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 peer-focus-visible:outline peer-focus-visible:outline-4 peer-focus-visible:-outline-offset-4 peer-focus-visible:outline-amber" />
    </div>
  )
}
