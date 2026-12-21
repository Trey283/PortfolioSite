# Portfolio: the revised preview

Journey is an interactive design prototype combining the experience timeline and the project library. Fieldwork, Systems, and Studio remain available as other examples.

Open the board at `http://127.0.0.1:4176/?direction=portfolio&scene=work` or the full page at `http://127.0.0.1:4176/preview.html?direction=portfolio&flow=all`.

## Page order

1. The personal opening retains the workshop/saw portrait. Featured RoboSub, RoboBoat, and NablaNotes photographs keep their opening window reveal and persistent role/result bullets.
2. The dated experience timeline stays in place and links to matching project cards below.
3. The project library sits near the bottom, before contact. Nine cards form three aligned desktop rows. View more opens each project's dedicated details; Show more projects expands the collection from nine to all 17 existing projects.
4. Contact closes the page with the workshop photo, email, LinkedIn, and existing résumé.

The grid becomes two columns below 1024px and one column below 640px. Equal-width image frames, consistent row heights, and aligned View more links keep the library easy to scan. Use the gallery controls to compare the first prompt's window reveal, the second prompt's morph card, or the still reference. The effects run separately, with the role and key results always visible. Morph cards are selected by default; the alternate styles remain in a collapsed comparison. The selected cards include captions, distinct project images, swipe navigation, native links, and loading/retry states. See MORPH-CARDS.md. Direct links and implementation notes are in GALLERY-COMPARISON.md. In the embedded storyboard, details open separately so the board stays available. In the full concept, each link opens a project page with a return link to the library.

## Content and asset provenance

`project-content.json` is a snapshot of the current site's 17 cards in `index.html` and 32 detail sections in the `projectDetails` object in `script.js`. The object was read as literal data through the TypeScript parser; the site script was not executed. Detail markup was converted to plain text, and existing HTTP/HTTPS resource links were retained. Personal contributions and dates are preserved. Competition-result corrections and their public sources are recorded in RESULTS.md.

Images in `public/images/projects/` are unchanged copies of the original card images; their filenames match the source filenames. These include the existing NablaNotes, RoboSub, RoboBoat, OpenSim, Monkey Bot, BattleBot, gym equipment, tensile testing, leadership, and creative-project assets.

The timeline and its window-opening photos remain above the project grid. Both `direction=timeline` and `direction=portfolio` open Journey. Header and timeline links select their matching `project-{id}` card, revealing hidden cards automatically and carrying the destination through embedded frame changes. Keyboard jumps move focus to the card.
