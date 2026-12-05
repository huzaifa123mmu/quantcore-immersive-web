# QuantCore Immersive Web

A new flagship website concept for QuantCore, based on the public product positioning and visual identity at https://quantcore.live/.

## Experience

- Cinematic WebGL hero built with React Three Fiber
- ShaderGradient atmospheric field
- Restrained Liquid Glass information surfaces
- Scroll-led storytelling with GSAP ScrollTrigger and Lenis
- Interactive research-workspace concept with three selectable lenses
- Filterable 15-engine catalogue
- Four-stage research workflow
- Links to existing QuantCore tools, pricing and member access
- Responsive layouts, accessible navigation and reduced-motion support
- Explicit illustrative-data labels and a clear risk disclosure

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Create a production bundle:

```bash
npm run build
npm run preview
```

## Product boundaries

This is a front-end website and concept workspace, not a live trading terminal. It does not connect to a brokerage, execute trades, stream quotes, make recommendations, authenticate members or process payments. The workspace panel is illustrative. Links to login, pricing, public research tools and Discord point to official QuantCore properties.

## Stack

React 19, Vite, Three.js, React Three Fiber, ShaderGradient, Liquid Glass React, GSAP, ScrollTrigger, Lenis and Lucide.

## Brand and quality workflow

See [DESIGN.md](./DESIGN.md), [AGENTS.md](./AGENTS.md) and [ATTRIBUTIONS.md](./ATTRIBUTIONS.md).
