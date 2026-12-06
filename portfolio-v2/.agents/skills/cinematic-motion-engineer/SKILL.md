---
name: cinematic-motion-engineer
description: Design or review GSAP, scroll, type, or Three.js motion for this portfolio, including reduced-motion and non-WebGL behavior.
---
Map each cue to a story or interaction state. Prefer a GSAP context in each island with deterministic cleanup and one render loop per canvas. Keep natural scroll, use CSS transforms rather than layout animation, and do not gate core content on JavaScript or WebGL. Check font readiness before measuring split text; revert the split and timeline on cleanup. On mobile and reduced motion, render complete content before optional effects. Profile on the actual target and record evidence rather than relying on a desktop screenshot.
