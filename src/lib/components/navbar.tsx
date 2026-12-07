"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import Logo from "@/lib/components/logo"
import { navLinks, site } from "@/lib/site"

// Sticky site header: logo, page links, phone and the estimate button.
// Below the lg breakpoint the links move into a full-height menu panel.
export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href))

  // Deepen the bar once content scrolls beneath it.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // While the menu is open: lock page scroll, close on Escape,
  // keep Tab focus inside the header, and close if the screen grows to desktop.
  useEffect(() => {
    if (!menuOpen) return

    const header = headerRef.current
    document.body.style.overflow = "hidden"
    header?.querySelector<HTMLElement>("#mobile-menu a")?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false)
        toggleRef.current?.focus()
        return
      }
      if (event.key !== "Tab" || !header) return
      const focusable = Array.from(
        header.querySelectorAll<HTMLElement>("a[href]:not([tabindex='-1']), button:not([disabled])"),
      ).filter((el) => el.offsetParent !== null)
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const desktop = window.matchMedia("(min-width: 1024px)")
    const onBreakpoint = () => desktop.matches && setMenuOpen(false)

    document.addEventListener("keydown", onKeyDown)
    desktop.addEventListener("change", onBreakpoint)
    return () => {
      document.body.style.overflow = ""
      document.removeEventListener("keydown", onKeyDown)
      desktop.removeEventListener("change", onBreakpoint)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 border-b text-white transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled || menuOpen
          ? "border-charcoal-900 bg-charcoal-900 shadow-[0_10px_30px_-18px_rgb(0_0_0/0.8)]"
          : "border-steel-700 bg-charcoal"
      }`}
    >
      <div className="container flex items-center justify-between gap-6 py-3">
        <Link href="/" onClick={closeMenu} aria-label={`${site.name}, home`} className="shrink-0">
          <Logo preload className="h-12 w-auto lg:h-[60px]" />
        </Link>

        {/* Desktop links */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-7">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`inline-block py-3 font-display text-sm font-semibold uppercase tracking-[0.06em] decoration-orange decoration-2 underline-offset-8 transition-colors hover:text-amber ${
                    isActive(link.href) ? "underline" : "hover:underline"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <a
            href={site.phone.href}
            className="hidden font-semibold transition-colors hover:text-amber xl:inline"
          >
            {site.phone.display}
          </a>

          {/* Mobile tap-to-call */}
          <a
            href={site.phone.href}
            aria-label={`Call ${site.phone.display}`}
            className="grid h-12 w-12 place-items-center border border-steel-700 transition-colors hover:border-amber hover:text-amber lg:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z"
                fill="currentColor"
              />
            </svg>
          </a>

          <Link
            href={site.estimateHref}
            onClick={closeMenu}
            className="hidden rounded-sm bg-orange px-5 py-[15px] font-display text-sm font-bold uppercase tracking-[0.04em] text-charcoal transition-colors hover:bg-amber sm:inline-block"
          >
            Get an estimate
          </Link>

          {/* Menu toggle */}
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-12 w-12 place-items-center border border-steel-700 transition-colors hover:border-amber lg:hidden"
          >
            <span aria-hidden="true" className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 h-0.5 w-5 bg-current transition-transform duration-300 ${
                  menuOpen ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-5 bg-current transition-opacity duration-200 ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-5 bg-current transition-transform duration-300 ${
                  menuOpen ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu panel: fills the screen below the bar */}
      {/* `inert` hides the closed panel from keyboard and screen readers instantly,
          so focus can move into it the moment it opens. */}
      <div
        id="mobile-menu"
        inert={!menuOpen}
        className={`bg-grid-dark absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto border-t border-steel-700 transition-[opacity,transform] duration-300 lg:hidden ${
          menuOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="container flex min-h-full flex-col py-8">
          <ul className="border-t border-steel-700">
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-steel-700">
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`flex items-center justify-between py-4 font-display text-2xl font-extrabold uppercase transition-colors hover:text-amber ${
                    isActive(link.href) ? "text-amber" : ""
                  }`}
                >
                  {link.label}
                  <span aria-hidden="true" className="text-orange">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-10">
            <Link
              href={site.estimateHref}
              onClick={closeMenu}
              className="block rounded-sm bg-orange px-6 py-[18px] text-center font-display font-bold uppercase tracking-[0.05em] text-charcoal transition-colors hover:bg-amber"
            >
              Get an estimate
            </Link>
            <a
              href={site.phone.href}
              className="mt-3 block rounded-sm border-[1.5px] border-white px-6 py-[16.5px] text-center font-display font-bold uppercase tracking-[0.05em] transition-colors hover:border-amber hover:text-amber"
            >
              Call {site.phone.display}
            </a>
            <p className="mt-6 text-center text-sm text-steel-300">{site.hours.full}</p>
          </div>
        </nav>
      </div>
    </header>
  )
}
