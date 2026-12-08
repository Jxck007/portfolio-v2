# Motion contract — V2.3

Native scrolling stays in control. GSAP coordinates the opening and finite reveal cues; the FlexCarousel retains its OGL shader and spring interaction; the Aceternity-derived SVG uses a small spring for pointer position. These engines animate separate elements. Content stays present in server HTML, and motion never indicates information unavailable elsewhere.

| Element and trigger | Timing / easing | Desktop | Mobile / touch | Reduced motion |
|---|---|---|---|---|
| Wordmark opening; first visit per session | ~1.55s master GSAP timeline; `power3.out`, brief overlapping character masks | JXCK glyphs enter/align at their actual hero position; orange C briefly leads; headline and CTA follow | Same single composition, shorter stagger and no cursor depth | Skip opening and expose final hero immediately |
| Skip control | Immediate | Completes reveal state and focuses the hero action | Same, with large touch target | Available; no animation required |
| Wordmark depth and SVG accent; pointer/focus | 180–260ms, spring/damped | Small pointer-responsive depth and orange outline reveal, clamped to mark bounds | Touch/focus can reveal; no hover-only meaning | Static wordmark; SVG interaction hidden |
| Intro and technology lanes; enters near viewport | 420–560ms; `power2.out`, 45–70ms stagger | Small vertical/clip reveal, once | Same order, reduced offset | No transform, all content visible |
| Project carousel; enters viewport | React Bits `rise` introduction and original OGL spring | User-controlled lens-bent panels; no autoplay or wheel capture | Static/swipe-friendly project visual and native vertical scroll when shader would impair performance | Static image, semantic links and controls remain |
| Contact send; after actual form submit | Sending sequence ~700ms; wait follows network, not a timer; success/error feedback ~350ms | Document folds into envelope; acceptance only after Formspree response | Same accessible state text and controls | Immediate state changes, no travel animation |
| Theme change | ~180ms color transition | Light/Dark/System, persisted without reload | Same compact control | Instant color change |

The opening begins with the actual hero wordmark; no opaque loading screen or separate artwork is introduced. Session storage failure, a deep link or reduced-motion preference exposes the final composition. Skip remains visible. GSAP context cleanup and event cleanup run with the page lifecycle. The Text Hover SVG uses unique IDs, only tracks pointer position in refs, and has static readable fallback text. The carousel's GPU scene is viewport-aware and static content remains available.

Motion was reviewed against the locally available `cinematic-motion-engineer` skill and GSAP performance guidance: transforms/opacity only for page reveals, finite timelines, scoped cleanup, and no scroll lock. Solstice contributes timing/mask principles; its rings and studio imagery are not used. React Bits and Aceternity source adaptations and licensing are documented in `THIRD_PARTY_NOTICES.md`.

Acceptance includes keyboard skip, standard and reduced-motion behavior, touch project selection, no-JS project links, full project navigation, and reduced-motion tests. The browser test suite uses emulated devices; it does not represent physical device testing.
