# Memory — Alka Enterprises Website

## Current Project Status
- **Phase**: Phase 9 — Security & Code Quality Hardening Completed
- **Status**: Production build verified
- **Latest Milestone**: Full codebase cleanup — removed dead code, unused CSS, and unnecessary dependencies; upgraded `vite` to 7.3.6 and fixed all npm audit vulnerabilities (0 remaining).

## Completed Work
1. **Initial Documentation Protocol**: Created `PRD.md`, `Architecture.md`, `Rules.md`, `Phases.md`, `Design.md`.
2. **Visual Architecture Transformation**: Color palette, alternating dark/light section rhythm, editorial headings, 4-stage pipeline, search index, tech badges.
3. **Section 10 Padding Fix**: Added missing top padding (`py-24 md:py-32`) to the `Scope` component in `src/components/SectionsC.jsx`.
4. **Contact Form Toast**:
   - Replaced the full-panel success state (`sent ? … : form`) with a fixed toast notification rendered on top of the always-visible form.
   - Toast auto-dismisses after 4s, includes a dismiss button, and slides in via a `toast-in` keyframe added to `src/index.css`.
   - Form fields are reset after a successful send.
5. **Codebase Cleanup**:
   - Removed dead utility `src/utils/cn.js` (never imported) and the empty `utils/` directory.
   - Removed unused imports: `MoltenMesh` in `SectionsA.jsx`, `React` named import in `ui.jsx`.
   - Removed unused CSS: `.stat-pulse`/`statPulse`, `.marquee-track.rev`, `.draw`/`draw`, `.text-balance`.
   - Removed unnecessary dependencies from `package.json`: `clsx`, `tailwind-merge`, `typescript`, `@types/node`, `@types/react`, `@types/react-dom`.
   - Upgraded `vite` 7.3.2 → 7.3.6 (patch) to clear a high-severity Windows dev-server advisory; `npm audit` now reports 0 vulnerabilities.
4. **Security Hardening**:
   - **WhatsApp deep link injection**: `Contact` form values (name, phone, message) were interpolated raw into the `wa.me` URL — user input could break the URL or inject extra query parameters. All fields are now URL-encoded via `encodeURIComponent`, and `window.open` uses `noopener,noreferrer`.
   - **Unvalidated selector**: the Lenis anchor handler in `App.jsx` called `document.querySelector` on an unvalidated `href` value, which could throw on a malformed selector. Wrapped in a `try/catch` that safely ignores invalid anchors.
   - **Lightbox keyboard dismiss**: `Lightbox` now closes on `Escape` via a `useEffect` keydown listener (pairs with the existing body scroll lock).
5. **Code Duplication Cleanup**:
   - Removed duplicate `vite.config.ts` (identical to `vite.config.js`, which Vite resolves first).
   - Extracted the shared `NAV` links constant into `src/data.js`, used by `Hero` and `Footer`.
   - Added a `Container` component in `src/components/ui.jsx` to replace the repeated `mx-auto max-w-7xl px-6 md:px-12 lg:px-16` wrapper (12 call sites).
   - Extracted a `Field` component for the contact form (label + control + error) and moved the `Chip` filter button out of the `ProjectIndex` render body.

6. **Review Fixes & Trust Pass (2026-11-29)**:
   - Spotlight section moved after Scope so section labels run 01–12 in order; empty Featured heading filled.
   - Hero `h1` gets an `aria-label` (letters are `aria-hidden`); contact form labels wrap their inputs; mobile bar buttons enlarged to ~48px; hero debug `console.log`/`console.error` removed.
   - New `StockTag` in `ui.jsx` labels every Pexels photo "Representative image"; it disappears automatically when an image URL is no longer from Pexels.
   - Hero video re-encoded 1080p/12.4 MB to 720p/3.9 MB (original is in git history); poster now a frame from the video (`public/videos/hero-poster.jpg`).
   - Added `public/favicon.svg`, `public/og-image.jpg` (1200×630) and og/twitter meta. `og:image` is relative until the domain is known.
   - Open issue: the hero footage shows Cape Town (Table Mountain), not Mumbai. Needs real Mumbai or company footage.

7. **Real Content from Company Brochure (2026-11-29)**:
   - `src/data.js` rebuilt from the scanned company brochure: 35 real projects (28 completed, 7 in progress), real clients, city counts, service references. Previous project list was largely invented.
   - 21 brochure photos were extracted, cleaned, then restored in Google Flow (Nano Banana 2.1, prompt: keep everything, fix quality only) and cropped back to their original framing. They are in `public/projects/`. The footer notes that the photos were retouched.
   - All stock photos and the `StockTag` label are removed. The hero keeps the original video at the owner's request; it shows Cape Town.
   - Years changed to the brochure's "34 years" and founding year to 1992 (2026 − 34). Confirm with the owner.
   - Hasni Villa: owner sent a real 2026 photo of the finished villa (`public/projects/hasni-villa-now.webp`, unedited). The project is now marked Completed (29 completed / 6 in progress), with a "Then & now" pair below Featured.
   - AI "before" photos were declined. Get real before/after pairs by photographing brochure restoration sites today.

8. **Case-study popups & testimonials (2026-11-29)**:
   - Researched Mace, Turner and Oberoi Realty: one-line achievement on cards; project page with key numbers, short story and a photo slider; honest photo labels.
   - Featured cards show a `headline`. The project popup has a photo slider (`imgs`, arrow keys) and three big numbers (value, scale, year/status).
   - Testimonials section (inside Clients) renders only when `testimonials` in `src/data.js` has entries. It is empty on purpose: real quotes with the client's permission only.

9. **Audit pass (2026-11-29)**:
   - All contract values (₹) removed from the site and from `src/data.js`: the JS bundle is public, so hiding them only in the UI was not enough.
   - Lighthouse went from 66/96/100/92 to 73/100/100/100 (perf/a11y/best-practices/SEO). Changes: filled orange buttons use #CC4410 (white text contrast), fonts load non-blocking, robots.txt and sitemap.xml added, canonical and absolute og:image on https://alka-enterprises.vercel.app, 800px photo variants via `srcSet` in `ui.jsx`.
   - Performance is still capped by the single-file build (about 570 KB inline JS) and the 3.9 MB hero video.

10. **Speed and logo (2026-11-29)**:
   - Hero video re-encoded to 854px, 24 fps, about 170 kbps: 3.9 MB down to 659 KB. Poster is 66 KB.
   - Dropped `vite-plugin-singlefile`. The build now outputs hashed files with `react` and `motion` vendor chunks; `vercel.json` adds cache headers. Page weight went from 3.4 MB to 1.5 MB.
   - `LogoMark` in `ui.jsx` is a vector redraw of the brochure's rainbow chevron icon, used in the header, footer, favicon and share image. Replace it if the original logo file is found.

11. **Hero video quality (2026-11-29)**:
   - Phones (portrait screens) load `hero-mobile-v2.mp4`, a 640x1080 crop of the 1080p source; wide screens load `hero-desktop-v2.mp4` at 1280x720. The choice is made once in `Hero.jsx` with `matchMedia('(max-aspect-ratio: 1/1)')`.
   - Both are the first 16 s of the original clip, x264 veryslow CRF 26/27 with aq-mode=3 and no denoise (a denoise filter smeared the city lights). About 2.3 MB and 2.8 MB, with a short fade at each end so the loop is smooth.
   - File names carry `-v2` because `vercel.json` caches `/videos/*` for a week; change the name again when replacing the video.
   - Gradients in the hero: a light bottom shade for the copy and a top shade that hides the cloud band behind the navbar.

12. **Photo clean-up (2026-11-29)**:
   - Seawoods re-retouched in Flow from a despeckled input (old version had blotches from brochure print dots).
   - Flow's visible watermarks were removed on the user's request: the ✦ by reverse alpha blending with an alpha map measured from clean samples (`x=1247`, about 128 px from the bottom-right of a 1376x768 Flow output), the "AI" badges and baked-in stars by texture patches, and edge cases by small crops. Files carry a `-c` suffix to bust the one-week cache.
   - The footer photo note ("retouched with AI tools") was removed at the owner's request on 2026-12-18.
   - Mad Over Donuts, Kumar Pacific has a star-shaped orange foil balloon that looks like a watermark; it is real, leave it.

## Files Modified
- `src/components/SectionsC.jsx`: URL-encoded WhatsApp message + `noopener,noreferrer` on `window.open`; `Container` + shared `NAV` usage; `Field` form component.
- `src/App.jsx`: hardened anchor handler with `try/catch`.
- `src/components/SectionsB.jsx`: `Escape`-to-close on `Lightbox`; `Chip` extracted; `Container` usage.
- `src/components/SectionsA.jsx`: `Container` usage.
- `src/components/Hero.jsx`: `NAV` imported from `src/data.js`.
- `src/components/ui.jsx`: added `Container` primitive.
- `src/data.js`: added shared `NAV` constant.
- `vite.config.ts`: deleted (duplicate of `vite.config.js`).
- `PRD.md`, `Architecture.md`, `Rules.md`, `Phases.md`: documentation updated to match.
- `src/components/SectionsC.jsx`: Contact form shows a toast instead of replacing the form (auto-dismiss, dismissible); `useEffect` import added.
- `src/index.css`: added `toastIn` keyframe / `.toast-in` class.
- `src/utils/cn.js`: **deleted** (dead utility, never imported).
- `src/utils/`: **deleted** (empty after removal).
- `src/components/SectionsA.jsx`: removed unused `MoltenMesh` import.
- `src/components/ui.jsx`: removed unused `React` named import.
- `src/index.css`: removed dead CSS rules (see Completed Work).
- `package.json`: removed unused deps, bumped `vite` → 7.3.6.
- `package-lock.json`: reconciled after dependency cleanup.
- `Architecture.md`, `Rules.md`: updated to remove references to removed utilities/deps.

## Next Recommended Action
- Review site live in browser.
