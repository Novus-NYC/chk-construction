// Repeated content used across pages. Pages loop over these lists instead of
// copying markup. Business facts (phone, address, hours) live in site.ts.

export type Photo = {
  src: string
  alt: string
}

export type Service = {
  id: "facade" | "roofing" | "concrete" | "interior"
  title: string
  // Tagline from chkconstruction.com.
  tagline: string
  summary: string
  // No photo yet means the card shows a drawn illustration instead.
  photo?: Photo
}

export const services: Service[] = [
  {
    id: "facade",
    title: "Facade Restoration",
    tagline: "Enhancing and protecting your building's exterior",
    summary: "Brick, stone and masonry repair that brings older exteriors back to sound condition.",
    photo: {
      src: "/images/projects/courtyard-brick-repair.jpg",
      alt: "Two CHK workers on a suspended scaffold repairing a brick courtyard wall",
    },
  },
  {
    id: "roofing",
    title: "Roofing & Waterproofing",
    tagline: "Protection you can count on",
    summary: "Roof repair, replacement and coatings that keep water out of roofs, walls and foundations.",
    photo: {
      src: "/images/projects/flat-roof-coating.jpg",
      alt: "Freshly coated flat roof with neighboring city rooftops behind it",
    },
  },
  {
    id: "concrete",
    title: "Concrete Work",
    tagline: "Strong foundations, stunning finishes",
    summary: "Foundations, slabs, sidewalks and steps, poured and finished to carry weight for decades.",
    // TODO(client): no concrete job photo yet.
  },
  {
    id: "interior",
    title: "Interior Remodeling",
    tagline: "Transforming spaces with precision and style",
    summary: "Floors, kitchens, baths and full renovations for homes, apartments and commercial spaces.",
    photo: {
      src: "/images/projects/floorboard-repair.jpg",
      alt: "Two CHK workers repairing original wood floorboards in an emptied room",
    },
  },
]

export type ProcessStep = {
  title: string
  body: string
}

// Listen, Plan, Build. Shown on the homepage and About page.
export const processSteps: ProcessStep[] = [
  {
    title: "Listen",
    body: "We walk the site with you and get clear on your vision, your budget and your timeline.",
  },
  {
    title: "Plan",
    body: "A clear scope and schedule, with reliable, timely project management from day one.",
  },
  {
    title: "Build",
    body: "Precision, quality and integrity on site. Work designed to last, finished on schedule.",
  },
]

export type ProjectAddress = {
  address: string
  area: string
}

// Addresses listed under "Our Projects" on chkconstruction.com.
export const projectLog: ProjectAddress[] = [
  { address: "321 W 44th St", area: "Manhattan" },
  { address: "71-11 Yellowstone Blvd", area: "Queens" },
  { address: "104-24 71st Ave", area: "Queens" },
  // TODO(client): confirm the house number and borough for Coronado Ct.
  { address: "Coronado Ct", area: "New York" },
]

export type ProjectPhoto = Photo & {
  title: string
  category: Service["id"]
}

export const projectPhotos: ProjectPhoto[] = [
  {
    title: "Seven-story facade from a suspended scaffold",
    category: "facade",
    src: "/images/projects/seven-story-facade.jpg",
    alt: "CHK crew on a suspended scaffold at the top of a seven-story brick apartment building",
  },
  {
    title: "Courtyard brick repair",
    category: "facade",
    src: "/images/projects/courtyard-brick-repair.jpg",
    alt: "Two CHK workers on a suspended scaffold repairing a brick courtyard wall",
  },
  {
    title: "Fire escape and brick work",
    category: "facade",
    src: "/images/projects/fire-escape-brick.jpg",
    alt: "CHK workers on a fire escape on a brick apartment building",
  },
  {
    title: "Rooftop rigging for a scaffold drop",
    category: "facade",
    src: "/images/projects/rooftop-rigging.jpg",
    alt: "Scaffold outrigger beams rigged on a building rooftop",
  },
  {
    title: "Exterior wall coating",
    category: "facade",
    src: "/images/projects/exterior-wall-coating.jpg",
    alt: "CHK crew preparing an exterior stucco wall for coating",
  },
  {
    title: "Flat roof coating",
    category: "roofing",
    src: "/images/projects/flat-roof-coating.jpg",
    alt: "Freshly coated flat roof with neighboring city rooftops behind it",
  },
  {
    title: "Original floorboard repair",
    category: "interior",
    src: "/images/projects/floorboard-repair.jpg",
    alt: "Two CHK workers repairing original wood floorboards in an emptied room",
  },
]

export type Post = {
  title: string
  date: string // ISO date, e.g. "2026-05-28"
  href: string
}

// Latest posts from chkconstruction.com.
// TODO(mentor): decide whether posts move onto this site or keep linking out.
export const posts: Post[] = [
  {
    title: "Local Law, DOB, and Compliance Prep: How Property Managers Can Avoid Last-Minute Construction Emergencies",
    date: "2026-05-28",
    href: "https://chkconstruction.com/?p=687",
  },
  {
    title: "When Should You Repair vs. Replace a Commercial Roof in the Tri-State Area?",
    date: "2026-05-18",
    href: "https://chkconstruction.com/?p=684",
  },
]

// "May 28, 2026" style, no leading zeroes.
export function formatPostDate(isoDate: string) {
  return new Date(`${isoDate}T12:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })
}
