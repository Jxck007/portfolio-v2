# Third-party assets and attribution

The V2.3 social preview is an original typographic SVG composition rendered to PNG with the existing Sharp dependency; it uses no external artwork or font files. Third-party dependencies and skill licenses remain governed by their own terms; see TOOLING.md and docs/setup/tooling-inventory.json.

| Asset | Creator/source | Terms | Intended use / local record |
|---|---|---|---|
| Geist Variable | Vercel contributors, [Geist](https://github.com/vercel/geist-font) | SIL OFL 1.1; preserve license and copyright notice | Technical font smoke only. See the font asset or dependency referenced by the smoke page. |
| Space Grotesk | Florian Karsten, [upstream](https://github.com/floriankarsten/space-grotesk) | SIL OFL 1.1, keep notice | Research-only candidate; not in production. |
| IBM Plex Mono | IBM, [upstream](https://github.com/IBM/plex) | SIL OFL 1.1, keep notice | Research-only candidate; not in production. |
| Bricolage Grotesque | [Mathieu Triay & contributors](https://github.com/ateliertriay/bricolage) | Verify exact font-specific OFL notice before vendoring | Candidate, not shipped. |
| Studio Small 03 | [Poly Haven](https://polyhaven.com/a/studio_small_03) | CC0 per Poly Haven asset terms | Acquired 1K research-only HDRI; not in production. |
| Ambient materials | [ambientCG](https://ambientcg.com/) | Use only assets with confirmed CC0 metadata | Not downloaded. Favor procedural surfaces. |
| Icon sources | [Lucide](https://lucide.dev/), [CNCF artwork](https://github.com/cncf/artwork), [AWS Architecture Icons](https://aws.amazon.com/architecture/icons/) | Distinguish source-code licenses from brand/trademark rules | Brand assets deferred. |

Fontshare, Poly Pizza, Sketchfab, Unsplash and Pexels are candidates only. Confirm each item’s actual license and attribution before acquiring. No personal portrait or project imagery copied from legacy repos. Reference screenshots are for internal visual study, not reuse as site artwork.

V2.1: original slab-and-ring geometry and GSAP choreography; no downloaded model or copied component. GSAP ScrollTrigger skill guidance reviewed (greensock/gsap-skills, MIT); runtime GSAP remains governed by its package license. Plane library is internal research and is not embedded into the site. Existing Geist and package notices continue to apply.
## V21 project visuals and skill consultation

Four PNGs in `public/project-visuals` are new captures of the owner-requested public Jxck007 applications (JLPT Seat Watcher, Forge Resume, BillEase login, Mystery Box landing), 2026-12-07; ownership and third-party marks remain with their respective holders. They are project-specific evidence, not reusable stock UI assets. No general license is asserted for those applications. Two architecture SVGs are original drawings from public source relationships. Full provenance and repository license caveats: [V21 evidence](docs/references/V21-EVIDENCE.md).

Impeccable by pbakaus/contributors, [pinned skill](https://github.com/pbakaus/impeccable/blob/33b3a1724d2b6af8bb89c3a26058d36129cb0583/.agents/skills/impeccable/SKILL.md), [Apache-2.0 license](https://github.com/pbakaus/impeccable/blob/33b3a1724d2b6af8bb89c3a26058d36129cb0583/LICENSE): read as guidance only; no skill source or assets redistributed.

Technology identity SVGs: Devicon, revision 32fe1d3b3f36ad11f90ab94f7db59738139c2bf6, https://github.com/devicons/devicon (MIT, Copyright 2015 konpa). Full notice retained at public/technology-icons/LICENSE.txt. Original product identities remain their respective owners' trademarks; use identifies technologies and implies no endorsement. Locally served, unmodified original SVG files; no runtime library installed. Added the AWS Devicon mark from the same project. OpenTofu, Snyk and Trivy SVG marks are from Simple Icons (CC0 1.0, https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md), retrieved from https://cdn.simpleicons.org/; product names and logos remain trademarks of their respective owners.

## V2.2 shipped component source and runtime licenses

- **FlexCarousel.jsx / FlexCarousel.css** are based on the exact React Bits JavaScript + CSS FlexCarousel registry source: https://reactbits.dev/r/FlexCarousel-JS-CSS (retrieved 2026-12-07), upstream https://github.com/DavidHDev/react-bits. The repository license is MIT with Commons Clause: https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md. End-product use is permitted; standalone resale/redistribution of the component is restricted. Retained OGL shader bending, lens distortion, card movement, focus and captions. Local adaptation adds typed callback/control refs, bounded renderer DPR, first successful frame callback, external accessible controls, and project data mapping. The source remains in `src/components/vendor/` with this attribution.
- **TextHoverEffect.tsx** is adapted from the supplied Aceternity component: https://ui.aceternity.com/components/text-hover-effect. Terms: https://ui.aceternity.com/licence. It uses the project’s existing `motion` package (MIT: https://github.com/motiondivision/motion/blob/main/LICENSE.md). Local changes: unique SVG IDs, `motion` values/springs to avoid React renders on pointer movement, orange/ivory/charcoal gradient, keyboard/touch reveal, accessible label and reduced-motion behavior. It remains part of the end product and is not offered as a standalone component.
- **OGL 1.0.11** runtime dependency: Unlicense, package metadata at https://github.com/oframe/ogl/blob/master/package.json. The project uses it only for the licensed FlexCarousel renderer.
- **Solstice / EXAT** are inspiration only. No Solstice code, video, photos, identity, or proprietary font is shipped. Geist Variable stays under its package’s OFL notice; no new font files were acquired.

### V2.4 home components
- React Bits LogoLoop, JavaScript + CSS: reviewed upstream `c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3`; source and exact MIT + Commons Clause notice in `src/components/logo-loop/`. Adapted for viewport/visibility, reduced motion, keyboard and touch.
- React Bits SpotlightCard, JavaScript + CSS: reviewed upstream `c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3`; source and exact MIT + Commons Clause notice in `src/components/vendor/react-bits/`. Adapted as a single transparent contact-section lighting layer. Both components are integrated in the portfolio, not sold as standalone products.
- The prior FlexCarousel and SVG hover implementation remain under their existing notices; they are not imported by the V2.4 homepage.

- **React Bits DitherVeil and Folder (JavaScript + CSS):** owner-supplied component source, verified against the official [React Bits Dither Veil](https://reactbits.dev/animations/dither-veil) and [Folder](https://reactbits.dev/components/folder) references. Copyright David Haz, [MIT + Commons Clause](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md); notices are retained beside the vendor code. The components are integrated into the portfolio, not distributed as standalone products. The hero uses an original generated obsidian bust, not the demo photo or a likeness of the site owner. DitherVeil adds local alpha cutout support, a WebGL2 guard, visible theme-matched WebP fallbacks, and offscreen/hidden-tab cleanup. Folder uses the matte renderer and has keyboard/touch access plus server-rendered project links.

- **React Bits DotGrid (JavaScript + CSS):** owner-supplied component source matching the [official Dot Grid component](https://reactbits.dev/backgrounds/dot-grid); copyright David Haz, MIT + Commons Clause (notice in `src/components/vendor/react-bits/LICENSE.md`). Used as a subdued interactive background, with static CSS fallback and no standalone sale.

- **React Bits TechText (JavaScript + CSS):** owner-supplied source for the [Tech Text component](https://reactbits.dev/text-animations/tech-text), Copyright David Haz, MIT + Commons Clause; see the notice alongside the vendor code. Integrated only into the interactive homepage masthead with a static accessible fallback, not as a standalone distribution.

- **React Bits SpecularButton (JavaScript + CSS):** owner-supplied source, Copyright David Haz, MIT + Commons Clause; see the notice alongside the vendor code. The portfolio adapts it to the small Explore work anchor, retaining its native jump target and a static reduced-motion, touch and no-WebGL fallback.
