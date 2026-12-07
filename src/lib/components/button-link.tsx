import Link from "next/link"
import type { ReactNode } from "react"

type Variant = "primary" | "outlineLight" | "dark" | "text"

type ButtonLinkProps = {
  href: string
  children: ReactNode
  variant?: Variant
  className?: string
}

const base = "inline-flex items-center justify-center gap-2 font-display font-bold uppercase transition-colors"

const variants: Record<Variant, string> = {
  // Orange: the main action on any background.
  primary: `${base} rounded-sm bg-orange px-7 py-[18px] text-[15px] tracking-[0.05em] text-charcoal hover:bg-amber`,
  // White outline: secondary action on dark backgrounds.
  outlineLight: `${base} rounded-sm border-[1.5px] border-white px-[26px] py-[16.5px] text-[15px] tracking-[0.05em] text-white hover:border-amber hover:text-amber`,
  // Charcoal: action on orange backgrounds.
  dark: `${base} rounded-sm bg-charcoal px-7 py-[18px] text-[15px] tracking-[0.05em] text-white hover:bg-charcoal-900`,
  // Underlined text link with arrow, e.g. "All services →".
  text: `${base} py-3 text-sm tracking-[0.06em] underline decoration-orange decoration-2 underline-offset-[6px] hover:text-orange-deep`,
}

// A link styled as a button. Uses next/link for internal pages.
export default function ButtonLink({ href, children, variant = "primary", className = "" }: ButtonLinkProps) {
  return (
    <Link href={href} className={`${variants[variant]} ${className}`}>
      {children}
    </Link>
  )
}
