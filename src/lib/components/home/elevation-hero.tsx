import { Fragment } from "react"
import ButtonLink from "@/lib/components/button-link"
import { Placeholder } from "@/lib/components/placeholder"
import { clientFacts, showDrafts } from "@/lib/drafts"
import { Eyebrow } from "@/lib/components/section-heading"
import { formatScore, ratings } from "@/lib/content"
import { site } from "@/lib/site"

const google = ratings.find((rating) => rating.platform === "Google")!

// Facts shown in the strip under the hero, from site.ts and content.ts.
const facts = [
  { label: "Established", value: String(site.foundedYear) },
  { label: "Google rating", value: `${formatScore(google.score)} stars, ${google.count} reviews` },
  { label: "Hours", value: site.hours.short },
]

// Third fact: the license once CHK supplies it, a placeholder while drafting,
// otherwise the service area (see drafts.ts).
const thirdFact = clientFacts.licenseNumber
  ? { label: "Licensed & insured", value: `DOB #${clientFacts.licenseNumber}` }
  : showDrafts
    ? {
        label: "Licensed & insured",
        value: (
          <>
            DOB #<Placeholder>number</Placeholder>
          </>
        ),
      }
    : { label: "Service area", value: site.serviceArea.short }

// The signature drawing: one building under the CHK roofline, the left half
// restored (brick, lit windows) and the right half still an outline under scaffolding.
// The restored half sweeps in once on load (see globals.css).
function ElevationDrawing() {
  return (
    <svg
      viewBox="0 0 560 650"
      role="img"
      aria-label="Line drawing of a city building under the CHK roofline: the left half restored with lit windows, the right half still in outline under scaffolding"
      className="mx-auto block h-auto w-full max-w-[220px] sm:max-w-[400px] lg:max-w-none"
    >
      <defs>
        <linearGradient id="hero-roof" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#F28A22" />
          <stop offset="1" stopColor="#FBB41A" />
        </linearGradient>
        <pattern id="hero-brick" width="26" height="13" patternUnits="userSpaceOnUse">
          <rect width="26" height="13" fill="#4A525C" />
          <path d="M0 12.5H26M13 0V6.5M0 6.5H26M0 6.5V13M26 6.5V13" stroke="#3A414A" strokeWidth="1.2" fill="none" />
        </pattern>
        <pattern id="hero-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V8" stroke="#8A929C" strokeWidth="1" />
        </pattern>
      </defs>

      {/* Existing building, drawn in outline */}
      <g fill="none" stroke="#C9CDD2" strokeWidth="1.3">
        <rect x="120" y="222" width="340" height="378" />
        <rect x="290" y="200" width="182" height="22" />
        <rect x="310" y="245" width="50" height="48" />
        <rect x="390" y="245" width="50" height="48" />
        <rect x="310" y="310" width="50" height="48" />
        <rect x="390" y="310" width="50" height="48" />
        <rect x="310" y="375" width="50" height="48" />
        <rect x="390" y="375" width="50" height="48" />
        <rect x="310" y="440" width="50" height="40" />
        <rect x="390" y="440" width="50" height="40" />
        <path d="M335 245V293M415 245V293M335 310V358M415 310V358M335 375V423M415 375V423M310 269H360M390 269H440M310 334H360M390 334H440M310 399H360M390 399H440M290 500H460" />
        <rect x="310" y="520" width="56" height="80" />
        <rect x="384" y="520" width="56" height="52" />
      </g>

      {/* Restored half */}
      <g className="elevation-restored">
        <rect x="120" y="222" width="170" height="278" fill="url(#hero-brick)" />
        <rect x="108" y="200" width="182" height="22" fill="#E9E7E2" />
        <rect x="120" y="500" width="170" height="100" fill="#1F2329" />
        <g fill="#FBB41A">
          <rect x="140" y="245" width="50" height="48" />
          <rect x="215" y="245" width="50" height="48" />
          <rect x="140" y="310" width="50" height="48" />
          <rect x="215" y="310" width="50" height="48" />
          <rect x="140" y="375" width="50" height="48" />
          <rect x="215" y="375" width="50" height="48" />
          <rect x="140" y="440" width="50" height="40" />
          <rect x="215" y="440" width="50" height="40" />
          <rect x="146" y="520" width="56" height="80" opacity=".85" />
          <rect x="218" y="520" width="52" height="52" opacity=".85" />
        </g>
        <path
          d="M165 245V293M240 245V293M165 310V358M240 310V358M165 375V423M240 375V423M140 269H190M215 269H265M140 334H190M215 334H265M140 399H190M215 399H265"
          stroke="#2A2F36"
          strokeWidth="2.5"
        />
      </g>

      {/* Scaffolding on the unfinished side */}
      <g stroke="#8A929C" strokeWidth="2.5" fill="none">
        <path d="M476 190V600M508 190V600" />
        <path d="M468 250H516M468 315H516M468 380H516M468 445H516M468 510H516" />
        <path d="M476 250L508 315L476 380L508 445L476 510" />
      </g>

      {/* Split line and ground */}
      <path d="M290 190V604" stroke="#fff" strokeWidth="1" strokeDasharray="6 5" opacity=".6" />
      <path d="M40 600H540" stroke="#fff" strokeWidth="2" />
      <rect x="40" y="602" width="500" height="12" fill="url(#hero-hatch)" />

      {/* The CHK roofline */}
      <g className="elevation-roof">
        <path d="M18 372L300 18L440 196H392L300 78L74 372Z" fill="url(#hero-roof)" />
        <g fill="#FBB41A">
          <rect x="286" y="104" width="13" height="13" />
          <rect x="303" y="104" width="13" height="13" />
          <rect x="286" y="121" width="13" height="13" fill="#F28A22" />
          <rect x="303" y="121" width="13" height="13" />
        </g>
      </g>

      <g fontFamily="Montserrat, sans-serif" fontWeight="700" fontSize="11" letterSpacing="2.4" fill="#D5D8DC">
        <text x="276" y="638" textAnchor="end">
          RESTORED
        </text>
        <text x="304" y="638">
          EXISTING
        </text>
      </g>
    </svg>
  )
}

export default function ElevationHero() {
  return (
    <section className="bg-grid-dark text-white">
      <div className="container grid items-end gap-10 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <div className="lg:pb-20">
          <Eyebrow tone="dark" className="mb-5">
            Tri-State contractors since {site.foundedYear}
          </Eyebrow>
          <h1 className="font-display text-hero font-extrabold uppercase">
            Built to outlast the&nbsp;city.
          </h1>
          <p className="mt-7 max-w-[520px] text-lg leading-relaxed text-steel-100 sm:text-xl">
            Facade restoration, roofing and waterproofing, concrete work and interior remodeling for homes and
            commercial buildings across {site.serviceArea.long}.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <ButtonLink href="#estimate">Get an estimate</ButtonLink>
            <ButtonLink href="/projects" variant="outlineLight">
              See our projects
            </ButtonLink>
          </div>
          <p className="mt-6 text-steel-100">
            Or call{" "}
            <a
              href={site.phone.href}
              className="-my-1 inline-block whitespace-nowrap py-1 font-semibold text-white underline decoration-orange decoration-2 underline-offset-4 transition-colors hover:text-amber"
            >
              {site.phone.display}
            </a>
          </p>
        </div>

        <figure>
          <ElevationDrawing />
        </figure>
      </div>

      {/* Fact strip */}
      <div className="border-t border-steel-700 bg-charcoal-900">
        <dl className="container grid grid-cols-2 lg:grid-cols-4">
          {[...facts.slice(0, 2), thirdFact, ...facts.slice(2)].map((fact, index) => (
            <div
              key={fact.label}
              className={`py-5 sm:py-6 ${index % 2 === 0 ? "pr-4 sm:pr-6" : "border-l border-steel-700 pl-4 sm:pl-6"} ${
                index < 2 ? "border-b border-steel-700 lg:border-b-0" : ""
              } ${index === 2 ? "lg:border-l lg:pl-6" : ""}`}
            >
              <dt className="font-display text-xs font-bold uppercase tracking-label text-steel-300">
                {fact.label}
              </dt>
              <dd className="mt-1.5 font-display text-lg font-bold sm:text-[22px]">
                {/* Only allow line breaks after commas, e.g. "Mon–Sat," / "7 AM–8 PM" */}
                {typeof fact.value !== "string" ? fact.value : fact.value.split(", ").map((part, i, parts) => (
                  <Fragment key={part}>
                    <span className="whitespace-nowrap">
                      {part}
                      {i < parts.length - 1 && ","}
                    </span>
                    {i < parts.length - 1 && " "}
                  </Fragment>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
