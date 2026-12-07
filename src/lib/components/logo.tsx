import Image from "next/image"
import { site } from "@/lib/site"

type LogoProps = {
  // "onDark" has white lettering, "onLight" has charcoal lettering.
  variant?: "onDark" | "onLight"
  className?: string
  // Set true only where the logo is visible on first load (the navbar).
  preload?: boolean
}

const sources = {
  onDark: "/images/logo-on-dark.png",
  onLight: "/images/logo-on-light.png",
}

// The CHK logo at its true 1710 x 1234 proportions. Set the height with className.
export default function Logo({ variant = "onDark", className = "h-12 w-auto", preload = false }: LogoProps) {
  return (
    <Image
      src={sources[variant]}
      alt={site.name}
      width={1710}
      height={1234}
      preload={preload}
      sizes="140px"
      className={className}
    />
  )
}
