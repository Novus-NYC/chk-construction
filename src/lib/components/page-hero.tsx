import Link from "next/link"
import type { ReactNode } from "react"
import RoofMark from "@/lib/components/roof-mark"

type PageHeroProps = {
  // Current page name for the breadcrumb and the drawing's title block.
  page: string
  title: ReactNode
  lead: string
  // Sheet number shown in the title block, e.g. "2". Gives each page its own mark.
  sheet: string
}

// Dark blueprint hero for inner pages: breadcrumb, h1, intro and the CHK roofline
// drawn like an architectural sheet with a page-specific title block.
export default function PageHero({ page, title, lead, sheet }: PageHeroProps) {
  return (
    <section className="bg-grid-dark relative overflow-hidden text-white">
      <div className="container relative z-10 py-14 md:py-20">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex items-center gap-3 font-display text-xs font-bold uppercase tracking-[0.18em] sm:tracking-label">
            <li className="flex items-center gap-3">
              <RoofMark />
              <Link href="/" className="-my-2 inline-block py-2 transition-colors hover:text-amber">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-steel-500">
              /
            </li>
            <li>
              <span aria-current="page" className="text-amber">
                {page}
              </span>
            </li>
          </ol>
        </nav>
        <h1 className="max-w-[680px] font-display text-hero font-extrabold uppercase">{title}</h1>
        <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-steel-100 sm:text-xl">{lead}</p>
      </div>

      {/* Roofline drawing with title block. Decorative. */}
      <svg
        viewBox="0 0 480 340"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 hidden h-full max-h-[400px] w-auto lg:block xl:right-[4%]"
      >
        <defs>
          <linearGradient id="page-hero-roof" x1="0" x2="1">
            <stop offset="0" stopColor="#F28A22" />
            <stop offset="1" stopColor="#FBB41A" />
          </linearGradient>
        </defs>
        {/* Construction lines */}
        <path d="M40 340L300 20L480 250" fill="none" stroke="#6B727B" strokeWidth="1.5" strokeDasharray="6 6" />
        {/* Roofline */}
        <path d="M110 340L300 102L440 280H398L300 156L160 340Z" fill="url(#page-hero-roof)" />
        <g fill="#FBB41A">
          <rect x="286" y="182" width="12" height="12" />
          <rect x="302" y="182" width="12" height="12" />
          <rect x="286" y="198" width="12" height="12" fill="#F28A22" />
          <rect x="302" y="198" width="12" height="12" />
        </g>
        {/* Title block */}
        <g fontFamily="Montserrat, sans-serif" fontWeight="700" fill="#B5BAC1" letterSpacing="1.6">
          <rect x="352" y="22" width="120" height="58" fill="none" stroke="#6B727B" strokeWidth="1" />
          <path d="M352 52H472M418 52V80" stroke="#6B727B" strokeWidth="1" />
          <text x="360" y="42" fontSize="10">
            {page.toUpperCase()}
          </text>
          <text x="360" y="70" fontSize="8">
            CHK
          </text>
          <text x="426" y="70" fontSize="8">
            SHEET {sheet}
          </text>
        </g>
      </svg>
    </section>
  )
}
