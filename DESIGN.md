---
name: Easy Memory Item
description: Briefing-room marketing system for pilot memory-item training — calm blues, pill CTAs, shadcn primitives.
colors:
  clearance-blue: "#1466D6"
  ink-navy-brand: "#0E4EA8"
  briefing-mist: "#EAF0FA"
  sky-wash: "#F0F5FC"
  brand-soft: "#CEDDEE"
  brand-signal: "#4C93EF"
  brand-deep-action: "#125BBD"
  ink-900: "#131A21"
  ink-800: "#1B242C"
  ink-700: "#232E38"
  muted-600: "#5A6672"
  muted-400: "#8A97A4"
  surface: "#ECEFF3"
  surface-soft: "#EFF3F7"
  surface-page: "#F7F9FB"
  line: "#DDE2E8"
  success: "#17A673"
  amber: "#E7A614"
  danger: "#E5484D"
  card: "#FFFFFF"
typography:
  display:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 3vw, 2.25rem)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.35
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.05em"
rounded:
  sm: "0.45rem"
  md: "0.6rem"
  lg: "0.75rem"
  xl: "1.05rem"
  "2xl": "1rem"
  "3xl": "1.5rem"
  full: "9999px"
spacing:
  section-y: "5rem"
  section-y-lg: "7rem"
  container-x: "1.25rem"
  content-max: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.clearance-blue}"
    textColor: "#FFFFFF"
    rounded: "{rounded.full}"
    padding: "0.625rem 1.25rem"
    typography: "{typography.label}"
    height: "2.5rem"
  button-primary-hover:
    backgroundColor: "{colors.brand-deep-action}"
  button-outline:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink-900}"
    rounded: "{rounded.full}"
    padding: "0.625rem 1.25rem"
    height: "2.5rem"
  button-ghost:
    textColor: "{colors.ink-800}"
    rounded: "{rounded.full}"
  badge-eyebrow:
    backgroundColor: "{colors.briefing-mist}"
    textColor: "{colors.brand-deep-action}"
    rounded: "{rounded.full}"
    padding: "0.25rem 0.75rem"
    typography: "{typography.label}"
  card-feature:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink-900}"
    rounded: "{rounded.2xl}"
    padding: "1.5rem"
  input-pill:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink-900}"
    rounded: "{rounded.full}"
    padding: "0.75rem 1.25rem"
    height: "2.75rem"
---

# Design System: Easy Memory Item

## Overview

**Creative North Star: "The Briefing Room"**

Easy Memory Item’s marketing surface should feel like a professional aviation briefing environment: calm, precise, trustworthy, and quietly technical. The system is built on shadcn/ui (Radix Nova) primitives themed with EMI’s Clearance Blue identity — not generic SaaS chrome and not theatrical cockpit UI.

Density stays open and scannable. Surfaces are soft and layered rather than glassmorphic or high-drama. Motion is purposeful (fade-up reveals, light card lift) and never decorative noise. Inter carries the whole hierarchy so the voice stays operational rather than editorial.

**Key Characteristics:**
- Briefing-room calm: cool paper pages, clear blue actions, restrained chrome
- Softly rounded and confident: pill CTAs, gentle cards, chart-grid atmosphere
- Soft layered depth: flat page, `card` shadow at rest, `lift` on hover/emphasis
- shadcn primitives as the component API (`Button`, `Card`, `Input`, `Badge`, `Sheet`)
- Bilingual DE/EN UI treated as first-class, not a style afterthought

## Colors

A cool aviation blue system on near-white paper surfaces — one primary voice, deep brand for weight, mist for soft fills.

### Primary
- **Clearance Blue** (`#1466D6`): Primary actions, logo accent, interactive emphasis. Maps to shadcn `--primary`.
- **Ink Navy Brand** (`#0E4EA8`): Deep brand fields (download CTA, formula band, logo tile). Weight and authority without black.

### Secondary
- **Briefing Mist** (`#EAF0FA`): Soft brand wash — eyebrows, icon wells, accent fills. Maps toward shadcn `--accent`.
- **Sky Wash** (`#F0F5FC`): Lighter brand-50 wells and hover-adjacent fills.

### Neutral
- **Surface Page** (`#F7F9FB`): Default page background (`--background`).
- **Ink 900** (`#131A21`): Primary text (`--foreground`).
- **Muted 600** (`#5A6672`): Supporting body copy (`--muted-foreground`).
- **Line** (`#DDE2E8`): Hairline borders and dividers (`--border` / `--input`).
- **Card White** (`#FFFFFF`): Elevated content surfaces (`--card`).

### Named Rules
**The One Clearance Rule.** Clearance Blue is the only action accent. Do not introduce competing brand hues on marketing surfaces.

**The No Airline Paint Rule.** Do not use named airline colors or logo treatments as brand decoration — partnerships are product evidence, not palette.

## Typography

**Display Font:** Inter (with system-ui, sans-serif)  
**Body Font:** Inter (with system-ui, sans-serif)

**Character:** Operational sans — confident, highly legible, zero affectation. Weight does the hierarchy; the family stays singular.

### Hierarchy
- **Display** (800, clamp ~2.25–3.75rem, 1.05 lh): Hero headline only.
- **Headline** (800, ~1.875–2.25rem): Section titles.
- **Title** (700, 1.125rem): Card and feature titles.
- **Body** (400, 1.125rem, relaxed lh): Supporting paragraphs; keep lines readable (~45–70ch).
- **Label** (600, 0.75rem, wider tracking, uppercase): Eyebrows, badges, micro labels.

### Named Rules
**The Single Family Rule.** Inter is the only typeface. Do not add a display serif or secondary marketing font.

## Layout

Centered content column (`max-width: 1200px`) with responsive horizontal padding (`1.25rem` → `1.5rem` → `2rem`). Sections use generous vertical rhythm (`py-20` → `py-28`). Feature grids are 1 / 2 / 3 columns. Hero is a two-column composition on large screens (copy + phone mockup), stacking on small screens. Sticky header height is `4rem` with scroll-aware border/blur.

## Elevation & Depth

Soft layered — not flat-void, not dramatic lift everywhere. The page stays tonal; cards rest on a quiet double shadow; brand-tinted lift appears only on hover or primary emphasis.

### Shadow Vocabulary
- **Card rest** (`0 1px 3px rgba(19,26,33,0.06), 0 8px 24px rgba(19,26,33,0.06)`): Default content cards and panels.
- **Lift** (`0 12px 40px rgba(14,78,168,0.14)`): Hover on interactive cards; primary button hover; phone mockup presence.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest on the page. Shadows appear for content cards or as a response to state (hover, emphasis) — never as ambient decoration under every block.

## Shapes

Softly rounded and confident. Actions and language toggles are full pills (`9999px`). Content cards use generous but not bubbly radii (`1rem` / `1.5rem`). Icon wells and store badges use medium tiles (`0.75rem`–`1rem`). The phone mockup uses a device silhouette (`2.5rem` outer radius) as a signature object, not a generic media card.

## Components

Component API is **shadcn/ui** (Radix Nova). Theme tokens live in `src/index.css`; do not invent parallel primitive kits.

### Buttons
- **Shape:** Full pill
- **Primary:** Clearance Blue fill, white text, soft shadow; hover deepens to brand-700 and applies lift
- **Outline / Secondary:** White/card fill, line border; hover shifts border/text toward Clearance Blue
- **Ghost:** Text-only; hover muted fill + brand text
- **Focus:** Ring using brand-signal (`--ring`)

### Badges / Eyebrows
- **Style:** Pill on Briefing Mist with brand-700 text, uppercase label tracking
- **Implementation:** shadcn `Badge` via `Eyebrow` helper

### Cards / Containers
- **Corner Style:** `rounded-2xl` / `rounded-3xl` for marketing panels
- **Background:** White card on surface-page
- **Shadow Strategy:** `shadow-card` at rest; `shadow-lift` + slight translate on hover for interactive feature cards
- **Border:** `border-line`; hover may warm to `brand-200`
- **Implementation:** shadcn `Card` (+ Header/Title/Description/Content)

### Inputs / Fields
- **Style:** Pill newsletter field — white fill, line border, comfortable padding
- **Focus:** Brand-signal border + soft brand ring
- **Implementation:** shadcn `Input`

### Navigation
- Sticky translucent header; desktop text links; mobile uses shadcn `Sheet` drawer
- Language toggle is a segmented pill control (DE/EN), not a dropdown

### Signature: Chart Grid + Phone Mockup
- Hero uses a faint Clearance Blue chart grid (`.bg-grid`) as briefing atmosphere
- `PhoneMockup` is a CSS stand-in until real app screenshots ship — treat as temporary evidence, not a permanent brand illustration style

## Do's and Don'ts

### Do:
- **Do** build new UI from shadcn primitives themed with EMI CSS variables.
- **Do** keep Clearance Blue rare and purposeful — actions, accents, key emphasis.
- **Do** preserve pill CTAs and soft card hover lift as the interaction signature.
- **Do** keep Inter and the bilingual DE/EN chrome consistent across sections.

### Don't:
- **Don't** introduce a second accent color family (purple gradients, terracotta, neon).
- **Don't** invent airline logos, named carrier paint, or fabricated testimonials as visual proof.
- **Don't** replace Inter with Geist or other Nova-default fonts — Inter is the EMI commitment.
- **Don't** add heavy multi-layer shadows, glow stacks, or glassmorphism as default chrome.
- **Don't** create a parallel custom button/input system beside shadcn.
