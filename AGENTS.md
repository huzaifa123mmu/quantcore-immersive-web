# Website Engineering Protocol

This project combines high-end 3D production and design review practices. Treat these as project standards, not instructions to copy source files from unrelated repositories.

## Art direction
- Start from the product's real purpose and actual public claims.
- Give each section one visual idea and one motion idea.
- Use composition, lighting, typography and meaningful interaction before decorative effects.
- Avoid generic SaaS patterns: purple gradients everywhere, glowy cards, arbitrary floating icons and repetitive bento grids.
- Keep a deliberate palette and consistent type system.

## 3D production
- Use React Three Fiber for declarative scene construction.
- Use ACES filmic tone mapping and sRGB output.
- Cap device pixel ratio and avoid unnecessary full-screen WebGL layers.
- Animate with delta time or absolute elapsed time, never frame counts.
- Smooth pointer and camera response with damping.
- Avoid unnecessary raycasting and per-frame allocations.
- Respect reduced motion and provide informative non-WebGL content.

## Motion
- Lenis owns smooth scrolling; GSAP ScrollTrigger observes it.
- Keep animation slow, purposeful and reversible where possible.
- Motion must never interfere with navigation, copy or CTA access.
- Clean up animation frames, listeners and triggers on unmount.

## Design review gates
Inspired by Impeccable, Unslop and Hallmark:
- Audit desktop and mobile widths.
- Remove generic visual tropes and redundant labels.
- Check hierarchy, line length, spacing rhythm and contrast.
- Ensure every interactive element does what its label promises.
- Verify visible focus and reduced-motion behavior.
- Never invent product claims, unsupported metrics or fake live data.

## Reference repositories
- 3D Web Pack: architecture, R3F, shader, choreography, optimization and asset pipeline.
- Awwwards 3D: environment lighting, tone mapping, post-processing, damping, camera storytelling and performance constraints.
- React Three Fiber: declarative scene construction.
- ShaderGradient: atmospheric animated shader canvas.
- Liquid Glass React: restrained glass surfaces.
- Liquid Logo: shader craft reference for liquid-metal identity treatments.
- Design Extract and Awesome Design MD: brand-system extraction and design research.
- Impeccable, Unslop and Hallmark: anti-generic UI audits and quality gates.
- Diagram Design: branded SVG and diagram composition.
- Open Design: design exploration workflow.

## QA before declaring a build finished
- `npm run build` passes.
- Browser console has no uncaught errors.
- Verify a non-WebGL fallback and mobile layout.
- Main nav, mobile nav, lens tabs, engine filters, external links and FAQ work.
- No horizontal overflow at 390px.
- Test desktop and mobile viewports.
- Verify reduced-motion mode.
- Confirm every data panel states whether its content is illustrative or live.
