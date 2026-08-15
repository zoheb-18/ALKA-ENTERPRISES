# Design — Alka Enterprises Website

## Visual Direction

**Premium industrial dark** — a sophisticated, dark-themed design that reflects the construction industry while feeling modern and high-end. The aesthetic draws from architectural blueprints, molten metal, and urban nightscapes. The site should feel like a premium firm's portfolio, not a typical contractor's brochure.

**Mood**: Confident, established, modern, technical precision meets artistic craft.

## Color System

### Core Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `site` | `#0D0F10` | Primary background — near-black |
| `site-2` | `#14171A` | Secondary/elevated background |
| `concrete` | `#F4F1EA` | Primary text — warm off-white |
| `rebar` | `#8A8F98` | Secondary text, labels, dividers |
| `ember` | `#FF6B35` | Primary accent — CTAs, highlights, focus rings |
| `molten` | `#FFB020` | Secondary accent — warm gold glow |
| `spark` | `#E8447A` | Tertiary accent — used sparingly for visual variety |

### Color Usage Rules

- **Backgrounds**: Always `site` (#0D0F10) or `site-2` (#14171A) — never white
- **Text**: Primary text is `concrete` (#F4F1EA), secondary is `rebar` (#8A8F98)
- **Accents**: `ember` (#FF6B35) is the dominant accent for CTAs, focus states, and highlights
- **Selection**: `ember` background with `site` text
- **Gradients**: Use radial gradients with ember/molten/spark at low opacity for ambient blobs
- **Glassmorphism**: `rgba(0, 0, 0, 0.4)` with `backdrop-filter: blur(4px)` and luminosity blend

## Typography

### Font Stack

| Role | Font | Weights | Source |
|------|------|---------|--------|
| **Sans (body, headings)** | Inter | 200, 300, 400, 500, 600, 700 | Google Fonts |
| **Mono (labels, codes)** | JetBrains Mono | 400, 500, 700 | Google Fonts |

### Font Choices Rationale

- **Inter** — Geometric, highly legible sans-serif. Professional without being cold. Excellent at large sizes for headings and comfortable at small sizes for body text. Variable weight range allows expressive hierarchy.
- **JetBrains Mono** — Technical monospace font used for section labels, project numbers, and data points. Reinforces the engineering/construction identity.

### Type Scale

| Element | Size | Weight | Tracking |
|---------|------|--------|----------|
| **Hero heading** | `text-4xl` → `text-7xl` responsive | 400 (normal) | `-0.04em` (tight) |
| **Section headings** | `text-3xl` → `text-5xl` responsive | 500–600 | `-0.03em` |
| **Body text** | `text-base` → `text-lg` | 400 | Normal |
| **Section labels** | `text-[11px]` (mono) | 400 | `0.28em`–`0.3em` (wide) |
| **Small text/captions** | `text-sm` / `text-xs` | 400–500 | Normal |
| **CTA buttons** | `text-sm` → `text-base` | 500 (medium) | Normal |

## Spacing

### Spacing Scale (Tailwind defaults)

- **Section padding**: `py-20` to `py-32` (80px–128px vertical)
- **Container padding**: `px-6` mobile, `px-12` tablet, `px-16` desktop
- **Component gaps**: `gap-4` to `gap-8` (16px–32px)
- **Card padding**: `p-6` to `p-8` (24px–32px)
- **Navbar padding**: `px-4 py-2`
- **Button padding**: `px-6 py-3` to `px-8 py-3`

### Spacing Rules

- Use Tailwind spacing scale exclusively — no arbitrary pixel values
- Maintain consistent vertical rhythm between sections
- Mobile sections should have tighter spacing than desktop

## Layout Principles

1. **Single-column mobile**, two-column or grid layouts on desktop
2. **Max-width constraint**: Content typically constrained to `max-w-7xl` or `max-w-6xl`
3. **Full-bleed sections**: Some sections (hero, gallery, ticker) span full viewport width
4. **CSS Grid** for complex layouts (hero split, project index)
5. **Flexbox** for component-level alignment
6. **Z-index layering**: Background effects (z-0) → Content (z-10) → Navigation (z-20) → Overlays (z-50)

## Components

### Buttons

| Type | Style |
|------|-------|
| **Primary CTA** | `bg-ember` + white text, rounded-lg, magnetic hover, breathing glow behind |
| **Secondary CTA** | `liquid-glass` + border + white text, hover: bg-white + black text |
| **Tertiary CTA** | `liquid-glass` + border, icon + text, hover: subtle bg change |
| **Nav link** | Text only, white/90 opacity, hover: gray-300 |
| **Get a Quote** | Solid white bg, black text, hover: gray-100 |

### Cards

| Type | Style |
|------|-------|
| **Service card** | Dark bg (`site-2`), image + text, rounded corners, tilt on hover |
| **Project card** | Image-dominant, overlay text, hover scale/brightness shift |
| **Stats card** | Large counter number + label, `stat-pulse` glow animation |
| **Feature card** | `liquid-glass` background, icon/content, subtle border |

### Navigation

| Element | Behavior |
|---------|----------|
| **Desktop navbar** | `liquid-glass` bar, fixed-ish feel, shadow on scroll |
| **Mobile menu** | Hamburger → slide-down panel with `liquid-glass` bg |
| **Mobile bar** | Sticky bottom bar with key action icons, visible only on mobile |
| **Anchor scroll** | Lenis-powered smooth scroll to section with `-20px` offset |

## Animations

### Ambient (CSS Keyframes — always running)

| Animation | Duration | Description |
|-----------|----------|-------------|
| `gridDrift` | 26s / 40s | Blueprint grid background slowly panning |
| `drift1/2/3` | 29s–43s | Molten blobs floating with translate3d + scale |
| `breathe` | 5.5s | Pulsing glow on accent indicators |
| `statPulse` | 4.5s | Subtle text-shadow glow on stat numbers |
| `marquee` | 44s / 70s | Infinite horizontal ticker scroll |

### Entry (One-shot on load or scroll)

| Animation | Trigger | Description |
|-----------|---------|-------------|
| `FadeIn` | Page load (delayed) | Opacity + translateY fade with timeout |
| `AnimatedHeading` | Page load (delayed) | Character-by-character stagger reveal |
| `Reveal` | Scroll into view | Spring-physics fade + translateY via Motion |
| `Counter` | Scroll into view | Numeric count-up with easeOutCubic |
| `draw` | Page load | SVG stroke-dashoffset reveal for blueprint |

### Interactive (User-triggered)

| Animation | Trigger | Description |
|-----------|---------|-------------|
| `Magnetic` | Mouse move/leave | Spring-physics displacement toward cursor |
| `Tilt` | Mouse move/leave | Perspective 3D tilt following cursor |
| `Cursor` | Mouse move | Custom cursor position tracking |
| `Blueprint parallax` | Mouse move | Subtle translate3d offset on grid + SVG |
| `Lightbox open/close` | Click | Modal overlay transition |

### Reduced Motion

All animations are disabled when `prefers-reduced-motion: reduce` is detected:
- CSS: `animation-duration: 0.001ms`, `transition-duration: 0.001ms`
- JS: `useReducedMotion()` hook returns `true`, skipping all motion logic
- Video is replaced with static poster image

## Responsive Behavior

| Breakpoint | Width | Key Changes |
|------------|-------|-------------|
| **Mobile** | < 640px | Single column, hamburger nav, mobile bar visible, tighter spacing |
| **Small** | ≥ 640px | `sm:` — Slight layout widening, "EST. 1994" badge visible |
| **Medium** | ≥ 768px | `md:` — Desktop nav visible, two-column layouts activate, mobile bar hidden |
| **Large** | ≥ 1024px | `lg:` — Full grid layouts, larger typography, hero split layout |
| **XL** | ≥ 1280px | `xl:` — Maximum heading sizes, widest content areas |

### Mobile-Specific

- Mobile bar with Phone, WhatsApp, and navigation icons
- Full-width cards and sections
- Smaller heading sizes
- 16px bottom spacer to clear mobile bar

### Desktop-Specific

- Custom cursor visible
- Blueprint parallax active
- Magnetic button effects active
- Tilt card effects active
- Full navigation visible in navbar

## Image / Video Treatment

### Hero Video

- **Format**: MP4 from Pexels CDN
- **Behavior**: `autoPlay`, `loop`, `muted`, `playsInline`
- **Poster**: JPEG fallback image, also from Pexels
- **Reduced motion**: Shows static poster image instead
- **Style**: `object-cover` to fill viewport, no letterboxing

### Project Images

- **Source**: Pexels CDN with dynamic URL builder (`P()` function)
- **Default size**: 1200×627 crop (landscape)
- **Format**: JPEG with `auto=compress&cs=tinysrgb`
- **Style**: `object-cover`, rounded corners, hover brightness/scale effects
- **Note**: These are placeholder images — not actual project photos

### Image Effects

- **Hover**: Scale 1.02–1.05 + brightness adjustment on project cards
- **Gallery**: Rounded corners, overflow hidden for masking
- **Overlays**: Gradient overlays on images for text readability
- **Loading**: Lazy loading for below-fold images
