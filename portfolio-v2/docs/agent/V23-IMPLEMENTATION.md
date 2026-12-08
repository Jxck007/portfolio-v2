# V2.3 implementation and verification

## Change set

- Replaced the rejected sculptural hero with the JXCK wordmark as the page's main visual. Removed `Centerpiece`, `OrbitalScene`, the fallback sculpture, intro rings and related hero styles. Replaced the Open Graph image with an original 1200×630 typographic composition.
- Reworked the first-visit intro as a short GSAP sequence on the actual hero: masked glyph entry, orange C emphasis, then headline and CTA. Skip is visible during the sequence, moves focus to the primary action, and the final wordmark remains settled. Reduced motion bypasses the choreography.
- Reduced the homepage to Hero, About + Technical Stack, Selected Work and Contact, then the compact footer. Kept only “Explore work” as the hero action and moved the resume into Contact.
- Curated three open technology groups from the verified resume and project evidence. Selected JLPT Seat Watcher and BillEase as the two featured projects. React Bits FlexCarousel is the only visual presentation, with an image, one active caption/link and one control pair; smaller screens retain a non-WebGL image/swipe interaction and semantic case-study links.
- Replaced the visible Theme label/select with an icon control that retains Light, Dark and System. Rebuilt the mobile menu as a compact three-line control. Retained Formspree, case studies, privacy, structured data, canonical/preview indexing behavior and utility routes.

## Resources and skill effects

Plane's Engineering Resource Library and the existing resource map were consulted for Impeccable, Taste, Hallmark, GSAP, Emil Kowalski, React Bits and Aceternity. Their advice informed the following choices:

| Resource / skill | Guidance used | Result |
|---|---|---|
| `cinematic-editorial-director` SKILL.md | One clear hero focal point; treat typography as composition | JXCK is the hero artwork; removed the unrelated 3D object and duplicate name row |
| `cinematic-motion-engineer` SKILL.md and GSAP Skills | Short timelines, transform/clip motion, reduced-motion alternative, scoped cleanup | Masked first-visit glyph sequence, direct hero landing, skip path and responsive effects |
| `visual-quality-auditor` SKILL.md / Hallmark review method | Review rendered hierarchy and responsive screenshots, not source alone | Captured both themes at mobile/tablet/desktop; an independent screenshot review is being run before deployment |
| `infrastructure-portfolio-curator` SKILL.md | Tie technology and experience claims to project/resume evidence | Reduced the technology list and retained source-backed descriptions in optional accessible details |
| `devsecops-release-auditor` SKILL.md | Check reproducible build, licenses, accessibility, secrets and dependency advisories | Build/test/security scans recorded below; no secrets surfaced |
| Impeccable / Taste guidance | Remove visual repetition; choose a specific visual system over a generic component collection | One wordmark focal point, open tech lanes, one carousel, concise navigation and no duplicate footer mark |
| React Bits FlexCarousel | Preserve the supplied OGL shader lens and spring behavior | Retained the vendored JavaScript/CSS baseline; disabled card captions and autoplay, and kept accessible external controls |
| Aceternity Text Hover Effect | Radial pointer reveal and SVG stroke drawing | Kept the adapted radial reveal as a restrained orange outline; removed the misaligned static outline layer |
| EXAT / Solstice | Experimental typographic hierarchy; coordinated directional timing | Used as art-direction and choreography references only; no proprietary type, imagery, rings or identity copied |

The React Bits, Aceternity, OGL, Devicon and Simple Icons terms and adaptations are recorded in `THIRD_PARTY_NOTICES.md`. Exat's font is not redistributed. Solstice assets and source are not included.

## Browser and build evidence

- `bun run check`: passed, 31 files, zero errors/warnings/hints.
- `bun run lint`: passed, 24 files.
- `bun run test`: passed, 6 tests.
- `bun run build`: passed, six static routes generated. Vite still warns that one bundled chunk is larger than 500 kB.
- `bun run test:e2e`: passed, 43 tests. The matrix covers 320, 360, 390, 430, 768, 820, 1024, 1366, 1440 and 1920 CSS px in both themes; carousel selection, theme persistence, skip, no-JS links, project routes, sitemap and 404 are covered.
- Axe: zero violations on home and the JLPT case study in light and dark. Reduced-motion and unsupported-WebGL checks passed.
- Formspree browser tests simulate provider acceptance, provider rejection and network failure. No live submission was sent during this iteration. The owner previously confirmed receipt of the delivery test in the inbox.
- Gitleaks directory scan: no leaks found. OSV Scanner 2.7.1: no issues found.
- Viewport screenshots are browser-emulated; no physical phone/tablet test is claimed. Lighthouse was not re-run for V2.3.

Screenshots in `artifacts/screenshots/v23-review/`: `before-hero-1280x800.png`, plus desktop 1440×900, tablet 768×1024 and mobile 390×844, each light and dark. Motion captures in `artifacts/videos/v23-review/`: `intro.mp4`, `projects.mp4`, and `contact-mocked-success.mp4`; the contact clip uses a mocked browser response and is not evidence of delivery.

## Release status

The changes are on `upgrade/v2.3-typographic-simplification`, based on `upgrade/v2.2-systems-in-motion`. They are not merged. An independent Kilo review of the rendered screenshots is pending; push and Vercel preview happen after that review and any material fixes.
