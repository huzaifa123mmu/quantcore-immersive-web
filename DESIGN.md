# QuantCore Spatial Website Design Direction

## Reference analysis

Primary interaction reference: https://www.igloo.inc/
Production case study: https://www.awwwards.com/igloo-inc-case-study/

The original reference is a continuous real-time 3D experience. Its camera journey is controlled by scrolling; the scene itself carries the story, with spatial exhibits, scene transitions inside WebGL, concise technical labels and a closing particle-based interaction. The Awwwards case study describes a three-section scroll experience, previs-led camera planning, custom WebGL scene transitions, differentiated 3D objects and an interactive particle system.

This project adopts those high-level interaction principles, not the original brand, assets, models or source implementation.

## QuantCore-owned visual concept

The Signal Field: a quiet, dark spatial research environment made of mineral glass, illuminated data structures, topographic terrain and precise technical annotations.

- Dominant canvas: #080B12
- Secondary terrain: #111923
- Raised surfaces: #152131
- Text: #E8EDF5
- Quiet text: #99A6B9
- Brand lavender: #818EC9
- Sage / signal: #8AC9B4
- Heading: Space Grotesk
- Body: Sora
- Technical annotation: DM Mono

## Spatial chapters

1. Signal Field: introduce the world and the research proposition.
2. Macro Regime: a central refractive monolith, orbital rings and directional light.
3. Relative Strength: an illuminated node lattice and connecting lines.
4. Positioning & Structure: a cluster of unique refractive mineral forms.
5. Engine Network: a radial constellation of fifteen analytical nodes.
6. Workspace: particle monogram and a selectable research-lens interface.

## Motion system

- A single Catmull-Rom camera spline spans all chapters.
- ScrollTrigger controls normalized scene progress; the 3D scene reads the value every frame.
- Camera position and look targets are damped to avoid snapping.
- The final particle object morphs from a cloud into an original QuantCore-inspired Q form.
- HUD content changes at chapter boundaries; it does not rebuild the 3D world.
- No autoplay sound.
- Render pixel ratio is capped.
- Reduced-motion mode disables smooth scrolling and CSS movement.

## SaaS content

- Platform and methodology navigation
- Interactive research tabs
- Fifteen-engine discovery
- Pricing and account registration links to official QuantCore destinations
- Clear statement that the prototype does not provide live data or trading execution

## Performance guidance

- Prefer instancing, generated geometry and shader uniforms to per-frame object creation.
- Keep particle count modest for integrated GPUs.
- Avoid a second full-screen WebGL canvas.
- Do not use uncapped device pixel ratio.
- Load no heavy 3D assets on the critical path.
- Test desktop and mobile, plus a WebGL-unavailable state before production release.
