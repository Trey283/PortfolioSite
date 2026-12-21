# Preview validation

## Production homepage migration — December 21, 2026

The public index now renders the full approved Journey portfolio. The review board moved to `storyboard.html`; normal project navigation returns to the homepage rather than a design preview. Public metadata is indexable, and the homepage has a canonical URL and sharing metadata. Netlify builds the `storyboard` directory with Node 22 and publishes only `dist` from the connected repository. All production assets are local; the CSP permits same-origin review framing.

TypeScript/Vite build and local browser checks passed at 320, 390, 768, 1024, and 1440 pixels. Checks cover the full homepage, all five milestones, the aligned nine-card morph gallery, header project jumps, all 17 detail routes, both product videos' metadata, homepage return links, project expansion, a hidden-project deep link, résumé, the separate review board, and a normal-motion card opening. No browser exceptions or unexpected HTTP failures were observed. Evidence: `review/publish-local-checks.json`. Hosted preview and live checks are performed after the corresponding Netlify deployment is ready.

## Final commit review — December 21, 2026

Both the approved `storyboard/` application and archived `portfolio-revision/` application passed their TypeScript/Vite production builds. The root static script passed `node --check script.js`; the final diff passed whitespace checks. Generated builds, dependencies, local hosting state, environment files, and iterative diagnostic captures are excluded from version control.

The approved preview's final header check passed at 320, 390, 768, 1024, and 1440 pixels, including the verified RoboBoat comparison, original NablaNotes brand image, consistent detail copy, and aligned gallery rows. Evidence: `review/header-results-brand-checks.json`.

The existing static portfolio was also checked in Chrome with its Netlify content security policy applied. Its 17 projects retain OpenSim first, fit 390px and 1440px widths, and show consistent RoboBoat results. Both NablaNotes videos load and play; tab changes and modal dismissal pause playback. Image thumbnails update their own caption without changing the demo caption, and Escape closes the image lightbox before the project modal. No JavaScript errors, local HTTP errors, or CSP violations were observed. Evidence: `review/static-final-checks.json`.

The approved full portfolio remains `preview.html?direction=portfolio&flow=all` within the built storyboard application. The root hosting configuration still serves the existing static site; this review does not migrate the homepage.

## Finished morph cards (current)

Morph cards are now Journey's chosen default. Comparison controls are collapsed, the three desktop rows stay aligned, and every one of the 17 projects has a concise complete synopsis, original distinct images, captions/counts, roles/results, and native project links. Eight projects with one distinct image omit carousel navigation. Shared card CSS is bundled once.

The TypeScript/Vite build passed. All 17 cards passed at 320, 390, 768, 1024, and 1440 pixels (85 open/closed card checks): aligned rows/frames/links, complete preview text without clipping, no synopsis/stat collisions, readable image controls, valid native links, and successfully decoded distinct assets. Keyboard arrows, Home/End, Escape, Enter/Space, normal detail/return navigation, embedded new-tab destinations, header project jumps, and reversible hover animation passed. The outer window reveal remains disabled for the selected morph style.

Injected slow-image tests retain the current picture and honor the latest request when an older image finishes late. Failed secondary images and failed covers show retry feedback, preserve the project action, and recover after retry. Emulated touch checks cover left/right swipes, vertical scroll without accidental toggling, outside dismissal, and mixed keyboard/touch dismissal. The standalone component demo also passed. No browser exceptions or unexpected HTTP failures were observed.

Evidence: `review/morph-finish-checks.json`, `review/morph-loading-touch-checks.json`, `review/morph-finished-three-rows.png`, and `review/morph-finished-open-*.png`. Screenshots were visually reviewed. Implementation and editing notes are in [MORPH-CARDS.md](MORPH-CARDS.md).

These checks use desktop Chrome with emulated touch and reduced-motion coverage. Physical-device frame times, Safari, and screen-reader operation remain unverified.

## Independent gallery animation comparison (previous iteration)

The lower gallery offers Window reveal (first prompt, default), Morph cards (second prompt), and Still. Each choice uses aligned equal-column rows, the same projects and persistent captions, and the existing nine/17 expansion. The two animated effects are never layered. The top featured photos, timeline, and saw portrait retain their preceding behavior.

TypeScript/Vite build passed. All 15 style/viewport combinations passed: three choices at 320, 390, 768, 1024, and 1440 pixels. Checks verify equal widths, aligned row/photo/link edges, no staggered placement, no overflow or nested interactive elements, and readable open-card geometry. Independent-effect behavior, window replay/reset/re-entry, live reduced-motion changes, keyboard carousel/Escape, emulated touch and outside dismissal, expansion retained across style switches, hidden-target expansion, mode-aware detail/return links, and project destinations passed.

Embedded checks verify that style switches preserve the live iframe and expanded projects while updating the parent URL and full-concept link. Replay/scene navigation carries the selected style; keyboard project jumps and detail popups retain it. The auto-height phone preview opens the final visible window correctly. No page errors or failed HTTP requests were observed. Desktop and phone-width screenshots were visually reviewed, with carousel images decoded before capture.

Evidence: `review/gallery-comparison-checks.json` and `review/gallery-comparison-{windows,morph}-{1440,390}.png`. Direct links and architecture notes are in [GALLERY-COMPARISON.md](GALLERY-COMPARISON.md). These are desktop Chrome checks, including emulated touch. Physical-device frame times, Safari, and subjective phone feel remain unverified.

## Aligned, still project gallery (previous iteration)

The lower library now uses an equal-column CSS grid. Automatic card morphing is removed from the gallery and featured photos, and the gallery no longer runs scroll reveals. The top photographs retain their opening reveal; the timeline and workshop/saw portrait remain in place.

TypeScript/Vite build passed. Browser checks passed at 320, 390, 768, 1024, and 1440 pixels. They verify equal card widths, aligned row tops/heights, matching photo edges, aligned View more links, no horizontal overflow, and no gallery transforms or morph widgets. Nine/17 expansion, detail navigation, hidden-project expansion, header jumps, keyboard destination focus, and embedded navigation passed. No page errors or failed HTTP requests were observed. Desktop and mobile screenshots were visually reviewed.

Evidence: `review/calm-grid-checks.json`, `review/calm-aligned-gallery-desktop.png`, `review/calm-aligned-gallery-mobile.png`, and `review/calm-featured-desktop.png`. Motion decisions are in [MOTION-REDUCTION.md](MOTION-REDUCTION.md). Checks use desktop Chrome; physical-device feel remains unverified.

## Combined WindowGrid and ReadingMorphCard (earlier iteration)

The supplied staggered window reveal and two-face morph are integrated into the nine-project gallery and the three featured RoboSub/RoboBoat/NablaNotes cards. Role and result bullets remain visible below each card. The workshop/saw opening and five-entry timeline remain above the library.

- TypeScript and Vite production build passed.
- Layout and both card faces passed at 320, 390, 768, 1024, and 1440 pixels, with no horizontal overflow or synopsis/stat collisions.
- The gallery retains the supplied 3/2/1-column breakpoints, three logical desktop rows, unequal column widths, 72.4% small frames, and staggered offsets. Expansion from nine to 17 and collapse back to nine passed.
- Keyboard focus, carousel arrows/dots, Escape dismissal, hidden-control tab order, hover interruption/reversal, emulated touch toggle/outside dismissal, scroll reset/re-entry, and a live reduced-motion change passed.
- Featured-card jumps, pasted hidden-project links, keyboard destination focus through iframe reloads, embedded project-button popups, and the full-page project-button destination passed.
- The auto-height mobile iframe now refreshes reveal geometry and opens fully visible final windows that cannot cross the 85% trigger line through inner scrolling. The full page retains the default scroll-replay behavior.
- All 17 project detail destinations and all 52 original gallery images passed. Both standalone demos passed their narrow-screen checks and decoded their local image assets.
- No page errors or failed HTTP requests were observed in these checks. Desktop, phone-width, open-card, featured-card, and mobile-board screenshots were reviewed.

Evidence: `review/morph-grid-checks.json`, `review/morph-behavior-checks.json`, `review/morph-destinations-checks.json`, and `review/morph-*.png`. Result provenance and corrections are in [RESULTS.md](RESULTS.md). The demo asset sources are in [DEMOS.md](DEMOS.md).

The browser checks use local desktop Chrome, including an emulated touch context. Physical-device touch, screen-reader operation, Safari rendering, and frame-time performance on real phones remain unverified. The dimension/font morph is intentionally contained to each card; these checks establish functional correctness, not a device performance guarantee.

The records below describe earlier iterations.

Current hero photo: the original workshop image with Troy and the saw now replaces the headshot in the opening and its storyboard thumbnail. Its full 3:4 composition is shown without cropping. Build and browser checks passed at 320, 390, and 1440 pixels, with the timeline and lower project grid intact and no page errors or failed requests. Evidence: `review/workshop-portrait-checks.json` and `review/workshop-hero-*.png`. The headshot checks below document the earlier iteration.

## Personal opening and project depth

The portrait-led opening passed 20 frame/viewport combinations at 320, 390, 768, 1024, and 1440 pixels. Troy's unchanged original headshot is visible near the top of desktop and mobile views. All three team photographs, five expanded timeline milestones, and the lower three-column project grid remain present. All 17 project pages and 52 original gallery images decoded successfully, with original captions and full-image links. The approved page order, jump links, hidden-target expansion, iframe navigation, keyboard focus, RTL overflow, scroll reveals, and reduced motion passed their follow-up checks. No page errors or failed requests were observed; the TypeScript/Vite build passed.

Evidence: `review/profile-polish-checks.json`, `review/timeline-restored-checks.json`, `review/profile-hero-desktop.png`, `review/profile-hero-mobile.png`, and the gallery captures. Physical-device touch, screen-reader operation, and actual browser 200% zoom remain not verified.

## Current project-grid navigation

Timeline restoration passed: the complete page contains all five timeline milestones above the nine-card grid. The desktop grid remains three columns and three rows. Page order, timeline/header project jumps, automatic hidden-card expansion, keyboard focus, and embedded navigation passed at 320, 390, 768, and 1440 pixels. Scroll reveal and reduced motion also passed, with no page errors or failed requests. Evidence: `review/timeline-restored-checks.json` and `review/timeline-and-projects-desktop.png`.

The project library starts with nine cards in three desktop rows, with expansion to all 17 projects. Header links now target individual cards rather than a generic section. The latest full-page navigation checks passed at 320, 390, 768, and 1440 pixels, including RoboSub/RoboBoat destinations, repeated jumps, hidden-card expansion, pasted deep links, keyboard destination focus, and embedded preview reloads. RTL overflow and 640px reflow checks also passed. No browser errors or failed requests were observed. TypeScript and the Vite production build passed.

All 17 dedicated project-detail destinations, expanding/collapsing the library, and return links were checked separately. Evidence: `review/project-navigation-checks.json`, `review/library-checks.json`, and `PROJECT-NAVIGATION.md`. The timeline is retained above the grid; its page order is checked by the timeline-restoration browser checks.

Scope: only the isolated storyboard project. The existing root portfolio and deployment configuration were preserved, including pre-existing uncommitted changes in `index.html` and `script.js`.

Independent finish-review verdict: **ship — isolated storyboard preview**. No material issues remain; the corrected mobile board visibly includes all three complete team photographs.

- TypeScript and Vite production build passed.
- All 36 layout combinations passed: three directions × four scenes × 320, 768, and 1440 pixel widths. No horizontal overflow; expected headings and images present.
- Direction selection, four scene controls, mobile/desktop sizing, replay, embedded navigation synchronization, full-page anchors, external links, résumé, reduced motion, looping playback, stop-at-end, and keyboard skip link were checked in Chrome.
- Follow-up checks covered all three mobile board headers at 320 and 390 pixels and resizing across all four scenes. All six header pane/image transforms reached their fully open state. The updated mobile capture visibly shows all three team photos.
- No page errors or failed HTTP requests were observed during the checks.
- Eleven screenshots were saved and visually reviewed. Desktop captures show the settled header; mobile captures include reduced-motion views. Board captures were replaced after the mobile correction.

Evidence: `review/checks.json`, `review/mobile-board-checks.json`, and the PNG files in `review/`.

## Iteration

The review loop enlarged captions and project text, corrected muted control contrast, removed group-photo hover zoom, removed a RoboBoat link that incorrectly opened the RoboSub story, moved the standalone mobile return link out of the photo area, and corrected the mobile review-board height. A further visual pass found lower header windows left closed after mobile iframe resizing; header windows now play one simultaneous entrance and remain open. Gallery windows keep the supplied scroll-triggered replay.

Measured semantic text contrast: Fieldwork muted text 5.41:1, Systems muted text 8.92:1, Studio muted text 5.44:1, and the adjusted board metadata 4.81:1. Primary button text measured 7.79:1, 12.54:1, and 6.16:1 for the three directions respectively.

## Limits

Exact reference-site animation could not be verified because its direct browser capture hit browser verification. Physical-device touch behavior, screen-reader operation, and a full RTL/200% zoom audit were not verified. These are design examples; no site migration or deployment occurred.

## Journey addition

The additional timeline storyboard passed its production build and 20 scene/viewport combinations: four frames at 320, 390, 768, 1024, and 1440 pixels. The review board was also checked at those widths. Chapter links, the RoboSub detail transition, all four direction controls, four-frame looping playback, scroll reveal/reset/re-entry, and a live reduced-motion change passed with no page errors or failed requests.

Seven Journey captures are stored in `review/`, alongside `journey-checks.json` and `journey-final-checks.json`. Images and fonts were decoded before the final screenshots. The review's sole material finding was an inherited floating return link overlapping the longer timeline; it is now static for Journey only. The affected desktop captures were replaced and checked.

Independent Verdict Pass: **ship — Journey storyboard fix**. The sole material finding is resolved. The previous concepts remain available, and no change was made to the actual portfolio or its deployment.

Journey contrast measurements: muted text 5.30:1 on its page surface and 5.79:1 on white cards; white text on the primary action 6.26:1. The reference's static timeline layout was also visually inspected from downloaded original markup; exact reference motion and physical-device behavior remain unverified. Content, date sources, image provenance, and the motion timeline are recorded in `JOURNEY.md`.

## RoboBoat comparison and NablaNotes header artwork

The RoboBoat header and project copy now state the verified design-documentation comparison: Team Inspiration 4th (775.70), MIT 5th (773.90). The website tie remains a separate result. The header's Results link points to the official detailed rankings. NablaNotes uses the existing 1920×1080 branded poster, copied unchanged, in place of the UI screenshot; the morph gallery retains its project imagery.

Build and browser checks passed at 320, 390, 768, 1024, and 1440 pixels. The new image decodes and stays uncropped, the comparison is consistent in the header/gallery/details, and project rows remain aligned. No page errors or failed HTTP requests were observed. Evidence: `review/header-results-brand-checks.json`, `review/header-results-brand-desktop.png`, and `review/header-nablanotes-brand-mobile.png`. Source details are in RESULTS.md.
