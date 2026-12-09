import Reveal from "@/lib/components/reveal"
import { processSteps } from "@/lib/content"

// One roof icon per step: it goes from a dashed sketch, to an outline, to finished.
function StepIcon({ step }: { step: number }) {
  if (step === 0) {
    return (
      <path d="M8 60L48 8L88 60" fill="none" stroke="#B5BAC1" strokeWidth="3" strokeDasharray="6 6" />
    )
  }
  if (step === 1) {
    return (
      <>
        <path d="M8 60L48 8L88 60H74L48 26L22 60Z" fill="none" stroke="#FBB41A" strokeWidth="2.5" />
        <path d="M8 63H88" stroke="#FBB41A" strokeWidth="1" />
      </>
    )
  }
  return (
    <>
      <path d="M8 60L48 8L88 60H74L48 26L22 60Z" fill="url(#step-roof)" />
      <g fill="#FBB41A">
        <rect x="43" y="36" width="5" height="5" />
        <rect x="50" y="36" width="5" height="5" />
        <rect x="43" y="43" width="5" height="5" />
        <rect x="50" y="43" width="5" height="5" />
      </g>
    </>
  )
}

// Listen / Plan / Build, connected by a dashed line. Designed for dark sections.
// The steps are always fully visible (faded steps read as "disabled"); only the line draws in.
export default function ProcessSteps() {
  return (
    <ol className="relative">
      {/* Dashed line that links the three roofs; draws downward when it scrolls into view. */}
      <Reveal className="reveal-line absolute bottom-16 left-[31px] top-8 border-l-2 border-dashed border-steel-500 sm:left-[47px]" />
      {processSteps.map((step, index) => (
        <li key={step.title} className="relative pb-10 last:pb-0">
          <div className="relative grid grid-cols-[64px_minmax(0,1fr)] gap-5 sm:grid-cols-[96px_minmax(0,1fr)] sm:gap-7">
            <svg viewBox="0 0 96 64" aria-hidden="true" className="h-auto w-16 bg-charcoal sm:w-24">
              {index === 2 && (
                <defs>
                  <linearGradient id="step-roof" x1="0" x2="1">
                    <stop offset="0" stopColor="#F28A22" />
                    <stop offset="1" stopColor="#FBB41A" />
                  </linearGradient>
                </defs>
              )}
              <StepIcon step={index} />
            </svg>
            <div>
              <p className="mb-1.5 font-display text-xs font-bold uppercase tracking-label text-amber">
                Step {index + 1}
              </p>
              <h3 className="font-display text-[26px] font-extrabold uppercase leading-tight">{step.title}</h3>
              <p className="mt-2.5 leading-relaxed text-steel-100">{step.body}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}
