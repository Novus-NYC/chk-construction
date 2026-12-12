// Facts CHK still needs to supply or confirm, in one place.
//
// How it works:
// - Fill in a value here when CHK sends it. The site uses it everywhere.
// - While a value is null, the site shows a dashed [placeholder] so the client
//   can see where it goes, but ONLY while showDrafts is on.
// - With showDrafts off (set NEXT_PUBLIC_SHOW_DRAFTS=false for launch), every
//   missing fact falls back gracefully: the item is hidden or the copy is
//   reworded, so the site never shows placeholder text to real visitors.
//
// So if CHK never has an answer, nothing breaks: leave it null and turn drafts off.

export type BeforeAfterPair = {
  before: string
  beforeAlt: string
  after: string
  afterAlt: string
  project: string
  summary: string
}

export const showDrafts = process.env.NEXT_PUBLIC_SHOW_DRAFTS !== "false"

export const clientFacts = {
  // NYC DOB license number, e.g. "1234567". Fallback: the license line is hidden.
  licenseNumber: null as string | null,
  // Total jobs completed, e.g. 500. Fallback: that credential is hidden.
  jobsCompleted: null as number | null,
  // Callback promise, e.g. "1 business day". Fallback: "We'll call you back" with no time.
  callbackTime: null as string | null,
  // Two or three sentences from the owner. Fallback: the paragraph is hidden.
  ownerStory: null as string | null,
  // Team photo path in /public, e.g. "/images/team.jpg". Fallback: a job photo.
  teamPhoto: null as string | null,
  // Before and after photos of one job. Fallback: the section is hidden.
  // These two come from Mugheer B.'s Google review (he posted them with his 5-star review).
  // TODO(client): CHK should confirm the customer is OK with his photos on the site,
  // or swap in CHK's own pair from the same spot.
  beforeAfter: {
    before: "/images/projects/flooring-before.jpg",
    beforeAlt: "Before: worn, stained floorboards in a bedroom with pink walls",
    after: "/images/projects/flooring-after.jpg",
    afterAlt: "After: new oak strip flooring and baseboards in the same bedroom",
    project: "Flooring replacement in a family home",
    summary:
      "Worn, stained boards out, new oak strip flooring and baseboards in. “Did an amazing job with it and efficiently as well.” (Mugheer B., Google)",
  } as BeforeAfterPair | null,
}

// True when a draft-only element should render.
export const draft = (missing: boolean) => missing && showDrafts
