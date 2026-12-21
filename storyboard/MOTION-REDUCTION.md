# Motion reduction and aligned project rows

## Removed and reduced

| # | Location | Was | Verdict | Deciding branch |
|---|---|---|---|---|
| 1 | `components/project-library.tsx:76` | Automatic hover/focus/tap morph on every gallery card | Deleted | Repeated motion on a browsing surface |
| 2 | `components/project-library.tsx:76` | 1.4-second scroll reveal, reset, and replay per gallery window | Deleted | Decorative motion that delays scanning projects |
| 3 | `components/featured-projects.tsx:15` | A second morph inside the top photo reveal | Deleted | Frequent hover motion layered over an existing entrance |

Removal hazards checked: no hidden start styles remain in the static gallery, no gallery action waits for animation completion, and the stable project IDs, immediate keyboard destination focus, and iframe navigation are preserved. Native image/title/detail links replace the morph's action buttons.

## Kept

- Featured photo opening reveal: one marketing-page entrance, with captions available throughout. This was an existing, documented choice.
- Timeline photo reveals: the established interaction within the user's retained timeline. Timeline layout and content remain intact.
- Opt-in storyboard playback: deliberately started and paused by the user; interaction still stops playback.
- Isolated component demos: preserve the supplied examples for separate inspection.

## Cleanup and verdict

Removed the gallery's WindowGrid/ReadingMorphCard imports and prop construction, the featured morph renderer and callback plumbing, and obsolete staggered-gallery/featured-morph style overrides. ReadingMorphCard is still used by its standalone demo; GSAP is still used by the header, timeline, and window demo. No dependency was removed or proposed for removal.

The gallery now uses equal columns, consistent 16:10 image frames, stretched row heights, and flex bodies that align View more links. Three desktop rows contain the initial nine projects. Roles, results, original imagery, and expansion to 17 projects remain visible and usable without motion. Desktop/mobile browser checks passed; subjective feel on a physical phone still needs a human review.
