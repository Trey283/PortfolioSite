# Revise Troy's portfolio preview around the projects

Keep this work inside the isolated storyboard app. It is a design preview, not the final portfolio or a deployment. Preserve the existing site's files, content, and hosting configuration.

Keep the dated experience timeline in place. Preserve the opening's RoboSub, RoboBoat, and NablaNotes featured cards, the Manrope typography, green palette, and supplied WindowGrid reveal. Retain the project library further down the same page.

Compose the complete page as:

1. A personal opening with all three featured projects.
2. The experience timeline, with direct links to matching project cards below.
3. A project library near the bottom, before contact.
4. Direct contact, LinkedIn, and the existing résumé.

The library initially has nine project cards: three columns and three rows on desktop, two columns on tablet, and one column on small phones. Each card has an original project image, title, category, short description, and View more link. View more must open that project's actual detail content. Include Show more projects to reveal the rest of the existing collection and Show fewer to return to nine.

Clicking RoboSub, RoboBoat, NablaNotes, or another linked header/timeline item must jump to its own card. Use stable `project-{id}` anchors, reveal hidden targets automatically, preserve keyboard focus and reduced motion, and carry the destination through embedded storyboard frame changes. Keep the timeline above the grid.

Use the existing site's project cards and detail data as the factual source. Keep the supplied WindowGrid for the opening; the lower project cards and role/result captions stay still and readable. Use real existing assets and preserve people and technical diagrams without cropping.

Keep the other three concepts available. Label the review surface as a design preview. Test the grid, individual detail destinations, return navigation, expanding/collapsing the collection, responsive layouts, keyboard access, image loading, reduced motion, playback, and the production build. Do not migrate or publish the real portfolio.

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
