import type { ReactNode } from "react"
import { showDrafts } from "@/lib/drafts"

// DRAFT ONLY. Visible stand-ins for facts and photos CHK hasn't supplied yet,
// so the client can see where they will go. Each one is driven by drafts.ts,
// and as a safety net all three render nothing when drafts are turned off.

type PlaceholderProps = {
  children: ReactNode
  // Let long placeholders wrap across lines (short ones stay on one line).
  wrap?: boolean
  className?: string
}

// Inline fill-in, e.g. License #<Placeholder>number</Placeholder>. Renders as [number].
export function Placeholder({ children, wrap = false, className = "" }: PlaceholderProps) {
  if (!showDrafts) return null
  return (
    <span
      title="Placeholder: waiting on CHK"
      className={`${wrap ? "box-decoration-clone" : "whitespace-nowrap"} border border-dashed border-current bg-amber/15 px-1.5 ${className}`}
    >
      [{children}]
    </span>
  )
}

// Small tag beside a claim that CHK still needs to confirm.
export function ConfirmTag({ className = "" }: { className?: string }) {
  if (!showDrafts) return null
  return (
    <span
      title="Draft: CHK needs to confirm this"
      className={`inline-block border border-dashed border-current px-1.5 py-0.5 align-middle font-display text-xs font-bold uppercase tracking-[0.08em] ${className}`}
    >
      To confirm
    </span>
  )
}

type PhotoPlaceholderProps = {
  // What the photo should show, e.g. "Team photo".
  label: string
  // A line on how to take or find it.
  note?: string
  tone?: "light" | "dark"
  // Where the label sits. Before/after sides use "start" and "end" so the handle never covers them.
  align?: "center" | "start" | "end"
  className?: string
}

const alignments = {
  center: "items-center justify-center text-center",
  start: "items-start justify-end text-left",
  end: "items-end justify-end text-right",
}

// Empty photo slot with a dashed frame and a hatched fill.
export function PhotoPlaceholder({ label, note, tone = "light", align = "center", className = "" }: PhotoPlaceholderProps) {
  if (!showDrafts) return null
  const dark = tone === "dark"
  return (
    <div
      className={`flex h-full flex-col gap-2 border-2 border-dashed p-6 ${alignments[align]} ${
        dark ? "border-steel-500 text-steel-100" : "border-steel-500 text-steel-600"
      } ${className}`}
      style={{
        backgroundImage: `repeating-linear-gradient(45deg, ${dark ? "#343A42" : "#E8E6E1"} 0 2px, transparent 2px 14px)`,
      }}
    >
      <span className={`font-display text-sm font-bold uppercase tracking-[0.12em] ${dark ? "text-white" : "text-charcoal"}`}>
        [{label}]
      </span>
      {note && <span className="max-w-[30ch] text-[15px] leading-snug">{note}</span>}
    </div>
  )
}
