import ButtonLink from "@/lib/components/button-link"
import { ConfirmTag } from "@/lib/components/placeholder"
import RoofMark from "@/lib/components/roof-mark"
import { clientFacts, draft } from "@/lib/drafts"
import { site } from "@/lib/site"

// Callout for NYC compliance work, shown on the homepage and Services page.
// Shown once clientFacts.doesViolationWork is true; while unconfirmed it only
// appears in drafts, with a "To confirm" tag (see drafts.ts).
const confirmed = clientFacts.doesViolationWork === true
export const showViolationsCallout = confirmed || draft(clientFacts.doesViolationWork === null)

export default function ViolationsCallout({ className = "" }: { className?: string }) {
  if (!showViolationsCallout) return null
  return (
    <div
      className={`flex flex-col gap-6 border-l-4 border-orange bg-charcoal px-6 py-7 text-white sm:px-9 md:flex-row md:items-center md:justify-between ${className}`}
    >
      <div className="max-w-[720px]">
        <p className="flex flex-wrap items-center gap-3 font-display text-xl font-extrabold uppercase leading-tight sm:text-2xl">
          <RoofMark />
          Got a violation or a facade inspection coming up?
          {!confirmed && <ConfirmTag className="text-amber" />}
        </p>
        <p className="mt-3 text-lg leading-relaxed text-steel-100">
          We handle the repairs that clear DOB violations, FISP (Local Law 11) facade findings and sidewalk violations,
          so your building passes the next inspection.
        </p>
      </div>
      <ButtonLink href={`${site.estimateHref}?service=facade`} className="shrink-0 self-start md:self-auto">
        Get an estimate
      </ButtonLink>
    </div>
  )
}
