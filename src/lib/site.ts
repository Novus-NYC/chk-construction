// Single source of truth for CHK business details.
// Every value below is taken from chkconstruction.com (checked December 2026).
// Change a detail here and it updates everywhere on the site.

export type NavLink = {
  href: string
  label: string
}

export type SocialLink = {
  label: string
  href: string
}

export const site = {
  // TODO(mentor): confirm the launch domain. Used for canonical URLs, social previews and the sitemap.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://chkconstruction.com",
  name: "CHK Construction Corp.",
  legalName: "CHK Construction Corporation",
  // New brand line written for this site (not from chkconstruction.com).
  tagline: "Built to outlast the city.",
  foundedYear: 1999,
  serviceArea: {
    short: "NY · NJ · CT",
    long: "New York, New Jersey and Connecticut",
  },
  // TODO(client): the current site lists two numbers, (718) 728-0062 and
  // (718) 718-0062. Confirm which is correct before launch.
  phone: {
    display: "(718) 728-0062",
    href: "tel:+17187280062",
  },
  email: "herman@chkcon.com",
  address: {
    street: "23-57 83rd Street, Suite #5",
    city: "Elmhurst",
    region: "NY",
    postalCode: "11370",
  },
  // Google Maps search for the office address above.
  mapsHref: "https://www.google.com/maps/search/?api=1&query=23-57+83rd+Street+Suite+5+Elmhurst+NY+11370",
  // Embeddable Google Map of the same address (no API key needed).
  mapsEmbedSrc: "https://www.google.com/maps?q=23-57+83rd+Street,+Elmhurst,+NY+11370&output=embed",
  hours: {
    full: "Mon–Sat, 7:00 AM–8:00 PM",
    short: "Mon–Sat, 7 AM–8 PM",
  },
  social: [
    { label: "Facebook", href: "https://www.facebook.com/CHK.Construction.Corporation" },
    { label: "Instagram", href: "https://www.instagram.com/chk_construction/" },
  ] satisfies SocialLink[],
  // Primary conversion destination used by every "Get an estimate" button.
  estimateHref: "/contact",
} as const

export const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
]

export const novusCredit = {
  label: "Made by Novus",
  href: "https://novusnyc.org",
} as const
