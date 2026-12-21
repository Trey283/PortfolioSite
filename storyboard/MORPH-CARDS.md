# Finished project morph cards

Morph cards are the selected default for Journey. Open [the gallery](http://127.0.0.1:4176/preview.html?direction=portfolio&flow=all#work). The other style experiments remain behind **Compare gallery styles**; explicit `gallery=windows|morph|still` links still work.

## Project content and layout

All 17 cards have a short, project-specific synopsis, personal role, existing achievement bullets, and three compact metrics. The initial nine remain in three aligned desktop rows, two tablet columns, and one phone column. Every morph has the same 480px photo/card area; its surrounding row and project links stay aligned while it opens.

Carousels use up to four distinct original images with captions and image counts. File-content aliases remove repeated copies stored under different filenames. RoboSub's preview deliberately combines vehicle configuration, the poolside team, the AUVs, and a wiring diagram. Projects with one original image show that image and its caption, with no empty carousel buttons. Full project pages retain the longer stories and original galleries.

The cards have 44px action and arrow targets, a contrasting caption/dot strip, more room for the expanded synopsis, and shared responsive sizing for hidden and visible text. Existing green/Manrope styling and uncropped technical images remain. The workshop portrait, featured top photographs, and experience timeline keep their previous behavior.

## Interaction

- Mouse hover or keyboard focus opens the card. Pointer exit or keyboard focus leaving closes it; Escape dismisses it and returns focus to the card.
- On the focused card, Enter/Space toggles the face. Left/Right changes images; Home/End selects the first/last. Modified browser shortcuts are left alone.
- Touch taps open/close; horizontal swipes in the image move through the carousel. Vertical scroll, canceled gestures, and multi-touch do not trigger a tap toggle. Tapping outside closes a tapped-open card; an inside tap can also dismiss a card opened by keyboard focus.
- View project is a native anchor, preserving normal clicks, keyboard activation, context menus, and new tabs. Embedded previews use `target="_blank"` and safe rel values. Project and return links retain the chosen gallery style.
- A polite status describes the current image. Closed carousel controls leave the tab order, duplicate ink layers are hidden from accessibility APIs, and reduced motion switches the face immediately.

## Loading and cleanup

The cover loads first. Opening prepares the remaining images. If the requested image is still loading, the current image stays visible with loading feedback. Rapid navigation replaces the pending destination; a late image never overrides the latest request. Closing cancels a pending selection while allowing its download to finish in cache.

A failed image shows a retry action while retaining the last successful image and working project link. Retrying reloads the same source. This behavior also covers a failed initial cover. No autoplay carousel or new looping effect was introduced.

The shared card stylesheet is bundled once, instead of inserting identical CSS in every card. Spring frames update DOM refs; image and interaction states update React only on events. Observers, font/media listeners, animation frames, and outside-pointer listeners are removed on unmount.

## Where to edit

| File | Responsibility |
|---|---|
| `components/ui/reading-morph-card.tsx` | Spring/geometry, native action, image readiness, keyboard and touch gestures |
| `components/ui/reading-morph-card.css` | Shared ghost/live layouts and responsive controls |
| `project-previews.ts` | Concise synopses, roles, metrics, image captions, and curated scene selection |
| `project-image-aliases.json` | Identical file copies, verified by file contents; recheck when replacing those assets |
| `components/project-library.tsx` | Stable project anchors, expansion, card props, and native destinations |
| `gallery-options.ts` | Chosen morph default and optional comparison values |
| `gallery-comparison.css` | Aligned grid integration, consistent card height, and collapsed comparison controls |

The reusable card accepts `resumeHref`/`resumeTarget` for navigation or its existing `onResume` callback for a non-link action. Scenes accept an optional `caption`. Copy both the TSX and adjacent CSS when reusing it elsewhere. No additional dependency or context provider is required.

## Verification

Browser evidence is in `review/morph-finish-checks.json` and `review/morph-loading-touch-checks.json`. Screenshots are `review/morph-finished-three-rows.png` and `review/morph-finished-open-*.png`. The checks cover all 17 cards at five widths, complete preview text, distinct/decodable images, single-image behavior, native navigation, keyboard, interruptible morphs, delayed/failed image recovery, and emulated swipe/vertical-scroll behavior. These are desktop Chrome checks; physical-device frame times, Safari, and screen-reader operation are not verified.
