# Compare the two gallery prompts

Morph cards are now selected by default. The comparison controls are collapsed under Compare gallery styles, immediately above the project grid. They retain the same nine projects, persistent captions, and aligned rows. See [MORPH-CARDS.md](MORPH-CARDS.md) for the selected design and finished interactions.

| Choice | Interaction | Direct preview |
|---|---|---|
| 1. Window reveal | Supplied corner-opening reveal on scroll, including reset/re-entry. Replay reveal restarts it. | [Window reveal](http://127.0.0.1:4176/preview.html?direction=portfolio&flow=all&gallery=windows#work) |
| 2. Morph cards | Supplied dark-to-light card morph on hover, keyboard focus, or touch; manual image carousel. No outer window reveal. | [Morph cards](http://127.0.0.1:4176/preview.html?direction=portfolio&flow=all&gallery=morph#work) |
| Still | Original aligned gallery without either effect. | [Still reference](http://127.0.0.1:4176/preview.html?direction=portfolio&flow=all&gallery=still#work) |

All choices keep three equal desktop columns, two tablet columns, and one phone column. There are no staggered offsets or alternating card widths. The morph needs a taller photo area for its expanded content, but each row remains aligned. Roles, achievement bullets, and View more links remain outside the animated photo area and stay available throughout.

## Implementation

- `gallery-options.ts` holds the typed choices, descriptions, and validated URL values.
- `ProjectLibrary` owns the selected style, replay counter, and existing nine/17 expansion. Switching styles preserves expansion and updates the URL.
- `WindowGrid` adds optional `layout="aligned"` and `animated` props. Its original staggered layout and animation defaults remain unchanged for the header, timeline, and standalone demo. The aligned mode omits placement variables and lets the existing `.library-grid` CSS own every column and row.
- The window choice uses the supplied 0.26 start, 1.4-second duration, counter-scaling, and scroll triggers. The morph choice disables that reveal and supplies ReadingMorphCard through `renderWindow`. Still disables the reveal and uses an ordinary photo.
- Each comparison change remounts only the gallery's animation context, cleaning up old GSAP triggers or morph observers/frames. It does not animate through React state on every frame.
- Extra carousel scenes are deferred until the first open, then prepared eagerly. The current image stays visible while the next loads; failed images have a retry action. Captions, distinct-file deduplication, native project links, and touch swipes are part of the selected morph design.
- Project detail links and return links carry `gallery`. The embedded review board validates `portfolio-gallery` messages against both its own frame and the known mode values. Its iframe source is memoized so changing the style updates the open frame without losing scroll or expanded cards. Later scene changes/replays and Open full concept carry the latest choice.

The top featured photographs, saw portrait, experience timeline, and other design directions retain their current behavior. The comparison affects only the lower project library.

## Verification

Browser evidence is recorded in `review/gallery-comparison-checks.json` and `review/gallery-comparison-*.png`. It covers all three choices at 320, 390, 768, 1024, and 1440 pixels, keyboard and emulated touch, image loading, isolated animation behavior, replay/re-entry, reduced motion, navigation, and iframe state retention. Device frame-time performance and physical-phone feel are not measured by these desktop browser checks.
