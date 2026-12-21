# Project grid and jump links

The project library stays below the experience timeline and before contact. It starts with nine cards: three columns and three rows on desktop, two columns on tablets, and one column on phones. Show more projects reveals all 17 existing projects; View more opens the selected project's own details.

Each card has a stable `project-{id}` destination. The header's RoboSub photograph links to `#project-robosub`, RoboBoat links to `#project-roboboat`, and NablaNotes links to `#project-nablanotes`.

Links to hidden projects reveal the rest of the collection before scrolling. Keyboard activation places focus on the destination. Reduced-motion preferences make the jump immediate. Pasted project links and browser hash navigation use the same destinations.

The embedded storyboard carries the project ID when it changes from the opening to the project-library frame. This preserves the intended destination through its iframe reload.

Implementation: `components/project-library.tsx` owns card IDs, expansion, and destination focus; `main.tsx` handles scene navigation and the iframe message; `project-previews.ts` supplies featured content; `components/featured-projects.tsx` binds header buttons and caption links to the shared project-jump handler. Target highlighting and scroll spacing are in `project-library.css`.

The current comparison checks are `review/gallery-comparison-checks.json`. The preceding aligned-grid checks are `review/calm-grid-checks.json`. The earlier morph iteration is documented in `review/morph-grid-checks.json` and `review/morph-behavior-checks.json`. Earlier browser navigation evidence is `review/project-navigation-checks.json`. Project-library layout and all 17 detail destinations are covered by `review/library-checks.json`. Checks use local Chrome; physical-device touch, screen-reader operation, actual browser 200% zoom, and translation are not verified. Narrow 640px reflow and RTL overflow are checked separately.

Gallery choices persist through the `gallery=windows|morph|still` query parameter on project and return links. Embedded choices update the parent URL and Open full concept link without reloading the current iframe. See GALLERY-COMPARISON.md.
