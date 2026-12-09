# Contact composition and message states

| Before | After |
|---|---|
| Boxed form plus duplicated data-use copy | One unboxed composition, open field rules, one privacy notice, existing contact links. |
| Non-matching CSS class/state names and animation dependent on response timing | GSAP timeline morphs the document to an SVG plane; a separate success flight starts only after the provider confirms acceptance. |
| Global spotlight tracking | React Bits SpotlightCard hydrates when visible; pointer events scoped to the wrapper; no offscreen/hidden-tab animation. |
| Response error could sound final with no time limit | 12-second request abort; rate-limit messaging, preserved draft, and no automatic retry. An ambiguous timeout is not treated as a confirmed delivery failure. |

- **Source:** [React Bits SpotlightCard, JS + CSS](https://github.com/DavidHDev/react-bits/tree/c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3/src/content/Components/SpotlightCard). David Haz, MIT + Commons Clause application-use condition. License retained beside the integrated source.
- **GSAP Timeline:** coordinated SVG outline interpolation and crease reveal; real transport starts immediately in parallel. The separate flight animates a curved trajectory, without a new dependency.
- **Emil design engineering:** immediate pending acknowledgement, ease-out retry recovery, transform/opacity for decorative motion, and reduced-motion without choreography.
- **UI/UX Pro Max:** minimum 44px tap controls, keyboard-visible focus, rate-limit guidance, visible failure feedback and a single-column phone form.
- **Transport:** existing Formspree identifier unchanged; native fallback retained; repeated tests intercept the endpoint and never send mail. The website confirms provider acceptance only, not inbox delivery.
