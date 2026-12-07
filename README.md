# CHK Construction Corp.

Website for CHK Construction Corp., a contractor in Elmhurst, Queens, doing facade restoration, roofing and waterproofing, concrete work and interior remodeling across New York, New Jersey and Connecticut since 1999.

---

## Pages

| Route | What it does |
| --- | --- |
| `/` | Elevation hero, the four trades, how CHK works, project preview, latest posts, estimate form |
| `/about` | Story, promises, process and service area |
| `/services` | Each trade in detail, the six building types CHK works on |
| `/projects` | Job photos filterable by trade, plus the project address log |
| `/blog` | Latest posts (currently link out to chkconstruction.com) and newsletter signup |
| `/contact` | Full estimate form, contact details, map, what happens next. `/contact?service=roofing` preselects a service |

Also: a branded 404 page, `sitemap.xml`, `robots.txt`, favicon, Apple touch icon and a social preview image.

## Tech stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS 3

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # production build, run before every commit
```

## Where things live

- `src/lib/site.ts`: business details (phone, email, address, hours, social links, domain). Change a fact here and it updates everywhere.
- `src/lib/content.ts`: services, sectors, process steps, project photos and addresses, blog post list.
- `src/lib/metadata.ts`: `pageMetadata()` gives each page its title, description, canonical URL and social preview tags.
- `src/lib/components/`: shared pieces (navbar, footer, buttons, forms, scroll reveal). Page-specific pieces sit in `home/`, `services/` and `projects/`.
- `src/app/`: one folder per route. `globals.css` holds the base styles, grid backgrounds and animations.
- `public/images/`: logo files, job photos (`projects/`) and the social preview image (`og-image.jpg`).
