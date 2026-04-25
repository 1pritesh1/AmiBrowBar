# Ami Brow & Lash Bar — PRD

## Original Problem Statement
Build a high-end, elegant, minimalist business website for "Ami Brow and Lash Bar," a beauty salon in the Swan Centre, Rugby. Editorial layout, neutral palette (champagne / soft taupe / off-white), serif headers, sans-serif body, airy lash/brow imagery. Sections: Hero (CTA → Fresha), About, Services (Eyebrows / Lashes / Additional Care), Testimonials slider, Gift Cards, Footer (location, hours, Google Maps). Fresha placeholder, mobile-responsive.

## User Personas
- **Beauty client (primary)**: Local Rugby/Warwickshire woman 22–55 seeking trusted brow/lash specialist. Browses on mobile, books via Fresha.
- **Gifter**: Partner / friend buying a gift card for an occasion.
- **First-time visitor**: Comparing salons; needs trust signals (testimonials, expertise, location).

## Architecture
- Single-page React app (CRA + craco), Tailwind, framer-motion for entrance animations.
- Fonts: Playfair Display (display) + Manrope (body) via Google Fonts.
- No backend logic required for MVP — backend left as default scaffold.
- Google Maps embed via public iframe (no API key).

## Core Requirements (static)
1. Editorial hero with tagline + Book Now CTA → Fresha (placeholder `#book`).
2. About section — experienced therapists, tailored treatments.
3. Services — three categories (Brows / Lashes / Additional Care) with full menus.
4. Testimonials slider (auto-rotating, manual prev/next + dots).
5. Gift Cards informational section with elegant card mock + Fresha CTA.
6. Footer with address, hours, contact, social, Google Maps embed.
7. Fully responsive, mobile menu, smooth scroll.

## Implemented (2025-12)
- [x] Global typography + design tokens (Playfair Display / Manrope, champagne / taupe / stone palette).
- [x] Sticky glass-blur navigation with mobile drawer.
- [x] Asymmetric editorial Hero with serene image + animated headline + dual CTAs + marquee strip.
- [x] About section with offset image accent, copy and 3-stat editorial summary.
- [x] Services: 3 alternating image/list blocks with hover scale, hairline dividers, in-view animations.
- [x] Testimonials: cross-fade slider, auto-advance every 6.5s, prev/next + dot pagination.
- [x] Gift Cards: champagne callout block with mock gift card visual + Fresha CTA.
- [x] Footer: dark stone-900 with address, hours, contact, social icons, Google Maps iframe.
- [x] data-testid attributes on all interactive + key elements.
- [x] Visual verification via screenshot tool — all sections render correctly desktop view.

## Backlog
### P1
- Replace `FRESHA_URL` placeholder with real booking link once provided.
- Real phone number, Instagram & Facebook handles.
- Replace stock imagery with real client/treatment photography.

### P2
- Pricing list (currently descriptive only).
- Treatment FAQ / aftercare section.
- Lightbox image gallery.
- Stripe-powered direct gift card purchase flow.
- Blog / journal for SEO.
- Schema.org LocalBusiness JSON-LD for SEO.

## Next Tasks
- Swap Fresha URL when client provides it.
- Add custom favicon and OG image for social sharing.
- Implement Stripe gift card purchase if revenue conversion is desired.
