# Storyboard design notes

These are exploratory directions. They do not replace the existing portfolio's design system.

## The common story

1. **Introduction:** Troy's identity and one clear action, followed by project photography. Journey features interactive RoboSub, RoboBoat, and NablaNotes cards; the other concepts retain their team-photo headers.
2. **Selected work:** four real projects with images and short role descriptions.
3. **Project story:** RoboSub's challenge, Troy's contribution, and the existing reported competition outcome beside the ONYX CAD configuration.
4. **Contact:** a direct email link, LinkedIn, résumé, and a workshop photo.

## Four examples

| Direction | Surface and typography | Composition |
|---|---|---|
| Fieldwork | Pale green-white, deep green, Manrope | Large two-line introduction, short supporting copy, a horizontal three-photo header. Closest to the reference's project-first structure. |
| Systems | Deep petrol, acid yellow, Barlow Condensed + Manrope | Tall condensed headline, more concentrated layout, machine-focused project story. |
| Studio | White, cobalt, heavy Manrope | Larger expressive headline, close-set photo montage, an equal emphasis on hardware and software. |
| Journey | Pale green-white, deep green/teal, Manrope | A connected experience timeline with alternating milestones, chapter links, and the existing corner-opening photographs. |

Journey uses `#f2f6f3` for the page, `#183c35` for primary text, `#516b62` for secondary text, `#236b63` for the accent, `#d0ded6` for connectors, and `#ffffff` for milestone surfaces. It retains the established local Manrope type rather than introducing another font. The shared line and sourced dates give the structure meaning; this direction follows the user's preference for the reference's timeline. On mobile, the line moves left and all entries occupy one column.

The reusable addition to the original design/component prompt is in `public/timeline-prompt.md`. Detailed milestone sources and the four Journey frames are documented in `JOURNEY.md`.

Journey now uses three interactive featured projects: RoboSub, RoboBoat, and NablaNotes. The other concepts keep their original team-photo header. The display uses `object-fit: contain`; no people are cropped to fill a decorative frame. Journey stacks the three morph cards on phones so their actions, stats, and carousels have enough room. On narrow screens the review board grows its embedded preview to the content height, so all three photos can be seen through normal page scrolling. Desktop phone-size previews retain a fixed viewport with an explicit scroll hint.

## Motion

The supplied GSAP WindowGrid is the signature interaction. A pane opens from a lower corner while its inner image counter-scales. Each image settles from 112% to 100%. The header uses the requested `start=0.26` and `duration=1.4`, with `reveal="entrance"` opening all three together once and then keeping them visible. Project images use 1.15 seconds and the original default scroll mode: ScrollTrigger replays the reveal when an image returns into view and resets after it has completely left. The header's entrance mode avoids leaving lower pictures closed when mobile iframe height changes are ignored by scroll-trigger resize handling.

| Element | Role | Starts | Duration | Motion | Relationship |
|---|---|---|---|---|---|
| Introduction title | Lead | 0 ms | 600 ms | Fade + 12 px rise | Leads the first read |
| Description and action | Support | 90 ms | 500 ms | Fade + 6 px rise | Overlaps the title |
| Three photo windows | Support | On visibility | 1,400 ms | Corner opening + counter-scale | Together; photos are one composition |
| Other story frames | Lead | 0 ms | 220 ms | Opacity only | One container; children are static |

Navigation, captions, background, and storyboard controls remain still so they can be read and used immediately. Reduced motion removes translation, window scaling, delays, and hover zoom. Playback is opt-in, has a pause button and loop control, and pauses on preview interaction or hidden tabs. Rapid switching unmounts and reverts the preceding GSAP context.

Feel check: scrub the opening 250 ms and the end of the 1.4-second window reveal. The photos should read as one moment, with the people fully visible once settled. Check touch scrolling on a physical phone before adopting a direction.

## Boundaries

Personal contributions and project photographs come from the repository. Competition results use the verified sources in RESULTS.md. Standalone component demos use locally cached Unsplash images, documented in DEMOS.md. The new wording is proposed portfolio copy. Any full redesign remains a separate decision. Assets and their provenance are listed in README.md.

## Personal opening

The chosen Journey direction now leads with Troy’s name and original workshop photograph with the saw, replacing the broad promotional headline with a direct introduction. The portrait sits alongside the copy on desktop. On mobile the DOM reads name, portrait, then longer introduction, keeping the face near the top without hiding the team photographs. The established green palette and local Manrope remain. Each milestone distinguishes the personal contribution from the reported team outcome, and original project galleries supply visual evidence in the detail pages. The timeline and lower three-column grid keep their approved order.

## Current project interactions

The lower library uses three equal columns at 1024px+, two at 640px+, and one below 640px. Nine projects make three aligned desktop rows, expanding to all 17. Uniform image ratios align the photos; stretched grid tracks and flex bodies align the row edges and View more links. Titles, roles, and achievement bullets remain visible.

The chosen default is now the finished Morph cards design. Window reveal and Still remain in a collapsed comparison control; each runs independently on the aligned layout. The featured top photographs keep one opening window reveal and direct links to their project cards; their automatic morphs are removed. The dated timeline and its established photo reveal remain. ReadingMorphCard is mounted by default in Journey. MORPH-CARDS.md documents its captions, image readiness/retry, swipe controls, and native project links. GALLERY-COMPARISON.md documents the alternatives; MOTION-REDUCTION.md records the earlier removal decisions.
