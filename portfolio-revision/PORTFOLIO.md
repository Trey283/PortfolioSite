# Portfolio: the revised preview

This is an interactive design prototype, not a replacement for the live site. The user removed the timeline and asked for a lower-page project collection like the existing portfolio.

Open <http://127.0.0.1:4181/preview.html?direction=portfolio&flow=all> for the complete page, or <http://127.0.0.1:4181/?direction=portfolio&scene=work> for the project-library frame.

## Page order

1. A personal opening with all three RoboSub, RoboBoat, and ZIP Launchpad group photographs.
2. A focused featured RoboSub story.
3. A project library near the bottom: nine cards in three desktop rows, individual View more links, and Show more projects for the remaining eight projects.
4. Contact with the workshop photo, email, LinkedIn, and existing résumé.

The grid becomes two columns at 1000px and below, and one column below 640px. Every card has its own detail destination. Back to projects returns to the library. Header photos retain their matching project anchors and keyboard focus behavior.

## Content provenance

`project-content.json` contains 17 existing projects and 32 existing detail sections from the original `index.html` and the `projectDetails` object in `script.js`. The data was read through the TypeScript parser; the site script was not executed. Detail markup was converted to text and existing HTTP/HTTPS resource links were retained.

Files in `public/images/projects/` are unchanged copies of the original card images, with the same filenames. No project claims, dates, awards, or availability statements were invented.

## Review boundary

The timeline is absent from this snapshot. Old `direction=timeline` URLs are accepted only as a compatibility alias for the updated Portfolio concept. The original three concepts remain available. The independent folder prevents simultaneous changes to the earlier storyboard from overwriting this revision.

Nothing has been migrated, committed, or published to the real portfolio.
