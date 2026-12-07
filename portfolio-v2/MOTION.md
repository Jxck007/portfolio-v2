# Motion contract

Motion explains assembly, progression and interaction. Natural document scrolling is authoritative. GSAP is the sole optional timeline coordinator; do not add Lenis, scroll hijacking, snapping or pinned reading sections. All text and links ship visible in server HTML.

## Cue tokens

| Cue | Duration | Movement / easing |
|---|---|---|
| Hover/focus feedback | 160ms | underline or color; ease-out; focus outline immediate |
| Disclosure feedback | 220ms | optional icon rotation only; content available immediately |
| Section introduction | 560ms | y 20px to 0; `power2.out`; once per visit |
| Related items | 60ms stagger | maximum 4 elements, total sequence ≤740ms |
| Hero assembly | 900ms | slab translation ≤24px, rotation ≤8deg; `power3.out` |
| Entry mark | 650ms + 150ms exit | JXCK opacity/12px translation; no loading percentage |
| Diagram emphasis | 240ms | stroke/color change; selected description never delayed |

Do not animate body paragraphs individually. No flashing, blur reveals, zoom tunnels, infinite marquees or endless rotation. Hero rotation settles after one assembly; optional fine-pointer response clamps to ±3deg and stops on pointer leave. No ambient loop, so no persistent pause control is needed. If a later revision adds motion lasting over five seconds, add an operable pause control first.

## Entry and scroll

Entry is a brief inline decorative prelude with a real “Skip intro” anchor to hero, available immediately. Never cover navigation, trap focus, lock scrolling or delay main content rendering. Only enhance first visit per session if storage works; storage failure means omit animation. Hash links and reduced-motion preference bypass it. Skip ends its timeline immediately and moves focus to the hero heading only after explicit user activation. Auto completion never moves focus. No-JS entry is a small static JXCK mark or omitted decorative artwork.

Trigger section embellishment when its top reaches 85% viewport height. Enhance only near-viewport elements after setup succeeds; never leave opacity zero in base CSS. Avoid replay when scrolling upward. Text reveal is whole-heading transform; split text is unnecessary. If introduced later, wait for fonts, preserve accessible labels, revert split nodes and remeasure only after genuine layout changes.

## Capability ladder

1. Baseline HTML/CSS: complete copy, anchors, details disclosures, static ecosystem list, ordered pipeline and static sculpture. No content relies on canvas.
2. JS with reduced motion: same composition; no entry animation, parallax, scrub or transforms; immediate state updates with optional ≤100ms color feedback. Listen for preference changes and tear down active motion immediately.
3. JS standard: finite section cues and diagram selection. Touch never requires hover; all selections work with native buttons or details summaries and keyboard.
4. Optional WebGL: lazy-load after essential content; replace the same reserved aspect-ratio figure only after successful first frame. Limit DPR to 1.5, one render loop, pause offscreen and in hidden tabs. On context loss or initialization failure restore static artwork. Narrow/touch or constrained devices default to static; no essential quality loss.

Use a 1:1 desktop sculpture frame and 4:3 mobile frame, avoiding layout shifts. Decorative canvas is aria-hidden and nonfocusable. Do not fetch heavy textures or postprocessing solely for atmosphere.

## Lifecycle and validation

Scope GSAP selectors and timelines to each island using context; revert on unmount/navigation and remove event listeners. Animate transforms/opacity; batch geometry reads and writes; apply will-change only during relevant motion and remove afterward. Refresh ScrollTrigger after actual font/layout changes, not every frame. These choices follow the accessible GSAP performance skill linked in DESIGN.md; they are guidance, not benchmark results.

Acceptance: keyboard Skip works before animation ends; deep links never wait; disabled JS exposes every case; reduced motion has no translation/rotation; preference changes stop current timelines; canvas failure retains figure; resize keeps text readable; back navigation creates no duplicate timelines. Profile actual mobile rendering before claiming smoothness. No screenshots, traces or browser tests were produced in this documentation-only task.

## V2.1 implemented choreography
- Entry: first session visit without hash, 2.6s GSAP timeline; .5s masked identity, .6s staggered slab assembly, .7s ring, .65s upward mask exit into hero. Skip immediately closes; storage failure leaves content accessible. Reduced motion skips entry.
- Hero: original R3F slab/connector/ring geometry automatically mounted after WebGL capability check. Assembly over 1.8s, restrained rotation/pointer response and scroll tilt; DPR max1.5; viewport observer pauses offscreen rendering; reduced motion uses demand rendering and static arrangement. Context loss restores the static artwork.
- Section headings: .8s power3.out masked translation at top92%, once. Projects .7s with .1s stagger; pipeline .6s with .15s stagger. Mobile retains natural scroll and static DOM reading order. GSAP matchMedia/context reverts all animations.
- Form: native validation, live status, disabled send during submission, honest unavailable/provider failure states. No simulated delivery.

Applied skills: local cinematic-motion-engineer (one render loop, transforms, cleanup), official GSAP ScrollTrigger SKILL.md (registered plugin, once triggers, scoped cleanup). Original motion/geometry; no external animation code or models copied. Runtime verification and videos remain release gates.

## V2.2 Systems in Motion

| Element / trigger | Duration and easing | Desktop | Mobile / touch | Reduced motion |
|---|---|---|---|---|
| Intro wordmark and four architectural arcs; first session only | 2.76s coordinated GSAP master timeline; `power3.out`, arcs `power2.out`; overlapping masks | Letter stagger, outward arcs, layered SVG slabs and orange connector; hero/nav/actions reveal under one continuous clip | Same central composition at smaller type and arc dimensions; device with ≤2 cores bypasses the choreography; skip always available | Intro bypassed; full homepage is immediately available |
| Hero type and sculpture | Approx. 0.84s scene reveal with restrained assembly in the Three scene | Line masks, actual R3F geometry, pointer/scroll response; capped renderer DPR | Independently composed below headline; touch scroll remains native, pointer response suppressed | Static arrangement; no scroll/pointer transform |
| About headline and stack lanes; section enters 84% viewport | 0.62–0.72s; `power3.out`, 80–100ms stagger | Clip/line reveal and small lane translation; once per page visit | Same reading order, no pinned section | No transform; semantic content visible |
| Project visual and info; carousel enters viewport | Original FlexCarousel `rise` introduction and OGL spring; text cue 0.36s `power2.out` | Shader lens distortion, focus motion, manual controls; autoplay/wheel capture off | OGL touch drag/focus, native vertical scrolling, visible semantic project buttons | Carousel still provides project links and text; semantic list remains usable |
| Contact send button | Runs only after a real submit; document/envelope 0.7–0.8s, success flight 0.55s | Sending → awaiting response → provider acceptance or failure; duplicate requests blocked | Same controls without hover dependency | State text changes immediately; no animated travel |
| Footer JXCK wordmark | Aceternity SVG stroke and radial reveal; spring-set pointer | Pointer-responsive orange/ivory strokes | Touch and focus reveal; static label is always present | Immediate nonanimated stroke/static wordmark |
| Theme switch | 220ms color/border transition | Light, dark, system with saved preference | Same native select control | Theme still works; transition disabled when global reduced-motion styles require it |

Animations never gate content or form success. Intro copy and sections are server-rendered, and native document scrolling remains in charge. The selected OGL carousel and R3F hero are separately lazy/viewport scoped; static artwork and semantic project controls survive unsupported WebGL. QA must still confirm actual device behavior, context loss and visual quality before release.
