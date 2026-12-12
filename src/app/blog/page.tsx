import type { Metadata } from "next"
import NewsletterForm from "@/lib/components/newsletter-form"
import PageHero from "@/lib/components/page-hero"
import Reveal from "@/lib/components/reveal"
import RoofMark from "@/lib/components/roof-mark"
import { Eyebrow } from "@/lib/components/section-heading"
import { formatPostDate, postArchiveHref, posts } from "@/lib/content"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description:
    "Field notes from CHK Construction for NYC property owners and managers: codes and compliance, roofs, facades, concrete and interior work.",
  path: "/blog",
})

// DRAFT: posts currently live on chkconstruction.com, so every link opens there
// in a new tab. TODO(mentor): decide whether posts move onto this site.
const newTab = <span className="sr-only"> (opens on chkconstruction.com in a new tab)</span>

export default function BlogPage() {
  const [latest, ...older] = posts

  return (
    <>
      <PageHero
        page="Blog"
        sheet="4"
        title="Field notes."
        lead="Practical advice for NYC property owners and managers on codes, compliance, roofs, facades and what to expect from a job."
      />

      <section className="bg-paper py-16 md:py-24">
        <div className="container">
          {/* Latest post */}
          <Reveal>
            <a
              href={latest.href}
              target="_blank"
              rel="noreferrer"
              className="bg-grid-dark group relative block overflow-hidden px-6 py-10 text-white sm:px-12 sm:py-14"
            >
              <p className="flex items-center gap-3 font-display text-xs font-bold uppercase tracking-[0.16em] text-amber">
                <RoofMark />
                Latest · <time dateTime={latest.date}>{formatPostDate(latest.date)}</time>
              </p>
              <h2 className="mt-5 max-w-[900px] font-display text-[clamp(1.6rem,3.4vw,2.75rem)] font-extrabold leading-tight">
                {latest.title}
                {newTab}
              </h2>
              <span className="mt-8 inline-flex font-display text-sm font-bold uppercase tracking-[0.06em] underline decoration-orange decoration-2 underline-offset-[6px] transition-colors group-hover:text-amber">
                Read the post →
              </span>
              {/* Oversized roofline accent */}
              <svg
                viewBox="0 0 22 14"
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-10 hidden w-72 opacity-[0.15] transition-transform duration-500 group-hover:-translate-y-2 md:block"
              >
                <path d="M0 14L11 0L22 14H17L11 6.5L5 14Z" fill="#F28A22" />
              </svg>
            </a>
          </Reveal>

          {/* Older posts */}
          <ul className="mt-12 border-b-[1.5px] border-charcoal">
            {older.map((post, index) => (
              <li
                key={post.href}
                className={index === 0 ? "border-t-[1.5px] border-charcoal" : "border-t border-steel-200"}
              >
                <a
                  href={post.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid gap-2 py-6 sm:grid-cols-[170px_minmax(0,1fr)_auto] sm:items-baseline sm:gap-8"
                >
                  <time
                    dateTime={post.date}
                    className="font-display text-xs font-bold uppercase tracking-[0.16em] text-steel-600"
                  >
                    {formatPostDate(post.date)}
                  </time>
                  <span className="font-display text-lg font-bold leading-snug transition-colors group-hover:text-orange-deep sm:text-xl">
                    {post.title}
                    {newTab}
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden text-2xl text-orange transition-transform group-hover:translate-x-1 sm:block"
                  >
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <a
            href={postArchiveHref}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex py-3 font-display text-sm font-bold uppercase tracking-[0.06em] underline decoration-orange decoration-2 underline-offset-[6px] transition-colors hover:text-orange-deep"
          >
            Older posts on chkconstruction.com →<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-grid-dark border-b-4 border-orange py-20 text-white md:py-24">
        <div className="container grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow tone="dark" className="mb-4">
              Newsletter
            </Eyebrow>
            <h2 className="font-display text-h2 font-extrabold uppercase">Get field notes by email.</h2>
            <p className="mt-5 text-lg text-steel-100">Building tips, NYC compliance updates and recent jobs.</p>
          </div>
          <NewsletterForm size="large" />
        </div>
      </section>
    </>
  )
}
