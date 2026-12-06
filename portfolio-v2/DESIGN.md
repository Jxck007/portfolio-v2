# JXCK — editorial design contract

## Position and central idea

Jegadeesh Nandakumar (JXCK) is a CSE student at Rajalakshmi Institute of Technology, aspiring to DevOps/cloud infrastructure work and developing toward DevSecOps. Present curiosity and demonstrable engineering choices, never an implied senior role. The organizing idea is **systems taking shape**: a sculptural assembly introduces the page; subsequent sections explain actual components, decisions and limits.

The centerpiece is an original abstract assembly of three offset ivory slabs around an orange axial ring, with an ink underside and soft directional shadow. It suggests layers and connections without claiming a deployed architecture. Use a static SVG or rendered image first; optional Three.js adds only depth. No borrowed model, stock cloud logos, dashboard panels, bento grid, fake terminal, invented status counters, cursor replacement or autoplay sound.

## Tokens

| Token | Value and use |
|---|---|
| paper | `#F4F0E7` main canvas |
| paper-raised | `#E9E3D7` figure ground, never a repeated card surface |
| ink | `#191916` body and dark scenes |
| muted | `#605C54` secondary copy on paper |
| accent | `#F15B2A` sculpture, active marks, thin editorial rules |
| accent-text | `#A3320C` small orange links on paper; underline links |
| rule | `#C9C1B4` decorative separators only |
| inverse | `#F4F0E7` type on ink |
| spacing | 4, 8, 12, 16, 24, 32, 48, 64, 96, 144px |
| radius | 0px panels, 2px controls; no pills except literal ring artwork |
| content width | 1440px maximum, centered |
| gutters | 20px below 640px; 32px at 640–1023px; 64px at 1024px+ |
| section padding | `clamp(72px, 9vw, 144px)` block |
| focus | 3px accent-text outline + 3px offset on light; inverse on dark |

Orange is a sharp punctuation, roughly 5% of the page, not a wash. Use ink text on orange buttons; do not use small white text on bright orange. Verify actual rendered contrast: 4.5:1 body text and 3:1 essential control boundaries. Decorative rules need not carry meaning.

## Typography and composition

Select the already installed Geist Variable with `Arial, sans-serif` fallback, using weight 450 body, 500 display and 650 emphasis. Contrast comes from scale, spacing and occasional Georgia italic editorial phrases, not another downloaded font. Compared with Clash Display/Satoshi, this reduces new asset/license work and gives technical copy a quieter voice; no external font specimens or licenses were verified. Keep font display swap and reserve text space.

Hero size `clamp(56px, 8.5vw, 132px)`, line-height .96, tracking -.055em; section titles `clamp(40px, 5.2vw, 80px)`, line-height 1.03, tracking -.04em; case titles `clamp(28px, 3.2vw, 48px)`, line-height 1.1; body 18px/1.65 (16px minimum on narrow screens); labels 12px/1.4 with .12em tracking. Body measure 58–66ch; introductory prose 35–42ch. Never shrink whole headings to fit: wrap naturally and remove forced breaks on narrow screens.

Desktop uses twelve columns, 24px gap. Hero text occupies columns 1–7, artwork 8–12; intro has small identity rail 1–3 and statement 5–11; projects alternate 7/5 and 5/7 splits. Preserve DOM reading order across these visual shifts. Below 1024px use six columns; below 640px use one column, 24px gaps, text before artwork, stacked project narratives. At 390px the hero reads “Building / systems with / intention.” without clipped letters; actual wrapping is a browser acceptance check, not a measured result. At 320px and 200% zoom no horizontal content overflow.

Sticky navigation: JXCK, Work, Approach, Journey, Contact. At narrow widths retain JXCK and a native details-based Menu; no JS-dependent drawer. Add visible-on-focus Skip to content, 44px minimum control targets, semantic landmarks and scroll-margin above anchors. One h1, sequential h2s, no word splitting that changes accessible names. Keep header height at 64px mobile / 80px desktop and avoid obscuring focused targets.

## Evidence and copy rules

The local evidence index is the content baseline, not a fresh verification of upstream projects. JLPT Seat Watcher leads with scheduled automation, Python 3.12–3.14 test matrix, independent test image build and cached state. Do not draw an image publication/deployment gate that the workflow does not establish. Forge Resume follows as a beta serverless/security case study: owner-scoped Firestore rules and documented Redis quota controls. No paused ATS scoring or claims of current deployment success. RIT_GrubPoint is a supporting project, not infrastructure proof.

Every case study includes problem, design choice, failure mode, verification evidence and source link. Label configured behavior separately from observed execution. Do not invent personal contribution percentages, uptime, savings, internships, graduation dates, certifications, contact addresses or availability. Link public repository evidence from the index; validate links and claims before release. Lab and journey distinguish planned learning from completed work. Until a contact destination is confirmed, closing links to the evidenced project repositories and offers Back to top; omit email, resume download and dead contact forms.

## Review scope and acceptance

Read: project AGENTS, state, design task, RESOURCE_MAP, REFERENCES, project-evidence and local cinematic-editorial-director, cinematic-motion-engineer and infrastructure-portfolio-curator skills. Applied their single-device-per-scene, visible-content and evidence-first rules. Accessible external guidance: [GSAP performance skill](https://raw.githubusercontent.com/greensock/gsap-skills/main/skills/gsap-performance/SKILL.md) and [repository overview](https://github.com/greensock/gsap-skills). No external source code or assets imported. Impeccable and Taste raw skill URL attempts failed; neither is represented as reviewed, installed or license-verified. Hallmark/Emil and external visual reference sites were not reviewed. RESOURCE_MAP is a candidate index, not adoption proof.

This document is an implementation contract, not completed visual QA. Worker must capture 1440px, 768px and 390px views; check 320px overflow, 200% zoom, keyboard order, contrast, all source links, disabled JS, reduced motion and unavailable WebGL. Inspect realistic long headings and expanded case studies. No performance or accessibility pass is claimed by this documentation change.
