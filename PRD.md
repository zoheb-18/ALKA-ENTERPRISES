# PRD — Alka Enterprises Website

## Project Purpose

A premium, single-page marketing website for **Alka Enterprises**, a full-service design and civil construction firm based in Mumbai. The website serves as a digital portfolio and lead generation tool, showcasing the company's 32+ years of experience, landmark projects, and comprehensive service offerings.

## Business / Client

- **Company**: Alka Enterprises
- **Industry**: Civil & Structural Construction, Restoration, Waterproofing, Turnkey Fit-outs
- **Founded**: 1994 (32+ years of operation)
- **Location**: 256, Dinath Bldg, 4th Floor, Room No. 401, P B Marg, Grant Road (E), Mumbai 400004
- **Contact**: +91 98924 14604, +91 99677 37443
- **Email**: alkaenterprisesint@yahoo.com
- **Service Areas**: Mumbai, Thane, Pune, Bangalore, Chennai

## Target Users

1. **Property Developers & Real Estate Firms** — seeking structural and civil construction contractors for large-scale residential/commercial projects
2. **Housing Society Committees** — looking for restoration, waterproofing, and structural repair services for ageing buildings
3. **Hospitality Chains & Retail Brands** — needing turnkey fit-out contractors for hotels, malls, and retail outlets
4. **Corporate/Commercial Tenants** — requiring interior fit-out and civil works for office spaces
5. **Heritage Building Owners** — needing specialised restoration and renovation on occupied buildings

## Goals

1. Establish Alka Enterprises as a premium, trusted civil contractor in the Mumbai region
2. Showcase the breadth and quality of 34 completed/in-progress projects across 5 cities
3. Generate qualified leads through the contact form, WhatsApp, and phone CTAs
4. Rank in local search results for relevant construction/contractor keywords in Mumbai
5. Deliver a visually striking, modern web experience that differentiates the brand from typical contractor websites

## Required Pages / Sections (Single-Page)

Since this is a single-page website, the following are distinct sections:

| Section | Purpose |
|---------|---------|
| **Hero** | Full-screen video background with animated blueprint overlay, tagline, CTAs |
| **Ticker** | Scrolling marquee with key stats and accolades |
| **Stats** | Animated counters for years, projects, cities, etc. |
| **Triple** | Three-card highlight of core capabilities |
| **Pinned Gallery** | Scroll-pinned image gallery showcasing project photography |
| **Services** | Six service categories with descriptions and project references |
| **Featured Projects** | Curated showcase of 6 key projects with lightbox detail view |
| **Spotlight** | Highlighted statement or key differentiator |
| **Project Index** | Full sortable/filterable index of all 34 projects |
| **Cities** | Geographic map/visualization of service areas |
| **Clients** | Notable client logos/names |
| **Design & Build** | Process or methodology overview |
| **Scope** | Scope of services overview |
| **Contact** | Contact form, phone numbers, WhatsApp link, address, map query |
| **Footer** | Company info, links, legal |
| **Mobile Bar** | Sticky mobile navigation bar |

## Features

- **Smooth scroll** with Lenis smooth scrolling library
- **GSAP ScrollTrigger** animations for scroll-driven effects
- **Motion/Framer Motion** animations for component reveals, magnetic buttons, tilt cards
- **Custom cursor** on desktop
- **Blueprint SVG overlay** with parallax mouse tracking
- **Animated heading** with character-stagger effect
- **Counter animations** for statistics
- **Magnetic buttons** with spring physics
- **Tilt cards** with perspective transform
- **Molten mesh** ambient background blobs with drift animations
- **Lightbox** for detailed project view
- **WhatsApp integration** for instant contact
- **Structured Data (JSON-LD)** for SEO
- **Reduced motion support** respecting `prefers-reduced-motion`
- **Responsive design** with mobile nav and mobile bar

## Content Requirements

- All project data must be factual and sourced from `data.js` — no invented business information
- Project names, locations, scales, values, work descriptions, and statuses must be accurate
- Contact information (phones, email, address) must match the real business details
- Service descriptions must accurately reflect the company's actual capabilities
- Client names must be real, verifiable clients
- Images sourced from Pexels (placeholder representations, not actual project photos)

## Functional Requirements

1. **Navigation**: Smooth-scrolling anchor links to all major sections
2. **Mobile Navigation**: Hamburger menu with slide-down nav panel
3. **Project Lightbox**: Click-to-open detail view for featured/indexed projects
4. **Contact CTAs**: Phone (tel:), WhatsApp (wa.me), and email links
5. **Scroll Lock**: Prevent body scroll when lightbox is open
6. **Tab Visibility**: Pause animations when tab is hidden
7. **Reduced Motion**: Full graceful degradation for users with `prefers-reduced-motion`
8. **Input Encoding**: All contact-form fields must be URL-encoded when composed into the WhatsApp `wa.me` deep link

## Non-Functional Requirements

1. **Performance**: Standard Vite build with cacheable, split JS/CSS; hero video under 1 MB; responsive project photos
2. **Accessibility**: Focus-visible outlines, semantic HTML, proper ARIA labels, reduced motion support
3. **SEO**: Meta tags, Open Graph tags, structured data (JSON-LD), proper heading hierarchy
4. **Browser Support**: Modern browsers (Chrome, Firefox, Safari, Edge)
5. **Responsive**: Mobile-first, works on all screen sizes from 320px to 4K
6. **Load Time**: Lazy loading of images, video autoplay with poster fallback
7. **Code Quality**: JavaScript (JSX), no unused variables, no duplicated UI markup (shared components/constants)
