import Link from "next/link"
import { navLinks, site } from "@/lib/site"

// Temporary: links now point to the new routes. Full sticky navbar comes next.
export default function Navbar() {
  return (
    <header className="w-full bg-charcoal text-white">
      <nav aria-label="Main" className="container flex items-center justify-between py-4">
        <Link href="/" className="font-display font-bold">
          {site.name}
        </Link>
        <div className="flex gap-6 text-sm">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
