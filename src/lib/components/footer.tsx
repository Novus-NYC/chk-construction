import { novusCredit, site } from "@/lib/site"

// Temporary: business name and Novus credit now come from site.ts. Full footer comes next.
export default function Footer() {
  return (
    <footer className="bg-charcoal-900 text-steel-100">
      <div className="container flex flex-col gap-2 py-8 text-sm sm:flex-row sm:justify-between">
        <span>
          © {new Date().getFullYear()} {site.name} All rights reserved.
        </span>
        <a href={novusCredit.href} target="_blank" rel="noreferrer" className="hover:text-amber hover:underline">
          {novusCredit.label}
        </a>
      </div>
    </footer>
  )
}
