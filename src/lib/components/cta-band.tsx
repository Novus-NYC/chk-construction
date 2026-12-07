import ButtonLink from "@/lib/components/button-link"
import { site } from "@/lib/site"

// Orange closing band used at the end of inner pages.
export default function CtaBand() {
  return (
    <section className="bg-gradient-to-r from-orange to-amber text-charcoal">
      <div className="container flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-20">
        <div>
          <h2 className="font-display text-h2 font-extrabold uppercase">Got a building that needs work?</h2>
          <p className="mt-3 text-lg">
            Call{" "}
            <a href={site.phone.href} className="font-semibold underline underline-offset-4 hover:no-underline">
              {site.phone.display}
            </a>{" "}
            · {site.hours.short}
          </p>
        </div>
        <ButtonLink href={site.estimateHref} variant="dark" className="shrink-0 self-start md:self-auto">
          Request an estimate →
        </ButtonLink>
      </div>
    </section>
  )
}
