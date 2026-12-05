# QuantCore Website Design System

## Source and capture

Source: https://quantcore.live/  
Capture date: 2026-12-06 (Asia/Karachi local date).  
Method: public homepage content, branding extraction and asset links.

Observed identity:
- Brand: QuantCore
- Dark scheme
- Heading family: Space Grotesk
- Body family: Sora
- Existing logo: https://quantcore.live/static/qc-logo-lite.svg
- Existing favicon: https://quantcore.live/static/favicon-96x96.png
- Extracted colors: background #080B12, primary/accent #818EC9, secondary #71A166, primary text #A1AFC3.
- Existing visual language: dark market-intelligence interface, rounded technical surfaces, muted blue/green emphasis.

## Proposed tokens

| Role | Value |
|---|---|
| Canvas | #080B12 |
| Deep panel | #0A1019 |
| Raised panel | #101725 |
| Primary text | #E8EDF5 |
| Secondary text | #8E9BAE |
| Muted text | #5F6C7E |
| Brand lavender | #818EC9 |
| Lavender highlight | #A2B4F3 |
| Sage accent | #71A166 |
| Mint signal | #8AC9B4 |
| Hairline | rgba(154,176,204,.15) |

## Typography

- Display: Space Grotesk, 400–700.
- Body: Sora, 300–600.
- Technical labels: DM Mono.
- Display headlines use close tracking and deliberate line breaks.
- Body copy remains short, readable and low contrast without becoming faint.

## Layout and composition

- Desktop gutters: 5.7–8vw by section.
- Two-column hero: editorial copy beside a procedural WebGL market-structure field.
- Narrative sections use alternating dark tonal bands rather than nested cards.
- Hairline rules create rhythm.
- Engine cards use a restrained grid and functional filters.
- Mobile collapses to one column and lowers 3D resolution.

## Motion

- GSAP and ScrollTrigger reveal sections once on entry.
- Lenis provides damped wheel scrolling.
- Three.js field pulses slowly and responds to pointer movement with damping.
- ShaderGradient supplies a low-opacity atmosphere.
- Reduced-motion mode suppresses scroll choreography and CSS motion.

## Content architecture

1. Hero and access routes.
2. Market-universe ticker (pair names only, not live quotes).
3. Platform proposition.
4. Interactive research-workspace concept (illustrative).
5. Fifteen published QuantCore engines.
6. Four-stage research process.
7. Risk and research tool directory.
8. Principles, FAQ, membership CTA and risk disclosure.

## Data integrity

No live price feed or fabricated performance figures are displayed. Conceptual UI graphics are labelled illustrative. Product claims, engine names and destinations are taken from the public QuantCore website.

## Accessibility

- Mobile navigation has an explicit toggle and accessible label.
- Research tabs use semantic buttons and tab roles.
- FAQ items expose expanded state.
- `prefers-reduced-motion` is respected.
- Interactive controls remain available on touch layouts.
