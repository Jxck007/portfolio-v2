# Nine-scene storyboard

Reading order is fixed below. Scenes are sections, not mandatory full-screen slides. Desktop dimensions are composition targets; content controls height. DESIGN.md defines tokens and evidence constraints; MOTION.md owns all timing and fallback behavior.

## 01 — JXCK entry

Purpose: introduce the signature without delaying access. Single device: the four-letter mark on warm ivory, with a tiny orange rule. A compact inline prelude, never a loading screen. Immediate Skip intro link and persistent navigation. Total optional cue 800ms, once per session; hash entry, no JS and reduced motion skip the cue. On mobile keep it short enough that hero text is already visible. No fabricated progress counter.

## 02 — Hero / systems taking shape

Purpose: state the direction before displaying technical detail. Single device: abstract assembly sculpture beside oversized “Building systems with intention.” Eyebrow “JXCK / Jegadeesh Nandakumar”; supporting copy “Aspiring DevOps & cloud engineer. Exploring how software becomes reliable infrastructure—and how security belongs in that process.” Primary anchor “Explore the work”; secondary “My approach.”

Desktop: text 7 columns, sculpture 5, generous upper breathing room and a bottom-aligned index “01—Selected work”. Height approximately 80svh, with no fixed minimum that clips content. Mobile: title, role, actions, then 4:3 sculpture; no overlay between text and figure. Optional 900ms assembly resolves into a still image. Static artwork conveys exactly the same composition.

## 03 — Editorial introduction / a working direction

Purpose: connect education to the engineering path honestly. Single device: oversized editorial statement with a small identity rail. Copy direction: “From building applications to understanding the systems behind them.” Rail: “CSE student / Rajalakshmi Institute of Technology”. Follow with concise interest in automation, cloud infrastructure and security-aware development; avoid claiming proven operational ownership.

Desktop statement begins at column 5, rail at column 1; mobile rail precedes statement. Paper background, no portrait until provenance is confirmed. One whole-heading 560ms introduction; prose remains static. Next-scene link “See the decisions in the work”.

## 04 — Selected work / evidence before polish

Purpose: show engineering judgment in two substantial case studies and one supporting link. Single device: numbered editorial project spreads separated by rules, not repeated cards. Lead “01 / JLPT Seat Watcher — Scheduled automation, made inspectable.” Use an original SVG workflow figure and the exact evidence limitations from DESIGN.md. Follow “02 / Forge Resume — Boundaries in a serverless application”, using a boundary diagram with client, API and owner-scoped data access; label quota controls as documented. Supporting text link “Also exploring: RIT GrubPoint”.

Each spread includes a 2–3 sentence summary and visible problem/choice/evidence text. Native details reveals failure modes and limitations; real repository links remain available outside the disclosure. JLPT risks can be questions to investigate (stale state, overlapping runs), not claims of incidents. Forge discussion distinguishes configured rules from verified abuse resistance. Alternate 7/5 image/text widths on desktop; stack title, figure, explanation, source on mobile. No screenshots containing private data. No invented outcomes. Animate figure at most once; expanded text appears immediately.

## 05 — Technical ecosystem / how the pieces relate

Purpose: make technical relationships explorable without implying mastery. Single device: labeled relationship map with a parallel readable list. Group under “Application”, “Automation”, “Runtime”, “Data & boundaries”. Populate only evidenced technologies: Python and GitHub Actions for JLPT; container test image; Firestore and documented Redis quotas for Forge. Cloud and DevSecOps learning interests belong in a clearly separate “Exploring next” note.

Desktop map left 7 columns, selected relationship explanation right 5. Native buttons select a node, expose pressed state and update a concise description; each node has a visible label, not a logo-only mark. Keyboard focus stays on selected button. Mobile uses stacked disclosures with the same descriptions, no dragging. No-JS list contains all relationships. 240ms emphasis only; no simulated traffic particles.

## 06 — Engineering pipeline / from change to feedback

Purpose: explain process and boundaries. Single device: a wide annotated pipeline on ink, ivory type and one orange current-stage marker. Use an ordered sequence “Change → Test → Package check → Scheduled run → Inspect output”. Explicitly label it “A reading of the JLPT workflows”; test matrix and independent image build are separate checks, not a proven deployment gate. Scheduled monitor is a separate workflow branch, connected with a dotted explanatory relationship rather than a false execution arrow.

Desktop ordered steps sit across the width with annotations beneath; mobile becomes a vertical ordered list with the same branch distinction. Figure caption distinguishes configured behavior from observed execution. Button or disclosure selection can explain one stage; all explanations exist in HTML. No pinned horizontal scrolling; finite 240ms emphasis. Static version remains fully intelligible.

## 07 — Lab / questions in progress

Purpose: express ambition with transparent status. Single device: notebook-like list with generous ruled spacing. Heading “The lab is a place for questions.” Suggested future topics: infrastructure as code, container hardening, delivery policy checks. These are labeled “Planned exploration”, not completed experiments. Publish a completed entry only with a real artifact and verification note; otherwise keep three short learning questions and no pretend launch buttons.

Desktop narrow title rail and wide list; mobile one column. Each future question states what evidence would demonstrate learning. No skill percentages or contribution charts. A single section cue; no row-by-row animation required.

## 08 — Journey / the next layer

Purpose: show progression without fabricated chronology. Single device: a vertical editorial spine, explicitly directional rather than dated. “Foundation — CSE studies”; “Current focus — DevOps and cloud infrastructure”; “Direction — SecOps / DevSecOps”. Accompany with source-backed project references, not employer logos or invented internship details. Do not imply stages are completed qualifications.

Desktop heading 5 columns, spine 7; mobile stacked. Ink text on paper returns after the dark pipeline. Keep labels readable without selection; optional line reveal is decorative and stops after 560ms. No graduation year until confirmed.

## 09 — Contact / keep building

Purpose: finish with an honest next step. Single device: oversized closing line “There’s more to build.” Supporting copy invites conversation only when a verified contact destination is supplied. Until then use “Explore the source” with the evidenced JLPT and Forge repository links, plus Back to top. Do not invent email, phone, social profile, availability, resume URL or contact submission success.

Desktop closing line spans 10 columns, links beneath aligned left; mobile wraps naturally with 44px targets. Small footer: “Jegadeesh Nandakumar / JXCK”. Optional 560ms heading cue; footer and navigation stay static. Closing never loops back automatically or restarts entry.

## Handoff and review

Build baseline scenes before optional 3D. Priority: accurate content and semantic flow, responsive type and asymmetry, static diagrams, then scoped motion. Browser review must compare hero, first project, ecosystem and closing at 1440/768/390px; inspect all scenes at 320px and with reduced motion/no JS. This storyboard prescribes intended behavior and does not claim implementation, screenshot review or upstream source re-verification.
