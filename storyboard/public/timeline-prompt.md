# Add a timeline direction to Troy's portfolio storyboard

Keep the experience timeline and the project library together: the timeline leads, and the three-column project grid sits further down the page. This is also specified in [portfolio-prompt.md](portfolio-prompt.md).

Use this as an addition to the original component and portfolio prompt. Preserve its supplied WindowGrid component requirements and the existing three design directions.

Create an additional, interactive storyboard called **Journey**, inspired by the experience timeline in [Thanh Tran's portfolio](https://thanhvtran.com/). Make Troy's progression through real engineering, robotics, leadership, and product work the main thread of this concept.

## Story and content

Build four reviewable frames:

1. **The opening:** introduce Troy Prado Jr., an engineer and builder in San Diego. Keep the RoboSub, RoboBoat, and NablaNotes featured cards together in the header. A clear action leads into the timeline.
2. **Experience timeline:** present milestones along a continuous vertical line, with dates on one side and role, organization, contribution, imagery, and outcome on the other. Alternate sides on desktop. Use a compact chapter strip for jumping to milestones.
3. **Project library:** keep nine cards in three desktop rows below the timeline. Linked header/timeline items jump to their matching card, revealing hidden targets automatically. Each card's View more link opens the project's dedicated details. Show more projects reveals the rest of the existing collection.
4. **The next chapter:** close with the workshop photograph, direct email, LinkedIn, and the existing résumé.

Use the existing portfolio as the source of truth. The current Journey concept includes NablaNotes, RoboSub, RoboBoat, Mesa Engineering Club leadership, and South Coast Accounting. Describe concurrent roles accurately. Distinguish Troy's contribution from team accomplishments.

Use dates only where the repository records them. Keep an undated accomplishment such as an app launch labeled as a product milestone. Do not invent employment dates, awards, metrics, availability, or responsibility. Borrow the reference's timeline structure without reusing its personal history, employers, logos, or copy.

## Composition

Make the shared timeline the organizing structure. Use a pale green-white surface, deep green text, a restrained teal accent, and the locally supplied Manrope font. Give each milestone enough space for an image and a readable account of the work. Keep dates, connecting lines, markers, and captions clear and stable.

Use the original photographs and product assets. Show all people in team photographs using `object-fit: contain`; do not crop people to fill a frame. Retain all three header photographs on mobile.

On small screens, move the timeline line to the left and place dates above the role inside a single content column. Keep the chapter navigation usable without horizontal overflow. Preserve chronological context when roles overlap or dates are incomplete.

## Supplied component and motion

Use the existing reusable WindowGrid component at `components/ui/window-grid.tsx`, with its typed image props and the established `@/` import alias. Keep the supplied corner-opening reveal, counter-scaled inner image, and 1.4-second reveal timing. Introduce no additional animation library.

Keep the three header photos together as one entrance. In the full scrolling concept, reveal milestone images as they enter the viewport and retain the component's replay-on-return behavior. In embedded storyboard frames, use the existing entrance mode so iframe resizing cannot leave photos closed.

Dates, timeline markers, navigation, and descriptive text remain readable throughout the reveal. Respect reduced-motion preferences by showing complete images without transform animation. Playback must remain opt-in, pausable, and stop when the visitor interacts with the preview.

## Deliverable and checks

Add Journey beside Fieldwork, Systems, and Studio in the isolated `storyboard/` app. Provide desktop/mobile controls, the four storyboard frames, an optional playback sequence, and a complete scrolling concept. Preserve the existing portfolio and hosting configuration.

Check TypeScript and the production build. Check the four frames at 320, 390, 768, 1024, and 1440 pixels; image visibility; chapter navigation; the RoboSub detail transition; iframe sizing; keyboard operation; reduced motion; reveal/reset/re-entry; and browser errors. Inspect desktop and mobile screenshots before handing over the local preview links.

## Personal opening and complete project stories

Lead the approved Journey concept with Troy’s workshop photograph with the saw (`troy-working.jpg`, copied unchanged) beside his name and introduction. On mobile show the name and face before the longer copy. Retain all three featured cards below that personal opening. Keep the timeline above the three-column project grid and preserve matching project jump links. Flesh out the timeline with source-backed personal contributions and team outcomes. Populate the project detail sections with their original photographs, CAD views, wiring diagrams, screenshots, captions, and full-image links. Use the existing project data and local assets; do not invent accomplishments or dates.

## Compare the two supplied animations on the aligned gallery

Keep three equal columns at 1024px+, two at 640–1023px, and one below 640px. Nine projects form three aligned desktop rows, expanding to all 17. Preserve uniform photo frames within each style, consistent gaps, stretched row heights, and bottom-aligned View more links. Keep titles, roles, and achievement bullets readable outside the photo interaction. Do not restore staggered offsets or unequal widths.

Add a simple gallery-style selector above the rows: Morph cards (selected default), Window reveal, and Still for comparison, tucked under a collapsed Compare gallery styles control. The first option runs only the supplied corner-opening window reveal on scroll, with replay. The second runs only ReadingMorphCard on hover, keyboard focus, or touch, with its image carousel. Do not layer the effects. The morph may use a taller, consistent photo area to fit its expanded content.

Preserve expansion when changing styles. Save the choice in the URL and carry it through project-detail return links, storyboard frame changes, and Open full concept. Do not reload the current iframe when changing its gallery style. Keep the top featured photos, saw portrait, timeline, project jumps, reduced motion, and original project imagery/results intact.

Check all three choices at 320, 390, 768, 1024, and 1440 pixels, including alignment, image visibility, independent effects, replay, keyboard/touch, cleanup, iframe state, hidden-target expansion, and project destinations. See GALLERY-COMPARISON.md for the current implementation and RESULTS.md for result provenance.

## Finish the selected morph cards

Use project-specific concise synopses, roles, metrics, and existing result bullets across all 17 cards. Keep aligned rows and the initial nine/17 expansion. Use distinct original images with captions and counts; omit carousel arrows/dots for single-image projects. Preserve the current picture while a requested image loads, handle late requests correctly, and offer retry on failure.

Use native View project links with normal new-tab behavior. Support keyboard focus, Escape, Enter/Space, arrows/Home/End, touch taps, horizontal image swipes, and normal vertical scrolling. Preserve reduced motion, cleanup, stable project anchors, URL/iframe state, the timeline, and the saw portrait. See MORPH-CARDS.md for the completed design and validation scope.
