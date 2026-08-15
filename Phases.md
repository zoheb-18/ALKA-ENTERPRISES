# Phases — Alka Enterprises Website

## Phase 1: Foundation & Setup

### Objective
Establish the project skeleton, development environment, design system, and core layout structure.

### Tasks
- [x] Initialize Vite + React + TypeScript project
- [x] Configure Tailwind CSS v4 with `@tailwindcss/vite` plugin
- [x] Set up `vite-plugin-singlefile` for single-file output
- [x] Configure TypeScript with strict mode, path aliases (`@/`)
- [x] Set up `index.html` with meta tags, Open Graph, JSON-LD structured data, Google Fonts
- [x] Create `src/index.css` with Tailwind theme tokens (colors, fonts)
- [x] Create `src/data.ts` with all business data (projects, services, contacts, images)
- [x] Create `src/utils/cn.ts` utility for class merging
- [x] Create `src/main.tsx` entry point

### Expected Result
A running development server with the design system in place, all business data modelled, and the project structure ready for component development.

### Completion Criteria
- `npm run dev` starts without errors
- Tailwind theme tokens are applied
- All project/service/contact data is typed and exported
- TypeScript compiles with zero errors

---

## Phase 2: Core UI Primitives & Animations

### Objective
Build the reusable UI primitives and animation utilities that all sections depend on.

### Tasks
- [x] Build `FadeIn` component — delayed opacity/translate animation
- [x] Build `AnimatedHeading` — character-stagger reveal effect
- [x] Build `Reveal` component — scroll-triggered fade with Motion/Framer Motion
- [x] Build `Counter` component — animated number counter with `useInView`
- [x] Build `Magnetic` component — spring-physics button with mouse tracking
- [x] Build `Tilt` component — perspective tilt card with mouse tracking
- [x] Build `MoltenMesh` component — ambient drifting gradient blobs
- [x] Build `Label` component — section label with mono font and divider
- [x] Create `useReducedMotion` hook — `prefers-reduced-motion` detection
- [x] Build `Cursor` component — custom cursor follower (desktop only)
- [x] Define CSS keyframe animations: `gridDrift`, `drift1/2/3`, `breathe`, `statPulse`, `marquee`, `draw`
- [x] Define utility classes: `liquid-glass`, `blueprint-grid`, `blob`, `mono`, `hide-scroll`

### Expected Result
A library of polished, reusable animation primitives that can be composed into any section.

### Completion Criteria
- All primitives render correctly in isolation
- Reduced motion mode disables all animations
- No TypeScript errors

---

## Phase 3: Hero & Navigation

### Objective
Build the full-viewport hero section with video background, blueprint overlay, and responsive navigation.

### Tasks
- [x] Create `Hero` component with full-viewport video background
- [x] Add poster image fallback for reduced motion / slow connections
- [x] Implement parallax blueprint grid overlay (mouse-tracking)
- [x] Build animated blueprint SVG elevation drawing (line-draw animation)
- [x] Create desktop navigation with anchor links
- [x] Create mobile hamburger menu with slide-down panel
- [x] Add `liquid-glass` navbar with scroll-based shadow
- [x] Add hero content: animated heading, subtitle, three CTA buttons
- [x] Wire up `Magnetic` buttons for CTAs (Discuss a Project, View Our Work, WhatsApp)
- [x] Add breathing glow effect behind primary CTA

### Expected Result
A stunning, immersive hero section with video, blueprint overlays, parallax effects, and clear navigation.

### Completion Criteria
- Video plays on desktop, poster shows on reduced-motion
- Blueprint SVG draws on page load
- Parallax responds to mouse movement
- Navigation works on mobile and desktop
- All CTAs link to correct sections

---

## Phase 4: Content Sections A (Ticker → PinnedGallery)

### Objective
Build the first batch of content sections below the hero.

### Tasks
- [x] Build `Ticker` — infinite scrolling marquee with company accolades
- [x] Build `Stats` — animated counter section (years, projects, cities, sq.ft)
- [x] Build `Triple` — three-column feature cards highlighting core capabilities
- [x] Build `PinnedGallery` — GSAP ScrollTrigger pinned horizontal gallery
- [x] Wire up all sections with `MoltenMesh` backgrounds where needed
- [x] Add `Reveal` animations to all section headings and content

### Expected Result
A flowing sequence of sections from ticker to gallery, with scroll-triggered animations and ambient effects.

### Completion Criteria
- Ticker scrolls infinitely and pauses on hover
- Stats counters animate when scrolled into view
- Gallery pins and scrolls horizontally
- All animations respect reduced motion

---

## Phase 5: Content Sections B (Services → Lightbox)

### Objective
Build the services showcase, featured projects, and project detail lightbox.

### Tasks
- [x] Build `Services` — six service category cards with images, descriptions, and project references
- [x] Build `Featured` — curated showcase of 6 key projects with click-to-open
- [x] Build `ProjectIndex` — full project table/list with filter by type (Residential, Commercial, etc.)
- [x] Build `Lightbox` — modal overlay showing project details, scroll-locked
- [x] Wire up lightbox state management in `App.tsx`
- [x] Add keyboard dismiss (Escape) for lightbox

### Expected Result
Complete project showcase with multiple viewing modes and detailed project information.

### Completion Criteria
- All 34 projects display correctly in the index
- Filters work for all project types
- Lightbox opens/closes smoothly, locks scroll
- All data renders from `data.ts`

---

## Phase 6: Content Sections C (Cities → Footer)

### Objective
Build the remaining content sections and site footer.

### Tasks
- [x] Build `Cities` — geographic coverage visualization with project counts
- [x] Build `Clients` — notable client name display
- [x] Build `DesignBuild` — design-build process/methodology section
- [x] Build `Scope` — scope of services overview
- [x] Build `Spotlight` — key differentiator / callout statement
- [x] Build `Contact` — contact section with phone, WhatsApp, email, address details
- [x] Build `Footer` — site footer with branding and links
- [x] Build `MobileBar` — sticky bottom navigation bar for mobile

### Expected Result
A complete website with all sections from hero to footer, fully functional on all devices.

### Completion Criteria
- All sections render with correct data
- Contact links (phone, WhatsApp, email) work correctly
- Mobile bar is visible and functional on small screens
- Footer displays properly

---

## Phase 7: Integration & App Orchestration

### Objective
Wire everything together in `App.tsx` with smooth scroll, scroll-triggered animations, and proper state management.

### Tasks
- [x] Set up Lenis smooth scroll in `App.tsx`
- [x] Connect Lenis to GSAP `ScrollTrigger.update`
- [x] Implement anchor link smooth scrolling via Lenis
- [x] Add visibility change detection (pause animations on hidden tab)
- [x] Wire lightbox scroll lock
- [x] Compose all sections in correct order

### Expected Result
A fully integrated, smooth-scrolling single-page website with coordinated animations.

### Completion Criteria
- Smooth scrolling works on all sections
- Anchor links navigate smoothly
- Animations pause when tab is hidden
- Lightbox scroll lock works

---

## Phase 8: Polish, Testing & Deployment

### Objective
Final polish, cross-browser testing, performance optimization, and build verification.

### Tasks
- [ ] Cross-browser testing (Chrome, Firefox, Safari, Edge)
- [ ] Mobile device testing (iOS Safari, Android Chrome)
- [ ] Accessibility audit (keyboard nav, screen reader, contrast)
- [ ] Performance audit (Lighthouse, Core Web Vitals)
- [ ] Verify `npm run build` produces single-file output
- [ ] Verify `npm run preview` serves correctly
- [ ] Replace Pexels placeholder images with actual project photography (when available)
- [ ] Final SEO review (meta tags, heading hierarchy, structured data)
- [ ] Documentation review and update

### Expected Result
A production-ready, optimized, accessible website ready for deployment.

### Completion Criteria
- Lighthouse score ≥ 90 for Performance, Accessibility, Best Practices, SEO
- Zero console errors
- Single-file build output works standalone
- All documentation files are up to date

---

## Phase 9: Security & Code Quality Hardening

### Objective
Close security gaps and eliminate code duplication across the codebase.

### Tasks
- [x] URL-encode all contact-form input before building the WhatsApp `wa.me` deep link
- [x] Add `noopener,noreferrer` to `window.open` calls
- [x] Harden anchor-to-element selector lookup with `try/catch` in `App.jsx`
- [x] Add `Escape`-to-close keyboard handling to the `Lightbox`
- [x] Remove duplicate `vite.config.ts` (identical to `vite.config.js`)
- [x] Extract shared `NAV` constant (Hero + Footer) into `data.js`
- [x] Add `Container` primitive and apply across all 12 section wrappers
- [x] Extract `Field` form component (Contact) and hoist `Chip` out of `ProjectIndex`
- [x] Update documentation (`PRD.md`, `Architecture.md`, `Rules.md`, `Phases.md`, `Memory.md`)

### Expected Result
A hardened, DRY codebase with no untrusted input reaching external URLs unencoded, no duplicated config or JSX patterns, and accurate documentation.

### Completion Criteria
- `npm run build` succeeds
- No unencoded user input in any external URL
- No duplicate config files or repeated UI markup blocks
- Documentation matches the actual file structure (`.js`/`.jsx`)
