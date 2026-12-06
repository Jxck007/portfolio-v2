# ADR 0001: Static-first, with selective islands

Accepted direction. Astro produces static HTML; React hydrates specific interactions. GSAP owns timeline and scroll orchestration; a single visible WebGL island is a future enhancement, not a requirement for content. Prefer static SVG for fixed infrastructure diagrams. Keep render, content, diagram, and tooling concerns separate. Cloudflare Pages is the primary candidate; Vercel is fallback. No deployment, account changes or paid infrastructure during bootstrap.
