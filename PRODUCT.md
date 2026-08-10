# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: individual pilots who need their aircraft memory items and limitations to stay sharp without long study sessions — across gliding, single-engine / GA, and jets.

Secondary (not current site focus): flight schools, clubs, and airline/org training buyers. Group / central management capabilities are out of scope for now.

## Product Purpose

Easy Memory Item is a pilot-training mobile app that helps pilots master aircraft-specific memory items and limitations through short, structured practice (positioned as under ~20 minutes a month), with digital materials and offline access.

This website’s job is to explain the product and convert individual pilots to download the app (App Store / Google Play). Success means clear understanding of the training value and successful store downloads — not pricing conversion on the marketing site for now.

## Positioning

Structured, spaced memory-item training that fits a pilot’s real schedule: minimal monthly time, offline-capable, aircraft-type specific, built by people from aviation. Neighboring generic quiz or checklist apps cannot truthfully claim the same aviation-specific memory-item workflow and offline cockpit use.

## Operating Context

Pilots train between duties, at home, or without reliable connectivity (including cockpit / travel contexts). The product is evaluated against emergency-procedure readiness and type-specific procedures, not generic learning apps. The marketing site is bilingual German / English.

## Capabilities and Constraints

Confirmed product capabilities for site messaging:
- Continuous / scheduled short training sessions
- Multiple learning methods (quizzes, checklist ordering, interactive exercises)
- Visual memory-item materials with explanations
- Personal notes on memory items
- Offline training
- Personal progress tracking
- Coverage across gliders, single-engine, and jets; new types added over time
- Mobile apps on Apple App Store and Google Play (store listing URLs may still need finalizing in code)

Explicitly out of scope / undecided for now:
- Pricing plans, plan names, and on-site price presentation — do not invent or emphasize pricing
- Group training / central org management — not for now
- Specific airline partnerships or named airline endorsements

Technical site facts: Vite + React + TypeScript + Tailwind SPA; all copy in `src/i18n/content.ts`; DE/EN toggle persisted in `localStorage`.

## Brand Commitments

- Product name: **Easy Memory Item** (wordmark treatment: Easy**Memory**Item)
- Tagline (binding): **Minimum effort. Maximum safety.** / **Minimaler Aufwand. Maximale Sicherheit.**
- Bilingual DE/EN is required
- Contact: `info@easymemoryitem.com`
- Logo mark in repo: blue rounded tile with white paper-plane / check (`src/components/ui/Logo.tsx`, `public/favicon.svg`)
- Voice: aviation-practical, safety-relevant, clear; not hypey consumer-tech

## Evidence on Hand

Usable:
- Worldwide pilot usage claims are allowed in general form (e.g. used by pilots around the world)
- App store presence is real / launching — store badge CTAs are appropriate once URLs are correct

Must not fabricate or present as confirmed:
- Named airlines in trust bar or testimonials (Air Canada, easyJet, Juneyao Airlines, DG Aviation, TFC, etc.)
- Attributed pilot quotes currently in `content.ts` (placeholder)
- Licensed airline logos (placeholders only)
- Real app screenshots (CSS `PhoneMockup` placeholders only)
- Press / podcasts / legal page destinations (footer hrefs still `#`)
- Newsletter backend (submit not wired)
- Specific pricing or plan economics

## Product Principles

1. **Pilot-first conversion** — every marketing decision serves the individual pilot download path before B2B.
2. **Safety without theater** — claim readiness and training quality; never invent endorsements, airlines, or quotes.
3. **Respect real schedules** — emphasize short, sustainable practice over intensive study culture.
4. **Cockpit-real constraints** — offline access and type-specific procedures are core product truth, not extras.
5. **Bilingual by default** — DE and EN stay first-class; neither locale is a translation afterthought.

## Accessibility & Inclusion

No product-specific accessibility standard was established beyond ordinary web best practices for a public marketing site. Undecided: formal WCAG target level.
