# Rules — Alka Enterprises Website

## Coding Standards

- Write all code in **JavaScript (JSX)** with React 19 — no class components
- Use **functional components** with hooks — no class components
- Use **named exports** for shared utilities, **default exports** for page/section components
- Follow consistent naming: `PascalCase` for components, `camelCase` for variables/functions, `UPPER_SNAKE_CASE` for constants
- Keep components focused and single-responsibility
- Extract reusable logic into custom hooks or utility functions
- **Avoid duplication** — repeated UI patterns (containers, form fields, nav links, chips) must be extracted into shared components/constants; no copy-pasted JSX blocks
- All animation values should be constants, not magic numbers scattered in JSX
- Use `@/` path alias for imports from `src/`

## Technologies / Libraries to Use

- **React 19** — UI framework
- **JavaScript (JSX)** — ESNext modules via Vite
- **Vite 7** — build tool and dev server
- **Tailwind CSS v4** — utility-first styling via `@tailwindcss/vite` plugin
- **Motion (Framer Motion)** — component-level animations
- **GSAP + ScrollTrigger** — scroll-driven animations
- **Lenis** — smooth scroll engine
- **Lucide React** — icon library
- **vite-plugin-singlefile** — single HTML output for deployment

## Technologies / Libraries to Avoid

- ❌ **Next.js, Remix, Gatsby** — this is a pure SPA, no SSR/SSG framework needed
- ❌ **Redux, Zustand, MobX** — app state is minimal, React `useState` is sufficient
- ❌ **React Router** — single-page with anchor navigation only
- ❌ **jQuery** — not needed with React
- ❌ **Bootstrap, Material UI, Chakra UI** — Tailwind CSS handles all styling
- ❌ **Styled-components, Emotion** — use Tailwind utility classes instead
- ❌ **PostCSS config files** — Tailwind v4 uses the Vite plugin directly
- ❌ **Axios** — no API calls; if needed in future, use native `fetch`

## UI/UX Rules

1. **Dark theme by default** — background `#0D0F10`, text `#F4F1EA`
2. **Premium feel** — use glassmorphism (`liquid-glass`), ambient blob animations, blueprint overlays
3. **Smooth interactions** — all transitions should feel buttery (spring physics, ease-out curves)
4. **Consistent spacing** — follow Tailwind's spacing scale, avoid arbitrary pixel values
5. **Mobile-first responsive** — design for mobile, enhance for desktop
6. **Sticky mobile navigation** — always accessible on small screens
7. **Magnetic buttons** — interactive hover feedback on CTA buttons
8. **Custom cursor** — desktop only, hidden on touch devices
9. **No layout shift** — set explicit dimensions on images/videos, use placeholders
10. **Hover states** — all clickable elements must have visible hover feedback

## Accessibility Requirements

1. **Focus visibility** — all interactive elements must show `focus-visible` outline (`2px solid #FF6B35`)
2. **Semantic HTML** — use `<header>`, `<main>`, `<footer>`, `<nav>`, `<section>`, `<article>` appropriately
3. **ARIA labels** — decorative elements must have `aria-hidden="true"`, interactive elements need descriptive labels
4. **Keyboard navigation** — all interactive elements must be reachable and operable via keyboard
5. **Reduced motion** — respect `prefers-reduced-motion: reduce` by disabling all animations
6. **Color contrast** — text must meet WCAG AA contrast ratios against backgrounds
7. **Alt text** — all meaningful images must have descriptive `alt` attributes
8. **Heading hierarchy** — single `<h1>` per page, proper nesting of `<h2>` through `<h6>`

## Performance Requirements

1. **Single-file output** — entire site bundles into one HTML file
2. **Lazy loading** — images below the fold should use `loading="lazy"`
3. **Video optimization** — `preload="auto"` with poster image fallback
4. **Font loading** — `preconnect` to Google Fonts, use `display=swap`
5. **CSS animations** — prefer `transform` and `opacity` for GPU-accelerated animations
6. **Will-change** — use sparingly on continuously animated elements (blobs)
7. **Pause when hidden** — stop animations when the tab is not visible
8. **No layout thrashing** — batch DOM reads/writes, avoid forced reflows in animation loops

## Error Handling

1. **Graceful degradation** — if video fails to load, poster image is shown
2. **Missing data** — components should handle undefined/null data without crashing
3. **Image fallbacks** — broken image links should not break the layout
4. **Reduced motion fallback** — full functionality without any animations

## Security Requirements

1. **No secrets in frontend** — no API keys, tokens, or credentials in any source file
2. **External links** — all `target="_blank"` links must include `rel="noreferrer"`
3. **URL-encode all user input** — any user-supplied value interpolated into a URL (e.g. the `wa.me` deep link) must be passed through `encodeURIComponent`; never build external URLs by string concatenation of raw input
4. **`window.open`** — must always include `noopener,noreferrer` features
5. **No `dangerouslySetInnerHTML`** — avoid injecting raw HTML; never use `eval` or `document.write`
6. **Validate selectors** — wrap `document.querySelector` calls driven by DOM/user values in `try/catch`
7. **HTTPS** — site must be served over HTTPS in production
8. **CSP-friendly** — no inline scripts/styles that would violate Content Security Policy (CSS-in-JS via Tailwind is build-time only)

## Rules About Business Information

1. **Never invent project data** — all project names, values, locations, and descriptions must come from `data.js`
2. **Never fabricate client names** — only list clients specified in the `clients` array
3. **Never alter contact details** — phone numbers, email, and address must match `CONTACT` object exactly
4. **Never change the company founding date** — established 1994, no other date
5. **Image attribution** — current images are from Pexels and are placeholders; they do not represent actual Alka Enterprises projects
6. **Statistics must be derived** — numbers like "34 projects" or "5 cities" must be computed from actual data, not hardcoded
