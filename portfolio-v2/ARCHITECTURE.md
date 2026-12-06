# Architecture

## Bootstrap boundary

The only pages are technical fixtures. The final portfolio, analytics, auth, server functions, and all upstream publishing are out of scope. Both fixture routes carry `noindex`.

| Layer | Decision |
| --- | --- |
| Rendering | Astro static HTML, no adapter; deploy the generated `dist/` only after approval. |
| Components | React 19 islands. Static content stays readable without JS; interactive islands hydrate only when necessary. |
| Styles | Tailwind v4 through the supported Vite integration, plain CSS for tokens and primitives, local Geist variable font for the fixture. |
| Motion | GSAP and its shipped plug-ins. CSS for simple feedback. Lenis and Motion are available to evaluate but not used in the fixture. |
| 3D | React Three Fiber v9 with React 19, WebGL2, Three r187. Keep one canvas; feature detect, lazy load, and fall back to a regular element if unavailable. Drei/postprocessing/maath are prepared but unused by the fixture. |
| Diagrams | SVG first. React Flow and Mermaid are available for substantially interactive or source-driven diagrams, not required to read a case study. |
| Toolchain | Bun 1.4.5 with one `bun.lock`; Node 24.22.3 in the verified cloud environment. TypeScript 6.0.3 is within the Astro checker peer range. Bun overrides are scoped to obsolete asset-CLI dependencies and tested. |

TypeScript, Astro Check, Biome, Vitest, Playwright, axe, security scanners and Lighthouse are release gates or separate diagnostics. glTF Transform and gltfjsx are tooling, not app runtime. Browser-first references and raw assets must remain untracked.

## Reference pipeline

Verified case-study facts are distinct from proposed site implementation and can be traced to source workflows, docs and rules. Put static diagrams or captions in HTML/SVG before adding a live graph. Use compressed assets only after a useful scene has been approved.

## Deferred until implementation

No WebGPU/TSL dependency, physics engine, Theatre runtime, smooth-scroll override, D3, ELK, Cobe, or UI component ecosystem. Add these only after recording a concrete need and bundle/interaction cost. MDX is integrated for later case studies, not used to imply they were implemented during bootstrap.
