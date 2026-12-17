# Architecture — Alka Enterprises Website

## Technical Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Language** | JavaScript (JSX) | ESNext |
| **UI Framework** | React | 19.2.6 |
| **Build Tool** | Vite | 7.3.2 |
| **Styling** | Tailwind CSS v4 | 4.1.17 |
| **Animations** | Motion (Framer Motion) | 13.1.0 |
| **Scroll Animations** | GSAP + ScrollTrigger | 3.15.0 |
| **Smooth Scroll** | Lenis | 1.3.26 |
| **Icons** | Lucide React | 1.31.0 |

## Application Architecture

This is a **multi-page React site** built with Vite. The home page (`index.html` → `main.jsx` → `App.jsx`) composes all sections with anchor-based scrolling. Every other page (`services/<slug>/`, `work/<slug>/`, `work/`, `about/`) is its own HTML entry that loads `src/page.jsx`, which picks the page from the `<body>` data attributes. There is no client-side router.

### Key Architectural Decisions

1. **Standard Vite build** — hashed JS/CSS with separate `react` and `motion` vendor chunks (see `vite.config.js`) so browsers cache them; photos and video are served from `public/`
2. **No SSR/SSG** — Pure client-side rendering; SEO handled via static meta tags and JSON-LD in `index.html`
3. **Data-driven content** — All business data (projects, services, clients, contacts) lives in `data.js` as the single source of truth
4. **Animation layering** — Three animation systems work together: CSS keyframes (ambient), GSAP ScrollTrigger (scroll-pinned), and Motion/Framer Motion (component-level)
5. **TailwindCSS v4** — Uses the new `@theme` directive and `@tailwindcss/vite` plugin (no PostCSS config needed)
6. **Security by default** — All user-supplied input is URL-encoded before being placed into external URLs (`wa.me`), `target="_blank"` links carry `rel="noreferrer"`, and no `dangerouslySetInnerHTML` is used anywhere

## Folder / File Structure

```
alka-enterprises-website-mumbaividoe/
├── index.html                  # Entry HTML with meta tags, fonts, JSON-LD
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite config: React, Tailwind, vendor chunks, one input per page folder
├── vite.seo.js                 # Build-time crawler snapshot, JSON-LD, first-paint shell, sitemap.xml, llms.txt
├── scripts/pages.mjs           # Generates work/<slug>/, work/ and about/ index.html from data.js (runs before dev/build)
├── services/<slug>/index.html  # One page per core service (hand-written meta)
├── work/                       # Generated: project index and one page per project with a photo
├── about/index.html            # Generated: about page
├── PRD.md                      # Product Requirements Document
├── Architecture.md             # This file
├── Rules.md                    # Coding standards and rules
├── Phases.md                   # Development phases
├── Design.md                   # Design system documentation
└── src/
    ├── main.jsx                # React DOM entry point
    ├── App.jsx                 # Root component, scroll/animation setup, section composition
    ├── index.css               # Global styles, Tailwind theme, animations, utilities
    ├── data.js                 # All business data: projects, services, contacts, images, NAV, page helpers
    ├── page.jsx                # Entry for every page except home
    ├── ServicePage.jsx         # /services/<slug>/
    ├── ProjectPages.jsx        # /work/ index with filter, /work/<slug>/ project page, ProjectCard
    ├── AboutPage.jsx           # /about/
    └── components/
        ├── Hero.jsx            # Hero section: video bg, blueprint overlay, navbar, CTAs
        ├── Cursor.jsx          # Custom cursor component (desktop only)
        ├── SectionsA.jsx       # Ticker, Stats, Triple, PinnedGallery
        ├── SectionsB.jsx       # Services, Featured, ProjectIndex, Lightbox
        ├── SectionsC.jsx       # Cities, Clients, DesignBuild, Scope, Spotlight, Contact, Footer
        ├── PageFrame.jsx       # Shared header, contact block and footer for non-home pages
        ├── MobileBar.jsx       # Sticky Call / WhatsApp bar on phones
        ├── brand.jsx           # LogoMark and srcSet (kept free of the motion library)
        └── ui.jsx              # Shared UI primitives: FadeIn, Reveal, Counter, Magnetic, Tilt, MoltenMesh, Label, Container
```

## Component Architecture

```
App
├── Cursor                          # Custom mouse follower
├── main
│   ├── Hero                        # Full-viewport hero with video + blueprint
│   │   ├── Blueprint (internal)    # SVG architectural drawing overlay
│   │   ├── AnimatedHeading         # Character-stagger animated title
│   │   ├── FadeIn                  # Opacity/translate fade-in wrapper
│   │   └── Magnetic                # Spring-physics button wrapper
│   ├── Ticker                      # Infinite marquee strip
│   ├── Stats                       # Animated counters section
│   ├── Triple                      # Three-column feature cards
│   ├── PinnedGallery               # GSAP scroll-pinned horizontal gallery
│   ├── Services                    # Service category cards
│   ├── Featured                    # Highlighted project cards
│   ├── Spotlight                   # Key differentiator statement
│   ├── ProjectIndex                # Full project table with filters
│   ├── Cities                      # Geographic coverage visualization
│   ├── Clients                     # Client name grid
│   ├── DesignBuild                 # Process methodology section
│   ├── Scope                       # Service scope overview
│   └── Contact                     # Contact form, phone/WhatsApp/email
├── Footer                          # Site footer
├── MobileBar                       # Sticky bottom nav (mobile only)
└── Lightbox                        # Project detail overlay
```

## Data Flow

```
data.js (single source of truth)
    ↓
App.jsx (imports data, passes to children)
    ↓
Section Components (receive data via imports or props)
    ↓
UI Primitives (stateless, receive children/props)
```

- **State Management**: React `useState` only — no external state library
- **Lightbox State**: `App.jsx` holds `active: Project | null`, passes `setActive` to `Featured` and `ProjectIndex`
- **Scroll State**: `Lenis` instance created in `App.jsx` `useEffect`, drives `ScrollTrigger.update`
- **Animation State**: Component-local `useState` for visibility/interaction states

## Integrations

| Integration | Purpose |
|-------------|---------|
| **Pexels CDN** | Placeholder project/construction imagery |
| **Google Fonts** | Inter (sans) + JetBrains Mono (mono) typography |
| **WhatsApp API** | `wa.me` deep link for instant messaging |
| **Google Maps** | Map query link in contact section |

## Security

- **Input encoding** — All contact-form fields (`name`, `phone`, `msg`) are passed through `encodeURIComponent` before being placed into the `wa.me` deep link, preventing URL/parameter injection
- **`window.open`** — Opens with `noopener,noreferrer` to sever the `opener` relationship
- **External links** — Every `target="_blank"` link includes `rel="noreferrer"`
- **No HTML injection** — No `dangerouslySetInnerHTML`, `eval`, or `document.write` anywhere in `src/`
- **Safe selector usage** — Anchor-to-element lookups in `App.jsx` wrap `document.querySelector` in `try/catch` so malformed `href` values are ignored instead of throwing
- **No secrets** — No API keys, tokens, or credentials exist in any source file

## Dependencies

### Production
- `react` / `react-dom` — UI framework
- `motion` — Component-level animations (Framer Motion)
- `gsap` — ScrollTrigger-based scroll animations
- `lenis` — Smooth scroll engine
- `lucide-react` — Icon library

### Development
- `vite` — Build tool and dev server
- `@vitejs/plugin-react` — React Fast Refresh
- `@tailwindcss/vite` — Tailwind CSS v4 Vite integration
- `tailwindcss` — Utility-first CSS framework

## Deployment Approach

1. **Build**: `npm run build` → `dist/index.html` plus hashed files in `dist/assets/`, and everything from `public/`
2. **Caching**: `vercel.json` marks `/assets/*` immutable and caches `/projects/*` and `/videos/*` for a week
3. **Hosting**: Can be deployed to any static host (Netlify, Vercel, GitHub Pages, shared hosting, or simply served as a static HTML file)
4. **No server required**: The output is static files
5. **Preview**: `npm run preview` for local production preview
