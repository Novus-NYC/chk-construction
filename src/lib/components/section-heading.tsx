import type { ReactNode } from "react"
import RoofMark from "@/lib/components/roof-mark"

type Tone = "light" | "dark"

type EyebrowProps = {
  children: ReactNode
  tone?: Tone
  className?: string
}

// Small uppercase label with the roof mark, e.g. "What we do".
export function Eyebrow({ children, tone = "light", className = "" }: EyebrowProps) {
  return (
    <p
      className={`flex items-center gap-3 font-display text-[11px] font-bold uppercase tracking-[0.18em] sm:text-xs sm:tracking-label ${
        tone === "dark" ? "text-amber" : "text-orange-deep"
      } ${className}`}
    >
      <RoofMark />
      {children}
    </p>
  )
}

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  // "dark" when the section background is charcoal.
  tone?: Tone
  // Optional content on the right on wide screens (a link or short paragraph).
  aside?: ReactNode
  className?: string
}

// Eyebrow label plus the large uppercase section title (always an h2).
export default function SectionHeading({ eyebrow, title, tone = "light", aside, className = "" }: SectionHeadingProps) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-8 gap-y-5 ${className}`}>
      <div>
        <Eyebrow tone={tone} className="mb-4">
          {eyebrow}
        </Eyebrow>
        <h2 className="font-display text-h2 font-extrabold uppercase">{title}</h2>
      </div>
      {aside}
    </div>
  )
}
