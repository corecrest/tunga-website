# tunga website design

A mobile-first editorial landing page for people in Rwanda who use MoMo, bank accounts, and cash. The hero ("Your money. Your life. Your control.") pairs the product promise with an interactive stack of five real screens: Home, To spend, Insights, Planned payments and Pay.

The visual direction is désordre organisé. Oversized Space Grotesk headlines, a hand-marked underline, offset phone screens, and a chartreuse poster establish the composition. Warm paper and ruled edges give Inter body copy and navigation a consistent grid. The dark feature section and the colored gallery mounts vary the rhythm. At narrow widths, the collage moves below the copy and keeps its overlapping forms.

The page then runs: the problem (scattered balances and commitments, as dashed illustrative tags on a sage card that gather into place as it scrolls in), the four pillars in the dark section, To spend with the shared ledger beside a real crop, the gallery, privacy, FAQ, the mission, and a lime closing with the signature. `/about/` and `/partners/` reuse the policy page's reading layout.

The poster and phone stack settle into place on entry. The picker reorders the stack on demand. Each pillar brings in its screen with a small illustration in the annotation language: recorded transactions dropping into one timeline (Clarity), a note on To spend (Confidence), a savings goal and a loan filling to their real percentages (Progress), and "You approve it in MTN MoMo" (Convenience). On small screens these sit under the phone instead of over it; the problem tags gather and the ledger counts down once as they're reached (shared `src/reveal.ts`), and the closing arrow enters as the visitor approaches it. Shared tokens, the annotation language and the ledger live in `src/editorial.css`. Reduced motion preserves every state change and shows each composition in its resting position.

## Beta campaign (`/beta/`)

The beta page is a campaign within the same identity: warm paper, forest, the wordmark green, and lime used sparingly as relief. The story section is forest and quiet, Meet tunga is the one lime field, and the form section is sage and undecorated. Space Grotesk carries large editorial statements; Inter carries explanations.

Real screenshots appear in the existing dark frame, in layered pairs, or as a bordered crop, always at their 1:2 ratio. Overlays follow one annotation language so they never read as app interface: dashed cream tags for illustrative amounts, lime notes with an ink offset shadow, and lime-and-ink highlight outlines.

Motion follows the story from uncertainty to action: scattered balances gather into the Home screen, obligations pile up on a sticky board, a ledger counts a balance down to what's available, the wordmark draws itself, and each chapter has its own sequence. The prerendered page is complete without motion; only elements below the fold are armed. Timings, tokens and reduced-motion behaviour are in [docs/BETA-PAGE.md](docs/BETA-PAGE.md).
