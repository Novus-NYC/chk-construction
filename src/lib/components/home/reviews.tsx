import Reveal from "@/lib/components/reveal"
import { Eyebrow } from "@/lib/components/section-heading"
import Stars from "@/lib/components/stars"
import { featuredReview, formatScore, ratings, reviews, totalReviewCount, type Review } from "@/lib/content"

function Credit({ review, stars = true, className = "" }: { review: Review; stars?: boolean; className?: string }) {
  return (
    <figcaption className={`flex flex-wrap items-baseline gap-x-3 gap-y-1 ${className}`}>
      {stars && <Stars score={5} className="mr-1 self-center text-sm" />}
      <span className="font-display font-bold text-white">{review.name}</span>
      <span className="text-sm text-steel-300">
        {review.job ? `${review.job} · ` : ""}
        {review.source}
      </span>
    </figcaption>
  )
}

// Homepage reviews: platform ratings beside one long featured quote, then a ruled
// grid of shorter quotes. All quotes and ratings are real (see content.ts).
export default function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-charcoal py-20 text-white md:py-28">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-16">
          <div>
            <Eyebrow tone="dark" className="mb-4">
              Reviews
            </Eyebrow>
            <h2 id="reviews-title" className="font-display text-h2 font-extrabold uppercase">
              Tested by
              <br /> heavy rain.
            </h2>
            <p className="mt-6 max-w-[380px] text-lg leading-relaxed text-steel-100">
              {totalReviewCount} reviews from customers across three platforms.
            </p>
            <dl className="mt-7 max-w-[420px] border-t-[1.5px] border-steel-500">
              {ratings.map((rating) => (
                <div
                  key={rating.platform}
                  className="group relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 border-b border-steel-600 py-4"
                >
                  <dt className="font-display text-sm font-bold uppercase tracking-[0.08em]">
                    {/* The link stretches over the whole row, so the row is one big tap target. */}
                    <a
                      href={rating.href}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-steel-500 underline-offset-4 transition-colors after:absolute after:inset-0 group-hover:text-amber group-hover:decoration-amber"
                    >
                      {rating.platform}
                      <span aria-hidden="true"> ↗</span>
                      <span className="sr-only"> reviews (opens in a new tab)</span>
                    </a>
                  </dt>
                  <dd className="row-span-2 font-display text-[2rem] font-extrabold leading-none">
                    {formatScore(rating.score)}
                  </dd>
                  <dd className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-steel-300">
                    <Stars score={rating.score} />
                    {rating.count} reviews
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <Reveal>
            <figure>
              <svg viewBox="0 0 22 14" aria-hidden="true" className="mb-6 w-16 sm:w-20">
                <path d="M0 14L11 0L22 14H17L11 6.5L5 14Z" fill="#F28A22" />
              </svg>
              <blockquote className="font-display text-[clamp(1.25rem,2.3vw,1.75rem)] font-semibold leading-snug">
                <p>{featuredReview.quote}</p>
              </blockquote>
              <Credit review={featuredReview} className="mt-6 border-t-2 border-orange pt-4" />
            </figure>
          </Reveal>
        </div>

        {/* Phones show the first three short quotes to keep the page moving. */}
        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <li key={review.name} className={index >= 3 ? "hidden sm:block" : ""}>
              <Reveal delay={(index % 3) * 60} className="h-full">
                <figure className="flex h-full flex-col gap-5 border-t-[3px] border-amber bg-charcoal-700 px-6 pb-6 pt-6 sm:px-7">
                  <Stars score={5} />
                  <blockquote className="text-lg leading-relaxed text-steel-100">
                    <p>{review.quote}</p>
                  </blockquote>
                  <Credit review={review} stars={false} className="mt-auto border-t border-steel-600 pt-4" />
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
