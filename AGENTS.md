# Spatial Website Engineering Rules

## Principle

The scene is the page. Do not add a separate generic landing page behind a decorative WebGL hero. The camera, objects, spatial transitions and short HUD copy should carry the narrative.

## Production sequence

1. Map each story beat to a camera waypoint and one spatial exhibit.
2. Build a previs using low-cost geometry.
3. Confirm framing, scroll duration and transitions.
4. Refine materials and lighting.
5. Integrate concise typography and accessible HTML controls.
6. Test responsive and reduced-motion experiences.
7. Optimize render resolution and geometry after visual review.

## Interaction and motion

- Scroll changes a normalized scene progress value.
- A camera spline maps progress to camera position.
- Look-at targets use their own spline.
- Camera movement is damped, not snapped.
- Lenis is the only smooth-scroll engine; ScrollTrigger observes its updates.
- Keep scene objects stable. Do not recreate geometry in useFrame.
- Animate with delta time or time uniforms, not frame counts.
- Audio must be opt-in and default muted.

## Visual standards

- One dominant visual metaphor per experience.
- Use restrained color and one material family with meaningful variations.
- Never use default purple neon gradients as a substitute for art direction.
- Use atmosphere and light to guide depth.
- Use text labels as instrument annotations, not decorative filler.
- Make every exhibit visually distinct.
- Do not use invented data or performance claims.

## Accessibility and fallback

- Navigation remains HTML, keyboard accessible and touch operable.
- Provide WebGL fallback text and accessible chapter headings.
- Support prefers-reduced-motion.
- Never place required content only inside the canvas.
- Keep CTA links outside the WebGL layer.

## Acceptance checklist

- npm run build succeeds.
- No console errors.
- Camera moves continuously across all chapter spans.
- All six navigation markers jump to the intended chapter.
- Research tabs respond.
- No horizontal overflow on narrow devices.
- Reduced-motion mode remains navigable.
- No auto-playing audio or fabricated live market data.
