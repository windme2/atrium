# Atrium

### An interior design studio site you can browse end to end, from the first scroll to the project brief in your hands.

Atrium is a demo website for a fictional architectural interior design studio in Bangkok. It is built to feel like a real studio launch: six case-study projects, a material palette, a services explorer, a four-stage process, legal pages and a contact form that turns your enquiry into a downloadable brief. Nothing leaves the browser. Saved projects live in `localStorage`, and the form sends nothing unless you point it at your own endpoint.

![Hero](docs/hero.jpg)

| Projects | Project page | Services |
| --- | --- | --- |
| ![Project index with type filters](docs/projects.jpg) | ![Sathorn Boardroom case study](docs/project.jpg) | ![Services explorer](docs/services.jpg) |

## Languages

The site is bilingual: English (default) and Thai. Every URL carries its language, `/en/…` and `/th/…`, and `/` redirects to `/en`. The header switch (`EN TH`) keeps you on the same page.

- **Headings stay English.** Section titles, project and material names, card and tab titles and the hero line are English on Thai pages. Body copy, labels, buttons and form fields are Thai.
- **Loan and technical words stay English** where Thai studios use them that way: brief, concept, tender, FF&E, millwork, styling, workshop, hospitality, flagship store, 2700K, NRC and so on.
- **Fully translated.** Navigation, home, services, process, materials, studio, contact, FAQ, the six project pages and their drawer, saved projects, the privacy policy and terms, 404 and error pages, tab titles and hreflang. The Thai legal text is a translation for convenience (the page says the English version prevails) and should be reviewed by counsel before real use.
- **Where the words live.** UI strings: `src/i18n/dictionaries/en.ts` and `th.ts` (Thai must satisfy the English shape, so a missing key is a type error). Long-form copy: English in `src/data/studio-content.ts`, Thai in `src/data/content.th.ts` (site copy, image captions) and `src/data/projects.th.ts` (the six projects, design notes), merged by `src/i18n/content.ts`. The privacy policy and terms are English in their page files and Thai in `src/data/legal.th.tsx`. Server components call `getLocale()`; client components call `useLocale()`.
- **Thai typography.** Inter lists first so Latin letters match the English pages, with Noto Sans Thai supplying the Thai glyphs. Tracking, line-height and the uppercase label style are reset for Thai in `globals.css` (`:lang(th)`).

## Features

**Browse the work**

- The home page opens on a slideshow of four projects that advances on its own and can be paged by hand.
- The home page runs in order: hero, selected projects, services, process, materials, a short studio introduction and the contact form.
- **Selected projects** previews three projects; `/projects` lists all six and filters by type (workspace, residential, hospitality, exhibition).
- Each project has its own statically generated page with key facts, the design concept, annotated design notes, the materials used, a gallery of detail crops and links to the previous and next project.
- Save any project to your **collection** from a card or its page. The collection persists in the browser and is attached to your enquiry as inspiration.

**Materials, services and process**

- The material palette covers board-formed concrete, white oak, blackened steel and wool, each with origin, finish and care notes at `/materials`.
- The services explorer switches between spatial architecture, lighting and acoustics, and bespoke furniture, and lists three engagement models.
- The process section walks through four stages, from brief to handover, with deliverables and a typical timeline for each.

**Enquire and trust**

- The contact form builds a plain-text brief in the browser that you can read and download. Set an endpoint and the same form submits for real.
- An eight-question FAQ on `/services` and `/contact` covers timeline, budget, scope, working outside Bangkok and visiting the material library, with `FAQPage` structured data.
- `/studio` covers the story, principles, craft, recognition and the Bangkok studio. `/privacy` and `/terms` are PDPA-style pages with a table of contents.

**Polish**

- A fixed header, transparent over the hero and solid after it, that marks the page you are on, plus a scroll-progress bar.
- Motion with a purpose, all on slow, non-bouncy easing: staggered reveals, word-by-word headline reveals, gentle image parallax, count-up stats, a page crossfade, a project card that morphs into its cover (View Transitions), subtle magnetic call-to-action buttons (mouse only, 8px at most) and drawers you can swipe closed on touch. The header stays fixed during page changes. `prefers-reduced-motion` switches animation off.
- Skip link, visible focus rings, keyboard-operable menus and dialogs, and semantic landmarks throughout.

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack, Cache Components, Partial Prefetching) and React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Motion (`framer-motion`) and React View Transitions for page changes |
| Icons | `lucide-react` |
| Typography | Inter Variable, self-hosted through Fontsource, so no font requests leave the site |

The studio, its address, the legal entity and every project are fictional. The imagery is AI-generated: each project is one visualisation, and its gallery is a set of detail crops of that image, labelled as such on the page.

## Getting started

This project requires Node.js 22.12 or later and pnpm. To install the pinned pnpm version, run `npm install --global pnpm@10.28.0`.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Build for production |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Lint with ESLint |
| `pnpm typecheck` | Type-check with TypeScript |
| `pnpm format` | Format with Prettier (`pnpm format:check` only checks) |

There is no test suite yet. `pnpm lint`, `pnpm typecheck`, `pnpm format:check` and `pnpm build` are the checks to run before shipping a change.

### Configuration

All variables are optional and read at build time.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical address for metadata, Open Graph and structured data. Defaults to `https://atrium.example`. |
| `NEXT_PUBLIC_STUDIO_EMAIL` | Studio contact address shown in the footer, contact page and legal pages. |
| `NEXT_PUBLIC_INQUIRY_ENDPOINT` | Where the contact form POSTs its JSON. Must be an `https://` URL or a same-origin path such as `/api/enquiry`. Anything else is ignored. |

## Notes

**Demo, not indexed.** Every page sends `noindex, nofollow` through metadata and an `X-Robots-Tag` header, and `robots.txt` disallows all crawlers. Remove these from `src/app/[lang]/layout.tsx`, `next.config.ts` and `src/app/robots.ts` before launch. Have the privacy policy and terms reviewed by a lawyer before using them on a real site.

**Security headers.** `next.config.ts` sends a Content-Security-Policy (`default-src 'self'`, no framing, no plugins, form posts only to the same origin), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` and HSTS, and turns off the `X-Powered-By` header. The CSP allows inline scripts because Next.js injects its bootstrap inline; tighten it with nonces if you add a backend. When `NEXT_PUBLIC_INQUIRY_ENDPOINT` is set, its origin is added to `connect-src` automatically. JSON-LD is serialised with `<` escaped, and external links carry `rel="noopener noreferrer"`.

**The form.** Without an endpoint, submitting the form shows the brief as text and offers it as a `.txt` download built from a `data:` URL, so nothing is stored or sent. Fields are length-limited, but that is a convenience, not validation: a real endpoint must validate and rate-limit on the server.

**Adding a project.** `src/data/studio-content.ts` holds the brand, navigation, materials, projects, services, process, FAQ, studio copy and legal entity; `src/data/design-notes.ts` holds the annotated hotspots shown on project pages. Add an entry to `projects` and, if it needs a new photograph, to `crops`; the index, filters and static project page pick it up. Add its Thai copy to `src/data/projects.th.ts` (missing text falls back to English). The home preview shows the first three projects, and the slideshow is the `slideIds` list in `src/components/Hero.tsx`.

**The collection.** Saved projects are stored as an array of project ids under `atrium.saved` in `localStorage` and re-resolved against the built-in project list on load, so a tampered or stale value can never inject content. It is kept in a small context provider (`src/components/Providers.tsx`); the server render always starts empty so the pre-rendered HTML and first client render match.

**Rendering.** Most routes are pre-rendered. Project pages are generated from `generateStaticParams`, and `src/proxy.ts` sends unknown slugs to the not-found page so they answer with a real 404 (the page itself streams, which would fix the status at 200).

## Where things are

- `src/app/[lang]/` holds the route folders, the root layout and the error and not-found pages; `src/app/` keeps the global styles, `robots.txt` and icons. `src/proxy.ts` sends unprefixed URLs to `/en` and unknown projects to the not-found page. `src/i18n/` holds the language config, dictionaries, content merge and metadata helpers.
- `src/components/` holds the sections and shared pieces: `Hero`, `SelectedSpaces`, `Materiality`, `Disciplines`, `Process`, `Commission` (the contact form), `Faq`, `Navbar`, `Footer`, `MonographDrawer`, `Collection` and the legal page template.
- `src/data/` holds all copy and project data.
- `src/lib/motion.ts` holds the shared easing curve and swipe-dismiss thresholds; `src/lib/utils.ts` holds the class helper and gallery layout helpers. The motion components (`Reveal`, `Stagger`, `TextReveal`, `Parallax`, `CountUp`, `Magnetic`) live in `src/components/`; the page-change crossfade boundary is in `src/app/[lang]/layout.tsx` with its CSS in `globals.css`.
- `public/images/` holds the project photography and the 1200×630 Open Graph image; `docs/` holds the README screenshots.

## License

© 2026 Atrium by windyoncloud. All rights reserved.
