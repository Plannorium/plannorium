# Company landing: brand story, motion and controls

This follows the merged brand foundation in PR #16. Branch: `codex/brand-story-motion`, based on `safe`.

## Visitor experience

- The story moves from fragmented work into the company philosophy, then into concrete workflows and products.
- On scroll, the Keystone Bars P starts alone in the centre, moves into position and reveals `lannorium`. The geometry and spelling remain intact. Reduced-motion and short-height layouts show the complete wordmark without a sticky sequence.
- Three principles connect the story to the design: clear by design, connected at the core, and intelligent with purpose. English and Arabic have complete sentence translations.
- Shared call-to-action controls use a straight leading edge, restrained corner radii, a rounded end and a three-stroke direction icon. Forward arrows and button profiles mirror in Arabic.
- The Healthcare tab and workflow use a custom hospital SVG built from rounded vertical forms and a medical cross. It is distinct from both the Curenium product logo and a heartbeat icon. Curenium's actual product logo is unchanged.
- The four “How Plannorium helps” cards are selectable workflow illustrations. Selecting a source draws its connection; selecting a workflow changes its explanation; assistance steps update the result and progress; selecting a day updates the focus preview. These controls use local presentation state only.
- Repeated Now/Next industry badges are replaced by Healthcare, Agreements, Identity and Team knowledge, with concrete descriptions.
- Team portraits reveal a 4 px emerald accent along the middle 44% of the leading edge on hover or keyboard focus. The leading edge is left in English and right in Arabic. The full neutral card border stays unchanged on hover.
- The closing heading is **Less complexity. Better work.** The original subtitle, **Explore Products**, and **Talk to Us** are retained, including their destinations.

## Implementation notes

- Removed the navbar's global ScrollTrigger cleanup, which could cancel unrelated scroll effects. The navbar uses its own scroll subscription; the team section owns its GSAP registration and cleanup.
- Horizontal clipping no longer creates an ancestor scroll container that prevents the wordmark stage from sticking.
- Latin company and product wordmarks keep `dir="ltr"` inside the Arabic layout. Arabic text, layout order, directional controls, connection flow and side accents mirror; logos do not reverse.
- Added no dependencies and changed no authentication, API, payment or data flows.
- Curenium's public landing page and local implementation informed the use of concrete workflow examples: [Curenium](https://curenium.plannorium.com/).

## Validation

- `npm run build`: exit 0.
- `npx tsc --noEmit`: exit 0.
- `node --test tests/seo.test.mjs`: exit 0; all three tests pass across the 16 public URLs.
- ESLint on every changed TypeScript/TSX file: exit 0, with two existing image warnings. The full repository has 26 baseline lint errors in unrelated code.
- Browser checks at 360, 390, 768, 1024 and 1440 px in English and Arabic: document width matches viewport width.
- Verified the wordmark's scroll states and sticky position, workflow selection and output, healthcare icon, team side accent in both directions, and closing copy and destinations.
- Verified the short-height static presentation. Reduced-motion CSS and React handling are implemented; OS-level reduced-motion emulation was not available in the browser tool.
- Local analytics reports an existing missing-token configuration warning; credentials and environment values were not inspected or changed.

## Screenshots

See `docs/brand/` for the hero, scroll reveal, phone and Arabic layouts, workflow cards, healthcare icon, team accents and closing section. Remote deployment remains for the PR preview.
