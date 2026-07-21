# Easy Memory Item — Website

Modern single-page marketing site for the Easy Memory Item pilot-training app.
Built with **Vite + React + TypeScript + Tailwind CSS**. Bilingual (DE/EN).

## Development

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build
npm run preview  # preview the production build
```

## Structure

- `src/i18n/content.ts` — **all site copy** (DE + EN) plus store links, socials, contact email.
- `src/i18n/LanguageContext.tsx` — language provider, DE/EN toggle, persisted to `localStorage`.
- `src/components/*` — one file per page section (Hero, Features, Pricing, …).
- `src/components/ui/*` — shared primitives (Button, Section, Logo, StoreBadges, PhoneMockup, Reveal).
- `tailwind.config.ts` — brand design tokens extracted from the rebuilt EMI app prototype.

## TODO — swap in real assets

Search the codebase for `TODO`:

- **Store URLs** — `STORE_LINKS` in `src/i18n/content.ts` (Apple App Store / Google Play).
- **Social + legal links** — `SOCIAL_LINKS` and `footer.legal` in `content.ts`.
- **App screenshots** — replace the CSS `PhoneMockup` with real screenshots.
- **Airline / partner logos** — `AIRLINES` in `src/components/TrustBar.tsx` (currently wordmarks).
- **Newsletter endpoint** — `onSubmit` in `src/components/Newsletter.tsx`.
- **Store badges** — `src/components/ui/StoreBadges.tsx` uses custom badges; swap for official ones if required.
