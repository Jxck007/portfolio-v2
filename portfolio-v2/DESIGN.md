# JXCK V2.3 — typographic simplification

## Direction

Jegadeesh Nandakumar (JXCK) is a computer science engineering student focused on DevOps, cloud infrastructure and automation, progressing toward DevSecOps. The portfolio now uses the name itself as its central artwork. Geist Variable, the ivory/charcoal/orange palette and short editorial copy remain; the slab sculpture, rings, rods, fallback illustration and duplicate oversized footer mark are removed.

The home page has four section landmarks: hero/opening, a compact introduction with technology lanes, selected work, and contact. A small footer closes the page. The hero says “Thinking in systems. Building forward.” and “DevOps · Cloud Infrastructure · Automation.” It offers one primary “Explore work” action. Resume access is in contact; no extra hero buttons, artwork caption or repeated identity blocks.

## Visual system

| Token | Use |
|---|---|
| `--paper` | `#F4F0E7` light page background |
| `--ink` | `#191916` primary type and dark background |
| `--accent` | `#F15B2A` wordmark punctuation and interactive detail |
| muted/surface tokens | secondary copy and dark-mode surfaces, defined in `src/styles/tokens.css` |

Geist Variable remains the local open-source variable font. The typographic wordmark is a single large composition with a real, accessible h1 underneath. Orange is limited to the C/accent and focus or interaction states. No proprietary EXAT fonts, artwork, photography or branding are used.

Desktop balances the mark and one compact copy/action column in the same constrained hero composition. Tablet and mobile switch to independent single-column arrangements; glyph sizing and section spacing use fluid values. No fixed viewport-height blank stage is required. The navigation is short, with a details-based mobile menu and Light/Dark/System theme choices.

## Technical stack and projects

Three open groups prioritize infrastructure/cloud, delivery/automation, then security/backend. Each technology appears as one official or established open icon plus a name. Interaction can reveal one short, evidence-conscious note; no proficiency ratings or repeated project/source badges are shown. The selected list is curated in `src/components/TechnologyMatrix.astro` from project evidence in `docs/references/V21-EVIDENCE.md` and the public resume.

The home page features two projects: JLPT Seat Watcher for automation and BillEase for a substantial application example. This keeps the selection balanced without padding it to three. React Bits FlexCarousel is the only project presentation. It uses genuine local screenshots and retains visible navigation, one caption and one case-study link. Semantic case-study links remain in the HTML even when the canvas is active. Each case study holds the engineering details and public source link.

## Resource and skill use

The Plane Engineering Resource Library and the existing project resource map were consulted. Local `cinematic-editorial-director`, `cinematic-motion-engineer`, and `visual-quality-auditor` skill documents informed, respectively, the single typographic focal point, short reversible motion with reduced-motion treatment, and review against captured browser output. Impeccable was applied as hierarchy/subtraction guidance; Taste as an anti-template art-direction check; Hallmark as the independent rendered critique gate. GSAP guidance informed timeline scoping and cleanup. React Bits FlexCarousel and Aceternity Text Hover source were used as the named starting implementations, with adaptations recorded in `THIRD_PARTY_NOTICES.md`.

Selected visual references: [EXAT](https://exat.hottype.co/) for typographic scale and hierarchy, [Solstice](https://scrollhaus.ai/?live=solstice) for coordinated masks and timing, [React Bits FlexCarousel](https://reactbits.dev/) for the WebGL project presentation, and [Aceternity Text Hover Effect](https://ui.aceternity.com/components/text-hover-effect) for radial pointer-responsive stroke reveal. These are inspiration/source references, not copied brand assets. EXAT's commercial type is not redistributed. Dependency and source license notes are in `THIRD_PARTY_NOTICES.md`.

## Review status

The browser suite covers both themes and widths 320, 360, 390, 430, 768, 820, 1024, 1366, 1440 and 1920px. Additional rendered review and final preview checks are recorded in `docs/agent/V23-IMPLEMENTATION.md` when complete. Browser emulation does not claim physical-device testing.
