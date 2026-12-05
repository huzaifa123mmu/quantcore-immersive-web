# QuantCore Immersive Web

A WebGL-first, scroll-driven QuantCore website concept. The experience is built around one continuous 3D world rather than a conventional page with a decorative 3D hero.

## Experience architecture

- One persistent React Three Fiber scene behind the entire story
- GSAP ScrollTrigger drives a continuous camera path through six chapters
- Lenis provides controlled smooth scrolling
- Five original spatial exhibits: macro monolith, relative-strength lattice, positioning vault, engine constellation and a particle Q monogram
- HUD typography and chapter navigation float above the scene
- A functional research-workspace concept with selectable research lenses
- Existing QuantCore pricing, login and tool destinations remain connected
- WebGL fallback, capped render resolution and reduced-motion styling

## Run

Requires Node.js 20 or later.

Install dependencies with npm install, then run npm run dev.

Create and preview a production build with npm run build and npm run preview.

## Product boundaries

This is a new, original visual interpretation inspired by immersive WebGL storytelling. It does not reproduce Igloo's proprietary models, textures, identity, text, shaders or site source. QuantCore content and destinations are based on its public website.

The workspace preview is illustrative. No live quote feed, user account, broker integration, trade execution or payment flow is implemented here. Visualized workspace rows are conceptual UI, not live financial information.

## Stack

React 19, Vite, Three.js, React Three Fiber, GSAP, ScrollTrigger, Lenis, Liquid Glass React and Lucide.

See DESIGN.md, AGENTS.md and ATTRIBUTIONS.md.
