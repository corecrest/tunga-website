# Website direction: désordre organisé

Build a modern, youthful website with the energy of an independent creative studio and the precision of a well-edited magazine. The direction is **désordre organisé**: expressive composition supported by a clear underlying system.

Use this file in the website project's root. Apply it to website design and frontend work. Read the project's applicable AGENTS.md, existing code, and product requirements before editing. The user's specific brief, brand assets, and existing product behavior guide every decision.

## The experience

The site should feel confident, alive, curious, and contemporary. Aim for an identity someone could recognize after hiding the logo. Give the visitor a clear answer to three questions: what is this, why should I care, and what can I do next?

Youthfulness comes from composition, language, rhythm, imagery, and interaction. Match those choices to the actual audience; keep essential information and actions easy to understand.

Default creative direction: **editorial collage, oversized typography, unexpected placement, tactile details, and deliberate negative space**. Adapt the subject matter and imagery to the business rather than repeating one visual recipe.

## Organize the disorder

- Establish a responsive grid, spacing scale, type hierarchy, and content width first. Make the expressive elements relate to that system.
- Use a few intentional departures: an offset photograph, an oversized word crossing a column, a small overlapping label, an unexpected crop, or a restrained rotated annotation.
- Give each expressive moment a clear anchor. Maintain consistent alignment within text blocks, navigation, forms, and action groups.
- Alternate composition and pacing: one dense editorial section can lead into a quieter image or statement. Let section height follow its content and visual purpose.
- Create one memorable hero and one or two supporting visual moments. Keep enough calm space for them to matter.
- Keep the main reading order intact. Decoration must not cover copy, obscure controls, create horizontal scrolling, or interrupt keyboard navigation.
- On mobile, recompose the layout deliberately. Preserve its character through typography, crops, and spacing while simplifying overlaps and offsets.

Think of a carefully arranged studio wall: the arrangement feels spontaneous, but every relationship has a reason. Never use random positioning as a substitute for composition.

## Visual language

### Typography

Choose an expressive display face and a highly readable text face, or one versatile family with strong contrasts in size and weight. Use the project's existing licensed fonts when appropriate. Keep the pairing coherent and the font payload small.

Let headlines create the composition. Use deliberate line breaks, occasional scale changes, and a strong relationship between text and imagery. Keep body text comfortable to read, with a useful line length and generous line height. Reserve unconventional text treatments for short expressive passages.

### Color and material

Build a compact palette: a distinctive base, a legible ink color, one main accent, and an optional supporting accent. Choose it from the brand and subject. Warm paper, deep ink, electric color, or a surprising pastel can work when the combination has a clear purpose.

Use texture, outlines, flat color, grain, or print-inspired details sparingly to add character. Keep text backgrounds stable and contrast accessible. Define reusable design tokens instead of scattering one-off values through components.

### Imagery and details

Use real product imagery, original photography, relevant illustration, or purposeful abstract graphics. Make images carry information or atmosphere specific to the subject. Give each image a considered crop and an appropriate responsive size.

Small annotations, index numbers, tags, underlines, and sticker-like accents may add personality. Give these details a consistent graphic language and use them selectively. Product facts, testimonials, prices, customer logos, and achievements must come from supplied or verified material; mark missing content clearly during development.

### Copy

Write concise, direct, human copy. Use active headings and specific benefits. Let the voice be warm and confident, with playfulness where the brand supports it. Name actions clearly: visitors should understand what a button will do before pressing it.

## Motion direction

Motion should reinforce the site's personality and clarify how it responds. Plan it as part of the composition.

- **Hero:** one short, coordinated entrance. Establish the headline, then reveal its supporting image or accent and the primary action. Keep meaningful content available immediately.
- **Hover and press:** crisp feedback on interactive elements. A small translation, underline, color change, or spring response is usually enough. Give keyboard focus equally clear treatment.
- **Scroll:** use a selective reveal, crop change, or short editorial sequence when it strengthens the story. Keep ordinary reading and navigation responsive to the visitor's own pace.
- **Transitions:** connect related states and preserve orientation. Interruptible interactions should respond from their current position rather than restart abruptly.
- **Restraint:** keep text that people are reading stable. Let frequently repeated actions feel immediate.

Use CSS for simple effects. Use Motion for springs, gestures, layout, and exit transitions when the project needs them. Add GSAP or a 3D library only when a specific approved effect justifies it. Work with the existing stack and avoid overlapping animation systems.

Prefer animating transform and opacity. Reuse motion tokens for duration, easing, and distance. Start small interactions around 120–220 ms and larger transitions around 200–400 ms, then refine using Emil's guidance and the actual interaction. Keep stagger sequences short.

Respect prefers-reduced-motion. Replace spatial travel, parallax, and continuous decorative movement with a stable layout or a simple fade. Gate hover-only effects to devices that support hover. Preserve native scrolling and provide controls for any persistent moving content.

## Use the installed skills

Read the relevant installed skill instructions before applying them. Use this sequence, loading only the references needed for the current task:

1. **Taste — design-taste-frontend:** develop the visual direction, layout, imagery, and responsive implementation. Use its asset and browser-check tooling where applicable.
2. **Emil — emil-design-eng and animate:** make interaction and animation decisions, then implement them. Use choreograph for coordinated sequences, gestures for direct manipulation, and animation-performance when reviewing rendering cost or diagnosing stutter.
3. **Impeccable — critique:** review the rendered result for hierarchy, usability, composition, and whether the intended personality actually comes through. Fix the most consequential issues first.
4. **Emil — review-animations:** review implemented motion explicitly, including timing, interruptions, touch behavior, and reduced-motion alternatives.
5. **Impeccable — audit, adapt, optimize, and polish:** check accessibility and responsive behavior, address performance issues, and finish the details. Choose the relevant commands for the changes made.

Treat this design brief as the project's explicit aesthetic direction. Where a skill's stylistic defaults conflict with it—for example, fixed section heights or mandatory alignment across every decorative element—adapt those defaults to preserve intentional asymmetry and content-driven pacing. Keep the underlying accessibility, usability, and performance requirements. If a checker flags an intentional departure, document the reason through its supported waiver mechanism; report remaining findings accurately.

## Working process

1. Read the brief and inspect the project. Infer routine choices from available context. Ask only for information that materially blocks a sound result.
2. Write a short direction before building: audience, page purpose, visual concept, typography, palette, grid, signature composition, and motion plan. Record durable decisions in DESIGN.md and product facts in PRODUCT.md when those files belong to the project.
3. Build one representative section at production quality, then extend its visual system across the site. Reuse components without forcing every section into the same arrangement.
4. Implement real navigation, working links, and the required interaction states. Include loading, empty, error, success, and disabled states where the feature needs them. Clearly identify integrations that still require configuration.
5. Render and inspect the actual site at approximately 1440, 1024, 768, 390, and 320 CSS pixels wide. Check intermediate widths where the composition changes. Capture desktop and mobile screenshots, fix what they reveal, and inspect again after meaningful changes.
6. Run the project's relevant checks. Verify keyboard use, visible focus, touch targets, contrast, semantic structure, form labels, reduced motion, image loading, and overflow. Check motion under realistic loading conditions and report any device testing still needed.
7. Finish with a concise delivery report: what changed, what was verified, and any remaining content, integration, or validation gaps.

## Definition of done

The website has a distinct identity, a clear visitor journey, and a coherent visual system. Its expressive details feel deliberately placed. The mobile experience has the same personality as desktop. Motion feels responsive and supports the content. Navigation and forms behave correctly, essential content is accessible, and the result has been inspected in a real browser.

The target feeling: **a young creative brand with taste, energy, and control.**
