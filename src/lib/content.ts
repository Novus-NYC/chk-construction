import { site } from "@/lib/site"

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
  // Longer description for the Services page.
  intro: string
  // TODO(client): confirm each list. Items are based on CHK's job photos and blog topics.
  typicalWork: string[]
}

export const services: Service[] = [
  {
    id: "facade",
    title: "Facade Restoration",
    tagline: "Enhancing and protecting your building's exterior",
    summary: "Brick, stone and masonry repair that brings older exteriors back to sound condition.",
    intro:
      "Weather, age and city air wear down brick, stone and masonry. We repair and restore exteriors so they look right, stay watertight and keep the people below safe. A restored facade also adds to the value of the property.",
    // First four from CHK's facade flyer; the rest from their job photos.
    typicalWork: [
      "Cleaning and repairing exterior surfaces",
      "Crack and damage restoration",
      "Weatherproofing and waterproofing",
      "Protective coatings for durability",
      "Brick, masonry and fire escape repair",
      "Suspended scaffold work",
    ],
  },
  {
    id: "roofing",
    title: "Roofing & Waterproofing",
    tagline: "Protection you can count on",
    summary: "Roof repair, replacement and coatings that keep water out of roofs, walls and foundations.",
    intro:
      "A small leak today is a ceiling, a wall or a foundation tomorrow. We find where water is getting in and stop it, from flat roof coatings to full replacements.",
    typicalWork: ["Roof repair and replacement", "Flat roof coatings", "Leak investigation", "Wall and foundation waterproofing"],
  },
  {
    id: "concrete",
    title: "Concrete Work",
    tagline: "Strong foundations, stunning finishes",
    summary: "Foundations, slabs, sidewalks and steps, poured and finished to carry weight for decades.",
    intro:
      "Concrete carries everything else. We form, pour and finish it to take decades of weight, weather and foot traffic.",
    typicalWork: ["Sidewalks and curbs", "Steps and stoops", "Slabs and foundations", "Structural concrete repair"],
  },
  {
    id: "interior",
    title: "Interior Remodeling",
    tagline: "Transforming spaces with precision and style",
    summary: "Floors, kitchens, baths and full renovations for homes, apartments and commercial spaces.",
    intro:
      "From one room to a full renovation, we plan the work, protect the space and finish it cleanly in homes, apartments and commercial spaces.",
    typicalWork: ["Flooring repair and replacement", "Kitchens and bathrooms", "Full renovations", "Work in occupied buildings"],
  },
]

export type Sector = {
  id: "house" | "commercial" | "apartment" | "tower" | "public" | "venue"
  title: string
  caption: string
}

// The six sectors listed on chkconstruction.com's Services page.
export const sectors: Sector[] = [
  { id: "house", title: "Family houses", caption: "Homes kept dry, sound and comfortable." },
  { id: "commercial", title: "Commercial buildings", caption: "Storefronts and mixed-use buildings that stay open for business." },
  { id: "apartment", title: "Apartment buildings", caption: "Multi-family buildings maintained for the people who live there." },
  { id: "tower", title: "Offices and towers", caption: "Exterior and interior work, at any height." },
  { id: "public", title: "Public buildings", caption: "Accessible, resilient spaces for the community." },
  { id: "venue", title: "Sports and arts facilities", caption: "Venues built to welcome large audiences." },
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
  // Street-level photo of the building itself (not of CHK's work).
  building: Photo
  // Short description of the job. From the design reference: shown on the live
  // site only once CHK confirms it (scopeConfirmed), see drafts.ts.
  scope: string
  scopeConfirmed?: boolean
  // TODO(client): fill in per job. Missing details show placeholders in drafts and are hidden otherwise.
  details?: { building: string; duration: string; result: string }
}

// Addresses listed under "Our Projects" on chkconstruction.com.
// Building photos supplied December 2026, matched to addresses in the order they
// were sent (71-11 is confirmed by the number on the awning).
// TODO(client): confirm each photo, the scope lines, and whether we may use the
// photos (they look like listing or Street View images, which may be copyrighted).
export const projectLog: ProjectAddress[] = [
  {
    address: "321 W 44th St",
    area: "Manhattan",
    scope: "Courtyard facade repair",
    building: {
      src: "/images/buildings/321-w-44th-st.jpg",
      alt: "Looking up at a tan brick loft building with large multi-pane windows",
    },
  },
  {
    address: "71-11 Yellowstone Blvd",
    area: "Queens",
    scope: "Facade restoration, 7 stories",
    building: {
      src: "/images/buildings/71-11-yellowstone-blvd.jpg",
      alt: "Entrance of a red brick apartment building with a maroon awning marked 71-11",
    },
  },
  {
    address: "104-24 71st Ave",
    area: "Queens",
    scope: "Brick and fire escape work",
    building: {
      src: "/images/buildings/104-24-71st-ave.jpg",
      alt: "Tudor-style brick and stone apartment building with an arched entrance and front garden",
    },
  },
  {
    // TODO(client): confirm the house number and borough for Coronado Ct.
    address: "Coronado Ct",
    area: "New York",
    scope: "Exterior wall coating",
    building: {
      src: "/images/buildings/coronado-ct.jpg",
      alt: "Looking up at two tall tan brick apartment towers",
    },
  },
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
  {
    title: "Spring Building Inspection Checklist for NYC, NJ, and CT Properties",
    date: "2026-05-09",
    href: "https://chkconstruction.com/?p=680",
  },
  {
    title: "Interior Remodeling for Occupied Buildings: How to Renovate Without Disrupting Tenants or Staff?",
    date: "2026-04-29",
    href: "https://chkconstruction.com/?p=675",
  },
  {
    title: "Concrete Sidewalk, Slab, or Structural Repair: What Type of Concrete Work Does Your Property Need?",
    date: "2026-04-20",
    href: "https://chkconstruction.com/?p=672",
  },
  {
    title: "Roof Leak or Waterproofing Failure? How to Tell What's Really Causing the Problem?",
    date: "2026-04-12",
    href: "https://chkconstruction.com/?p=669",
  },
  {
    title: "How NYC Property Owners Can Spot Facade Problems Before They Become Expensive Repairs?",
    date: "2026-04-04",
    href: "https://chkconstruction.com/?p=664",
  },
  {
    title: "The Property Manager's Guide to Capital Improvement Planning",
    date: "2026-03-26",
    href: "https://chkconstruction.com/?p=658",
  },
  {
    title: "Fire Escape Repair & Certification: Safety Standards for Tri-State Landlords",
    date: "2026-03-20",
    href: "https://chkconstruction.com/?p=653",
  },
  {
    title: "Adaptive Reuse: Converting Queens Warehouses into Offices",
    date: "2026-03-12",
    href: "https://chkconstruction.com/?p=650",
  },
]

// Full post archive on the current site (more posts than listed above).
export const postArchiveHref = "https://chkconstruction.com/?page_id=419"

// "May 28, 2026" style, no leading zeroes.
export function formatPostDate(isoDate: string) {
  return new Date(`${isoDate}T12:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })
}

export type Rating = {
  platform: "Google" | "HomeAdvisor" | "Thumbtack"
  // CHK's profile on that platform, where the reviews can be read.
  href: string
  // Average out of 5.
  score: number
  count: number
}

// Overall ratings on each review platform, as of December 2026.
// TODO(client): update these numbers before launch and whenever they change.
export const ratings: Rating[] = [
  // Google: the Maps listing (business name search) shows the reviews. A search-results URL
  // carries session codes and can break. TODO(client): ask for the share link from their
  // Google Business Profile (it looks like https://g.page/r/...) and use that instead.
  { platform: "Google", score: 5, count: 18, href: site.mapsHref },
  { platform: "HomeAdvisor", score: 4.8, count: 25, href: "https://www.homeadvisor.com/rated.ChkConstruction.86642190.html" },
  {
    platform: "Thumbtack",
    score: 5,
    count: 14,
    href: "https://www.thumbtack.com/ny/east-elmhurst/masonry-contractors/chk-construction-corp/service/528063459328786436",
  },
]

export const totalReviewCount = ratings.reduce((sum, rating) => sum + rating.count, 0)

// "5.0", "4.8"
export function formatScore(score: number) {
  return score.toFixed(1)
}

export type Review = {
  // First name and last initial, as HomeAdvisor shows them. Google usernames kept as written.
  name: string
  quote: string
  // What CHK did, from the review itself or the platform's job category.
  job?: string
  source: "Google" | "HomeAdvisor"
}

// Real customer reviews from CHK's Google Business profile and HomeAdvisor page (copied December 2026).
// Quotes are the reviewers' own words. Longer ones are trimmed to whole sentences.
// Only edits: Fernando's em dash became a period (site style) and a stray space
// before a comma in Adnan's was removed.
// Every review below is 5 stars. Left out: one Google review that only says "Good job".
export const featuredReview: Review = {
  name: "Fernando V.",
  quote:
    "Had a leak in my roof that just wouldn't go away. Herman's team came through and finally got it done right. They found the source fast, fixed it properly, and fully waterproofed the area. We've had some heavy rain since, and not a single issue. Reliable, professional, and solid work. Highly recommend!",
  job: "Roof leak and waterproofing",
  source: "Google",
}

export const reviews: Review[] = [
  {
    name: "Jarret S.",
    quote:
      "They inspected the roof, found the source of the leak, and repaired it properly instead of doing a quick patch. After multiple heavy rains, the leak is completely gone.",
    job: "Roof leak repair",
    source: "Google",
  },
  {
    name: "Squash",
    quote:
      "Got a roof replaced at our home on the upper west side. They did a great job. Will be using them again for our facade cracks!",
    job: "Roof replacement",
    source: "Google",
  },
  {
    name: "Suraj K.",
    quote:
      "Got our roof replaced recently and they did an incredible job to make sure everything was done perfectly. Will continue using them",
    job: "Commercial flat roof",
    source: "HomeAdvisor",
  },
  {
    name: "Mugheer B.",
    quote: "Hired them to replace flooring of my home, did an amazing job with it and efficiently as well.",
    job: "Flooring replacement",
    source: "Google",
  },
  {
    name: "Haron S.",
    quote:
      "The service they provided was super clean and fast. They offered me the best price. The workers were very professional and experienced.",
    job: "Roofing",
    source: "HomeAdvisor",
  },
  {
    name: "Adnan S.",
    quote: "All the work was completed on time, with very good workmanship.",
    source: "HomeAdvisor",
  },
]
